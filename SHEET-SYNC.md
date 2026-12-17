# Connect Fuel to your Google Sheet (one-time, about 2 minutes)

This lets Fuel send your daily totals to a **Fuel Log** tab in your *Macros Calculator* sheet. Your Daily Macros widget reads that tab. Your other tabs are never changed.

1. Open your **Macros Calculator** sheet on a computer.
2. Click **Extensions → Apps Script**.
3. Delete what's in the editor, then paste everything from [`sheet-sync.gs`](sheet-sync.gs). Click the 💾 Save icon.
4. Click **Deploy → New deployment**. Click the ⚙️ gear next to "Select type" and choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, then **Authorize access**, pick your Google account, and allow it. If Google warns that the app isn't verified, click **Advanced → Go to (project name)**. It's your own script.
6. Copy the **Web app URL** (it ends in `/exec`).
7. In Fuel, go to **Settings → Google Sheet sync**, paste the URL, and tap **Sync now**.

A **Fuel Log** tab appears in your sheet with today's totals. From then on Fuel updates it a second or two after every change.

**Why "Anyone"?** Fuel runs on your phone without a Google sign-in, so the script must accept requests without one. The link is long and random, and it can only rewrite the Fuel Log tab. Don't share it.
