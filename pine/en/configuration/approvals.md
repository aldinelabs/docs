---
title: "Approvals and automatic review"
description: "The four approval modes, the automatic approval path, what an approval card shows, and which actions always ask you."
order: 2
---

# Approvals and automatic review

## Approval modes

Each session has an approval mode at the bottom of the composer that decides whether the agent asks you before risky actions. The mode is saved with the conversation and shared between the desktop app and remote devices.

| Mode | Who decides |
| --- | --- |
| **Let Me Review** | Every risky action shows an approval card for you to decide |
| **Auto Approve** | The approval model reviews first; you get a card only when it is unsure or thinks you should confirm |
| **Autonomous Work** | The approval model reviews and tries not to stop for you, except for the actions listed below |
| **YOLO** | No permission constraints and no approval cards, without exception; asks you to confirm the first time you enable it |

For everyday work, **Auto Approve** is the one to pick: the approval model handles most calls for you and stops only when a decision is really yours. The first item of the approval mode menu, **How approval modes work**, opens an illustrated guide to when each mode asks you.

![The approval mode menu, below the text box at the left](../../images/en/approval-menu.webp)

You can also point at the approval mode control and scroll up or down to switch; see [Working with sessions](sessions.md#wheels-for-the-model-and-approval-mode).

**Confirming YOLO**: the first time you choose it in the menu after starting Pine, a dialog asks first, and it takes effect once you click **Enable**; Pine then doesn't ask again until it is restarted. With **Don't show again** ticked, it never asks again. Picking it on the wheel turns it on at once, and a red hint above the text box explains the risk; **Got it** hides the hint, and switching to another mode turns YOLO off.

A session or sub-session the agent starts runs in the same approval mode as the session that started it, or a stricter one, never a looser one. Sessions the [Orchestrator](orchestrator.md) dispatches are likewise never looser than the Orchestrator's own approval mode, and approvals the Orchestrator needs use the usual approval card, which only you can answer.

> [!WARNING]
> In **YOLO**, Pine asks you for nothing: adding an MCP server, creating an automation that runs on its own or deleting a session happens without a card. The agent can still ask you questions of its own.

## Automatic approval path

In **Auto Approve** and **Autonomous Work**, choose who reviews in **Pine Settings › Agent › Automatic approval path**:

- **Model review**: every review goes to the approval model set in **Models**.
- **Decision model** (Beta): the **Decisions screening model** screens first. Calls it allows proceed directly, and calls that need you open a card; denied calls, or calls the screening could not handle, go to the approval model for the final decision and rationale. The screening model comes from Octavo (once you are signed in to an Aldine Account) or OpenRouter; while the service of the chosen model is not connected, model review is used.

While you are signed in to an Aldine Account, **Decision model** is the default, with Octavo's decision model for the screening; otherwise it is **Model review**. A path you chose yourself is not replaced. If your approval model comes from another provider, Pine also asks before it switches to the decision model.

When web pages, files or tool output contain instructions aimed at the agent, automatic review does not let a high-risk call through on its own, such as sending data to an address you never named; it asks you instead, and denies the call in Autonomous Work.

A command that deletes, overwrites, moves or sends something is denied outright when its real target differs from the agent's description (a path split by a space, or a variable that is unset or empty, say): the approval model neither lets it through nor hands it to you, and its reason names the mismatch so the agent can fix the command. The approval model also sees where a command runs: the OS, the shell, whether it is sandboxed and the working directory.

Every automatic review is recorded. Open a tool call in the conversation, and **Review history** lists each screening or model review with the model actually used, its outcome and its reason. Outcomes are shown in bold with their own icon and color: green "Allowed", amber "Denied", blue "User confirmation required", grey "Sent for model review" and red "Review failed". The records remain when you reopen the conversation. With Guide buttons on, a call blocked by the approval model or the sandbox offers **Why was this blocked?**, which opens the guide step that explains it.

## Approval cards

When you need to decide, an **Approval required** card takes the composer's place:

![An Approval required card](../../images/en/approval-card.webp)

- **Approve**, **Reject**, or **Reject with guidance**: type what you want instead; Enter sends, `Shift + Enter` adds a line, and `Esc` returns to the buttons.
- When automatic review hands a call to you, the card starts with one sentence on what the operation does and a short **Risks** list, worded for your **User profile › Technical background**. The **Explained by the approval model** label reminds you that what actually runs is the original parameters.
- **Technical details** (collapsed) holds why Pine asked, the agent's description, the original parameters and the reviewer's notes.
- On the Decision model path, Pine waits up to about 10 seconds for the plain-language account before showing the card; if it is not ready in time, the card appears with Technical details open and the account fills in when it arrives.
- When enabling a new tool would make the provider reprocess a very long context at full price, the card offers **Activate now**, compressing first and then continuing, or stopping the run.

With **Notify for approvals and questions** on, approvals raise a system notification while Pine is in the background, and you can approve or deny right from it.

## Actions that always ask you

These actions show a card in every approval mode except YOLO, and the approval model never decides them for you:

- **Adding or changing an MCP server**: adding, changing, renaming or turning on an MCP server. The card names the server, the command it runs on this computer with your permissions outside Pine's sandbox (or the address it connects to), where it applies (**All projects** or this project only), and the names of the credentials it receives (values hidden).
- **Automations**: creating, changing, turning on or deleting an automation.
- **Moving a session**: moving the current session into another project.
- **Live context**: starting to transcribe into the conversation.
- **Deleting a session**: a session open in a tab stops and its tab closes. Deleting a session also deletes its sub-sessions, and the confirmation says how many.
- **Changing a project**: creating, renaming, adding or removing folders, changing the working folder, setting the icon and accent color, or deleting it. The card's details list what will change.

In **Let Me Review**, organizing session folders and starting new sessions also ask first.

When the agent reads an unrelated session, messages another session or stops another session's current turn, each one is reviewed: a card in Let Me Review, the approval model in Auto Approve and Autonomous Work, and no review in YOLO. Stopping its own sub-sessions needs no approval.

## Opening folders outside the project

When a task needs to keep reading or writing in a folder outside the project, the agent can ask for it once instead of asking at every step. In Let Me Review and Auto Approve this shows a card that only you can answer; the approval model never decides it for you:

- The card gives the reason and the full path of each folder. Clear the checkbox of a folder you don't want to open, or change one requested for reading and writing to read only.
- **Allow in this conversation** opens them for this conversation only. The agent then works there as in the project itself, so Let Me Review still asks before it writes a file or runs a command.
- **Add to project** also makes them folders of the project once the reply ends. Conversations outside a project don't have this button.

The open folders show above the text box, and **×** takes one back at once. They stay open when you reopen the conversation or restart Pine, but don't carry over to a copy of the conversation or to another device.

The agent doesn't ask again in the same conversation for a folder you refused or took back. Whole disks, your whole home folder, places that hold keys or sign-ins, and Pine's own data can't be requested.

Autonomous Work and automations don't show this card: the approval model goes on reviewing each call. In YOLO every folder is accessible already.

While Pine is in the background, a system notification lets you know, and on macOS the Dock icon bounces once. The notification has no approve button, so you read the card in Pine before deciding.

## Computer Use

The first time the agent controls a desktop app or browser tab, it asks for control **for the current task**: one card in Let Me Review, and an automatic review in Auto Approve and Autonomous Work. Once granted, ordinary clicks, typing, scrolling, app switching and navigation continue without per-action reviews. The grant ends when the run finishes, you click **Stop response**, or the approval mode changes, and it is not restored when you reopen the session. OS permission requests and browser extension installation are approved separately. Each time the agent attaches files from this computer to a web page, a card lists the files, even after the task's control was approved (except in YOLO).

The browser tabs Pine opens sit in a Pine tab group and close when the session ends. The agent can hand you a tab worth keeping, which moves it out of the group and leaves it open.

Computer Use is available only while **Computer use** is on in **Pine Settings › Agent › Tools** (on by default).

> [!WARNING]
> While the grant is active, consequential actions such as payments, sending, publishing, irreversible deletion, security changes or sharing sensitive information with a new recipient rely on the agent choosing to ask you first, not on a separate check of each click. For that kind of work, stay in **Let Me Review**.
