---
title: "Getting started"
description: "From download to first launch: what you need, downloading the installer, installing, and launching Pine."
order: 10
---

# Getting started

This guide is for **people installing Pine for the first time**. You don't need to know how to code; just follow the steps. Install Pine, [sign in to Octavo](octavo/index.md) with an Aldine Account, and you can hand over your first task. If you want to run Pine on a server or build it from source, see [Advanced installs](advanced/index.md).

> [!CAUTION]
> Pine is an early developer preview. The interface, data formats, and agent behavior may change in incompatible ways. Don't hand it the only copy of an important file; back up first.

## Before you start

### Supported systems

| System | Status |
| --- | --- |
| macOS (Apple silicon / Intel) | Supported |
| Windows 10 / 11 (64-bit) | Partially supported |
| Linux desktop | Not supported (you can use the [server mode](advanced/server.md) from a browser) |

Not sure which chip your Mac has? Click the Apple menu in the top-left corner → "About This Mac" and look at the "Chip" line. Apple M1/M2/M3/M4 and so on mean Apple silicon; Intel means Intel.

### What you need

- **An Aldine Account with an Octavo plan** (recommended). Once you sign in, chat models, image generation and web search all work, with no keys to get; see [Get started with Octavo](octavo/index.md).
  - Pine works without an Aldine Account too: use your own **API key**, a subscription account that supports sign-in authorization, or a self-hosted or third-party compatible endpoint; see [Connect other services](connect-models/index.md).
- **A network connection that can reach the model service you choose.** Some providers need a proxy in some regions, so first make sure you can open the provider's website. Pine follows the system proxy by default; to set another one, see **Proxy** in the [Settings reference](configuration/settings.md).
- **A folder you want Pine to work on** (documents, spreadsheets, and reference material all work).

### About data and privacy

- Projects, sessions, and files are stored on your computer.
- Your conversations with the model are sent to **the model provider you choose**. Pine doesn't relay them through its own servers. When you use Octavo's models or web search, the provider you chose is Aldine, and your conversations or searches are sent to Aldine's Octavo service. Pine works without signing in to an Aldine Account too. Pick providers according to your needs, and don't give the agent files that shouldn't leave your machine.

## Download the installer

There are two download sources with identical contents. Use either one.

### Option 1: Direct download (recommended)

The links below **always point to the latest version**. When a new version is released you don't need a new link; just click to download. No GitHub account is needed and there's no page to dig through:

