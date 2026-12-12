/* Display/download formatting only. Raw replay records remain unchanged. */
(function(root){
 const clean=text=>String(text??'')
  .replace(/【全虚构合同 · 预设脚本示范 · 未使用模型 · 供律师复核】[ \t]*(?:\r?\n)*/g,'')
  .replace(/【全虚构材料，仅用于环境模拟】[ \t]*(?:\r?\n)?/g,'')
  .replace(/；决策顺序和文稿由预设脚本提供，没有模型Token或能力评分。/g,'。')
  .replace(/决策顺序和文稿由预设脚本提供，没有模型Token或能力评分。/g,'');
 root.LegalGymText={clean};if(typeof module!=='undefined')module.exports={clean};
})(typeof window!=='undefined'?window:globalThis);
