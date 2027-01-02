---
title: "Working with sessions"
description: "Steering and stopping, dictation, prompt optimization and reply suggestions, quotes and follow-ups, attachments, interactive answers, tables, context and cost, wheels for the model and approval mode, memory, sub-sessions, and letting the agent organize sessions and projects."
order: 3
---

# Working with sessions

> [!TIP]
> Prefer pictures? **More › Guides** in the left sidebar lists every illustrated guide by topic. The first time you meet a feature such as an approval card, a sub-session, memory or stopping, a one-time tip appears beside it: **Show me** opens the matching guide, and **Got it** dismisses it.

## Working alongside a running agent

- **Steer response**: while the agent works, type a new message and press Enter (or click Steer response); the agent reads it at its next step without stopping the task. Staged messages sit above the composer, each with **Withdraw** and **Send now** below it. To send all waiting messages right away, in order, press Enter in the empty text box.
- **Stop response**: stops the turn at any time. Changes made so far are kept, and tool calls that had not finished are marked **Stopped**; just say what's next.
- **Edit message**: editing one of your messages resends it from that point.
- **Delete message**: point at one of your messages and click the Delete button at the far left, then click again once it reads **Confirm delete**. The message goes, together with the agent's work and replies up to your next message, from the conversation, its saved file and what the agent knows; it cannot be undone. Move the pointer away or press `Esc` to cancel. Files the agent already changed and the conversation's cost stay as they are, and a summary from an earlier compaction may still mention what was deleted. You can't delete while a reply is running, and side chats have no Delete button.
- **Todos**: when the agent keeps a task list, a progress card sits above the composer and opens **All todos** with a dependency graph. Once every task is completed, the card disappears when the turn ends, and it doesn't come back when you reopen the session.
- **Retry**: when a response ends on a model or provider error, a **Retry** button below the error repeats the failed request and continues from there: it adds no message, and tool calls that already finished do not run again. It uses the model and approval mode now chosen in the composer, so you can switch models first.
- **Background processes**: long-running processes the agent starts appear in a card and in the workbench, with their command and output, and can be stopped while running.
- **Waiting note**: when about 5 seconds pass after sending without any reply, reasoning or tool call, a note says Pine is still waiting for the model provider; if it stays for tens of seconds, check your network and the provider's status.

## The composer

- **Sending**: Enter sends and scrolls the conversation to your message; `Alt + Enter` sends without moving the conversation, so you can keep reading earlier messages. `Shift + Enter` adds a line.
- **Dictate** (macOS 26 or later): click the microphone button in the composer or press `⌘ + D`, and what you say is transcribed on this Mac and appears at the cursor as you speak; grey words may still change. Click the button again, or press `⌘ + D` or `Esc`, to stop and keep the text; press Enter to send once the last words are written. It also stops after a minute without speech. While it listens, the button opens leftwards into a red pill with a waveform that follows your voice, the time so far and a stop square. Neither the audio nor a transcript is saved.
  - **Hold to talk**: keep the button pressed and Pine listens until you let go, then keeps the text. Slide left to **Cancel** while holding to discard what you said and put back what the text box held before.
  - The microphone takes the place of the send button, so press Enter to send.
  - It uses Pine's interface language and is not available in Russian. The first time, macOS asks for microphone access and may download a speech model.
  - On Windows, Linux, earlier macOS versions, in a browser and on a phone there is no dictation, and the send button stays.
- **Optimize prompt**: after typing a request, click **Optimize prompt** or press `Mod + Enter`, and Pine rewrites it into a clearer, more specific prompt; details only you know are left as `[[…]]` blanks, and the first one is selected. The rewrite takes into account the project, the start and the latest turns of the conversation, attachments and quoted passages. Press `Esc` to cancel while it works; afterwards, **Undo optimization** or `Mod + Z` brings back your text. It also works while the agent is running, turning your steering message into a short, direct correction. The model it uses is chosen under **Pine Settings › Models › Prompt optimization model**.
- **Reply suggestions**: when the agent finishes answering, one suggested next message fades into the composer, or nothing when a suggestion would not help. Press `Tab` or `→` to use it; on a phone or tablet, tap the arrow button beside it (**Use suggestion**). Typing anything sets it aside, and emptying the composer brings it back; an unused suggestion stays with the conversation and is still there when you reopen it. Turn suggestions off in **Pine Settings › Agent › Behavior**. By default they follow the way you write; see **Match my prompt style** in [Settings](settings.md).
- **Scroll to bottom**: scrolled well up in a conversation, this button appears at the bottom right; click it to jump to the latest content and keep following the reply.

