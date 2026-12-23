---
title: "Web search and fetching"
description: "Choose Octavo, Parallel or TinyFish so Pine can search and fetch web pages."
order: 3
---

# Web search and fetching

Models can't browse the web on their own. To let Pine's AI **search the web and read page contents**, you need a web search service.

> [!TIP]
> Once you are [signed in to Octavo](../octavo/index.md), web search already works, with nothing to set up. The steps below are for using your own Parallel or TinyFish key.

## Choose a service

| Service | What it needs |
| --- | --- |
| **Octavo by Aldine** | Signing in to an Aldine Account, with no key; searches count towards your plan's allowance, like conversations |
| **Parallel** | Your own Parallel API key |
| **TinyFish** | Your own TinyFish API key |

- **Already signed in to an Aldine Account**: if you haven't added another key, Pine uses Octavo automatically and there is nothing to set up. To sign in, see [Get started with Octavo](../octavo/index.md).
- **Using your own key**: get a key with the steps below, then [enter it in Pine](#set-it-up-in-pine). Until you choose a service, Pine uses a saved key first.
- **Added a TinyFish key earlier**: it keeps working, with nothing to set up again.

## Get a Parallel key

- Open [platform.parallel.ai](https://platform.parallel.ai), sign up or sign in, then create an API key and copy it.
- For prices, free allowances and limits, see [Parallel's website](https://parallel.ai).

## Get a TinyFish key

**Step 1: Sign up and sign in**

- Open [agent.tinyfish.ai](https://agent.tinyfish.ai).
- You can sign up with GitHub, Google, Microsoft, an X account, or email.
- If a cookie notice appears at the bottom of the page, choose according to your preference.

**Step 2: Skip the onboarding**

- A new account lands on a "Connect TinyFish" onboarding page that asks you to copy a "setup prompt" to some AI agent.
- **Pine doesn't need this step**; just click **Skip setup** at the top right.

> [!WARNING]
> The setup prompt on that onboarding page contains your full API key. Don't screenshot or share it.

**Step 3: View and copy the key**

- Click **API Keys** on the left (①). A new account gets a key automatically, hidden by default.
- Click the eye icon (②) to reveal it.
- Click **Copy** (③) to copy it.

![TinyFish API keys page](../../images/getting-started/tinyfish-api-key.webp)

## Set it up in Pine

**Step 1: Open the agent settings**

- Click the gear **Open Pine settings** at the top right of Pine, or press `Cmd/Ctrl + ,`.
- On the left, click **Tools** under **Agent** (①) and find the **Web search** row.

![The Web search row in Pine Settings](../../images/en/web-search-row.webp)

**Step 2: Choose the service and save**

- Click **Add key** before the switch (②); when a service is already in use, the button says **Change**.
- In the **Set up web search** dialog, choose **Parallel**, **TinyFish** or **Octavo by Aldine** under **Service**.
- For Parallel or TinyFish, paste the key under **API key**. Octavo needs no key, but you can choose it only while signed in to an Aldine Account.
- Click **Save**.

![The Set up web search dialog](../../images/en/web-search-dialog.webp)

After saving, the row's description ends with the service in use, such as *Using TinyFish.*, and the AI can search and read web pages. Try it: in a session, ask "Search for today's news about something and summarize it."

## Changing the service, and other notes

- **Changing the service or key**: go back to the same place and click **Change**. Each service keeps its own key, so to switch back to one you used before, leave the key empty and save.
- **After signing out of your Aldine Account**: if you chose Octavo, web search stops until you sign in again or choose another service here; Pine does not switch to a saved key by itself.
- **Keeping the agent off the web for a while**: turn off the **Web search** row's switch; it applies from your next message. The same group lets you switch off other tools too, such as shell commands and computer use.
- **TinyFish's allowance**: TinyFish states that Search and Fetch have a free allowance, with a requests-per-minute limit on the free tier. For exact allowances and prices, see the [TinyFish docs](https://docs.tinyfish.ai/search-api) and its pricing page.
- **Key safety**: don't share your API key. If your TinyFish key leaks, click **Regenerate key** on its API Keys page and enter the new key in Pine.
