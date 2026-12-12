"use strict";

// Prepare a purpose-specific draft in the visitor's mail app; nothing is sent here.
const dialog = document.getElementById("join-dialog");
const address = "225040304@link.cuhk.edu.cn";

const IS_ZH = /^zh/i.test(document.documentElement.lang || "");
const FIELD_LABELS = IS_ZH
  ? ["姓名（Name）：", "所属机构（Institution）：", "机构邮箱（Institutional email）："]
  : ["Name: ", "Institution: ", "Institutional email: "];

const COPY = {
  zh: {
    legal: {
      title: "申请问卷与复核材料",
      description: "希望获取律师调研问卷、案例材料或评价 Checklist，或参与专业复核？请通过邮件说明申请内容，我们会回复并确认可提供的材料和参与方式。",
      details: "请列出希望获取的材料、使用目的，以及是否愿意填写问卷或参与复核。涉及实际文件时，另行确认使用范围。",
      action: "撰写材料申请邮件",
      subject: "LegalGym｜问卷与复核材料申请",
      prompts: ["希望获取的材料（问卷／案例／Checklist 等）：", "使用目的：", "是否愿意填写问卷或参与复核："],
    },
    partner: {
      title: "提交建议与洽谈合作",
      description: "发现页面或案例的问题，或想交流 Agent 接入、场景共建与对照实验？欢迎发送具体建议或合作设想。此入口用于意见交流与合作沟通。",
      details: "反馈问题时，请附页面或案例名称、遇到的情况和改进建议；交流合作时，请说明研究方向、可贡献的资源与希望共同开展的工作。",
      action: "撰写建议或合作邮件",
      subject: "LegalGym｜建议反馈与合作交流",
      prompts: ["邮件目的（建议反馈／合作交流）：", "相关页面或案例（如有）：", "问题、建议或合作设想：", "可贡献的资源与希望共同开展的工作（合作交流时填写）："],
    },
  },
  en: {
    legal: {
      title: "Request questionnaires and review materials",
      description: "Want the lawyer questionnaires, case materials, or evaluation checklists, or want to join expert review? Write to us with what you are asking for; we will reply and confirm what can be shared and how to take part.",
      details: "List the materials you need, what you intend to use them for, and whether you are willing to complete a questionnaire or join a review. If real files are involved, the permitted scope is confirmed separately.",
      action: "Draft a materials request",
      subject: "LegalGym | Questionnaire and review materials request",
      prompts: ["Materials requested (questionnaire / case / checklist, etc.): ", "Intended use: ", "Willing to complete a questionnaire or join review: "],
    },
    partner: {
      title: "Share feedback or discuss collaboration",
      description: "Found a problem with a page or a case, or want to discuss agent integration, scenario co-design, or comparative experiments? Send concrete feedback or a collaboration idea. This entry point is for exchanging views and discussing collaboration.",
      details: "For a problem report, include the page or case name, what happened, and what you suggest. For collaboration, describe the research direction, the resources you can contribute, and the work you would like to do together.",
      action: "Draft a feedback or collaboration email",
      subject: "LegalGym | Feedback and collaboration",
      prompts: ["Purpose (feedback / collaboration): ", "Relevant page or case (if any): ", "Problem, suggestion, or collaboration idea: ", "Resources you can contribute and work you would like to do together (for collaboration): "],
    },
  },
};

const contactPaths = IS_ZH ? COPY.zh : COPY.en;

document.querySelectorAll("[data-join]").forEach(button => {
  button.addEventListener("click", () => {
    const content = contactPaths[button.dataset.join] || contactPaths.legal;
    document.getElementById("join-title").textContent = content.title;
    document.getElementById("join-description").textContent = content.description;
    document.getElementById("join-details").textContent = content.details;
    const body = [...FIELD_LABELS, "", ...content.prompts, ""].join("\n");
    const mailto = "mailto:" + address + "?subject=" + encodeURIComponent(content.subject)
      + "&body=" + encodeURIComponent(body);
    document.getElementById("join-email").href = mailto;
    const action = document.getElementById("open-feedback-email");
    action.href = mailto;
    action.textContent = content.action;
    dialog.showModal();
  });
});