## Slash commands

Type `/` at the start of the text box for a list of commands; keep typing to narrow it, and press Enter to run one. They work on a phone too. A command you cannot use right now is grayed out with the reason, and the other names shown in gray, such as `/btw`, do the same as the command itself.

Most commands take what you type after a space:

| Command | What it does | What can follow |
| --- | --- | --- |
| `/compact` | Compacts the context now | What the summary should focus on |
| `/side`, `/btw` | Opens a side chat | A question, asked right away |
| `/rename` | Renames the session | The new name |
| `/stop`, `/export` | Stops the response, exports the session | |
| `/model`, `/effort`, `/mode` | Switches the model, reasoning effort or approval mode | The option to switch to |
| `/attach` | Adds an attachment | The kind of attachment |
| `/new` | Starts a session | Its first message, sent right away |
| `/search` | Searches sessions | What to look for |
| `/orchestrator` | Opens the Orchestrator | A message for it, sent right away |
| `/skills`, `/mcp`, `/memory`, `/automations` | Opens the manager | The item to open |
| `/usage`, `/help`, `/settings` | Opens Usage, Guides or Settings | A time range, a guide or a section |

## Quotes, follow-ups and side chats

Selecting text in the conversation shows two buttons:

- **Quote**: attaches the passage to your next message.
- **Follow up**: opens a side chat about that passage in the workbench. Follow-ups are saved with the session, the passage is highlighted, and clicking the highlight reopens it.

A **Side chat** is a read-only conversation about the current session: it can read files and search the web but cannot change anything, so you can ask questions without disturbing the main task. A side chat about the whole conversation, opened from the workbench's panel switcher or **Add card**, is marked **Not saved** and is discarded when closed.

The **Conversation outline** is the column of short bars at the right edge of a conversation, shown once you have sent at least three messages. Hover it to list every turn with your message, the icons of the tools used and the start of the reply; click one to jump there.

## Attachments

**Add attachment** in the composer adds files, folders, a **Conversation** or a **Project**; you can also drop files and paste images and long text.

- **Attaching a conversation**: drag a session from the left sidebar into the composer, or choose Conversation in the attachment menu. The agent reads that conversation without asking for approval. Once sent, clicking the chip opens it.
- **Adding a project**: choose **Project** in the menu, then another project. Once the message is sent, the agent can work in that project's folders as well as the current one's for the rest of the conversation, with the access set in that project, so read-only folders stay read-only. The conversation stays in its own project, with that project's memory and Skills. Deleting the message that added the project takes the access away.
- **Sending from a file preview**: **Send to tab…** and **Send selection to tab…** in a file preview attach the whole file or the selection to a session; preview comments can also go to a session in one step. See [Workbench and file previews](workbench.md).
- In a new session with no project, typing `@` chooses the project; in any new session, `Mod + .` opens the project menu.

### Audio and video

With Kimi K3.2 Flash from Octavo, the agent can watch an attached video (MP4, MOV, WebM) directly. The whole file is sent, up to 14 MB and 500 seconds, and the videos of one conversation share those 500 seconds. For a longer or larger video, the agent makes a shorter or smaller copy first.

With GPT-6.3 Astra, the agent can listen to attached audio and watch attached video itself. This needs the model through an OpenAI API key or the ChatGPT sign-in (OpenAI Codex); with the same model on OpenRouter or another service, or with any other model, the agent works from the file's name and any transcript. With GPT-6.3 Astra:

