---
title: "在其他 Agent 中使用 Octavo"
description: "用 API 密钥把 Octavo 连接到 OpenCode、Cline、Kilo Code、Zed 等 Agent：创建密钥、填写接口地址和模型，以及用量和常见错误。"
order: 3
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

下面的步骤都使用 Octavo 的默认对话模型 `deepseek-v4.1-flash`。想换成别的，有两种方法查看现在提供的模型：

- 打开网站的 [Octavo 页面](https://aldinelabs.com/zh/octavo/)，复制对话模型的 ID。那里也列出了上下文长度，以及能否看图片。
- 先按下一节设置环境变量，再在终端里运行下面的命令。结果中每个 `id` 就是一个可以填写的模型：

```sh
curl https://octavo.aldinelabs.com/v1/models \
  -H "Authorization: Bearer $OCTAVO_API_KEY"
```

密钥只能使用对话模型。图像生成、网页搜索等功能请在 Pine 里使用。

## 设置环境变量

OpenCode、Qwen Code 和 Pi 的配置从环境变量 `OCTAVO_API_KEY` 读取密钥，这样密钥不必写进配置文件。使用其他 Agent 可以跳过这一节。

在 macOS 或 Linux 的终端里：

```sh
export OCTAVO_API_KEY="你的密钥"
```

在 Windows 的 PowerShell 里：

```powershell
$env:OCTAVO_API_KEY = "你的密钥"
```

这样设置只在当前终端窗口有效，请在同一个窗口里启动 Agent。

## 连接各个 Agent

配置文件里已有其他内容时，把示例合并进去，不要整个替换。各 Agent 的界面可能会变化，以它们自己的文档为准。

### OpenCode

以下配置适用于 OpenCode 2。

1. 设置环境变量 `OCTAVO_API_KEY`。
2. 在 `~/.config/opencode/opencode.json` 中加入：

```json
{
  "$schema": "https://opencode.ai/config.json",
  "model": "octavo/deepseek-v4.1-flash",
  "providers": {
    "octavo": {
      "name": "Octavo",
      "env": ["OCTAVO_API_KEY"],
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": {
        "baseURL": "https://octavo.aldinelabs.com/v1"
      },
      "models": {
        "deepseek-v4.1-flash": {}
      }
    }
  }
}
```

3. 启动 OpenCode，用 `/models` 确认选中了 Octavo 的模型。

OpenCode 1 的配置写法不同，请先参考它的[升级说明](https://opencode.ai/docs/migrate-v1/)。官方文档：[Providers](https://opencode.ai/docs/providers/)。

### Cline

1. 打开 Cline 面板，点齿轮图标进入设置。
2. **API Provider** 选择 **OpenAI Compatible**。
3. **Base URL** 填 `https://octavo.aldinelabs.com/v1`，**API Key** 粘贴密钥，**Model** 填 `deepseek-v4.1-flash`。

官方文档：[OpenAI Compatible](https://docs.cline.bot/provider-config/openai-compatible)。

### Kilo Code

以下是 VS Code 扩展里的步骤：

1. 点齿轮图标打开设置，进入 **Providers**，在最下方点 **Custom provider**。
2. **Provider ID** 填 `octavo`，**Display name** 填 `Octavo`，**Provider API** 选择 **OpenAI Compatible**。
3. **Base URL** 填 `https://octavo.aldinelabs.com/v1`，**API key** 粘贴密钥。
4. 在 **Models** 里从自动获取的列表中选择模型，或手动填写 `deepseek-v4.1-flash`，然后点 **Submit**。

官方文档：[OpenAI Compatible](https://kilo.ai/docs/ai-providers/openai-compatible)。

### Zed

1. 在命令面板中运行 `agent: open settings`，在 **LLM Providers** 部分点 **Add Provider**，添加 OpenAI 兼容的服务。
2. 服务名称填 `Octavo`，API URL 填 `https://octavo.aldinelabs.com/v1`，并粘贴密钥。
3. 模型 ID 填 `deepseek-v4.1-flash`，上下文长度按 Octavo 页面上标出的填写。

官方文档：[Use API Access](https://zed.dev/docs/ai/use-api-access)。

### Qwen Code

1. 设置环境变量 `OCTAVO_API_KEY`。
2. 在 `~/.qwen/settings.json` 中加入：

```json
{
  "modelProviders": {
    "openai": [
      {
        "id": "deepseek-v4.1-flash",
        "name": "Octavo",
        "baseUrl": "https://octavo.aldinelabs.com/v1",
        "envKey": "OCTAVO_API_KEY"
      }
    ]
  },
  "security": { "auth": { "selectedType": "openai" } },
  "model": { "name": "deepseek-v4.1-flash" }
}
```

3. 启动 Qwen Code，用 `/model` 确认选中了 Octavo 的模型。

官方文档：[Model Providers](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/)。

### Pi

1. 设置环境变量 `OCTAVO_API_KEY`。
2. 在 `~/.pi/agent/models.json` 中加入：

```json
{
  "providers": {
    "octavo": {
      "baseUrl": "https://octavo.aldinelabs.com/v1",
      "api": "openai-completions",
      "apiKey": "$OCTAVO_API_KEY",
      "models": [{ "id": "deepseek-v4.1-flash" }]
    }
  }
}
```

3. 启动 Pi，用 `/model` 选择 Octavo 的模型。

官方文档：[Choose a Model](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md)。

### goose

以下是 goose Desktop 里的步骤：

1. 打开侧栏的 **Settings → Models**，点 **Configure providers**，再点最下方的 **Add Custom Provider**。
2. **Provider Type** 选择 **OpenAI Compatible**，**Display Name** 填 `Octavo`。
3. **API URL** 填 `https://octavo.aldinelabs.com/v1`，**API Key** 粘贴密钥，**Available Models** 填 `deepseek-v4.1-flash`。
4. 打开 **Streaming Support**，点 **Create Provider**。

如果发消息时提示 404，把 API URL 改为 `https://octavo.aldinelabs.com/v1/chat/completions` 再试。官方文档：[Configure LLM Provider](https://goose-docs.ai/docs/getting-started/providers/)。

### Hermes Agent

1. 退出正在进行的会话，在终端里运行 `hermes model`。
2. 选择 **Custom endpoint**。
3. 依次填写接口地址 `https://octavo.aldinelabs.com/v1`、密钥和模型 `deepseek-v4.1-flash`。如果询问接口模式，选择 Chat Completions。

官方文档：[Custom & Self-Hosted LLM Providers](https://hermesagent.com/docs/integrations/providers)。

### OpenClaw

1. 在 `~/.openclaw/.env` 中加入一行 `OCTAVO_API_KEY=你的密钥`。
2. 在 `~/.openclaw/openclaw.json` 中加入：

```json5
{
  agents: {
    defaults: {
      model: { primary: "octavo/deepseek-v4.1-flash" },
    },
  },
  models: {
    providers: {
      octavo: {
        baseUrl: "https://octavo.aldinelabs.com/v1",
        apiKey: "${OCTAVO_API_KEY}",
        api: "openai-completions",
        models: [{ id: "deepseek-v4.1-flash", name: "Octavo" }],
      },
    },
  },
}
```

3. 重新启动 OpenClaw 的 Gateway，让它读到新的密钥。

官方文档：[Custom providers](https://docs.openclaw.ai/concepts/model-providers/custom-providers)。

### 其他 Agent 和应用

在模型或服务设置里找 **OpenAI Compatible**、**Custom provider** 或“自定义接口”这类选项，按本页开头的[连接信息](#连接信息)填写。只支持 Responses 或 Anthropic Messages 格式的应用不能连接。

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
