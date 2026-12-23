---
title: "开始使用 Octavo"
description: "使用 Pine 的推荐方式：准备 Aldine 账户、在 Pine 里登录、套用优化配置、选择套餐，然后发出第一条消息。"
order: 20
---

# 开始使用 Octavo

**Octavo** 是 Pine 的官方增强服务，也是使用 Pine 最省事的方式。登录 **Aldine 账户（Aldine Account）**、选一个套餐，对话模型、图像生成、网页搜索和自动审批就都准备好了：不用逐个申请密钥，也不用自己挑选和搭配模型。

本页带你从准备账户走到发出第一条消息。

> [!NOTE]
> 下文截图里的**红框和数字**表示该步要点击的位置。截图使用的是演示账户，模型、价格和日期以你在 Pine 里看到的为准。

## 第 1 步：准备 Aldine 账户

- **还没有账户**：打开 [account.aldine.cn/sign-up](https://account.aldine.cn/sign-up)，填写邀请码，再用邮箱或 GitHub 按页面提示完成注册。注册新账户目前需要邀请码。
- **已有账户**：直接进行下一步。

![Aldine 账户的注册页，最上方填写邀请码](../../images/zh-CN/account-sign-up.webp)

暂时没有邀请码，也可以先用自己的密钥[连接其他服务](../connect-models/index.md)，以后再登录。

## 第 2 步：在 Pine 里登录

点左侧栏底部的 **未登录（Not signed in）**（①）：

![Pine 左侧栏底部的“未登录（Not signed in）”](../../images/zh-CN/octavo-account-row.webp)

在 **要登录 Aldine 账户吗？（Sign in to Aldine Account?）** 中点 **登录（Sign in）**（②）：

![“要登录 Aldine 账户吗？（Sign in to Aldine Account?）”对话框](../../images/zh-CN/octavo-sign-in.webp)

Pine 会打开浏览器。在浏览器里完成登录，看到 **登录成功（You are signed in）** 后回到 Pine。也可以在 **Pine 设置（Pine Settings）→ Octavo** 中点 **登录（Sign in）**。

> [!TIP]
> 在浏览器里或通过远程控制使用 Pine 时，登录、退出、更改套餐和购买用量包都要在运行 Pine 的那台电脑上进行。[在服务器上运行](../advanced/server.md)的 Pine 不支持登录 Aldine 账户。

## 第 3 步：套用优化配置

登录后，Pine 会询问 **套用 Octavo 的优化配置？（Use Octavo's optimized setup?）**，并列出将要使用的模型。推荐点 **套用（Use setup）**：

![“套用 Octavo 的优化配置？（Use Octavo's optimized setup?）”对话框](../../images/zh-CN/octavo-setup.webp)

- **套用（Use setup）**：一次选好对话、标题生成、审批、指令优化、实时翻译、图像生成和 Decisions 初筛的模型，替换你现在的选择。之后可以在 **Pine 设置 → 模型（Models）** 里逐项调整。Octavo 更换这些辅助工作的默认模型时，Pine 会自动跟着换；你特意选的其他模型和对话所用的模型不受影响。
- **暂不（Not now）**：不改动任何设置。以后想用时，在 **Pine 设置 → Octavo → 可用模型（Available models）** 里点 **套用（Use setup）**。

## 第 4 步：选择套餐

**Free** 套餐可以直接开始用。想把 Pine 用在日常工作里，推荐订阅付费套餐：**Plus** 的用量是 Free 的 10 倍，**Pro** 是 20 倍，**Max** 是 40 倍，同时运行的子会话也更多。有两个地方可以订阅：

- **在 Pine 里**：打开 **Pine 设置 → Octavo → 套餐（Plan）**，点 **选择 Plus（Choose Plus）** 等按钮，在浏览器的付款页完成付款。
- **在网站上**：打开 [Octavo 页面](https://aldine.cn/zh/octavo/)，点 **订阅 Plus** 等按钮，用同一个 Aldine 账户登录后付款。

![Pine 设置里的 Octavo 套餐](../../images/zh-CN/octavo-plans.webp)

付款后稍等片刻，Pine 里就会显示新的套餐。各套餐的区别、升级和取消，以及用量怎么计算，见[套餐与用量](plans.md)。

## 第 5 步：发出第一条消息

回到会话，点输入框右下方的模型控件。Octavo 的模型排在最前面，并用边框围在一起：

![输入框的模型菜单，Octavo 的模型排在最前面](../../images/zh-CN/octavo-model-menu.webp)

部分模型带有标记：

- **默认（Default）**：适合日常使用，由 Octavo 推荐。不知道选哪个时，用它就好。
- **轻量（Light）**：更轻快，适合简单的任务。
- **旗舰（Flagship）**：能力更强，适合复杂的任务。

选好后发一句话，收到回答就说明一切就绪。接下来看[使用 Pine](../using-pine.md)，建一个项目，把第一件事交给它。

## 能用哪些模型

**Pine 设置 → Octavo → 可用模型（Available models）** 按用途列出你能用的全部模型：

![Pine 设置里的 Octavo 可用模型](../../images/zh-CN/octavo-models-list.webp)

- 模型有增减时，列表会自动更新：Pine 会在启动时，以及打开模型列表或设置时重新检查。
- 有些模型只用于起标题、审批这类工作，列在 **专用模型（Specialized models）** 里，不会出现在对话的模型菜单中。
- 如果某个模型的供应商会把内容保留一段时间，模型下方会注明。
- 网页搜索会自动使用 Octavo，不需要设置，见[网页搜索与抓取](../connect-models/web-search.md)。
- 在 **管理服务或模型（Manage providers and models）** 里，它显示为 **Octavo（Aldine 账户）（Octavo (Aldine Account)）**。它可以和用自己密钥连接的服务同时使用。

登录遇到问题、想退出或管理账户，见[账户与常见问题](account.md)。
