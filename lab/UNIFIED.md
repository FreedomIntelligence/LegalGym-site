# LegalGym 本机流程与接口

## 启动

完整安装步骤见 `site/lab/guide.html`。已具备依赖时，先启动后端：

```sh
.venv/bin/python local_lab/server.py --port 8852
```

另开终端启动Starter：

```sh
python3 legalgym-agent-starter/starter.py --server http://127.0.0.1:8852 --name "My Legal Agent"
```

在 http://127.0.0.1:8852/lab/ 查看示例，或点“运行自己的Agent”展开本机调试区域。默认模型示例需要配置模型接口与密钥。当前不提供云端托管执行。

## 协议与文件

统一指共同的注册、领任务、MCP、事件及交付协议；C06和其他事项具体工具不同，应动态读取tools/list。

- GET /api/state：事项、Agent及运行状态。
- POST /api/agents/register：注册Starter；领取任务和写入需相应身份认证。
- POST /api/runs：创建指定agentId/taskId任务。
- POST /api/runs/{id}/mcp：所属Agent调用本次工具。
- GET /api/runs/{id}/resources：只读查询语料及已经取得的材料。
- GET /api/runs/{id}/replay-data、replay-package、logs：回放与原始记录。
- workspace、documents/{docid}、deliveries/{filename}：只读查看已获资料或交付。

状态在 `.run/lab/{id}/`，新事项材料状态在 `workspace/environment-state.json`，交付在 `workspace/deliveries/`。新运行冻结场景定义；公共检索库尚未按每次运行完全冻结。新旧任务不会通过同一文件覆盖状态。

非展示记录归档在 `.run/archives/`，排除清单防止旧来源重迁回。旧/environment/转到/lab/；旧/api/env和/api/room执行入口停用。发布只打包site/，不会打包本机运行与归档。

## 当前可用边界

本机执行与静态回放已具备。C06是四条模拟条款的Word节选；六个模拟事项保存Markdown文稿。联系人回复采用关键词匹配；状态提交只检查必交文稿存在。Token由Agent上报；没有法律质量评分、全Word工作台或专家审批闭环。
