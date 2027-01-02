---
title: "Orchestrator"
description: "One lasting conversation: tell it what you need, and it hands the work to a session in the right project, follows up and tells you what came of it."
order: 7
---

# Orchestrator

The **Orchestrator** is one lasting conversation. Tell it what you need and it starts a session in the right project to do the work, follows up, and comes back when the work is done, has failed or needs your call. It never does the work itself: it only hands work out and reports back.

> [!TIP]
> **More › Guides** in the sidebar has an illustrated **Orchestrator** guide on handing off work, the marks on dispatched sessions, approvals, and what it can and cannot do.

## Opening the Orchestrator

**Orchestrator** at the top of the sidebar opens its tab. It sits above every project: its row shows a small spinner while it works and a breathing amber dot while it waits for your approval or answer.

There is only one Orchestrator conversation. It is kept in **No Project** but listed nowhere: no session list, history or search shows it, and only its sidebar entry opens it. Messages from the sidebar, the quick composer and WeChat all go into the same conversation.

## Handing off work

Brief it in the composer the way you would brief a colleague. It picks a suitable project, starts a session there and hands the task over:

- Dispatched sessions show the Orchestrator's network icon (**From Orchestrator**) in the sidebar and on their tabs, and **Dispatched by the Orchestrator** at the top of the session takes you back to the Orchestrator.
- When a dispatched session finishes a turn, fails or is stopped, the Orchestrator tells you what came of it on its own: in WeChat for work asked in WeChat, otherwise in the conversation with a desktop notification. Dispatched sessions raise no completion sound or notification of their own.
- A dispatched session that needs approval still shows its own approval card and notification, and you decide there.
- When a dispatched session reports and there is nothing you need to know yet (other sessions of the same request are still running, say), the Orchestrator sends nothing and tells you the next time it writes. When you write to it, it always answers.
- You can also have it watch a session it did not dispatch: tell it, for example, "let me know when the session in Blog is done". From then on it hears each time that session finishes a turn, fails or is stopped, and tells you where you asked, on the computer or in WeChat. This lasts across restarts of Pine until you tell it to stop, and you can ask what it is watching. Runs of automations cannot be watched.

**Attachments**: you can attach files, folders, sessions, projects and images through the **+** menu, drag and drop or paste (there is no folder picker and no @ mentions). The Orchestrator does not open attachments itself: it sees each one's name, type and size and hands them to the session it dispatches.

**Model and approval mode**: the model and approval mode menus below the composer work as in any session and are kept with the conversation, but **YOLO** is not offered. That approval mode is also the most permissive one its dispatched sessions may use. **Auto Approve** is recommended.

**Memory**: the Orchestrator takes notes like any session in **No Project** (what you call a project, for example). Open the Memory manager from its tab and look under **This project**.

## A conversation that reads like a chat

- The Orchestrator's replies sit in grey bubbles on the left and your messages on the right. Replies sent one after another join into one bubble shape.
- While it thinks, uses tools or dispatches, a **Typing…** bubble at the end of the conversation shows its current step; each reply appears whole once written rather than word by word. Its thinking, tool calls and dispatches are not spelled out in the conversation.
- Each of your messages shows **From desktop** or **From WeChat**.

**No clearing needed**: when you come back after some hours or the conversation has grown long, the Orchestrator starts its next turn with only the latest messages in mind and looks up earlier ones when they come up. Nothing is deleted and no compaction marker appears.

**Clear conversation**: to start over, choose **Clear conversation** from the tab's **More actions** or the sidebar entry's right-click menu. Once you confirm, the messages are cleared and your next message starts a new conversation. Sessions it dispatched stay as ordinary sessions that no longer report here, and its notes in Memory are kept. The same menu has **Export**, but no Rename.

## What else it can do

On request, the Orchestrator can also:

- list automations, turn one off or run one now (only when its approval mode is at least **Autonomous Work**, and from WeChat also within WeChat's limit)
- list projects, create a project in a folder you name, and rename projects
- read settings
- list what is waiting for your approval
- send a file a session made to your WeChat (needs **Allow sending files to WeChat**, see [WeChat remote](wechat.md))

It asks first on an **Approval required** card, which only you can answer, before it messages, stops or renames a session it did not dispatch, before it runs an automation now, and before it sends WeChat a file from a session it did not dispatch.

It cannot turn automations on, create or edit them, delete projects, change settings or answer approvals for you. For those it tells you where to go (for example **More › Automations**).

## Reaching it from elsewhere

- **Quick composer**: the quick composer's project picker offers **Orchestrator** ("Hands the work to the right project"); the message goes to it with its attachments and captured context. See [Settings reference](settings.md).
- **WeChat**: under **WeChat remote**, set **Plain messages go to** to **Orchestrator** and just say what you need in WeChat. See [WeChat remote](wechat.md).
- **Automations**: with an automation's **Tell the Orchestrator** switch on, its run results reach the Orchestrator. See [Automations, Skills and MCP](automations.md).
