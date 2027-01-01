---
title: "Plans and usage"
description: "Octavo's Free, Plus, Pro and Max plans: which to choose, how to subscribe and change, how usage is counted and where to see it, and Usage Credits."
order: 1
---

# Plans and usage

This page covers Octavo's plans, the weekly allowance and Usage Credits. If you haven't signed in yet, start with [Get started with Octavo](index.md).

## Plans

Octavo has four plans, **Free**, **Plus**, **Pro** and **Max**. Every plan includes Octavo's models and web search in Pine; they differ in how much you can use, how much can run at the same time, and the Fast model, which is on **Pro** and above:

| Plan | Weekly usage | Sub-sessions at the same time | Fast model |
| --- | --- | --- | --- |
| **Free** | Basic usage | 1 | Not included |
| **Plus** | 10x the usage of Free | 3 | Not included |
| **Pro** | 20x the usage of Free | 8 | Included |
| **Max** | 40x the usage of Free | 16 | Included |

In Pine 0.52.1 and later, a model your plan does not have stays in the model lists, with a lock and the plan it needs, and choosing it opens that plan under **Pine Settings → Octavo**.

<div data-flag="api-keys">

Paid plans also work [in other agents](agents.md).

</div>

> [!NOTE]
> What each plan includes, its price and its limits come from Octavo and can change; what Pine shows is current. The currency and any tax depend on your country and are shown before you pay.

To try things out, use Free. If you work with Pine every week, choose Plus. If you often have Pine do several things at once, or give it very long tasks, choose Pro or Max. When in doubt, start with Plus; you can upgrade at any time.

## Subscribe and change your plan

Paid plans renew every month and can be cancelled at any time. Change your plan under **Pine Settings → Octavo → Plan** (shown for Plus and Pro; any two paid plans work the same way):

![Octavo's plans in Pine Settings](../../images/en/octavo-plans.webp)

- **Subscribe**: on Free, click **Choose Plus** or **Choose Pro** and pay on the page that opens in your browser. You can also subscribe on the website's [Octavo page](https://aldinelabs.com/en/octavo/), signed in with the same Aldine Account.
- **Upgrade**: on Plus, click **Upgrade to Pro**. Pine shows the exact amount first; **Pay** charges the difference for the rest of the month to your saved payment method, and Pro starts within about a minute.
- **Switch to a smaller plan**: on Pro, click **Switch to Plus**. Nothing is charged now, and you keep Pro until the next renewal. If you change your mind, click **Stay on Pro**.
- **Cancel, or replace the payment method**: click **Manage subscription** and use the page that opens in your browser. After you cancel, the paid plan lasts until the end of the period you paid for, and your plan is Free after that.
- **Resume**: if you cancelled but the plan hasn't ended yet, click **Resume subscription**. Nothing is charged now, and the plan renews again from the date it would have ended.

## Usage

The **Weekly allowance** is shared by conversations, images, web searches and so on, and is shown only as a percentage. It resets every week, and what is left over is not carried on. Paid plans divide each month into four equal weeks, so there are 7 to 8 days between resets. After an upgrade, this week's allowance grows for the days left and still resets on the same day.

You can see your usage in these places:

- **The foot of the left sidebar**: your picture, name, plan and a usage ring. Point at it for the share used, the usage **Projected by now**, the time of the **Next reset** and any credits left. Clicking it opens **Pine Settings → Octavo**. Once the plan is used up and you have credits left, the plan name and the ring give way to a credits icon and the number of credits.
- **Pine Settings → Octavo**: below the bar, badges also mark what the usage went to, such as conversations, images and web search. These percentages split up what was used, so together they make 100%. **Refresh** fetches the figures again.
- **Usage**: under **More → Usage** in the sidebar, switch to **Octavo** to see day by day which models your account used on every computer; see [Usage](../configuration/usage.md).

![The weekly allowance, shown when you point at the account at the foot of the left sidebar](../../images/en/octavo-usage-hover.webp)

![The account, plan and weekly allowance under Pine Settings → Octavo](../../images/en/octavo-usage.webp)

The thin line on the bar marks how much even use would have come to by now: a bar that goes past it is ahead of that pace. When you are using the allowance up too fast, or it is nearly or fully used up, a note appears at the end of the conversation. You can upgrade or buy credits from there, or click **Got it** to put it away. It doesn't appear while you have credits left.

While a conversation uses an Octavo model, the cost shown beside the text box already counts towards your plan or credits and is not charged on top.

## Usage Credits

**Usage Credits** let you go on once the weekly allowance is used up:

- You buy them once, as often as you like, on Free as well; they are not a subscription. Click **Buy** under **Pine Settings → Octavo → Usage Credits** and pay in your browser. The credits show up shortly after the payment.
- They are used automatically after the weekly allowance runs out, with nothing to switch on. Once the allowance resets, it is used first again.
- Each purchase is valid for a year from the payment, and the credits that expire first are used first. Below **Credits left**, Pine shows how many expire next and when.

![Octavo's Usage Credits in Pine Settings](../../images/en/octavo-credits.webp)

## How the agent works with your plan

In a conversation on one of your Aldine Account's Octavo models, the agent knows your plan and the share of the allowance left, and plans its work with that, such as whether to run several sub-sessions at once.

- When as many sub-sessions are running as your plan allows, the others wait in line, showing **This sub-session is waiting for its turn.**, and start by themselves. You don't need to do anything.
- When as many requests are running as your plan allows, a reply waits in the same way and then continues by itself.
- When you name no model, sub-sessions use the conversation's own model on Pro and Max, and Octavo's default model on Free and Plus.

Conversations on other services' models have none of these limits.
