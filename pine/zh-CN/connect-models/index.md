---
title: "连接其他服务"
description: "用自己的密钥或订阅连接 DeepSeek、OpenRouter、Command Code 等服务，并按需配置网页搜索与图片/视频生成。"
order: 37
---

# 连接其他服务

使用 Pine 的推荐方式是[登录 Octavo](../octavo/index.md)：对话模型、网页搜索、图像生成和自动审批一次就绪，不需要密钥。**如果你已经在用 Octavo，这一组页面都可以跳过。**

下面这些情况，可以连接其他服务：

- 你已经有某个模型服务商的 API 密钥，或订阅了支持登录的服务；
- 你想使用 Octavo 没有提供的模型，例如视频生成模型；
- 你有自建网关或第三方兼容接口；
- 你暂时还没有 Aldine 账户。

其他服务可以和 Octavo 同时使用，在模型菜单里随时切换。费用由对应的服务商按它自己的规则收取。

## 连接方法

所有服务都在同一个地方连接：

1. 点输入框右下方的模型控件 → **浏览所有模型…（Browse all models…）** → **管理服务或模型（Manage providers and models）**。
2. 搜索服务的名字并点它。Pine 内置了 Anthropic、OpenAI、Google、DeepSeek、智谱、Moonshot、OpenRouter、Command Code 等多家服务。
3. 按提示粘贴 API 密钥，或在浏览器里登录。
4. 列表里没有的服务，选 **添加自定义模型（Add custom model）**，填写接口地址、密钥和模型名。

## 分步教程

- [DeepSeek](deepseek.md)：从注册、充值、创建 API Key 到在 Pine 里连接，其他用密钥的服务流程相同
- [Command Code](command-code.md)：用自己的 Command Code 账户，浏览器登录即可连接
- [网页搜索与抓取](web-search.md)：没有登录 Aldine 账户时，用 Parallel 或 TinyFish 让 Pine 能搜索和抓取网页
- [图片/视频生成与自动审批](media-generation.md)：用 OpenRouter 生成图片和视频，或用 ChatGPT 订阅生成图片

连接好后，继续[使用 Pine](../using-pine.md)。
