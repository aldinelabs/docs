---
title: "Maintenance and troubleshooting"
description: "Updates, data location, uninstalling, and common problems."
order: 40
---

# Maintenance and troubleshooting

## Updates, data location, and uninstalling

### Updates

Pine checks for updates every two hours. When a new version is available, Pine shows an **update dialog** with what's new and lets you install it. When an update spans several versions, the dialog lists the notes of each one, newest first. While downloading, it shows the percentage; at 100% it says "Preparing update". When the update is ready, click **Restart and install** in the dialog; Pine restarts and finishes installing only after you do. **Download in background**, or closing the dialog, lets you keep using Pine while it downloads; the foot of the left sidebar shows the progress.

To check right away, or to see which version you have, open **Pine Settings → About**: it shows "Version X.Y.Z"; click **Check for updates**. Clicking the version above the workbench on the right opens the same page and checks for you. If you already have the latest version, it says "Pine is up to date." The same page links to the documentation, release notes and issue reporting.

You can also go back to the download page at any time, download the latest installer, and install over the old version; your data isn't lost.

### Data location

| What | Where |
| --- | --- |
| Projects, sessions, settings, model credentials (including each user's data when there are several users) | The system's app-data directory (macOS: the Pine folder under `~/Library/Application Support/`; Windows: the Pine folder under `%APPDATA%`) |
| The folders you authorized | Your own folders; Pine never moves them |

> [!NOTE]
> To back up Pine's data, **fully quit** Pine first, then copy the entire app-data directory. Model credentials are inside it, so keep the backup safe.

### Fully quitting

If "keep running in the background" is on, closing the window doesn't quit Pine. To quit completely: click the Pine icon in the menu bar (macOS) or notification area (Windows) → **Quit Pine**. Commands and MCP servers the agent started end with it. Quitting is normally quick; if something does not respond, Pine closes by force within 20 seconds. Automations and remote control only work while Pine is running. Opening Pine again while it is running brings back the existing window instead of starting a second Pine.

### Uninstalling

- **macOS**: drag Pine from Applications to the Trash. To also clear its data, delete the app-data directory above.
- **Windows**: Settings → Apps → Installed apps → Pine → Uninstall. To also clear its data, delete the app-data directory above.

Uninstalling doesn't delete any files in the folders you authorized.

## FAQ

**macOS says "can't verify the developer" or "is damaged" when opening Pine.**
See [Install → macOS](getting-started.md#macos): right-click and open it, or click "Open Anyway" in "Privacy & Security", and if needed remove the quarantine flag with the `xattr` command.

**Windows stays on the startup stage / the main window never appears.**
The first launch sets up the sandbox, which needs you to click "Yes" in the UAC prompt. If you declined before, fully close Pine, start it again, and allow it this time.

**It says no model is available, or nothing happens after sending.**
Click the model control at the bottom of the input box and confirm a model is selected. With Octavo, check under **Pine Settings → Octavo** that you are signed in and your usage isn't used up, see [Account and common problems](octavo/account.md); with your own key, check the API key is correct and the account has balance. Finally, make sure your network can reach the provider.

**A network error or timeout after sending.**
If a response ended on an error, first try **Retry** below the error. It is usually a network problem: make sure you can open the provider's website. If you need a proxy, click **Set up** beside **Use a proxy** under **Pine Settings → General** and enter it there; Pine's model requests do not follow the system proxy.

**Costs are rising faster than expected.**
The conversation's cost so far is shown next to **Context usage** at the bottom of the input box; click it to set a **Session cost limit**. To find out which model, kind of work or project the cost comes from, open **More → [Usage](configuration/usage.md)** in the sidebar. For long sessions, click **Compact context now** to compress the context, or start a new session.

**The agent says it has no permission to access a file.**
It can only access the folders the project authorizes. Go to **Pine Settings → Projects → Edit** to add that folder, and choose "Read only" or "Read and write" as needed.

**The agent changed a file it shouldn't have.**
Turn off the looser approval modes and switch back to **Let Me Review**; back up important files first, or set your reference folders to read only.

**I want to report a problem.**
Open an issue on GitHub: https://github.com/aldinelabs/pine/issues. You can also open it from **Pine Settings → About → Report an issue**. Include the Pine version (shown on the same page), your system version, what happened, and a screenshot without sensitive information. **Don't** paste API keys into an issue.

To run on a server or build from source, see [Advanced installs](advanced/index.md).
