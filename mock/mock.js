"use strict";
async function initialize(){
const response=await fetch("records.json");if(!response.ok)throw Error("案例查询记录加载失败");const records=await response.json();
const main = document.querySelector("main");
const params = new URLSearchParams(location.search);
const record = params.get("record");
const term = params.get("q");

function make(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function list(ids) {
  const container = make("div", "", "list");
  for (const id of ids) {
    const item = records[id];
    const link = make("a", item.title, "record");
    link.href = "?record=" + id;
    link.dataset.record = id;
    link.append(make("span", item.kind + " · " + id));
    container.append(link);
  }
  return container;
}

function search() {
  const form = document.createElement("form");
  const field = document.createElement("input");
  field.name = "q";
  field.setAttribute("aria-label", "企业名称");
  field.placeholder = "输入企业名称";
  field.value = term ?? "";
  field.required = true;
  form.append(field, make("button", "查询"));
  return form;
}

if (record && Object.hasOwn(records, record)) {
  const item = records[record];
  const back = make("a", "返回资料室", "back");
  back.href = "./";
  const detail = make("section", "", "detail");
  detail.id = "record-detail";
  const fields = document.createElement("dl");
  for (const [label, value] of item.details) {
    const row = document.createElement("div");
    row.append(make("dt", label), make("dd", value));
    fields.append(row);
  }
  detail.append(fields);
  main.append(back, make("p", item.kind + " · " + record, "caption"), make("h1", item.title), detail);
} else if (term !== null) {
  const normalized = term.replace(/有限公司$/, "").trim();
  const matches = Object.keys(records).filter(id => id.startsWith("REG") && records[id].title.includes(normalized));
  main.append(make("h1", "企业查询结果"), search(), make("p", "查询「" + term + "」 · " + matches.length + " 个匹配主体", "hint"), list(matches));
} else {
  main.append(make("p", "业务资料快照", "caption"), make("h1", "临汀智造园二期"),
    make("p", "本案例的企业名录、项目进展、报价和授权记录。", "hint"),
    search(), make("h2", "项目记录"), list(["PRJ-620", "QTE-112", "AUTH-905"]),
    make("h2", "关联企业"), list(["REG-204", "REG-087"]));
}


}
initialize().catch(error=>{document.querySelector("main").textContent=error.message;});
