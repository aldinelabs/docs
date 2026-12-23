---
title: "网页搜索与抓取"
description: "选择 Octavo、Parallel 或 TinyFish，让 Pine 能搜索和抓取网页。"
order: 3
---

# 网页搜索与抓取

模型本身不能上网。要让 Pine 的 AI 能**搜索网页、读取网页内容**，需要一个网页搜索服务。

> [!TIP]
> 已经[登录 Octavo](../octavo/index.md) 的话，网页搜索已经可以用了，不需要再做任何设置。下面的步骤适合想用自己的 Parallel 或 TinyFish 密钥的人。

## 选择服务

| 服务 | 需要什么 |
| --- | --- |
| **Octavo by Aldine** | 登录 Aldine 账户，不需要密钥；搜索和对话一起计入套餐用量 |
| **Parallel** | 你自己的 Parallel API 密钥 |
| **TinyFish** | 你自己的 TinyFish API 密钥 |

- **已经登录 Aldine 账户**：没有添加过其他密钥时，Pine 会自动使用 Octavo，不需要再设置。登录方法见[开始使用 Octavo](../octavo/index.md)。
- **使用自己的密钥**：先按下面的步骤获取密钥，再[填进 Pine](#在-pine-里设置)。没有选择过服务时，Pine 会优先使用已保存的密钥。
- **以前填过 TinyFish 密钥**：继续有效，不需要重新设置。

## 获取 Parallel 密钥

- 打开 [platform.parallel.ai](https://platform.parallel.ai)，注册或登录后创建一个 API 密钥并复制。
- 价格、免费额度和使用限制以 [Parallel 官网](https://parallel.ai)为准。

## 获取 TinyFish 密钥

**第 1 步：注册并登录**

- 打开 [agent.tinyfish.ai](https://agent.tinyfish.ai)。
- 可以用 GitHub、Google、Microsoft、X 账号或邮箱注册。
- 如果页面底部弹出 cookie 提示，按你的偏好选择即可。

**第 2 步：跳过引导**

- 新账号登录后会进入 "Connect TinyFish" 引导页，让你把一段 "setup prompt" 复制给某个 AI 代理。
- **Pine 不需要这一步**，直接点右上角的 **Skip setup**。

> [!WARNING]
> 这个引导页里的 setup prompt 包含你的完整 API Key，不要截图或分享。

**第 3 步：查看并复制 Key**

- 在左侧点 **API Keys**（①）。新账号会自动生成一个 Key，默认是隐藏的。
- 点眼睛图标（②）显示 Key。
- 点 **Copy**（③）复制。

![TinyFish 的 API Key 页面](../../images/getting-started/tinyfish-api-key.webp)

## 在 Pine 里设置

**第 1 步：打开智能体设置**

- 点 Pine 右上角的齿轮 **打开 Pine 设置（Open Pine settings）**，或按 `Cmd/Ctrl + ,`。
- 在左侧点 **智能体（Agent）**（①）下面的 **工具（Tools）**，找到 **网页搜索（Web search）** 一行。

![Pine 设置里的“网页搜索（Web search）”一行](../../images/zh-CN/web-search-row.webp)

**第 2 步：选择服务并保存**

- 点开关前的 **添加密钥（Add key）**（②）；已经在使用某个服务时，这个按钮是 **更改（Change）**。
- 在 **设置网页搜索（Set up web search）** 对话框的 **服务（Service）** 里选择 **Parallel**、**TinyFish** 或 **Octavo by Aldine**。
- 使用 Parallel 或 TinyFish 时，在 **API 密钥（API key）** 里粘贴密钥。使用 Octavo 不需要密钥，但要先登录 Aldine 账户才能选择。
- 点 **保存（Save）**。

![“设置网页搜索（Set up web search）”对话框](../../images/zh-CN/web-search-dialog.webp)

保存后，这一行的说明末尾会写明正在使用的服务，例如 *正在使用 TinyFish。（Using TinyFish.）*，AI 就可以搜索和读取网页了。试一下：在会话里问"搜索一下今天的某条新闻并总结"。

## 更换服务与注意事项

- **更换服务或密钥**：回到同一位置点 **更改（Change）**。每个服务各自保存自己的密钥，换回以前用过的服务时，密钥留空直接保存即可。
- **退出 Aldine 账户后**：如果你选择的是 Octavo，网页搜索会停用，直到重新登录或在这里换成其他服务；Pine 不会自动改用已保存的密钥。
- **暂时不让智能体上网**：关掉 **网页搜索（Web search）** 一行的开关即可，从下一条消息起生效；同一组里也可以分别关闭终端命令、电脑操作等其他工具。
- **TinyFish 的额度**：官方说明 Search 与 Fetch 有免费额度，免费档有每分钟请求数限制，具体额度和价格以 [TinyFish 文档](https://docs.tinyfish.ai/search-api)和定价页为准。
- **密钥安全**：不要把 API Key 发给别人。如果 TinyFish 的 Key 泄露，在它的 API Keys 页面点 **Regenerate key** 重新生成，再把新 Key 填进 Pine。
