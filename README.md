# M365 Outlook Daily Summary

This tool fetches your Microsoft 365 Outlook Inbox messages from the last 24 hours and produces a short summary.

## AI Knowledge Website

This workspace also includes a dynamic, browser-based AI knowledge website:

- `index.html` - the page structure and educational content
- `styles.css` - responsive visual design
- `script.js` - search, model filters, model helper, MVP planner, copy buttons, and saved checklist progress
- `assets/ai-knowledge-hero.png` - generated hero image used by the site

Open `index.html` in a browser to view it. The interactive pieces run in the browser with localStorage, so no dev server or build step is required.

Setup (high level):

1. Register an app in Azure AD (Register an application in the Azure portal).
   - Platform: Public client (mobile & desktop)
   - API permissions: `Mail.Read` (Delegated)

2. Install dependencies:

```bash
python -m pip install -r requirements.txt
```

3. Set environment variable `AZURE_CLIENT_ID` to your app's client id.

4. Run the script and follow the device-code sign-in the first time:

```bash
python run_summary.py
```

5. Schedule daily at 8:00 AM using Windows Task Scheduler. Example PowerShell to register the task (edit paths and user):

```powershell
#$exe = "C:\\Path\\To\\python.exe"
#$script = "C:\\Path\\To\\Codex-test\\run_summary.py"
#$action = New-ScheduledTaskAction -Execute $exe -Argument $script
#$trigger = New-ScheduledTaskTrigger -Daily -At 8am
#Register-ScheduledTask -TaskName "M365EmailDailySummary" -Action $action -Trigger $trigger -RunLevel Highest
```

Notes:
- The script uses device-code flow for interactive sign-in once; tokens are cached in `token_cache.bin`.
- The summary is written to `m365_summary_YYYYMMDD.txt` in the current directory or `SUMMARY_OUT_DIR`.
