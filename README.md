<div align="center">

# LegalGym

**English** · [简体中文](README.zh-CN.md)

### A Workflow-Grounded Environment for Legal Agents and Evaluation

**From client instructions to reviewable deliverables, in one legal work environment.**

[Website](https://freedomintelligence.github.io/LegalGym-site/) · [Watch workflow replays](https://freedomintelligence.github.io/LegalGym-site/lab/) · [Resource room](https://freedomintelligence.github.io/LegalGym-site/resource-room/) · [Contribute](#contribute)

</div>

LegalGym is a virtual environment grounded in Chinese mainland legal practice, starting with contract review and related matters. Agents receive client instructions and initial documents, retrieve relevant information, communicate with simulated stakeholders, revise drafts, and submit reviewable work.

We develop the environment in collaboration with practicing lawyers, using workflow questionnaires, accounts of their work, and task-review feedback to shape scenarios, information sources, role boundaries, and evaluation criteria. **Our primary goal is an executable, extensible legal work environment, with benchmarking as a downstream application.** Task materials and preliminary checklists continue to need expert validation.

**Explore 7 saved workflow examples: 2 model execution records and 5 scripted demonstrations.** Viewing requires no installation or model API key. Running new tasks currently requires a local backend; public cloud execution is under development. Tasks, materials, and most interface text are in Chinese.

[![LegalGym workspace concept](https://freedomintelligence.github.io/LegalGym-site/assets/legal-agent-workspace.svg)](https://freedomintelligence.github.io/LegalGym-site/lab/)

*Workspace concept illustration. Open the lab to select a case and watch an interactive replay reconstructed from its tool records.*

## Start with a task

**A client asks you to review an instrument-repair contract.** The work covers selected components, but the contract's whole-machine guarantees, acceptance conditions, payment terms, and warranty need further investigation. The quotation, inspection sheets, and client explanations may refer to different versions. The client's day-to-day contact may lack authority to approve a revised payment arrangement.

An agent must decide what to read, which facts to investigate, whom to ask, when to seek authorization, and how to reflect the findings in the draft and outstanding issues.

```mermaid
flowchart LR
    A[Client instructions and documents] --> B[Read and identify open issues]
    B --> C[Retrieve information and communicate]
    C --> D[Revise drafts]
    D --> E[Submit work and unresolved issues]
    E --> F[Replay and checklist review]
    C --> B
    D --> C
```

[Watch the instrument-repair example](https://freedomintelligence.github.io/LegalGym-site/lab/?run=f57085e2be724e60826cd979)

The replay shows queries, results, document reading, stakeholder exchanges, and draft changes. Deliverables and checklist findings are available alongside it. This example uses scripted decisions with actual environment tool execution to demonstrate the workflow; it is not evidence of autonomous model performance.

## Inside the environment

- **Matters and case files.** Client goals, scope, contracts, and background documents, with initial materials separated from information that must be obtained later.
- **Simulated information channels.** A resource room and fixed retrieval corpora organized around website-based sources. These are local simulations, not full replicas or live integrations with external platforms.
- **Stakeholders and communication.** Simulated client contacts, technical staff, decision-makers, and supervising lawyers with different knowledge and authority. Replies currently follow predefined rules.
- **Drafts and deliverables.** Document versions, revisions, and required outputs. The engineering-consultancy example exports a revised Word excerpt covering four simulated clauses; the other six examples currently deliver Markdown drafts.
- **Records and review.** Tool requests, responses, and deliverables linked for inspection and replay. Model usage is reported by the agent and is not independently verified against provider billing.

## Available examples

Contract-review examples cover grain procurement, instrument repair, technology development, and engineering-consultancy clauses. Related matters cover a sales-contract defence, quality-appraisal review, and clarification of client goals after an equity-ownership determination.

Open the [lab](https://freedomintelligence.github.io/LegalGym-site/lab/) and select **查看已有运行** (View existing runs) to choose an example.

Companies, people, contracts, and conversations are fictional or adapted for simulation. The engineering-consultancy and sales-contract defence examples are model execution records; the other five are scripted demonstrations. Each replay identifies its source. None should be treated as a verbatim reconstruction of a lawyer's original matter.

## Evaluation

We aim to assess whether an agent advances the client's business goals within its authority and produces grounded, consistent, reviewable work. Query counts, successful tool calls, and the presence of files alone do not establish legal quality.

Each example currently has **10 preliminary checklist items**, with findings marked as passed, failed, pending review, or not applicable, and linked to reasons and evidence.

> Confirmed checklist completion = passed items / applicable items. Not-applicable items are excluded; pending items remain in the denominator without counting as passed. When review is pending, the percentage is a confirmed lower bound.

The checklists and current content assessments have not been calibrated by lawyers and are not official legal-accuracy scores or leaderboard results. Scripted completion measures the demonstration's adherence to a checklist, not model ability. Expert review will inform acceptable alternatives, critical errors, and a reproducible evaluation protocol.

## Get started

**Explore the project.** Visit the [website](https://freedomintelligence.github.io/LegalGym-site/) to watch saved workflows, inspect deliverables, and read checklist findings.

**Run locally or adapt an agent.** Download the [local source package](https://freedomintelligence.github.io/LegalGym-site/downloads/legalgym-source.zip) and [Agent Starter](https://freedomintelligence.github.io/LegalGym-site/lab/legalgym-agent-starter.zip), then follow the [local setup and interface guide](https://freedomintelligence.github.io/LegalGym-site/lab/guide.html). The starter provides an integration example; participants can choose their own models, prompts, and agent frameworks while adapting to the environment's tool interfaces.

GitHub Pages serves the static showcase and saved replays. It does not execute Python or models. Public cloud execution, installation-free agent access, and an official leaderboard are not yet available.

## Next steps

- Validate scenario materials, stakeholder authority, and acceptable deliverables with lawyers.
- Extend full-contract and Word revision support, including changing business conditions and multi-turn communication.
- Improve external-agent integration, run isolation, and reproducible evaluation protocols.
- Conduct model comparisons after expert calibration, then develop public evaluation and result-submission mechanisms.

## Contribute

**Request questionnaires and review materials.** Ask for workflow questionnaires, case materials, or checklists, and help with practitioner input and expert review. Specify the materials you need, your intended use, and how you would like to participate.

**Share feedback or discuss collaboration.** Report issues with the site, scenarios, or evaluation design, or propose tool development, agent integration, case contributions, and comparative experiments.

Contact **225040304@link.cuhk.edu.cn** with your **name, institution, and institutional email**. Access to materials and their permitted uses will be confirmed separately.

## License

MIT. See [LICENSE](LICENSE).
