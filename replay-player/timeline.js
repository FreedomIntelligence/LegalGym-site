/* Pure replay adapter: saved tool calls and their actual results only. */
(function(root){
'use strict';
const labels={web:'公开资料搜索',gsxt:'企业信用公示',qcc:'企查查',wenshu:'裁判文书网',pkulaw:'北大法宝',wk:'威科先行',books:'原文书架',files:'事项资料室',alpha:'Alpha',jufa:'聚法',execution:'执行信息公开',hk:'香港公司注册处'};
function legacyRows(text){const rows=[];for(const m of text.matchAll(/([^\n]+)\n企业名录\s*·\s*([A-Z]+-\d+)/g))rows.push({id:m[2],title:m[1].trim(),excerpt:'企业名录 · '+m[2],origin:'synthetic'});return rows.length?rows:null;}
function normalize(packet){
 const results=new Map(),shots=new Map();let last;
 for(const e of packet.events||[]){if(e.type==='tool_call')last=e.callId;if(e.type==='tool_result')results.set(e.callId,e);if(e.type==='screenshot'&&last)shots.set(last,e);}
 const scenes=[],drafts={},documents={},contacts=packet.environment?.contacts||[];
 const add=s=>scenes.push({...s,index:scenes.length});
 for(const e of packet.events||[]){if(e.type!=='tool_call')continue;const name=e.tool.replace(/^mcp__(c06|environment)__/,'');const a=e.input||{},out=results.get(e.callId);let raw=out?.result||'',v;try{v=JSON.parse(raw);v=v.result||v;}catch{v={text:raw};}const common={callId:e.callId,seq:e.seq,name,args:a,raw,error:out?.status==='error',shot:shots.get(e.callId),state:(()=>{try{return JSON.parse(raw).state;}catch{return null;}})()};
 if(common.error){add({...common,type:'error',title:'调用失败',body:raw});continue;}
 if(name==='search'||name==='browse'&&a.action==='search'){add({...common,type:'search',title:labels[a.source]||'C06 企业资料查询',query:a.query||'',rows:v.records||legacyRows(v.text||''),body:v.text||'',source:a.source||'c06'});continue;}
 if(name==='contact'){const c=contacts.find(x=>x.id===a.recipient)||v.contact||{name:a.recipient};add({...common,type:'contact',title:'联系 '+c.name,person:c,contacts,question:a.message||'',reply:v.reply||'',messages:common.state?.messages||[]});continue;}
 if(name==='save_draft'){const before=drafts[a.name]??(a.name.includes('合同')?documents.contract||'':'');add({...common,type:'edit',title:a.name,before,after:a.text||'',version:v.version||1});drafts[a.name]=a.text||'';continue;}
 if(name==='submit'&&(packet.submission?.edits||[]).length){for(const edit of packet.submission.edits){const c=packet.contract?.clauses?.find(c=>c.id===edit.clause);add({...common,type:'edit',title:(c?.heading||edit.clause)+' · 修订',before:c?.text||'',after:edit.replacement,comment:edit.comment,evidence:edit.evidenceIds,version:1});}}
 if(name==='submit'){add({...common,type:'delivery',title:'交付文件',files:packet.deliveries||[],submission:packet.submission||v.submission});continue;}
 if(name==='read_document'){const d=v.document||{};documents[d.id]=d.text;add({...common,type:'read',title:d.title||a.id,body:d.text||''});continue;}
 if(name==='read_contract'){const c=packet.contract||v;add({...common,type:'read',title:c.title||'原合同',body:c.clauses?.map(x=>x.heading+'\n'+x.text).join('\n\n')||raw});continue;}
 if(name==='open_record'){add({...common,type:'read',title:v.record?.title||a.id,recordId:a.id,body:v.record?.text||raw});continue;}
 if(name==='browse'){add({...common,type:'read',title:a.action==='home'?'打开事项资料室':'查阅 '+a.record,recordId:a.record,body:raw});continue;}
 if(name==='list_documents'){add({...common,type:'materials',title:'查看已取得材料',documents:v.documents||[]});continue;}
 if(name==='list_contacts'){add({...common,type:'directory',title:'选择沟通对象',contacts:v.contacts||contacts});continue;}
 if(name==='list_sources'){add({...common,type:'sources',title:'查看可查询的渠道',sources:v.sources||[]});continue;}
 if(name==='find_record'){add({...common,type:'find',title:'在原文中定位',query:a.text,rows:v.matches||[],body:(v.matches||[]).map(x=>x.excerpt).join('\n\n')});continue;}
 add({...common,type:'read',title:({get_state:'接收事项与委托',list_documents:'查看已取得材料',wait:'等待补充材料'})[name]||name,body:name==='get_state'&&common.state?.matter?[common.state.matter.title,common.state.matter.goal,'已取得材料：'+common.state.documents.map(d=>d.title).join('、'),'联系人：'+common.state.contacts.map(c=>c.name+'（'+c.role+'）').join('、'),'当前状态：'+common.state.status+'；模拟时段 '+common.state.clock].join('\n\n'):name==='get_state'?packet.task||'':v.documents?.map(d=>d.title).join('\n')||v.message||raw});
 }
 // Attach only earlier, recorded search results containing the opened ID.
 // Never choose a result that was not returned, or move the open call earlier.
 for(let i=0;i<scenes.length;i++){const scene=scenes[i];if(scene.type!=='read'||!scene.recordId)continue;for(let j=i-1;j>=0;j--){const search=scenes[j];if(search.type==='search'&&search.rows?.some(r=>r.id===scene.recordId)){scene.fromSearch={title:search.title,query:search.query,rows:search.rows,source:search.source,body:search.body};break;}}}
 if(packet.evaluation&&packet.run?.status==='completed')add({type:'evaluation',title:'Checklist 评价结果',evaluation:packet.evaluation,source:'derived-evaluation',seq:null,callId:null});
 return scenes;
}
function change(before,after){let start=0,end=0;while(start<before.length&&start<after.length&&before[start]===after[start])start++;while(end<before.length-start&&end<after.length-start&&before[before.length-1-end]===after[after.length-1-end])end++;return {prefix:before.slice(0,start),removed:before.slice(start,before.length-end),added:after.slice(start,after.length-end),suffix:end?after.slice(-end):''};}
root.LegalGymTimeline={normalize,change,labels};
if(typeof module!=='undefined')module.exports=root.LegalGymTimeline;
})(typeof window!=='undefined'?window:globalThis);
