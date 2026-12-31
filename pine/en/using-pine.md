---
title: "Using Pine"
description: "Create a project, start a session, understand permissions and approvals, and optional settings."
order: 30
---

# Using Pine

Once you have [signed in to Octavo](octavo/index.md) or [connected another service](connect-models/index.md), start using Pine for real here.

> [!TIP]
> Pine comes with illustrated guides that explain approvals, context, models, memory, the workbench and more with animated pictures and plain steps. Browse them all by topic under **More → Guides** at the top of the left sidebar; the approval mode menu, the model menu and Context usage also link to their guides. The first time a feature shows up, a short tip appears beside it: click **Show me** to open the related guide, or **Got it** to dismiss it.

## Create your first project

A **project** is a set of folders the agent can access, plus that project's own sessions, Skills, and settings. The agent can only read and write the folders you authorize.

1. Click **Projects** in the menu at the top of the left sidebar (or press `Cmd/Ctrl + P`), then click **New Project**.
2. Fill in:
   - A **name**, plus an icon and accent color (optional);
   - **Default folder**: the agent's main working folder; pick a folder where you normally keep your material;
   - **Additional context folders** (optional): extra reference folders, each of which can be set to **Read only** or **Read and write**.
3. Save. The project appears in the session list in the left sidebar.
4. Pine then asks whether to index the project. Click **Index project** to open a new session in it with a prompt already in the text box, asking Pine to get to know what is in the folders; add extra instructions at the end if you like, then send. If you would rather not, click **Not now**; you can index it later by right-clicking the project name in the left sidebar and choosing **Index project**.

> [!TIP]
> For your first time, choose a **dedicated test folder** containing a few files you can always get back. Once you're familiar with how the agent behaves, authorize real material; if a folder is for reference only, set it to read only.

If you don't want to create a project, you can also just start a new session. These sessions are grouped under **No Project** and suit one-off small questions.

## Start your first session

1. Click **New session** in the left sidebar (or press `Cmd/Ctrl + N`).
2. Take a look around the text box: the **project** is at its right end ("Send to {project name}"), the **approval mode** below it at the left (①), the **model** below it at the right (②), and the round button is **Dictate** or send (③).

   ![The text box of a new session: ① approval mode, ② model, ③ Dictate](../images/en/composer-overview.webp)

3. Confirm the project and the model are what you want. With Octavo, simply use the model marked **Default**. Press `Cmd/Ctrl + .` to open the project menu, or `Cmd/Ctrl + I` to open the model menu; when the model offers it, the menu also lets you set the **Reasoning effort**, which Pine remembers for each model. To start every new session on the same model, choose it under **Settings → Models → Default model**.
4. Type your task, for example:
   - "Read the files in this folder and tell me what each one is for."
   - "Add up the monthly totals in `sales.xlsx` and put them in a new table."
5. Press Enter, or click send. On macOS 26 or later there is a microphone where the send button would be: click it or press `⌘ + D` to [dictate](configuration/sessions.md), and press Enter to send. To tidy up a quickly written request first, click **Optimize prompt** or press `Cmd/Ctrl + Enter`: Pine rewrites it into a clearer, more specific prompt and leaves details only you know as `[[…]]` blanks. If you don't like the result, click **Undo optimization** to get your text back.
6. While the agent works, a two-line summary shows its current step and the latest text it wrote; when it is done, the summary folds into one line. Click that line to see its thinking, which files it read, and which tools it called, then click any tool call for its details (status, parameters, result). To see every step as it happens, set **Settings → Appearance → Transcript style** to **Verbose**.

   ![A finished session: the agent read sales.csv and totalled each month in a table](../images/en/conversation.webp)

7. Click a file name to preview the file right in the workspace (text, code, PDF, Office documents, spreadsheets, images, and more). The agent operates on exactly the files you see. Long tables in replies can be searched and sorted in place, and exported as CSV, Excel or an image.

