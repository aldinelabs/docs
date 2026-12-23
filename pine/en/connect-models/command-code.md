---
title: "Command Code"
description: "Connect your own Command Code account to Pine by signing in from your browser or with an API key, and what your plan needs."
order: 2
---

# Command Code

If you subscribe to **Command Code**, you can use its models in Pine's conversations.

> [!NOTE]
> This uses your own Command Code account. It has nothing to do with your Aldine Account or Octavo plan, and Command Code counts and charges the usage. Your plan needs to include API access (Provider API); **the Go plan does not**. See Command Code's website for what each plan includes.

## Connect

1. Click the model control at the bottom right of the text box → **Browse all models…** → **Manage providers and models**.
2. Search for `command code` and click **Command Code** when it appears.
3. Select **Sign in with browser** (①) and click **Continue** (②).

   ![The Connect Command Code dialog](../../images/en/command-code.webp)

4. Click **Open browser** and finish signing in to Command Code there; Pine then connects by itself. If the browser is on another computer, you can paste the API key Command Code gives you into the same dialog instead.

If you already have an API key, select **API key** in step 3 and paste it. Pine doesn't read a key saved by Command Code's own tool, so connect here once.

Once connected, Command Code's models appear in the model list. Pick one and send any message to try it.

## If something goes wrong

When your plan or key doesn't allow a request, Pine tells you why:

- **Your plan has no API access**: change to a Command Code plan that includes Provider API, then try again.
- **Your plan doesn't include this model**: pick another model, or change your plan in Command Code.
- **The API key was not accepted**: check the key, then connect Command Code again.
- **The sign-in timed out**: go back to Pine, choose **Sign in with browser** again, and finish on the page that opens.
