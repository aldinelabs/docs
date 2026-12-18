---
title: "Connect Octavo"
description: "Connect Aldine's official inference service with an Octavo key, and check the key's usage, limit and available models."
order: 2
---

# Connect Octavo

**Octavo** is Aldine's official inference service. Pine's model list shows it as **Octavo by Aldine**.

> [!NOTE]
> Octavo is currently in closed beta, and you need an Octavo key to use it. Without one, you can [connect another model provider](deepseek.md) for now. Octavo requires Pine 0.27.0 or later.

## Add your key

**Step 1: Open the Octavo settings**

- Click the gear in the title bar, or press `Mod + ,` (`Cmd` on macOS, `Ctrl` on Windows and Linux), to open **Pine Settings**.
- Choose **Octavo** on the left and click **Add key**.

**Step 2: Enter the key**

- In the **Connect Octavo by Aldine** dialog, paste your Octavo key and click **Continue**.
- Pine checks the key before saving it. A key that Octavo does not accept is not saved; check that you copied all of it, with no extra spaces.

**Step 3: Choose a model**

- Go back to a session, click the model control at the bottom of the input box, then **Browse all models…**. Octavo's models come after your favorites and the recommended models and before other providers' models. They show their usual names, with variants in brackets, such as "(Fast)".
- Pick a model and send any message. If you get an answer, the connection works.

To start every new session on an Octavo model, set it as your [default model](../configuration/settings.md).

> [!WARNING]
> Anyone who has your key can use up its limit. Don't send it to anyone, don't paste it into chats or screenshots, and don't commit it to a code repository.

## Check your usage

**In settings**: **Usage** in **Pine Settings → Octavo** shows:

- **Used**: the amount the key has used and its limit, with a bar when there is a limit.
- **Remaining**: how much is left, or **No limit** when the key has none.
- **Next reset**: when the limit next resets, and how often it does.
- **Rate limits**: the requests and tokens allowed per minute, when the key has such limits.

A key can also have the limits below. Each shows what is left, a bar, the amount used and the limit, and when it resets:

- **Limit windows**: limits per stretch of time, such as 5 hours and 7 days, each counted separately. Using up any one of them stops the key until that window resets. When a key has limit windows, its total limit is listed as **Whole key** instead of the Used, Remaining and Next reset rows above.
- **Limits by model**: limits for single models. A name with `*`, such as `gpt-*`, is one limit shared by every model it matches. Models not listed have no limit of their own.

The thin line on each bar marks how much even use would have come to by now: a bar that ends before the line is behind that pace, and one that goes past it is ahead. The bar turns red when the limit is used up. A limit without a known reset date has no line.

**Refresh** fetches the figures again; the time of the last update is shown beside it.

**In a conversation**: while a conversation uses an Octavo model, click **Context usage** at the bottom of the input box. **Octavo usage** in the popover shows the amount used, the limit and when it resets. When several limits apply to the conversation, it shows the most used one and says whether it is the **Whole key**, a **Limit window** or the **Current model**; if there are other limits, hover or click the section to open the full list.

Both places count everything the key was used for, not just the current conversation. Amounts are in the currency chosen in **General**.

## Available models

**Available models** on the settings page lists the models this key can use. When models are added to or removed from the key, the list updates by itself: Pine checks again when it starts and when you open a model list or Settings.

## Replace or disconnect the key

- **Replace key**: enter a new key to use instead of the current one.
- **Disconnect Octavo**: deletes the key Pine saved, so Octavo's models are no longer available. You can add a key again at any time.

## If something goes wrong

- **"This key has used up its limit."**: wait until the limit that ran out resets, or switch to another provider's model for now.
- **"Octavo no longer accepts this key."**: click **Replace key** and enter a valid key.
- **"This key cannot read its own usage."**: the key can still use its models; only its usage is hidden. Ask whoever issued it to allow that.
- **"Usage is unavailable right now."**: this does not mean the limit is used up, and any figures fetched earlier stay on the page. Check your network and click **Refresh** to try again.
- **"No models yet."**: click **Refresh now** under **Pine Settings → Models → Model catalogs**, then check again.
