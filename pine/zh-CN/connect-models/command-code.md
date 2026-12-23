---
title: "Command Code"
description: "用自己的 Command Code 账户连接 Pine：在浏览器里登录或填写 API 密钥，以及对套餐的要求。"
order: 2
---

# Command Code

如果你订阅了 **Command Code**，可以在 Pine 的对话里使用它提供的模型。

> [!NOTE]
> 这里使用的是你自己的 Command Code 账户，和 Aldine 账户、Octavo 套餐无关，用量和费用由 Command Code 计算。你的套餐需要包含 API 权限（Provider API），**Go 套餐不包含这项权限**。套餐内容以 Command Code 官网为准。

## 连接

1. 点输入框右下方的模型控件 → **浏览所有模型…（Browse all models…）** → **管理服务或模型（Manage providers and models）**。
2. 搜索 `command code`，点出现的 **Command Code**。
3. 选择 **浏览器登录（Sign in with browser）**（①），点 **继续（Continue）**（②）。

   ![“连接 Command Code（Connect Command Code）”对话框](../../images/zh-CN/command-code.webp)

4. 点 **在浏览器中打开（Open browser）**，在浏览器里完成 Command Code 登录，Pine 会自动连接。如果浏览器在另一台电脑上，也可以把 Command Code 给出的 API 密钥粘贴到同一个对话框里。

已经有 API 密钥的话，在第 3 步选 **API 密钥（API key）**，直接粘贴即可。Pine 不会读取 Command Code 自己的工具保存的密钥，需要在这里连接一次。

连接成功后，Command Code 的模型会出现在模型列表里，选一个发句话试试。

## 遇到问题

套餐或密钥不允许某次请求时，Pine 会直接说明原因：

- **套餐不含 Pine 需要的 API 权限**：在 Command Code 中换用包含 Provider API 的套餐，然后重试。
- **套餐不含这个模型**：换一个模型，或在 Command Code 中更改套餐。
- **没有接受这个 API 密钥**：检查密钥，然后重新连接 Command Code。
- **登录超时**：回到 Pine 重新选择 **浏览器登录（Sign in with browser）**，并在打开的页面里完成登录。
