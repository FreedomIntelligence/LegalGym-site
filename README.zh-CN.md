<div align="center">

# LegalGym

[English](README.md) · **简体中文**

### A Workflow-Grounded Environment for Legal Agents and Evaluation

**从客户交办到文稿交付，让法律 Agent 在同一个环境中完成工作。**

[访问网站](https://freedomintelligence.github.io/LegalGym-site/) · [观看工作流回放](https://freedomintelligence.github.io/LegalGym-site/lab/) · [浏览统一资料室](https://freedomintelligence.github.io/LegalGym-site/resource-room/) · [参与共建](#参与共建)

</div>

LegalGym 是基于中国大陆律师工作流调研构建的虚拟法律工作环境，以合同审查及相关业务为起点。Agent 接收客户交办与初始材料，按需查询资料、联系模拟人物、核实业务条件，修订文稿并提交可复核的成果。**我们的主线是建设可执行、可扩展的法律工作环境；benchmark 是在这一环境之上的后续应用。**

我们通过律师问卷、工作经历描述及审题反馈提炼业务目标、信息获取路径和沟通边界，再编写虚构案例与材料。律师参与帮助我们不断修正场景假设和评价标准；当前模拟案例与 Checklist 仍需进一步专业复核。

**当前可观看 7 个已保存的工作流示例：2 份模型执行记录、5 份预设脚本示范。** 在线浏览无需安装或模型密钥；运行新任务目前需要本机环境，公共云端接入仍在开发中。

[![LegalGym 工作台概念示意](https://freedomintelligence.github.io/LegalGym-site/assets/legal-agent-workspace.svg)](https://freedomintelligence.github.io/LegalGym-site/lab/)

*工作台概念示意。点击图片进入实验室，选择案例并播放实际工具记录重建的交互回放。*

## 先看一个任务

**客户请你审查一份仪器维修合同。** 任务涉及部分部件维修，合同中的整机保证、验收条件、付款和质保安排却需要进一步核实。报价、检测单和客户说明可能存在版本差异；经办人也未必有权批准新的付款方案。

Agent 需要决定：哪些材料应继续查阅，哪些问题需要技术人员解释，哪些商务条件必须取得有权人的确认，以及哪些条款需要修改或保留为待决项。

一次工作流程从交办开始，到草稿交付及 Checklist 核对结束：

```mermaid
flowchart LR
    A[接收交办与材料] --> B[阅读与识别待核事项]
    B --> C[按需查询资料与沟通]
    C --> D[修订文稿]
    D --> E[提交成果与待确认项]
    E --> F[回放与 Checklist 核对]
    C --> B
    D --> C
```

[查看仪器维修示例](https://freedomintelligence.github.io/LegalGym-site/lab/?run=f57085e2be724e60826cd979)

回放展示搜索词、查询结果、材料阅读、人物沟通和文稿变化；交付页提供本次成果，Checklist 页展示逐项核对结果及依据。该例为预设脚本驱动的工具执行，用于说明环境与流程，不作为模型自主能力的证据。

## 环境由什么组成

- **事项与案卷**：客户目标、任务范围、原合同和背景文件；初始材料与后续需取得的材料分开管理。
- **虚拟资料渠道**：资料室与按网站组织的固定检索语料，供 Agent 查询法规、案例及事项背景。当前是本地模拟渠道，未接通真实平台的完整检索服务。
- **人物与沟通**：模拟客户经办人、技术人员、决策人和主办律师等角色；不同人物掌握的信息与授权不同，回复由规则驱动。
- **文稿与交付**：保存文稿版本、修改和必交成果。工程咨询示例支持四条模拟条款节选的修订 Word；其余六例目前交付 Markdown 草稿。
- **日志、回放与评价**：将工具请求、返回结果和交付关联起来，支持定位具体步骤与检查遗漏。模型用量由 Agent 报告，尚无独立账单核验。

## 可以体验哪些案例

合同审查方向包括粮食分批采购、仪器维修、技术开发合同，以及工程咨询合同条款节选。相关法律事项包括买卖合同应诉、质量鉴定核查和股权确权后的客户目标澄清。

每例都有对应的任务、资料、工具记录与交付范围。进入[实验室](https://freedomintelligence.github.io/LegalGym-site/lab/)，点击“查看已有运行”，选择案例即可观看。

示例中的公司、人物、合同及对白由项目虚构或改编，不是律师原案的逐字复原。工程咨询和买卖合同应诉为模型运行记录，其余五例为预设脚本示范；页面分别标识两类来源。

## 如何评价一次工作

我们希望评价 Agent 是否在授权范围内实现业务目标，并交出有依据、前后一致、可接手复核的成果。查询次数、工具调用成功或文件齐备，都不足以单独证明法律工作质量。

当前每例配置 **10 项初步 Checklist**，逐项显示“达标、未达标、待复核或不适用”，并关联理由与证据。已达标比例按以下口径计算：

> 已达标项 ÷ 适用项。不适用项不计入分母；待复核项计入分母，但不计为达标。因此，有待复核项时，该比例是当前已确认的下限。

这些核对标准和现有内容评阅尚未经律师校准，不能解读为正式法律正确率或排行榜成绩。脚本示例的达成率用于检查环境与预设流程，不用于比较模型能力。后续将结合专家复核，完善可接受方案、关键错误与可复现的评价协议。

## 如何开始

**只想了解项目：** 打开[在线网站](https://freedomintelligence.github.io/LegalGym-site/)，直接观看回放、阅读交付文件和核对结果。

**想在本机运行或适配 Agent：** 下载[完整本机源码](https://freedomintelligence.github.io/LegalGym-site/downloads/legalgym-source.zip)和 [Agent Starter](https://freedomintelligence.github.io/LegalGym-site/lab/legalgym-agent-starter.zip)，按[本机运行与接入说明](https://freedomintelligence.github.io/LegalGym-site/lab/guide.html)准备环境。Starter 提供接入范例，参与者可自行选择模型、提示词与 Agent 框架，并适配环境提供的工具接口。

GitHub Pages 提供静态展示与回放，本身不执行 Python 或模型。公共云端运行、免安装接入和正式排行榜尚未上线。

## 下一步

- 与律师共同复核案例材料、角色权限与可接受的交付方案。
- 扩展完整合同与 Word 修订能力，覆盖更丰富的业务变化和多轮沟通。
- 完善外部 Agent 接入、运行隔离及可复现的评测协议。
- 在专家校准后开展模型对照实验，并逐步建设公开评测与结果提交机制。

## 参与共建

**申请问卷与复核材料：** 获取律师调研问卷、案例材料或 Checklist，参与填写问卷和专业复核。请说明需要的材料、用途及愿意参与的工作。

**提交建议与洽谈合作：** 反馈页面、场景或评价设计的问题，交流工具开发、Agent 适配、案例共建或对照实验。

联系邮箱：**225040304@link.cuhk.edu.cn**。请提供姓名（Name）、所属机构（Institution）和机构邮箱（Institutional email）。实际材料的提供与使用范围另行确认。

## 许可

MIT，见 [LICENSE](LICENSE)。
