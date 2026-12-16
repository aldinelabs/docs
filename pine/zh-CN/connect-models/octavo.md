---
title: "连接 Octavo"
description: "用 Octavo 密钥连接 Aldine 官方推理服务，查看密钥的用量、额度和可用模型。"
order: 2
---

# 连接 Octavo

**Octavo** 是 Aldine 官方推理服务，在 Pine 的模型列表里显示为 **Octavo by Aldine**。

> [!NOTE]
> Octavo 目前在封闭测试阶段，需要 Octavo 密钥才能使用。没有密钥时，可以先[连接其他模型服务](deepseek.md)。需要 Pine 0.27.0 或更高版本。

## 添加密钥

**第 1 步：打开 Octavo 设置**

- 点标题栏的齿轮图标，或按 `Mod + ,`（macOS 上是 `Cmd`，Windows 和 Linux 上是 `Ctrl`），打开 **Pine 设置（Pine Settings）**。
- 在左侧选择 **Octavo**，点 **添加密钥（Add key）**。

**第 2 步：填写密钥**

- 在 **连接 Octavo by Aldine（Connect Octavo by Aldine）** 对话框里粘贴你的 Octavo 密钥，点 **继续（Continue）**。
- Pine 会先检查密钥再保存。如果 Octavo 不接受这个密钥，它不会被保存；请检查是否完整复制、有没有多出的空格。

**第 3 步：选择模型**

- 回到会话，点输入框底部的模型控件，再点 **浏览所有模型…（Browse all models…）**。**Octavo by Aldine** 排在服务列表的第一位，带有 Aldine 图标。
- 选一个模型，发一句话，收到回答就说明连接成功。

想让每个新会话都使用某个 Octavo 模型，把它设为[默认模型](../configuration/settings.md)。

> [!WARNING]
> 拿到密钥的人都能使用它的额度。不要把密钥发给别人，不要贴在聊天或截图里，也不要提交到代码仓库。

## 查看用量

**在设置里**：**Pine 设置（Pine Settings）→ Octavo** 的 **使用情况（Usage）** 显示：

- **已使用（Used）**：密钥已用的金额和上限，有上限时带进度条。
- **剩余（Remaining）**：还能用多少；密钥没有上限时显示 **不限额（No limit）**。
- **下次重置（Next reset）**：额度下次重置的时间，以及多久重置一次。
- **频率限制（Rate limits）**：密钥有限制时，显示每分钟可用的请求数和 token 数。

点 **刷新（Refresh）** 重新获取，旁边写着上次更新的时间。

**在对话里**：对话使用 Octavo 的模型时，点输入框底部的 **上下文占用（Context usage）**，弹出面板里的 **Octavo 用量（Octavo usage）** 显示已用金额、上限和重置日期。

两处显示的都是这个密钥的全部用量，不只是当前对话的。金额按 **通用（General）** 中选择的货币显示。

## 可用模型

设置页面的 **可用模型（Available models）** 列出这个密钥能用的模型。密钥增减模型时，列表会自动更新：Pine 会在启动时，以及打开模型列表或设置时重新检查。

## 更换或解绑密钥

- **更换密钥（Replace key）**：填入新的密钥，代替现在的密钥。
- **解绑 Octavo（Disconnect Octavo）**：删除 Pine 保存的密钥，Octavo 的模型随之不可用。之后可以随时重新添加。

## 遇到问题

- **“此密钥的额度已用完。”**：等到 **下次重置** 的时间，或先换用其他服务的模型。
- **“Octavo 不再接受此密钥。”**：点 **更换密钥**，填入有效的密钥。
- **“此密钥无权查询自己的用量。”**：这个密钥仍可以使用模型，只是看不到用量。请联系发放密钥的人开通。
- **“暂时无法获取用量。”**：不代表额度已用完，之前获取到的用量仍会显示。检查网络后点 **刷新** 重试。
- **“暂无模型。”**：在 **Pine 设置（Pine Settings）→ 模型（Models）→ 模型目录（Model catalogs）** 点 **立即刷新（Refresh now）**，再回来查看。