- **Audio** (WAV, MP3, M4A, OGG): sent whole, up to 20 minutes. With an OpenAI API key the file is uploaded to OpenAI, up to 100 MiB; with the ChatGPT sign-in the audio is sent with the request, up to 36 MiB.
- **Video** (MP4, M4V, MOV, WebM; desktop app only): on your computer, Pine takes frames spread evenly over the video (at most one per second and 32 at a time) and sends them to the model with up to 20 minutes of the soundtrack; the video file itself is not sent. A video file can be up to 512 MiB. In a longer video the frames are further apart, so to have it look closely at one part, tell it roughly when that part is and it looks at just that stretch.

While the agent listens or watches, its step in the conversation names the file and, for a video, the part it watched (unless it was the whole video) and how many frames it took. Click a finished step to preview the file in the workbench. **Stop response** ends the reading at once.

GPT-6.3 Astra's context window depends on the service: 272k with an OpenAI API key or the ChatGPT sign-in, and 1,050,000 on OpenRouter.

## Transcript style

**Transcript style** in **Pine Settings › Appearance**, under **Reading**, sets how the agent's work before an answer is shown:

- **Standard** (the default): each turn's thinking, tool calls and in-between text fold into one summary. While the agent works it has two lines: the latest step, and the latest text the agent wrote; a failed step shows a red **Failed** badge. When the agent calls several tools at once, each call has its own line with its own state, and clicking one shows its details; the lines fold away when the agent moves on. When the turn is done it becomes one line with the icons of the tools used and a summary, such as how many files were read and commands run (or only the number of steps when that does not fit on one line). Click the first line to open every step (on a phone they slide up from the bottom of the screen; swipe down to close them), then click a tool call for its details or a thinking line for the full reasoning. You can open it while the agent works, too: the list follows each new step, its last row shows what is happening now, and thinking in progress streams into a small scrolling panel. Scroll up to stop following, and back to the bottom to resume. When the agent only thought and used no tool, opening the summary shows the whole reasoning with its paragraphs.
- **Verbose**: thinking, tool calls and in-between text show one by one, in order, as they happen.

Interim answers, errors and sub-session markers show directly in the conversation in both styles. The Orchestrator's conversation is not affected.

## What answers can contain

- **Interactive answers**: replies can include checklists, tables, charts, calculators, forms, date pickers, countdown timers, timelines, formulas, code with a copy button, accordions, carousels, numbered steps, flashcards and more, and the agent also uses images to show screenshots and generated results. Turn this off in **Pine Settings › Agent › Behavior**.
- **Tables**: click a column header in any table to sort by that column: ascending, descending, then the original order. A table with more than 10 rows keeps a fixed height and scrolls inside, with its header always in view:
  - Filter the rows with **Search rows** above it; the number of matching rows shows beside it.
  - Click **Export** to save it as **CSV (.csv)**, **Excel (.xlsx)** or **Image (.jpg)**, with the rows as you have filtered and sorted them. If a table is too large for one image, export it as CSV or Excel.
- **The approach first**: unless it can answer right away, the agent aims to open with a short note on how it will go about your request, so you can correct it early: for a task, its rough plan and the limits and principles it will follow; for a question, how it will look into it.
- **Interim answers**: for a question that needs research first, the agent may give a preliminary answer. Along the way it also reports key steps, such as an initial conclusion, the cause of a problem, a finished part or a finding that changes direction, and keeps working. Interim answers can be selected, quoted, searched and exported like any reply. Turn them off in the same place.
- **Question cards**: when the agent needs more from you, a questionnaire card takes the composer's place; move between questions with **Previous** and **Next**, or write a free-text answer and **Submit**.
- **Tool call details**: click a tool call in the conversation (in the Standard style, open the summary first) to see its status, approval, parameters and result. Parameters, and results that are themselves JSON, show as indented, syntax-highlighted JSON with long lines wrapped; plain text and Markdown results show as usual. A call the approval model or the sandbox blocked offers **Why was this blocked?**, which opens a guide explaining the reason.
- **Links**: a link in a reply that points to a file path opens that file in the workbench's preview on the right; if the file is outside the project's folders, Pine says it couldn't open it. A web link first asks **Open external link?** and then opens in your browser.