| Your system | Direct download |
| --- | --- |
| macOS, Apple silicon (M1 / M2 / M3 / M4, etc.) | [Pine-darwin-arm64.dmg](https://dl.aldinelabs.com/pine/latest/Pine-darwin-arm64.dmg) |
| macOS, Intel | [Pine-darwin-x64.dmg](https://dl.aldinelabs.com/pine/latest/Pine-darwin-x64.dmg) |
| Windows, 64-bit | [Pine-win32-x64.exe](https://dl.aldinelabs.com/pine/latest/Pine-win32-x64.exe) |

To check that your download isn't corrupted, open the [SHA256SUMS checksum file](https://dl.aldinelabs.com/pine/latest/SHA256SUMS) and compare the SHA-256 values listed there with the value of the file you downloaded.

### Option 2: GitHub Releases

The installers are also published on GitHub:

**https://github.com/aldinelabs/pine/releases/latest**

On that page, pick the file for your system under **Assets**:

| Your system | File to download (the name contains) |
| --- | --- |
| macOS, Apple silicon | `darwin-arm64.dmg` |
| macOS, Intel | `darwin-x64.dmg` |
| Windows, 64-bit | `win32-x64.exe` |

Notes:

- Files such as `.nupkg` and `RELEASES` on the same page are used by Windows auto-update. **Don't download or run them manually.**
- "Source code (zip / tar.gz)" on the page is source code, not an installer.

## Install

### macOS

1. Double-click the downloaded `.dmg` file.
2. In the window that opens, drag the **Pine** icon into the **Applications** folder.
3. Eject the disk image, then open Pine from Launchpad or Applications.

**macOS may block the first launch.** Pine's installer is not yet notarized by Apple, so macOS may say it "can't verify the developer" or that the app "is damaged". This is the system's normal block on un-notarized apps. To get past it:

1. In Applications, **right-click Pine → Open**, then click "Open" in the dialog.
2. If there is no "Open" button: go to **System Settings → Privacy & Security**, scroll down to the message about Pine, click **Open Anyway**, and enter your computer password.
3. If it says the app "is damaged and can't be opened", open Terminal, run the line below, and then open Pine again (only do this for a file you're sure came from the official release page):

   ```bash
   xattr -dr com.apple.quarantine /Applications/Pine.app
   ```

### Windows

1. Double-click the downloaded `win32-x64.exe` installer.
2. If a blue **"Windows protected your PC" (SmartScreen)** window appears, click **More info → Run anyway**. This happens because the installer may not carry a commercial code-signing certificate; just make sure you downloaded it from the official source.
3. Installation is one click, with no path to choose. When it finishes, Pine starts automatically and creates desktop and Start menu shortcuts.

## First launch

### First open on macOS

Pine opens directly, with no system setup first. If you later use screen-related features (such as the quick composer capturing the current window, or Computer Use), the system will ask for "Screen Recording" or "Accessibility" permission. Allow it in **System Settings → Privacy & Security** when needed; if you don't use those features, you can leave it ungranted.

### Windows: sandbox setup

On first launch, Pine first sets up the **Windows sandbox** (it keeps the agent's commands inside the folders you authorize).

- A **UAC (User Account Control)** prompt appears; choose **Yes**.
- This step needs administrator rights and only happens once. If you decline, Pine can't start working; close it and start it again to be prompted again.
- The main window doesn't open until setup finishes, so waiting a few dozen seconds is normal.

### Windows: PowerShell 7

On Windows, the agent runs its commands in PowerShell 7. If your computer doesn't have it, Pine downloads a copy in the background (about 110 MB) for its own use only, and leaves the system's PowerShell alone. You can work as usual meanwhile; sessions you open after the download use it.

### Set up Pine

The first time you open Pine, a full-window page takes you through a few short steps. You can **Skip** any of them:

1. **Connect a model**: sign in to an **Aldine Account**, or choose **My own subscription or API key**. If you sign in here, Pine applies Octavo's optimized setup right away and lists the models it uses; to keep your own settings, click **I'll use my own settings later**.
2. **How should Pine talk with you?**: your name, and the communication style, technical background and work style you prefer.
3. **Choose how Pine works**: when Pine asks you first. **Auto Approve** is recommended.
4. **Start a conversation**: create a project first, or start right away.

To go through it again, open **More → Guides** in the left sidebar and click **Set up Pine**, the first row, or click **Run again** under **Pine Settings → General → Setup assistant**. If you skipped connecting a model, a **Connect a model** button stays above the text box until you have connected one.

### Sharing one computer

Pine starts with a single user and does not ask who is using it. If family members or colleagues also want to use Pine on this computer, add them under **Pine Settings → Multiple users**; each person keeps their own conversations, projects, memory and model connections. Once there are several users, Pine opens on **Who's using Pine?** first: click your avatar. Tick **Remember my choice on this computer** to open as the last user from then on.

### Choose a language

Pine's interface supports Simplified Chinese, Traditional Chinese, English, Japanese, Korean, Spanish, French, German, and Russian. If it isn't in the language you want:

1. Click the **gear (Open Pine settings)** at the top-left or top-right of the window, or press `Cmd/Ctrl + ,`.
2. Go to **General → Language**.
3. Pick one from the drop-down.

## Next step

Once Pine is installed, continue with [Get started with Octavo](octavo/index.md): sign in to an Aldine Account (skip this if you already have), choose a plan, and send your first message. To use your own key instead, see [Connect other services](connect-models/index.md).

Later, whenever you want to learn how a feature works, open the illustrated guides under **More → Guides** at the top of the left sidebar.
