---
title: "图片/视频生成与自动审批"
description: "用 Octavo 或 OpenRouter 启用图片生成、视频生成和自动审批的筛选模型。"
order: 4
---

# 图片/视频生成与自动审批

Pine 里的下面几项，可以使用 **Octavo** 或 **OpenRouter** 的模型：

- **图片生成**
- **视频生成**
- 自动审批里的 **Decisions 初筛模型（Decisions screening model）**

如果你只聊天、处理文件，可以跳过这一页。

图片生成还有另一个选择：如果你订阅了 ChatGPT，可以直接用订阅里的 **GPT Image** 生成图片，不需要 OpenRouter，见[用 ChatGPT 订阅生成图片](#用-chatgpt-订阅生成图片)。

## 使用 Octavo

登录 Aldine 账户后，不需要密钥就能使用 Octavo 提供的图像、视频和 Decisions 模型，用量计入套餐的每周用量，用完后使用用量包里的点数。登录方法见[连接 Octavo](octavo.md)。

- 没有选择过模型，也没有连接 OpenRouter 时，图像生成和 Decisions 初筛会自动使用 Octavo 的默认模型。
- 视频生成模型不会自动选择。Octavo 提供视频模型时，可以在 **Pine 设置（Pine Settings）→ 模型（Models）→ 视频生成模型（Video generation model）** 中选用。
- 想指定模型，在同一页点对应一行的 **选择模型（Choose model）**，Octavo 的模型排在最前面。如果模型的供应商会把提示词和生成的内容保留一段时间，模型下方会注明。

如果 Octavo 已经满足你的需要，下面的 OpenRouter 步骤可以跳过。

## 注册 OpenRouter

OpenRouter 是一个统一的模型接入平台：一个账号、一个 Key，就能调用来自许多厂商的模型，按用量付费，没有订阅。

**第 1 步：打开注册窗口**

- 访问 [openrouter.ai](https://openrouter.ai)，点右上角 **Sign Up**（①）。
- 选一种方式注册：GitHub 或 Google 账号，或者直接用邮箱。
- 用邮箱的话：填邮箱（②）、设置密码（③）、勾选同意条款（④），点 **Continue**（⑤）。姓名可以不填。

![OpenRouter 注册窗口](../../images/getting-started/openrouter-sign-up-modal.webp)

已经有账号的话，点窗口底部的 **Sign in** 直接登录：

![OpenRouter 登录窗口](../../images/getting-started/openrouter-sign-in-modal.webp)

**第 2 步：验证邮箱**

- 用邮箱注册后，OpenRouter 会给你发一封邮件。
- 打开邮件，点里面的注册链接完成验证。
- 链接**有效期只有 10 分钟**，过期就回到注册页重新来一次。

![OpenRouter 的邮箱验证提示](../../images/getting-started/openrouter-verify-email.webp)

**第 3 步：完成欢迎引导**

- 验证通过后会进入 5 步引导，按下面处理即可：

1. 选择使用方式：个人使用选 **Individual**（①），点 **Next**（②）。

   ![引导第 1 步：选择使用方式](../../images/getting-started/openrouter-onboarding-1.webp)

2. 引导会为你自动创建第一个 API Key，**完整内容只在这一页显示一次**。点复制图标（②）把它存好，再点 **Continue**（③）。如果这一步没有复制，之后也可以在 Keys 页面新建（见下）。

   ![引导第 2 步：自动生成并显示一次 Key](../../images/getting-started/openrouter-onboarding-2.webp)

3. 绑定付款方式的页面。**现在不用填**：点 **I'll do this later**（①）。

   ![引导第 3 步：稍后再绑定付款方式](../../images/getting-started/openrouter-onboarding-3.webp)

4. "从哪里听说 OpenRouter"的问卷。点 **Skip**（①）。

   ![引导第 4 步：跳过问卷](../../images/getting-started/openrouter-onboarding-4.webp)

5. 看到 **You're all set!** 说明完成。点 **Go to Dashboard**（①）进入控制台。

   ![引导第 5 步：完成](../../images/getting-started/openrouter-onboarding-5.webp)

> [!NOTE]
> 引导自动创建的 Key 带有 100 美元的额度上限和一年有效期，这是 OpenRouter 的保护设置。账户余额为 0 时，付费模型无法使用，所以下一步需要充值。

## 获取 API Key

如果引导里没有保存 Key，或者想另外创建一个，进入 [openrouter.ai/settings/keys](https://openrouter.ai/settings/keys)，点右上角 **New key**（①）：

![OpenRouter 的 API keys 页面](../../images/getting-started/openrouter-keys.webp)

在 **Create API Key** 对话框里：

- 名称（①）填 `Pine`。
- **Expiration**（②）选一个有效期。
- **Credit limit**（③）选一个额度上限。
- 点 **Create**（④）。

创建后同样**只显示一次**完整 Key，请马上复制。

![创建 API Key 对话框](../../images/getting-started/openrouter-create-key.webp)

> [!WARNING]
> API Key 等同于你账户的付款凭证，不要截图、发给别人或提交到代码仓库。建议设置额度上限，万一泄露损失可控。

## 充值

- 打开 [openrouter.ai/settings/credits](https://openrouter.ai/settings/credits)，点 **Add credits**（①），按页面提示充值。
- 新账号余额为 **$0.00**，可以先小额充值试用。
- **Auto Top-Up** 是自动充值，需要绑定付款方式，不是必需的。

![OpenRouter 的 Credits 页面](../../images/getting-started/openrouter-credits.webp)

> [!NOTE]
> 充值需要填写账单姓名、国家/地区和地址，并使用银行卡等付款方式。这部分请你在 OpenRouter 官网自己完成。费用、可用付款方式和退款规则以 OpenRouter 官网为准。

## 在 Pine 里连接 OpenRouter

**第 1 步：看看现在的状态**

- 点 Pine 右上角齿轮 **打开 Pine 设置（Open Pine settings）**，在左侧点 **模型（Models）**（①）。
- 下面的 **图像生成模型（Image generation model）**（②）和 **视频生成模型（Video generation model）**（③）此时会提示还没有可用的服务（已经可以使用 Octavo 的同类模型时不会提示）。新版本里，图像生成模型的提示是 *在“管理服务或模型”中添加 OpenRouter 的 API 密钥，或登录 OpenAI Codex，就能开始生成图片。*，视频生成模型的提示是 *尚未配置 OpenRouter（OpenRouter is not configured yet）*。提示里的“管理服务或模型”是链接，点它会直接打开第 2 步的服务列表：

![“模型（Models）”设置页：OpenRouter 尚未配置](../../images/getting-started/pine-or-01-models.webp)

**第 2 步：添加提供商**

- 关闭设置，点输入框右下角的 **选择模型（Choose model）** → **浏览所有模型…（Browse all models…）** → **管理服务或模型（Manage providers and models）**。
- 在搜索框输入 `openrouter`（①），点出现的 **OpenRouter**（②）：

![搜索 OpenRouter](../../images/getting-started/pine-or-02-search.webp)

**第 3 步：选择认证方式**

- **连接 OpenRouter（Connect OpenRouter）** 对话框里有两种方式：**OpenRouter API key**（①）和 **Sign in with OpenRouter**。
- 这里以 API key 为例，选中后点 **继续（Continue）**（②）：

![选择 OpenRouter API key](../../images/getting-started/pine-or-03-method.webp)

**第 4 步：粘贴 Key**

- 在 **Enter OpenRouter API key** 里粘贴刚才复制的 Key（①），点 **继续（Continue）**（②）：

![粘贴 OpenRouter API Key](../../images/getting-started/pine-or-04-key.webp)

连接成功后：

- 回到 **Pine 设置（Pine Settings） → 模型（Models）**，点 **图像生成模型（Image generation model）** / **视频生成模型（Video generation model）** 旁边的 **选择模型（Choose model）**，选用 OpenRouter 上的图片、视频模型。
- 之后在会话里让 AI 生成图片即可。

- 视频、图片生成按次计费，价格因模型而异，选模型前请在 OpenRouter 的模型页面确认单价。
- 想换 Key：回到 **管理服务或模型（Manage providers and models）**，对 OpenRouter 重新走一遍上面的第 3、4 步。

## 用 ChatGPT 订阅生成图片

如果你已经订阅了 ChatGPT（Plus、Pro 等付费套餐），可以让 Pine 用订阅里的 **GPT Image** 生成图片，不用另外准备 OpenRouter 余额。这个来源需要你主动选用，Pine 不会自动切换过去。

**第 1 步：登录 OpenAI Codex**

- 点输入框右下角的 **选择模型（Choose model）** → **浏览所有模型…（Browse all models…）** → **管理服务或模型（Manage providers and models）**。
- 搜索 `codex`，选中 **OpenAI Codex**，按提示用你的 ChatGPT 账号登录。

**第 2 步：选用 GPT Image**

- 打开 **Pine 设置（Pine Settings） → 模型（Models）**，点 **图像生成模型（Image generation model）** 旁边的 **选择模型（Choose model）**。
- 在 **ChatGPT** 分组里选 **GPT Image**。这一行写着 *ChatGPT 订阅里的最新模型 · 消耗 Codex 用量（Newest model on your ChatGPT plan · uses Codex usage）*。
- 还没登录 OpenAI Codex 时，这一行是灰色的，并提示 *登录 OpenAI Codex 后即可使用（Sign in to OpenAI Codex to use it）*，完成第 1 步后就能选了。

选好以后，在会话里让 AI 生成图片即可。审批卡片会注明这张图走的是 ChatGPT 订阅。

几点说明：

- **用量**：生成图片消耗的是订阅里的 Codex 用量，不扣 OpenRouter 余额。用量用完后，Pine 会给出提示，等额度恢复或换回 OpenRouter 的图像模型即可继续。
- **模型**：ChatGPT 总是使用它当前最新的图像模型，你不需要自己挑版本；生成结果会写明这次用的是哪个模型。
- **通道**：这个来源走的是 ChatGPT 自己的通道，而不是公开 API，所以后续版本可能会随之调整。
- **套餐**：ChatGPT 免费套餐（Free）无法使用这个来源，需要付费订阅。
