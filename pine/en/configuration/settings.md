---
title: "Settings reference"
description: "Every option in the General, Appearance, User profile, Models, Octavo, Agent, Projects, Sync, Multiple users and About sections of Pine Settings."
order: 1
---

# Settings reference

Click the gear in the title bar, or press `Mod + ,`, to open **Pine Settings**.

- **The menu on the left** lists every section and the groups inside it. On the right is one continuous page, from **General** down to **About**: choosing an item in the menu goes there, and as you scroll the menu marks where you are. A phone shows the list of sections first, then one section at a time.
- **Search settings** is at the bottom of the menu. Type what you are looking for, and matching sections and single settings take the menu's place; choose one (Enter takes the first) to go straight to it. `Esc` or the × clears the search.

![Searching Pine Settings for “approval”](../../images/en/settings-search.webp)

The sections are covered one by one below, in the menu's order. **Remote control** has more to it and has pages of its own: [Remote control](remote.md) and [WeChat remote](wechat.md).

## General

### Interface

- **Language**: the interface language. Simplified Chinese, Traditional Chinese, English, Japanese, Korean, Spanish, French, German and Russian are available.
- **Currency**: the currency for conversation cost and cost limits. Defaults to **Follow system**; converted at the European Central Bank's daily rate, and shown in US dollars when rates are unavailable. Octavo's plans and Usage Credits are also shown in this currency when they have a price set for it, and otherwise in US dollars.
- **Show cost**: shows the conversation's cost next to context usage at the bottom left of the composer. On by default. Turned off, the cost is hidden there in every window, and you can still see it by clicking **Context usage**.
- **Swipe gestures**: on by default. Swipe sideways in a conversation, or scroll over the model or approval mode control, to switch on a wheel; see [Working with sessions](sessions.md#wheels-for-the-model-and-approval-mode). Turned off, you switch from the menus only.
- **Guide buttons**: on by default. Pine puts question-mark buttons in the approval mode menu, the model menu, the Context usage popover and beside each manager's title; they open illustrated guides with animated pictures and plain-language steps. **Guides** in the sidebar's **More** menu lists every guide by topic. Turned off, every guide button and one-time tip is hidden in every window.
- **One-time tips**: shown while Guide buttons is on. The first time you meet an approval card, a context compaction, sub-sessions, an automation run, memory, a Skill, an MCP tool and a few other features, a short tip appears beside it and stays away once you click **Got it**. **Show again** brings every tip back.
- **Setup assistant**: **Run again** reopens the **Set up Pine** page, to go through connecting a model, how Pine talks with you and how it works again; see [Getting started](../getting-started.md#set-up-pine).

### Notifications

- **Signal when work is done**: tells you when the agent finishes a turn: **Off**, **Notification**, or **Notification and sound**.
- **Notify for approvals and questions**: while Pine is in the background, shows a system notification when a tool call needs approval or Pine asks you a question; approval notifications have Approve and Deny buttons.

### System

- **Quick composer**: a global shortcut that opens a floating composer from any app to start a new conversation. Besides your projects, its project picker offers **Orchestrator**, which hands the message, with its attachments and context, to the [Orchestrator](orchestrator.md). With the screen recording and accessibility permissions, it can also take the frontmost app's window and selected text as context, which the × at its right end removes; files, pasted images and long text can be added before the main window opens. Enter opens the conversation in a window; `⌃ + Enter` (`Alt + Enter` on Windows and Linux) sends it in the background without bringing a Pine window forward, and a system notification tells you when the answer is ready; clicking it opens the conversation.
- **Quick composer captures the app in front** (macOS desktop app): on by default. Turned off, opening the quick composer takes no screenshot, reads no selected text and doesn't ask for the permissions to do so.
- **Dictation microphone** (macOS 26 or later): the microphone used for dictation. It follows the system by default, and also while the one you chose is not connected.
- **Keep running in the background** (macOS and Windows desktop app): closing the last window keeps Pine in the menu bar (macOS) or notification area (Windows), so automations, remote control and the quick composer stay available. To quit completely, choose **Quit Pine** from the tray icon. The tray menu is described in [Remote control](remote.md).
- **Keep the computer awake while an agent works** (desktop app only): on by default, so the computer does not go to sleep by itself in the middle of the work; the display can still turn off, and closing the lid still puts the computer to sleep. Turned off, the computer sleeps as your system is set. Remote control has [its own setting](remote.md#keeping-the-computer-awake).
- **Proxy**: how Pine's own requests connect. The row shows the choice in use, and **Set up** opens the **Proxy settings** dialog with three choices, each applied at once:
  - **Follow system** (default): uses the proxy from the system settings, PAC files and exceptions included, and follows a change without a restart. HTTP, HTTPS and SOCKS5 proxies work. On a [Pine server](../advanced/server.md) it uses the `HTTP_PROXY`, `HTTPS_PROXY` and `NO_PROXY` variables the server was started with.
  - **Set manually**: always uses the **Proxy address** you enter (such as `127.0.0.1:7890`); click **Save** to apply it. HTTP and HTTPS proxies only, not SOCKS.
  - **Don't use a proxy**: always connects directly.
  - Proxies that need a user name and password are not supported.
  - **Connect directly to** (with **Set manually**): hosts that skip the proxy, separated by commas; their subdomains are included. This computer (localhost) is always reached directly.
  - It covers model requests and provider sign-in, web search, remote MCP servers, setting up Remote control connections, WeChat, web images in replies, and checking for and downloading updates.
  - It does not cover commands the agent runs, local MCP servers or Amazon Bedrock models.
- **Diagnostic logging**: records errors and sleep recovery events on this computer to help troubleshoot. Keeps the two most recent logs, about 2 MB in total; conversation text is excluded and logs are never uploaded automatically. Turning it off stops recording and keeps existing logs.

## Appearance

- **Color mode**: **System**, **Light** or **Dark**.
- **Font size**: 85% to 130%, 100% by default. Text, controls and spacing scale together across Pine, at once in every open window; pages in file previews are not affected and have their own zoom.
- **Pine default color theme**: the app's default theme color: Neutral, Olive, Red, Rose, Orange, Green, Blue, Yellow or Violet (Neutral by default). A project's own accent color takes precedence.
- **Working glow**: while the agent works, a thin light runs clockwise along the composer's border in the project's accent color. On by default and applies to every open window. With the system's reduced motion on, the light stays still at the bottom-right corner.
- **Startup animation** (macOS and Windows desktop app): plays the logo animation when Pine opens. On by default; turned off, the window simply fades in.
- **Native sidebar material** (macOS): draws the sidebar with the native translucent macOS material.
- **Monet font family**: off by default. Turned on, replies, session titles, headings, input placeholders and the model picker use a serif reading font; your own messages, buttons, menus and the sidebar keep the interface font. It only changes how Pine looks, not how it writes.
- **Transcript style** (under **Reading**): **Standard** or **Verbose**; Standard by default. Standard folds the agent's work before each answer into a live summary, and Verbose shows every step as it happens; see [Working with sessions](sessions.md#transcript-style). It applies to every open window and does not affect the Orchestrator's conversation.
- **Invert documents in dark mode**: in dark mode, PDFs, presentations and other documents open with inverted pages for easier reading at night.

## Models

With Octavo, using the optimized setup after you sign in takes care of this section; see [Get started with Octavo](../octavo/index.md). To connect models with your own key, see [Connect other services](../connect-models/index.md). These options choose the model new sessions start on and the models that do Pine's supporting work. Once you are signed in to an Aldine Account, Octavo's models come first in every model picker and are marked **Default**, **Light** or **Flagship**; work that uses an Octavo model has Aldine's logo to the left of its name:

- **Default model**: click **Choose model** to pick the model every new session starts on. You can still switch a new session to another model in its Model menu; that affects only that session, and the next one starts on the default again. It is **Not specified** by default: a new session then starts on the model you last picked in any session's Model menu, or with `.model` in WeChat; if you never picked one and are signed in to an Aldine Account, it starts on Octavo's default chat model. **Clear** goes back to that.
- **Model catalogs**: **Refresh now** fetches the latest model lists from configured providers.
- **Pi providers (CC Switch)** (desktop app only): with **Use providers from Pi** on (off by default), Pine adds the providers in Pi's `models.json` (as set up in Pi or CC Switch) and follows changes to the file within a moment. By default it reads the file under `PI_CODING_AGENT_DIR` or `~/.pi/agent`; **Show in folder** reveals it, **Choose folder…** picks another location, and **Use default folder** switches back. The section shows how many providers were added, and which were skipped and why.
  - Pine only reads this file: these providers cannot be edited, signed in to or removed in Pine; change them in Pi or CC Switch. They carry a "Pi" badge in the model picker, and their IDs start with `pi-`.
  - A provider whose key or header is written as a `!command` is skipped; Pine never runs it.
- **Title generation model**: names new sessions.
- **Approval model**: reviews tool calls in **Auto Approve** and **Autonomous Work**, and explains operations plainly when it hands a call to you. See [Approvals and automatic review](approvals.md).
- **Prompt optimization model**: the composer's **Optimize prompt** uses it to rewrite what you typed into a clearer, more specific prompt, and **Reply suggestions** use it too. Without one, the title generation model is used.
- **Live translation model**: translates each transcribed line while translation is on in Live context. Without one, the title generation model is used.
- **Image generation model**: used when the agent generates images. Pick an image model from Octavo or OpenRouter, or **GPT Image** under the **ChatGPT** group to make pictures on your ChatGPT plan (it needs the OpenAI Codex sign-in, uses the plan's Codex usage, and is never picked automatically). See [Media generation](../connect-models/media-generation.md).
- **Video generation model**: used when the agent generates video. Pick a video model from Octavo (when it offers any) or OpenRouter; none is picked for you. See [Media generation](../connect-models/media-generation.md).
- **Decisions screening model**: the model that screens calls when the automatic approval path is **Decision model**, from Octavo or OpenRouter.

For title generation, approval, prompt optimization and live translation, if you never picked a model and Pine would otherwise use one of your account's Octavo models or none at all, it uses the model Octavo recommends for that work; it never replaces another service's model you are using. To pick all the models at once, click **Use setup** in the **Octavo** section.

Work you have not chosen a model for has a badge after its name that says where its model comes from: **Follows title generation**, **Follows new sessions**, **Recommended by Octavo** or **Default**. A model you chose yourself has no badge, except that Decisions screening may also show **Default** when you picked the default model.

## Agent

### Behavior

- **Interactive answers**: lets Pine include interactive checklists, calculators, tables and charts in replies. On by default.
- **Interim answers**: lets Pine give a preliminary answer before it looks things up, and report key steps while it works. On by default; applies from the next message. Sub-sessions and automation runs do not post interim answers.
- **Reply suggestions**: after the agent answers, one suggested next message appears in the composer; press `Tab` or `→` to use it, or tap the arrow button on a touch screen. Nothing appears when a suggestion would not help. On by default.
- **Match my prompt style**: writes reply suggestions the way you write. Pine sends a batch of your recent short messages (up to 60, from all projects) to the prompt optimization model as a reference, and replaces the batch at least hourly while in use. Messages that look like they hold a key are skipped, but things like ordinary passwords cannot be recognized. On by default; unavailable while **Reply suggestions** is off.
- **Remember across sessions**: on by default; applies from the next message. Pine saves notes about your preferences, decisions and what it has learned, and brings them into later sessions; notes stay on this device. View, edit and delete them in the **More › Memory** window in the sidebar. Turned off, Pine neither reads nor saves notes, and the existing ones can still be managed there.
- **Share approximate location with AI**: Pine gets this computer's public IP address from Cloudflare and estimates your city on this device with its built-in GeoIP database; only the city, region and country reach the AI. A VPN or proxy can make the location inaccurate.
- **Automatic approval path**: who decides during automatic approval: **Model review** or **Decision model** (Beta). See [Approvals and automatic review](approvals.md) for the difference.

While you are signed in to an Aldine Account, the defaults of the automatic approval path, context compaction, memory across sessions and most tool switches improve over time without a Pine update. Settings you never changed follow on their own. For those you changed, Pine opens **New default settings available** with your present settings and the new ones, and you choose **Use new defaults** or **Keep mine**.

When a conversation grows close to the model's context limit, Pine compacts the earlier part and keeps the essentials so work can continue:

- **Context compaction strategy**: **Use recommended settings** compacts at 80% context usage, capped at 400K tokens; **Passive compaction** keeps the default behavior and compacts only near the context limit.
- **Context compaction method**: **Model** asks the current model to write the summary; **Semantic algorithm** (Beta) makes no model call, extracting goals, file changes, commits and a brief transcript from the conversation, so it is faster and uses no tokens.

With Guide buttons on, the question marks beside the approval path and the two compaction settings open a one-page guide comparing the options. To compact by hand, see the cost, or set a cost limit, see [Working with sessions](sessions.md).

### Tools

Choose what Pine can do. Each family of tools has its own switch, all on by default, and a change applies from your next message. With a family off, the agent gets none of its tools and can point you back here when it needs them.

- **Shell commands**: run terminal commands, including approved ones outside the project sandbox and long-running background tasks.
- **Web search**: search the web and read pages. It runs through Octavo, which needs only an Aldine Account and no key, or through Parallel or TinyFish with your own key; choose the service with **Add key** or **Change** on this row. Without a key or an account it stays unavailable even with the switch on. See [Web search](../connect-models/web-search.md).
- **Computer use**: see your screen and operate apps and browser tabs when a task needs it. Computer Use works only while this switch is on; for how it is approved, see [Approvals and automatic review](approvals.md#computer-use).
- **Image and video generation**: create images and videos with the models chosen under **Models**.
- **Artifacts and workbench**: save results as artifacts, preview files, and arrange the workbench beside the conversation.
- **Live Context**: see the live transcript of what is being said, and start listening when you ask. Turned off, Pine also stops seeing the live transcript.
- **Sessions**: search, read and organize your sessions, and start, message and stop sub-sessions.
- **Projects**: list your projects, and create, edit or delete them with your approval.
- **Skills**, **Automations** and **MCP servers**: use them, and create or set them up in a conversation. See [Automations, Skills and MCP](automations.md).

Reading and editing files, the to-do list, the clock and asking you questions have no switch and are always available.

## User profile

These details help Pine understand you. Changes save automatically and apply from the next message in every conversation.

- **Name and pronouns**: type the name Pine should call you, and pick pronouns from the dropdown at the field's right end: **Not specified** (the default), **he/him**, **she/her**, **they/them** or **Custom**, which shows a text field below. Pine uses the pronouns when it refers to you in the third person, for example in documents or messages it writes for you.
- **Communication style**: **Calm & professional**, **Neutral** or **Warm & friendly**.
- **Technical background**: sets how Pine talks to you and what it asks you about. The plain-language explanations on approval cards follow it too.
  - **General user**: Pine says in everyday words what it is doing, what came out and what that means for you, both in its replies and in the description of each command, without program names, abbreviations or internal steps; ask if you want the technical details. It makes the implementation choices itself and asks you only about things like your goals, your data, risks, budget, deadlines, sharing outside or deletion. Before a complex task, it first looks up how people in that field usually do it, and tells you in a sentence or two what it found and how that shapes its plan; simple or routine requests skip this step.
  - **Professional user**: Pine gives technical details directly without over-explaining, and for key technical decisions such as architecture, tools or debugging strategy, it presents the options with its recommendation and lets you decide.
- **Work style**: **Full takeover** (the default) has Pine drive the task itself and quote or summarize the parts of a file it discusses, so you don't need the file open beside the chat; **Collaborate** assumes you have the file open, so Pine points to sections, paragraphs or line numbers, keeps you in the loop and asks before key decisions. Automations always run as Full takeover.
- **Other personal details**: your work, interests, preferences or current goals.
- **Custom instructions**: additional ways you want Pine to work. Safety and approval rules still apply.

## Projects

Lists every project with the data Pine keeps for it (sessions, attachments, temporary files, search cache). Project folders themselves are never changed.

- **New Project** and **Edit**: name, icon, accent color (a row of round swatches; **Pine Default**, with a dashed edge, follows the Appearance setting, or pick a color of its own), default folder, and the access of additional context folders (**Read only** or **Read and write**).
- **Clear temporary files**: deletes the project's temporary files.
- **Clear attachments…**: deletes pasted images and long text. Earlier messages that reference them can no longer preview them; Pine asks before clearing.

## Octavo

The official service that adds to Pine, used by signing in to an Aldine Account, with no key. For the steps, see [Get started with Octavo](../octavo/index.md); for the plans, [Plans and usage](../octavo/plans.md); and for common problems, [Account and common problems](../octavo/account.md).

- **Aldine Account**: **Sign in**, **Manage account** or **Sign out**.
- **Plan**: your present plan and its **Weekly allowance**, with the share used, the reset and what the usage went to; **Refresh** fetches them again. Below, compare Free, Plus, Pro and Max, and subscribe, upgrade, switch to a smaller plan or resume a subscription; **Manage subscription** is for cancelling and replacing the payment method.
- **Usage Credits**: the credits left, those that expire next, and the packs you can buy.
- **Available models**: the models your account can use, kept up to date automatically. **Use setup** switches Pine's work to the models Octavo recommends, after listing them first. Supporting work that uses Octavo's default model moves to the new one by itself when Octavo changes it.
- **Share anonymous analytics data**: on by default. At most once a day, Pine tells Octavo which of its addresses this computer could reach and how fast, to help Octavo choose addresses that work better. Nothing about your account or conversations is included; Octavo reads the province and carrier from the connection but does not store the IP address.
- **Key**: shown only while an earlier Octavo key is still saved on this computer. Pine no longer uses it; **Remove key** deletes it.

## Sync

Shown once you are signed in to Aldine Account. It keeps your settings the same on all your devices.

- **Sync settings**: on by default once you are signed in. Appearance, language, user profile, model choices and agent switches follow your account, and a change on one device shows on the others at once. API keys, the microphone, the proxy and folder locations stay on each device. Turn it off, and this device no longer syncs.
- **When the settings differ**: if the account already has different settings, Pine replaces nothing by itself. **Choose which settings to use** appears above your avatar in the sidebar: open it and pick **Use the account's** or **Use this device's**. The other set is replaced.

### Private mode

What you sync is always encrypted before it is uploaded. By default Aldine keeps the key for you, so signing in on a new device is enough; this also means that Aldine is technically able to open it. With **Private mode** on, only you can.

- **Turning it on**: choose **Turn on**, save the **recovery code**, which is shown only once, and type it back. Pine changes to a key that only you have, then encrypts everything again and uploads it.
- **Unlocking a new device**: type the recovery code; or choose **Ask another device**, then type the code it shows on the same page of a device that is unlocked; or, once you have added a passkey, choose **Unlock with a passkey**.
- **Adding a passkey**: Pine opens a page of Aldine Account in your browser. Follow it, then type the code from that page into the request that appears in Pine. Some browsers and password managers cannot do this; the page tells you if so.
- **Removing a lost device**: remove it from the list of ways to unlock. Pine puts a new key and a new recovery code in place. The old code and your passkeys stop working, and your other devices stay unlocked. The lost device keeps the settings it already has and stays signed in to your account.
- **When sync stops and needs you**: if the key in your account changes, Pine stops first and uploads nothing. If you did not make that change, do not go on.

> [!WARNING]
> If you lose the recovery code and every unlocked device, nobody can open what is in the cloud again, and Aldine cannot help. Keep the code in a password manager or on paper.

## Multiple users

Desktop app only. Each person who shares this computer can have their own Pine, with their own conversations, projects, memory, Skills, MCP servers, automations, remote control and WeChat bindings, model connections and settings. Users have no passwords; this keeps things apart, not private. With a single user, nothing changes apart from this section.

- **Add user**: set a name, avatar and color. **Copy my model connections**, on by default, gives them their own copy of your API keys, provider sign-ins and model choices; nothing else is copied. Your Aldine Account is not copied; each user signs in to their own.
- Each user has a row, and the one Pine runs as is marked **Current**. The pencil button edits a user's name, avatar and color; the "…" menu of every other user has **Switch to this user** and **Delete user**. Deleting asks first, then moves their conversations, projects, memory and model connections to the Trash; files in their project folders are not touched.
- **Ask who's using Pine when it opens**: shown with more than one user, on by default. Pine opens on **Who's using Pine?**, where arrow keys or `1`–`9` pick a user; turned off, Pine opens as whoever used it last.

Switching restarts Pine as that user, asking first if sessions are running or remote control is on. With more than one user, the user menu at the bottom of the sidebar, below the Aldine Account, and the tray menu can switch users too. Only the current user's automations and WeChat remote run.

## About

The last section of Settings, showing Pine's version. Clicking the version above the workbench on the right also opens it and checks for updates.

- **Check for updates** (desktop app only): opens the update dialog when a release is available, and otherwise says **Pine is up to date.**
- **Download updates automatically** (desktop app only): on by default. New versions download in the background, and you decide when to restart into them. It applies to every user on this computer. See [Updates](../maintenance.md#updates).
- **Links**: **Documentation**, **Source code**, **Release notes** and **Report an issue** open in the browser.
- **License**: Pine is released under the GNU Affero General Public License v3.0 or later; selecting it opens the full license.
- **Open-source software**: the open-source software Pine ships or adapted, searchable by name or license, with packages grouped by license; selecting any entry opens its project page in the browser.
