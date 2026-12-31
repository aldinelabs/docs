---
title: "在其他 Agent 中使用 Octavo"
description: "用 API 密钥把 Octavo 连接到 Pine 以外的 Agent：创建密钥、填写接口地址和模型，以及用量和常见错误。"
order: 3
flag: api-keys
---

# 在其他 Agent 中使用 Octavo

订阅付费套餐后，Octavo 也能在 Pine 以外使用。Agent 或应用只要支持 OpenAI Chat Completions 格式，并且可以自定义接口地址，就能用 API 密钥连接。

在 Pine 里使用 Octavo 不需要密钥，[登录 Aldine 账户](index.md)即可。

## 连接信息

| 项目 | 填写内容 |
| --- | --- |
| 接口地址（Base URL） | `https://octavo.aldinelabs.com/v1` |
| API 密钥 | 在账户页面创建，以 `sk-octavo-` 开头 |
| 接口格式 | OpenAI Chat Completions，常写作 OpenAI Compatible |
| 模型 | `deepseek-v4.1-flash`，或其他对话模型的 ID |

如果应用要求填写完整的请求地址，在接口地址后面加上 `/chat/completions`。直接调用时，把密钥放在请求头 `Authorization: Bearer <密钥>` 里。

> [!NOTE]
> **Claude Code 和 Codex 暂时不能连接。** 它们分别使用 Anthropic Messages 和 OpenAI Responses 格式，Octavo 目前只支持 Chat Completions。

## 创建 API 密钥

需要 **Plus**、**Pro** 或 **Max** 套餐，见[套餐与用量](plans.md)。

1. 打开 [Aldine 账户页面](https://account.aldine.cn/account)并登录，找到 **API 密钥**。
2. 在 **密钥名称** 里填一个容易辨认的名字，例如要连接的 Agent（①），点 **创建密钥**（②）。如果距离上次登录已超过 15 分钟，页面会请你先重新登录。
3. 复制显示的密钥，再点 **完成**。密钥只显示这一次，没来得及复制就撤销它，重新创建一个。

![账户页面的“API 密钥”部分](../../images/zh-CN/octavo-api-keys.webp)

每个账户最多有 10 个密钥。建议给每个 Agent 单独创建一个，之后可以只停用其中一个。

> [!WARNING]
> 任何拿到密钥的人都能使用你的套餐和用量包。不要把它发给别人，也不要写进代码仓库、截图或公开的网页。

密钥泄露或不再使用时，点它右侧的 **撤销**。撤销后，用这个密钥发出的新请求会立即被拒绝。

## 选择模型

先用 Octavo 的默认对话模型 `deepseek-v4.1-flash` 就好。想换成别的，有两种方法查看现在提供的模型：

- 打开网站的 [Octavo 页面](https://aldinelabs.com/zh/octavo/)，复制对话模型的 ID。那里也列出了上下文长度，以及能否看图片。
- 在终端里运行下面的命令，把 `你的密钥` 换成真实的密钥。结果中每个 `id` 就是一个可以填写的模型：

```sh
curl https://octavo.aldinelabs.com/v1/models \
  -H "Authorization: Bearer 你的密钥"
```

密钥只能使用对话模型。图像生成、网页搜索等功能请在 Pine 里使用。

## 连接 Agent

1. 在 Agent 的模型或服务设置里，找到 **OpenAI Compatible**、**Custom provider** 或“自定义接口”这类选项。
2. 填写[连接信息](#连接信息)里的接口地址、密钥和模型。如果要选择接口格式，选 Chat Completions。
3. 如果要填写上下文长度，按 [Octavo 页面](https://aldinelabs.com/zh/octavo/)上标出的填写。
4. 发一句话，收到回答就说明连接好了。

具体在哪里填写，见各 Agent 的官方文档：[OpenCode](https://opencode.ai/docs/providers/)、[Cline](https://docs.cline.bot/provider-config/openai-compatible)、[Kilo Code](https://kilo.ai/docs/ai-providers/openai-compatible)、[Zed](https://zed.dev/docs/ai/use-api-access)、[Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/)、[Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md)、[goose](https://goose-docs.ai/docs/getting-started/providers/)、[Hermes Agent](https://hermesagent.com/docs/integrations/providers)、[OpenClaw](https://docs.openclaw.ai/concepts/model-providers/custom-providers)。其他 Agent 也一样，只要支持自定义的 OpenAI 兼容接口即可。

## 用量与限制

- **与 Pine 共用**：所有密钥和 Pine 使用同一份每周用量，只以百分比显示，在 **Pine 设置 → Octavo** 里查看。Octavo 只有每周用量，没有 5 小时或每月上限。
- **用量包**：每周用量用完后，会自动使用用量包里的点数。使用密钥始终需要付费套餐，只有点数而没有付费套餐时不能使用。
- **请求频率**：同时进行的请求数和每分钟的请求数都有上限，由 Pine 和所有密钥共用。套餐越高，能同时进行的请求越多。
- **套餐到期**：密钥会保留，但暂时不能使用；重新订阅付费套餐后自动恢复。

各套餐的区别和用量的计算方式，见[套餐与用量](plans.md)。

## 遇到问题

错误信息里通常带有下面的代码：

| 错误 | 原因与处理 |
| --- | --- |
| 401 `invalid_token` | 密钥不正确或已撤销。检查是否完整复制，前后有没有空格；找不到原来的密钥时，重新创建一个。 |
| 403 `paid_plan_required` | 账户现在没有付费套餐。订阅后，原来的密钥会恢复使用。 |
| 403 `insufficient_scope` | 应用使用了 Chat Completions 以外的格式，或请求了图像生成等其他功能；接口地址多写或漏写了一段，也会这样。把格式改为 Chat Completions（OpenAI Compatible），检查地址，并在应用里关闭其他功能。 |
| 404 `model_not_found` | 模型 ID 有误，或该模型已不再提供。按[选择模型](#选择模型)查看现在的 ID。 |
| 404 `not_found` | 接口地址有误，通常是漏了结尾的 `/v1`。确认地址是 `https://octavo.aldinelabs.com/v1`。 |
| 400 `invalid_request` | 请求里有 Octavo 不支持的内容，错误信息会说明是哪一项。图片等文件需要直接包含在请求里，不能只给网址。 |
| 400 `context_length_exceeded` | 对话超出了模型的长度，或附带的图片太多。压缩对话，或开始新的对话。 |
| 429 `usage_limit_reached` | 每周用量和点数都已用完。等到下次重置，或购买用量包、升级套餐。 |
| 429 `rate_limited` | 同时进行的请求太多，或请求太频繁。稍等再试，并减少同时运行的任务。 |
| 502 `upstream_error`、503 `unavailable` | 服务暂时不可用。稍后重试，或先换一个模型。 |
