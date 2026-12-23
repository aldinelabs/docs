---
title: "Connect Octavo"
description: "Sign in to an Aldine Account to use Octavo's models and web search, and learn about plans, usage, Usage Credits and common problems."
order: 2
---

# Connect Octavo

**Octavo** is the official service that adds to Pine, with chat models, image models and web search. You use it by signing in to an **Aldine Account**; there is no key to get or enter.

> [!NOTE]
> Creating a new account needs an invitation code for now. Octavo with an account requires Pine 0.40.0 or later. Pine works without signing in too: you can [connect another model provider](deepseek.md) with your own key, or use both side by side.

## Sign in to your Aldine Account

**Step 1: Have an account ready**

- If you don't have one, open [account.aldine.cn/sign-up](https://account.aldine.cn/sign-up), enter your invitation code, and follow the page to sign up.
- If you already have one, go straight to the next step.

**Step 2: Sign in from Pine**

- Click **Not signed in** at the foot of the left sidebar, then **Sign in** under **Sign in to Aldine Account?**.
- Or click the gear in the title bar, open **Pine Settings → Octavo**, and click **Sign in**.
- Pine opens your browser. Finish signing in there, and return to Pine once it says **You are signed in**.

**Step 3: Choose whether to use the optimized setup**

After you sign in, Pine asks **Use Octavo's optimized setup?** and lists the models it would use:

- **Use setup**: picks the models for conversations, title generation, approval, prompt optimization, live translation, image generation and Decisions screening at once, in place of the ones you have now. It applies to the open conversation and new ones. You can change each model later in **Pine Settings → Models**.
- **Not now**: changes nothing. To use the setup later, click **Use setup** under **Pine Settings → Octavo → Available models**.

**Step 4: Send a message**

- Go back to a session, click the model control at the bottom of the input box, pick one of Octavo's models, and send any message. If you get an answer, you're all set.

> [!TIP]
> When you use Pine in a browser or through Remote control, signing in, signing out, changing the plan and buying Usage Credits are done on the computer that runs Pine. Pine [running on a server](../advanced/server.md) can't sign in to an Aldine Account.

## Choose a model

Once you are signed in, Octavo's models come first in every model list, inside a border. Some carry a badge:

- **Default**: Octavo's recommendation for everyday work.
- **Light**: lighter and quicker, for simple tasks.
- **Flagship**: more capable, for complex tasks.

Under **Manage providers and models**, it is listed as **Octavo (Aldine Account)**.

**Pine Settings → Octavo → Available models** lists every model you can use, by kind. When models are added or removed, the list updates by itself: Pine checks again when it starts and when you open a model list or Settings. Some models are only for work such as titles and approvals and don't appear in a conversation's Model menu. If a model's provider keeps content for a time, a note below the model says so.

Web search can use Octavo as well; see [Web search and fetching](web-search.md). For image and Decisions models, see [Image and video generation, and automatic approval](media-generation.md).

## Plans

Octavo has four plans, **Free**, **Plus**, **Pro** and **Max**. Compare and change them under **Pine Settings → Octavo → Plan**:

| Plan | Weekly usage | Sub-sessions at the same time |
| --- | --- | --- |
| **Free** | Basic usage | 1 |
| **Plus** | 10x the usage of Free | 3 |
| **Pro** | 20x the usage of Free | 8 |
| **Max** | 40x the usage of Free | 16 |

> [!NOTE]
> What each plan includes, its price and its limits come from Octavo and can change; what Pine shows is current. The currency and any tax depend on your country and are shown before you pay.

Paid plans renew every month and can be cancelled at any time. To change your plan (shown for Plus and Pro; any two paid plans work the same way):

- **Subscribe**: on Free, click **Choose Plus** or **Choose Pro** and pay on the page that opens in your browser.
- **Upgrade**: on Plus, click **Upgrade to Pro**. Pine shows the exact amount first; **Pay** charges the difference for the rest of the month to your saved payment method, and Pro starts within about a minute.
- **Switch to a smaller plan**: on Pro, click **Switch to Plus**. Nothing is charged now, and you keep Pro until the next renewal. If you change your mind, click **Stay on Pro**.
- **Cancel, or replace the payment method**: click **Manage subscription** and use the page that opens in your browser. After you cancel, the paid plan lasts until the end of the period you paid for, and your plan is Free after that.
- **Resume**: if you cancelled but the plan hasn't ended yet, click **Resume subscription**. Nothing is charged now, and the plan renews again from the date it would have ended.

