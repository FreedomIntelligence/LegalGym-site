# 已合并到统一法律环境

运行与回放统一位于 `/lab/`，启动 `local_lab/server.py --port 8852`。详见 [统一说明](../lab/UNIFIED.md)。公共资料室保留来源、原文及虚拟查询展示，任务内的实际检索和沟通由认证 MCP 工具记录。

## 数据来源

`catalog.json`由`python3 -m local_lab.build_casepacks`生成。共享来源为`local_lab/environment/shared/catalog.json`，各案例的虚拟查询记录为`local_lab/environment/casepacks/<id>/database/records.json`。本页为合并浏览；Agent运行查询按案例隔离。未取得事项材料和联系人私有规则不进入公共目录。