## Context and cost

**Context usage** at the bottom of the composer shows how much of the context window is in use and, for priced models, what the conversation has cost so far (such as `10%  ¥0.63`), in the currency chosen in **General**; to hide the cost here, turn off **Show cost** in **General**. Click it:

![The Context usage popover](../../images/en/context-popover.webp)

- The **Context usage** part shows the share in use on a round dial, which turns red from 80% or when the session cost limit is reached, with the tokens used, the context window, the cache hit rate and the **Response speed** below it. **Compact context now** compacts by hand. The automatic compaction strategy is set in the [Settings reference](settings.md).
- **Response speed** is an estimate for the last response (such as `≈ 82 tok/s`). It leaves out the wait before the response starts and any reasoning the provider hides or only summarizes. The row is not shown when the response was too short, stopped or failed, when the provider reports no usable token count, or after restarting Pine until the next response.
- The **Conversation cost** part shows this conversation's cost and a **Session cost limit** switch and amount. Reaching the limit stops the run and blocks new messages until you raise or clear it; **Learn why** in the notice opens a guide on cost. You can set it before a session starts.
- With a DeepSeek model, an amber **Peak** badge appears beside the cost while DeepSeek charges double (there is no peak price through Octavo); see [DeepSeek](../connect-models/deepseek.md).
- An amber warning icon at the end of the Context usage button means the next message may be slower and use more, because the model has to process the whole conversation again. It can appear after a conversation with an Octavo model has been idle for a while, or after you switch the model or reasoning effort in a long conversation. Click it to see **Cache expired** and the reason; the icon goes once you send a message.
- With an Octavo model, this cost already counts towards your plan or credits and is not charged on top. To see how much of your plan is used, look at the foot of the left sidebar or **Pine Settings → Octavo**; see [Plans and usage](../octavo/plans.md). For totals over time, see [Usage](usage.md).
- **How context works**, at the top, opens an illustrated guide to context and tokens.

## Switching the model and reasoning effort

The composer's footer switches this session's **Model** (`Mod + I`) and **Reasoning effort**. The effort is a slider at the bottom of the menu, from **Faster** to **Smarter**, with a dot for each level and the current level's name above it. The Model menu lists your favorites or, without any, Octavo's models or the ones you used recently; when the model in use is not among them, it shows separately under **Current model**. Pine remembers the reasoning effort you last picked for each model and restores it when you switch back to that model or a new session starts on your default model; a model you have never set, or whose remembered level it no longer supports, starts at its usual default. To choose the model new sessions start on, see **Default model** in the [Settings reference](settings.md). In a narrow window the cost, the reasoning effort and the percentage fold away one by one; they are still shown in the popover and the Model menu.

### Wheels for the model and approval mode

You can switch without opening a menu:

- **Scroll up or down**: with the pointer on the model control, a wheel of models appears at the right of the conversation; on the approval mode control, a wheel of approval modes appears at the left. The option it stops on is selected.
- **Swipe sideways**: anywhere in the conversation, swipe left with two fingers on a touchpad for the models, or right for the approval modes; tilting a mouse wheel works too. Over something that scrolls sideways itself, such as a wide table or a code block, the swipe scrolls that instead.
- **Pick a reasoning effort**: with the models open, swipe left once more and a wheel of reasoning efforts appears beside them. Swiping the other way goes one step back, and finally closes the wheel.
- While a wheel is open, scrolling up or down in the conversation turns it, and you can also click or drag its options. It leaves after a moment, or when you click elsewhere or start typing. A Mac trackpad with haptic feedback taps your finger with each option.

![The wheel of models at the right of the conversation, while scrolling on the model control](../../images/en/wheel-model.webp)

![The wheel of approval modes at the left of the conversation, while scrolling on the approval mode control](../../images/en/wheel-approval.webp)