## Usage

The **Weekly allowance** is shared by conversations, images, web searches and so on, and is shown only as a percentage. It resets every week, and what is left over is not carried on. Paid plans divide each month into four equal weeks, so there are 7 to 8 days between resets. After an upgrade, this week's allowance grows for the days left and still resets on the same day.

You can see your usage in these places:

- **The foot of the left sidebar**: your picture, name, plan and a usage ring. Point at it for the share used, the usage **Projected by now**, the time of the **Next reset** and any credits left. Clicking it opens **Pine Settings → Octavo**.
- **Pine Settings → Octavo**: below the bar, badges also mark what the usage went to, such as conversations, images and web search. These percentages split up what was used, so together they make 100%. **Refresh** fetches the figures again.
- **In a conversation**: while a conversation uses an Octavo model, click **Context usage** at the bottom of the input box. **Octavo usage** in the popover shows the share used, when it resets and any credits left. The conversation's cost already counts towards your plan or credits and is not charged on top.

The thin line on the bar marks how much even use would have come to by now: a bar that goes past it is ahead of that pace. When you are using the allowance up too fast, or it is nearly or fully used up, a note appears at the end of the conversation. You can upgrade or buy credits from there, or click **Got it** to put it away. It doesn't appear while you have credits left.

## Usage Credits

**Usage Credits** let you go on once the weekly allowance is used up:

- You buy them once, as often as you like, on Free as well; they are not a subscription. Click **Buy** under **Pine Settings → Octavo → Usage Credits** and pay in your browser. The credits show up shortly after the payment.
- They are used automatically after the weekly allowance runs out, with nothing to switch on. Once the allowance resets, it is used first again.
- Each purchase is valid for a year from the payment, and the credits that expire first are used first. Below **Credits left**, Pine shows how many expire next and when.

## How the agent works with your plan

In a conversation on one of your Aldine Account's Octavo models, the agent knows your plan and the share of the allowance left, and plans its work with that, such as whether to run several sub-sessions at once.

- When as many sub-sessions are running as your plan allows, the others wait in line, showing **This sub-session is waiting for its turn.**, and start by themselves. You don't need to do anything.
- When as many requests are running as your plan allows, a reply waits in the same way and then continues by itself.
- When you name no model, sub-sessions use the conversation's own model on Pro and Max, and Octavo's default model on Free and Plus.

Conversations on other services' models have none of these limits.

## Manage your account and sign out

Under **Pine Settings → Octavo → Aldine Account**:

- **Manage account**: opens the account page in your browser, where you can change your picture and more.
- **Sign out**: your account's Octavo models and web search through Octavo are no longer available. Your sessions and other model providers are not affected, and you can sign in again at any time.

## Octavo keys you saved earlier

Pine no longer offers to add an Octavo key. A key you saved earlier keeps working, and its models are listed under **Octavo by Aldine**. **Pine Settings → Octavo** then has a **Key** part below the account:

- **Usage** shows how much of its limit the key has used, what remains, when it next resets, and any limits per time window or per model. It is counted separately from your account's plan.
- **Replace key**: enter a new key to use instead of the current one.
- **Disconnect Octavo**: deletes the saved key. This part then goes away and you can't add a key again; sign in to an Aldine Account to use Octavo after that.

> [!WARNING]
> Anyone who has your key can use up its limit. Don't send it to anyone, don't paste it into chats or screenshots, and don't commit it to a code repository.

## If something goes wrong

- **"The sign-in was not finished in time. Try again."**: go back to Pine, click **Sign in** again, and finish on the page that opens in your browser.
- **"The sign-in has ended. Sign in again."**: sign in again in **Pine Settings → Octavo**.
- **"Aldine Account or Octavo could not be reached."**: check your network and try again. If you need a proxy, see **Use a proxy** in the [Settings reference](../configuration/settings.md).
- **"Free is not open to new accounts right now."**: start with a paid plan or Usage Credits, or connect another model provider for now.
- **"Your Octavo allowance is used up."**: wait for the next reset, buy Usage Credits or upgrade; you can also switch to another provider's model for now.
- **"The payment was declined, and your plan has not changed."**: replace the payment method in **Manage subscription**, then try again.
- **"No models yet."**: click **Refresh now** under **Pine Settings → Models → Model catalogs**, then check again.
- **"Octavo no longer accepts this key."**: the key you saved earlier is no longer valid. Click **Replace key** and enter a valid one, or sign in to an Aldine Account instead.
