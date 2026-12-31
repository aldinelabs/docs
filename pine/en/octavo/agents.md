---
title: "Use Octavo in other agents"
description: "Connect Octavo to agents other than Pine with an API key: create the key, enter the base URL and model, and handle usage and common errors."
order: 3
flag: api-keys
---

# Use Octavo in other agents

With a paid plan, Octavo also works outside Pine. An agent or app that speaks the OpenAI Chat Completions format and lets you set the base URL can connect with an API key.

Pine itself needs no key for Octavo: just [sign in to your Aldine Account](index.md).

## Connection details

| Setting | What to enter |
| --- | --- |
| Base URL | `https://octavo.aldinelabs.com/v1` |
| API key | Created on your account page; starts with `sk-octavo-` |
| Format | OpenAI Chat Completions, often called OpenAI Compatible |
| Model | `deepseek-v4.1-flash`, or the ID of another chat model |

If an app asks for the full request address, add `/chat/completions` to the base URL. If you call the API yourself, send the key in the header `Authorization: Bearer <key>`.

> [!NOTE]
> **Claude Code and Codex can't connect yet.** They use the Anthropic Messages and OpenAI Responses formats, and Octavo supports only Chat Completions for now.

## Create an API key

You need the **Plus**, **Pro** or **Max** plan; see [Plans and usage](plans.md).

1. Open your [Aldine Account page](https://account.aldine.cn/account), sign in, and find **API keys**.
2. Under **Key name**, enter a name you will recognize, such as the agent you are connecting (①), then click **Create key** (②). If you signed in more than 15 minutes ago, the page asks you to sign in again first.
3. Copy the key, then click **Done**. The key is shown only this once. If you didn't copy it, revoke it and create another.

![The API keys part of the account page](../../images/en/octavo-api-keys.webp)

An account can have up to 10 keys. We suggest one for each agent, so that you can stop one without touching the others.

> [!WARNING]
> Anyone who has a key can use your plan and your Usage Credits. Don't send it to anyone, and keep it out of code repositories, screenshots and public web pages.

If a key gets out, or you no longer need it, click **Revoke** beside it. New requests with that key are refused at once.

## Choose a model

Start with Octavo's default chat model, `deepseek-v4.1-flash`. To use another one, there are two ways to see the models offered now:

- Open the [Octavo page](https://aldinelabs.com/en/octavo/) on the website and copy a chat model's ID. The page also shows the context length and whether the model can see images.
- Run this command in a terminal, with your own key in place of `your-key`. Each `id` in the result is a model you can enter:

```sh
curl https://octavo.aldinelabs.com/v1/models \
  -H "Authorization: Bearer your-key"
```

A key works with chat models only. For image generation, web search and the rest, use Pine.

## Connect your agent

1. In the agent's model or provider settings, find an option such as **OpenAI Compatible**, **Custom provider** or "custom endpoint".
2. Enter the base URL, key and model from the [connection details](#connection-details). If you can choose the API format, choose Chat Completions.
3. If it asks for a context length, enter the one shown on the [Octavo page](https://aldinelabs.com/en/octavo/).
4. Send any message. If you get an answer, the agent is connected.

For where to enter these, see the agent's own documentation: [OpenCode](https://opencode.ai/docs/providers/), [Cline](https://docs.cline.bot/provider-config/openai-compatible), [Kilo Code](https://kilo.ai/docs/ai-providers/openai-compatible), [Zed](https://zed.dev/docs/ai/use-api-access), [Qwen Code](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/), [Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md), [goose](https://goose-docs.ai/docs/getting-started/providers/), [Hermes Agent](https://hermesagent.com/docs/integrations/providers) and [OpenClaw](https://docs.openclaw.ai/concepts/model-providers/custom-providers). Any other agent works the same way, as long as it supports a custom OpenAI-compatible endpoint.

## Usage and limits

- **Shared with Pine**: all your keys and Pine use the same weekly allowance, shown only as a percentage under **Pine Settings → Octavo**. The weekly allowance is the only one; there is no 5-hour or monthly limit.
- **Usage Credits**: once the weekly allowance is used up, your Usage Credits are used automatically. Keys always need a paid plan; credits without one are not enough.
- **Request limits**: there are limits on simultaneous requests and on requests per minute, shared by Pine and all your keys. Larger plans allow more simultaneous requests.
- **When your plan ends**: your keys stay but stop working. They work again once you have a paid plan.

For how the plans differ and how usage is counted, see [Plans and usage](plans.md).

## If something goes wrong

The error message usually contains one of these codes:

| Error | Cause and what to do |
| --- | --- |
| 401 `invalid_token` | The key is wrong or was revoked. Check that you copied all of it, without spaces around it. If you no longer have the key, create another. |
| 403 `paid_plan_required` | The account has no paid plan now. Once you subscribe, your existing keys work again. |
| 403 `insufficient_scope` | The app uses a format other than Chat Completions, or asked for something else, such as image generation. A base URL with a part missing or added can also cause this. Set the format to Chat Completions (OpenAI Compatible), check the address, and turn other features off in the app. |
| 404 `model_not_found` | The model ID is wrong, or the model is no longer offered. See [Choose a model](#choose-a-model) for the current IDs. |
| 404 `not_found` | The base URL is wrong, usually without the `/v1` at the end. Check that it is `https://octavo.aldinelabs.com/v1`. |
| 400 `invalid_request` | The request holds something Octavo doesn't support; the message says what. Images and other files must be included in the request itself, not given as a web address. |
| 400 `context_length_exceeded` | The conversation is too long for the model, or carries too many images. Compact it or start a new one. |
| 429 `usage_limit_reached` | The weekly allowance and your credits are used up. Wait for the next reset, buy Usage Credits or upgrade. |
| 429 `rate_limited` | Too many requests at the same time or in a short time. Wait a moment, and run fewer tasks at once. |
| 502 `upstream_error`, 503 `unavailable` | The service is unavailable for the moment. Try again later, or switch to another model for now. |