There are no wheels while an approval card or a question waits for you, or in the quick composer. If you would rather not use them, turn off **Swipe gestures** in **Pine Settings › General**, and switch from the menus only.

### Changing models in a long conversation

When a conversation's context is long (from about 130,000 tokens), the new model has to read all of it again, so the next message can be much slower and cost more, or use more of your allowance. That is why:

- Choosing another model in a menu asks **Switch to {model}?** first, and changes it once you click **Switch**. Tick **Don’t show again** before switching, and Pine no longer asks, nor shows the hint described next.
- Picking one on the wheel applies at once, with an amber hint above the text box: **Switch back** returns to the model and reasoning effort before, and **Got it** hides the hint.

If the new model doesn't need what came before, starting a new session is the cheapest way.

## Memory

Pine remembers things across sessions. When you ask it to remember something, or it learns your preferences, decisions made or pitfalls hit while working, it saves a memory, and later sessions start with your memories in hand. A memory applies either to the current project or to all projects, and stays on this computer. Pine keeps only what will help other conversations later and merges it into existing memories rather than saving duplicates; saving, reading, changing or deleting a memory shows as its own entry in the conversation, naming the memory.

- **Managing memories**: **More › Memory** in the left sidebar lists memories under **This project** and **All projects**. Each shows its name and a one-line summary, with an **Unverified** badge when Pine hasn't confirmed it. **Edit** changes its **Summary** and **Details**, turns on **Verified**, or deletes it. **How memory works** beside the title opens an illustrated guide.
- **Turning memory off**: **Remember across sessions** in **Pine Settings › Agent › Behavior** is on by default. While it is off, Pine neither reads nor saves memories, and existing ones can still be managed in the Memory window. Automation runs neither read nor save memories.

## Sub-sessions and sessions the agent starts

The agent decides on its own when to start new sessions: for independent work that can run in parallel or a long side investigation, it starts sub-sessions without being asked; on a substantial task with the **Web search** tool available, it also starts one background sub-session to research how others approach this kind of task while it keeps working. It does not start them for quick edits or simple questions. You can also ask it to start one:

- **Sub-session**: the usual choice. It belongs to the current session and sits indented under its parent in the left sidebar, joined by a tree line; the chevron at the end of the parent's row expands or collapses it (so does clicking the row of the parent you already have open). Its five most recent sub-sessions show first, and **Show more** reveals five more at a time. A sub-session's tab shows two speech bubbles. Sub-sessions go only one level deep; a sub-session can start only siblings.
- **Sibling session**: an independent session in this or another project that works in the background. It appears in the left sidebar without opening a tab or switching away from your current session.

If you'd like a new session to use a lighter or a different model, just tell the agent: it picks the model and reasoning effort from the models you've set up, the new session's Model menu shows the choice, and you can change it any time. Otherwise new sessions use your default model.

In a conversation on one of your Aldine Account's Octavo models, your plan sets how many sub-sessions run at the same time: currently 1 on Free, 3 on Plus, 8 on Pro and 16 on Max. More wait in line and start by themselves. When you name no model, sub-sessions use the conversation's own model on Pro and Max, and Octavo's default model on Free and Plus. See [Plans and usage](../octavo/plans.md).

When a sub-session finishes a turn, fails or waits for an approval, the parent shows a marker (for example "Sub-session {name} finished") that opens it; the parent's agent reads the sub-session's reply and continues, even when the parent has no tab open. When you write in a sub-session yourself, the parent shows no marker and does not start working because of it; it is told briefly what was said when you next send it a message, or before its next step if it is working. A sub-session's approvals are answered in its own tab. When you press Stop in a sub-session, the parent shows "You stopped sub-session {name}" and does not carry on by itself; it asks you whether to resume, redirect, take the work over or drop it. A message one session sends another shows in the receiving session under "Started by {name}" or "From {name}", which opens the sender.