**You can stop at any time**: while the agent works, the input box shows a **Stop response** button; you can also type a new message and press Enter (**Steer response**) to redirect it without interrupting the task.

**Scroll to switch**: point at the model or approval mode control and scroll up or down; a wheel appears beside the conversation, and the option it stops on is selected. Swiping sideways with two fingers on a touchpad works too, anywhere in the conversation: left for models, right for approval modes. See [Working with sessions](configuration/sessions.md#wheels-for-the-model-and-approval-mode).

**Reply suggestions**: after the agent answers, a suggested next message may fade into the input box; press `Tab` or `→` to use it. You can turn suggestions off under **Settings → Agent → Reply suggestions**.

**Cost**: next to **Context usage** at the bottom of the input box, Pine shows what the conversation has cost so far (in the currency chosen under Settings → General). Click it to see context usage and set a **Session cost limit**. To hide the cost, turn off **Show cost** under **Settings → General**. To see what every model used and cost over time, open **More → [Usage](configuration/usage.md)** in the sidebar. Once you are signed in to an Aldine Account, the foot of the left sidebar shows your plan and usage; see [Plans and usage](octavo/plans.md).

**Slash commands**: type `/` at the start of the text box to run common actions, such as `/compact` to compact the context or `/model` to switch models. See [Working with sessions](configuration/sessions.md#slash-commands).

**Attachments**: click **Add attachment** in the input box to add files, folders, or other sessions; you can also drag files in or paste images. Choose **Project** to let the agent use another project's folders in the same conversation; see [Working with sessions](configuration/sessions.md#attachments).

**Orchestrator**: when you would rather not pick a project and start a session yourself, click **Orchestrator** at the top of the left sidebar and brief it the way you would brief a colleague. It hands the work to a session in the right project and tells you when it is done or needs your call. See [Orchestrator](configuration/orchestrator.md).

## Understand permissions and approvals

Below the text box at the left there is an **approval mode** (press `Cmd/Ctrl + R` to open it) that decides whether the agent asks you before acting. We recommend **Auto Approve**: the approval model looks after most actions for you, and Pine stops to ask only when a decision is really yours. The menu's first item, **How approval modes work**, opens an illustrated guide comparing the modes.

| Mode | Meaning | Good for |
| --- | --- | --- |
| **Auto Approve** | The approval model reviews for you, and asks you when it is unsure | **Recommended, for most work** |
| **Let Me Review** | Asks before any risky action | Confirming every step yourself, or work with payments, sending or deleting |
| **Autonomous Work** | Interrupts you as little as possible | Long tasks you trust it with |
| **YOLO** | No permission limits; asks you to confirm the first time you turn it on | Not recommended for ordinary users |

![The approval mode menu, below the text box at the left](../images/en/approval-menu.webp)

When a decision is needed, an **Approval required** card appears in place of the text box:

![An Approval required card, with what will be done and the actual command](../images/en/approval-card.webp)

- **Approve**: allow this action;
- **Reject**: refuse it;
- **Reject with guidance**: refuse and tell it what to do instead.

For **Computer Use**, permission covers computer control for the current task. **Let Me Review** asks once at the first control action; **Auto Approve** and **Autonomous Work** review that task permission automatically. After approval, ordinary clicks, typing, scrolling, switching apps, and browser navigation continue without individual reviews. The permission expires when the run finishes, you use **Stop response**, or you change approval mode; reopening a session does not restore it. OS permission requests, browser extension installation, and attaching files from this computer to a web page still need separate approval.

The agent is instructed to pause before payments, sending messages, publishing, irreversible deletion, security changes, or sharing sensitive information with a new recipient unless you already authorized the specific action. This relies on the executing model's judgment; Pine does not independently check the risk of each click. Computer control can reach apps and browser content outside the project folders.

Also:

- The agent's local tools are restricted to the folders you authorize.
- For delete and write actions, check that the path on the approval card is what you expect.
- Files you "move to Trash" in a browser aren't deleted outright (the server version moves them into `trash/` under the data directory).

Tool call details show the model that actually reviewed an action, including fallback attempts and their errors.

## Optional settings

None of these are required; come back to them when you need them. For a full explanation of each one, see [Advanced configuration](configuration/index.md).

| What you want to do | Where |
| --- | --- |
| Find a setting when you don't know where it is | Gear → **Search settings** at the bottom left |
| Change interface language, display currency, completion sound, notifications, guide buttons and one-time tips | Gear → **General** |
| Light / dark mode, font size, accent color, reading font, transcript style | Gear → **Appearance** |
| Models for title generation, approval, prompt optimization, and image generation | Gear → **Models** |
| Interactive answers, reply suggestions, memory across sessions, approximate location, context compaction | Gear → **Agent → Behavior** |
| Sign in to an Aldine Account; see your plan, usage and Usage Credits | Foot of the left sidebar, or gear → **Octavo** |
| Switch off groups of agent tools (such as shell commands, web search, computer use), choose the web search service | Gear → **Agent → Tools** |
| Name, communication style, work style, custom instructions (so the agent knows you better) | Gear → **User profile** |
| Global shortcut to bring up the quick composer | Gear → **General → Quick composer** |
| Keep running in the background after closing the window (so automations keep working) | Gear → **General → Keep running in the background** |
| Share one computer with family or colleagues, each with their own conversations, projects and model connections | Gear → **Multiple users** |
| Send Pine's requests through a proxy | Gear → **General → Proxy** |
| See the version, check for updates | Gear → **About** |
| Automations (scheduled or folder-change-triggered unattended tasks) | Top of the left sidebar: **More → Automations** |
| Skills (reusable ways of working) | Top of the left sidebar: **More → Skills** |
| MCP servers (connect external tools) | Top of the left sidebar: **More → MCP servers** |
| See and edit what Pine remembers across sessions | Top of the left sidebar: **More → Memory** |
| See what every model used and cost | Top of the left sidebar: **More → Usage** |
| Brief a task and let Pine hand it to a session in the right project and report back | Top of the left sidebar: **Orchestrator** |
| Use Pine on this computer remotely from a phone or another device | Gear → **Remote control** (QR-code pairing, no port forwarding, end-to-end encrypted; turn on Browser access first) |

### Remote Control on phones and the Home Screen

For pairing, prefer the system QR scanner (usually the Camera app) and the native browser. Avoid scanners in apps with embedded browsers, such as WeChat, Alipay, or QQ.

If you added Pine Remote to your Home Screen, open that app, tap **Scan pairing code**, allow camera access, and scan a code generated on your computer under **Settings → Remote control via Aldine → Pair a device**. This saves the computer in the Home Screen app. Safari and the Home Screen app may keep separate device records, so pair in each place where you want to use Pine.

While connected, tap **Switch computer** to return to the computer list, choose another computer, or scan a new code. Remote sessions keep the conversation's saved approval mode, shared with the desktop. On phones, swipe horizontally across the todo and background-task cards below the messages.

**Common shortcuts** (`Cmd` on macOS, `Ctrl` on Windows):

| Shortcut | Action |
| --- | --- |
| `Mod + N` / `Mod + T` | New session tab |
| `Mod + W` | Close tab |
| `Mod + K` | Search all sessions |
| `Mod + ,` | Open Pine Settings |
| `Mod + P` | Project settings |
| `Mod + B` | Show / hide the left sidebar |
| `Mod + Alt + B` | Show / hide the right workbench |
| `Mod + L` | Focus the input box |
| `Mod + R` | Open the approval mode menu |
| `Mod + I` | Open the model menu |
| `Mod + .` | Open the project menu in a new session |
| `Mod + Enter` | Optimize prompt |

See [Keyboard shortcuts](configuration/shortcuts.md) for the full list.

If something goes wrong, see [Maintenance and troubleshooting](maintenance.md).
