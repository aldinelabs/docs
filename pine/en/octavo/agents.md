---
title: "Use Octavo in other agents"
description: "Connect Octavo to OpenCode, Cline, Kilo Code, Zed and other agents with an API key: create the key, enter the base URL and model, and handle usage and common errors."
order: 3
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

The steps below all use Octavo's default chat model, `deepseek-v4.1-flash`. To use another one, there are two ways to see the models offered now:

- Open the [Octavo page](https://aldinelabs.com/en/octavo/) on the website and copy a chat model's ID. The page also shows the context length and whether the model can see images.
- Set the environment variable as described in the next section, then run this command in a terminal. Each `id` in the result is a model you can enter:

```sh
curl https://octavo.aldinelabs.com/v1/models \
  -H "Authorization: Bearer $OCTAVO_API_KEY"
```

A key works with chat models only. For image generation, web search and the rest, use Pine.

## Set the environment variable

The configurations for OpenCode, Qwen Code and Pi read the key from the environment variable `OCTAVO_API_KEY`, which keeps it out of the configuration file. For the other agents, you can skip this section.

In a terminal on macOS or Linux:

```sh
export OCTAVO_API_KEY="your-key"
```

In PowerShell on Windows:

```powershell
$env:OCTAVO_API_KEY = "your-key"
```

This lasts only for the current terminal window, so start the agent from the same one.

## Connect your agent

If a configuration file already has content, merge the example into it instead of replacing the file. These agents can change their interface at any time; their own documentation is what counts.

### OpenCode

This configuration is for OpenCode 2.

1. Set the environment variable `OCTAVO_API_KEY`.
2. Add this to `~/.config/opencode/opencode.json`:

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

3. Start OpenCode and run `/models` to check that Octavo's model is selected.

OpenCode 1 is configured differently; see its [migration guide](https://opencode.ai/docs/migrate-v1/) first. Official documentation: [Providers](https://opencode.ai/docs/providers/).

### Cline

1. Open the Cline panel and click the gear icon for its settings.
2. Set **API Provider** to **OpenAI Compatible**.
3. Enter `https://octavo.aldinelabs.com/v1` as the **Base URL**, paste your key under **API Key**, and enter `deepseek-v4.1-flash` as the **Model**.

Official documentation: [OpenAI Compatible](https://docs.cline.bot/provider-config/openai-compatible).

### Kilo Code

These are the steps in the VS Code extension:

1. Click the gear icon to open the settings, go to **Providers**, and click **Custom provider** at the bottom.
2. Enter `octavo` as the **Provider ID** and `Octavo` as the **Display name**, and set **Provider API** to **OpenAI Compatible**.
3. Enter `https://octavo.aldinelabs.com/v1` as the **Base URL** and paste your key under **API key**.
4. Under **Models**, pick from the list Kilo fetches or enter `deepseek-v4.1-flash` yourself, then click **Submit**.

Official documentation: [OpenAI Compatible](https://kilo.ai/docs/ai-providers/openai-compatible).

### Zed

1. Run `agent: open settings` from the command palette, click **Add Provider** in the **LLM Providers** section, and add an OpenAI-compatible provider.
2. Enter `Octavo` as the provider name and `https://octavo.aldinelabs.com/v1` as the API URL, and paste your key.
3. Enter `deepseek-v4.1-flash` as the model ID, and the context length shown on the Octavo page as the context window.

Official documentation: [Use API Access](https://zed.dev/docs/ai/use-api-access).

### Qwen Code

1. Set the environment variable `OCTAVO_API_KEY`.
2. Add this to `~/.qwen/settings.json`:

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

3. Start Qwen Code and run `/model` to check that Octavo's model is selected.

Official documentation: [Model Providers](https://qwenlm.github.io/qwen-code-docs/en/users/configuration/model-providers/).

### Pi

1. Set the environment variable `OCTAVO_API_KEY`.
2. Add this to `~/.pi/agent/models.json`:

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

3. Start Pi and choose Octavo's model with `/model`.

Official documentation: [Choose a Model](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/models.md).

### goose

These are the steps in goose Desktop:

1. Open **Settings → Models** from the sidebar, click **Configure providers**, then **Add Custom Provider** at the bottom.
2. Set **Provider Type** to **OpenAI Compatible** and enter `Octavo` as the **Display Name**.
3. Enter `https://octavo.aldinelabs.com/v1` as the **API URL**, paste your key under **API Key**, and enter `deepseek-v4.1-flash` under **Available Models**.
4. Turn on **Streaming Support** and click **Create Provider**.

If a message fails with a 404, change the API URL to `https://octavo.aldinelabs.com/v1/chat/completions` and try again. Official documentation: [Configure LLM Provider](https://goose-docs.ai/docs/getting-started/providers/).

### Hermes Agent

1. Leave any running session and run `hermes model` in a terminal.
2. Choose **Custom endpoint**.
3. Enter the base URL `https://octavo.aldinelabs.com/v1`, your key and the model `deepseek-v4.1-flash`. If it asks for the API mode, choose Chat Completions.

Official documentation: [Custom & Self-Hosted LLM Providers](https://hermesagent.com/docs/integrations/providers).

### OpenClaw

1. Add the line `OCTAVO_API_KEY=your-key` to `~/.openclaw/.env`.
2. Add this to `~/.openclaw/openclaw.json`:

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

3. Restart OpenClaw's Gateway so that it reads the new key.

Official documentation: [Custom providers](https://docs.openclaw.ai/concepts/model-providers/custom-providers).

### Other agents and apps

Look for an option such as **OpenAI Compatible**, **Custom provider** or "custom endpoint" in the model or provider settings, and enter the [connection details](#connection-details) at the top of this page. Apps that support only the Responses or Anthropic Messages format can't connect.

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