The agent can read and message its sub-sessions and siblings. Ask how a sub-session is doing, and it can see what that session is doing at that moment and read the message it is still writing. It can also search your sessions in every project. Reading a session unrelated to the current work is reviewed first: a card in Let Me Review, the approval model in Auto Approve and Autonomous Work, and no review in YOLO. It can message those sessions too, with every message reviewed the same way; when a message of yours clearly belongs to another session, it forwards it there and tells you where it went.

The agent can also end another session's current turn, just like its **Stop response** button; that session stays in the sidebar and can be messaged again later. Stopping its own sub-sessions needs no approval; stopping any other session is reviewed the same way first.

## Letting the agent organize sessions and projects

When you ask, the agent can:

- **Organize sessions**: create, rename and delete session folders, move sessions into or out of folders, and rename sessions. Deleting a session asks you in every mode except YOLO.
- **Manage projects**: create a project from folders, rename it, add or remove folders, change the working folder, set its icon and accent color, or delete it. Every change asks you, in every mode except YOLO. Deleting a project deletes its sessions but keeps its folders on disk; the agent cannot delete the project it runs in, **No Project**, or a project with a session still working.

**Session titles**: Pine names a session after its first exchange; when a later message starts a different task, the agent may update the title to the work it is now doing. A title you set with Rename is never replaced silently: when the agent would like a new title, it suggests one at the end of the conversation ("Rename this session to “…”?"), with **Rename**, **Not now** and **Don't suggest again**.

## Managing sessions

- **Search sessions**: `Mod + K` searches titles and content across every project.
- **Search conversation**: `Mod + F`, or **Search conversation** in the **⋯** menu at the top right or in a session's right-click menu, searches what you and Pine wrote in the current session, including older messages that are not loaded yet, but not thinking or tool calls. Press Enter to jump to a match and highlight it, Enter again for the next one, `Shift + Enter` for the previous one, and `Esc` to close.
- **Arranging projects**: projects are listed most recently opened first, with **No Project** always on top. Drag a project's title to move it, pressing `Esc` while dragging to put it back, or focus the title and press `Alt + ↑` / `Alt + ↓` (`Option` on macOS). The order is temporary and applies to the current window only: reloading the window or restarting Pine goes back to most recent first, as does right-clicking a project and choosing **Sort by most recent**.
- **Session folders**: create a folder from the button on a project's group header; right-click a folder to **Rename folder** or **Delete folder** (its conversations move back to the project).
- **Pinning a session**: right-click a session, or open the **More actions** menu at the top right of an open conversation, and choose **Pin conversation** to move it to the **Pinned** group above all projects, with the latest pin first; its sub-sessions come along. **Unpin conversation** puts it back where it was. A sub-session cannot be pinned on its own, and a pinned session cannot be moved to a folder.
- **Forking a conversation**: right-click a session, or open the **More actions** menu at the top right, and choose **Fork conversation** to copy the conversation as it stands, in the same place. The copy is named "Original title (copy)" and opens beside the original's tab. Take it another way while the original stays as it is. The agent is told it is working in a copy. Side chats, sub-sessions, background tasks and folder access granted with a message stay with the original; both conversations work on the same files.
- **Right-click a session**: **Pin conversation**, **Rename conversation**, **Fork conversation**, **Export conversation** (Markdown), **Move to folder**, **Delete conversation** (permanent).
- **Session status**: to the left of each title in the sidebar, a breathing amber dot means the session is waiting for you ("Waiting for your approval", "Waiting for your answer"), a small spinner means it's running, and an accent-colored dot means a run finished while you weren't looking ("Unread"; it clears when you open the session and survives a restart; in a browser, reading the session on the computer or in another browser clears it too). A running session's title also shimmers; automation runs show a workflow icon; sessions started or used from WeChat show a chat-bubble icon; sessions the [Orchestrator](orchestrator.md) dispatched show its network icon ("From Orchestrator").
- **Tabs**: tabs are as wide as their titles, a title that doesn't fit fades out at its end, and the close button appears over the end of the title on hover. When space runs short, the other tabs shrink to their narrowest before the bar scrolls sideways. `Mod + [` and `Mod + ]` switch to the previous and next tab.
