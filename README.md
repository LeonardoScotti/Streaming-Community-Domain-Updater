<h1>
  <img src="source/icons/logo.png" alt="Logo" width="42" align="absmiddle" />&nbsp;Streaming-Community Domain Updater
</h1>
A lightweight browser extension for Brave and Google Chrome (Manifest V3) that automatically detects the latest StreamingCommunity domain on browser startup (or via manual check) and updates the URL of all open tabs, preserving the exact path of the movie or episode you were watching.


## Key Features
<table>
  <tr>
    <td width="290" valign="top">
      <img width="346" height="419" alt="image" src="https://github.com/user-attachments/assets/7e9c8928-5a67-41ba-9c7d-c3699738edda" />
    </td>
    <td valign="top">
      <ul>
        <li><b>Automatic Startup Check:</b> Checks for the active domain once when the browser launches, with zero heavy background processes or periodic timers.</li>
        <li><b>Instant Tab Redirection:</b> If you have open tabs pointing to an outdated domain (e.g., <code>https://olddomain.it/titles/1234</code>), the extension automatically redirects them to the new domain (<code>https://newdomain.org/titles/1234</code>).</li>
        <li><b>Manual Check from Popup:</b> Click <b>Check &amp; Update Now</b> inside the popup to verify and sync your open tabs at any time.</li>
        <li><b>Customizable Source URL:</b> Built-in toggle inside the popup to replace the default source link (<code>https://www.streaming-community.fly/</code>) in case it ever changes in the future.</li>
        <li><b>Privacy First:</b> No data is ever collected or sent to external servers; all settings remain stored locally in your browser (<code>chrome.storage.local</code>).</li>
      </ul>
    </td>
  </tr>
</table>


## 📥 Installation (Brave / Chrome)

1. Download this repository by clicking the green **Code** button at the top of the page and selecting **Download ZIP** (or clone it via `git clone`).
2. **Extract the ZIP** into a permanent folder on your computer (e.g., `Documents\streaming-community-domain-updater`) so the browser can keep reading it.
3. Open your browser and navigate to the extensions management page:
   - **Brave:** `brave://extensions`
   - **Chrome:** `chrome://extensions`
4. Enable **Developer mode** using the toggle in the top-right corner.
5. Click **Load unpacked** in the top-left corner and select the **`source`** folder inside the extracted repository (*the one directly containing `manifest.json`*).
6. *(Recommended)* Click the **puzzle piece icon** next to the address bar and pin **Streaming Community Domain Updater** for quick access.
   
## 🔄 How to Update

1. Download the latest version of the repository via **Code → Download ZIP** and overwrite the files inside your local **`source`** folder (or run `git pull` if you cloned the repository).
2. Go to `brave://extensions` (or `chrome://extensions`) and click the **Reload** icon (circular arrow) on the **Streaming Community Domain Updater** card.
   
## 📁 Project Structure

```text
sc-auto-updater/
├── manifest.json       # Manifest V3 configuration and permissions
├── background.js       # Service worker for startup check and tab redirection
├── popup.html          # Popup user interface
├── popup.js            # Popup logic and custom source URL storage
└── icons/              # Extension icons and popup logo (16, 48, 128, 256 px)
```

## ⚠️ Disclaimer

This is an independent utility built solely to automate client-side URL updates for open browser tabs. It is not affiliated with, endorsed by, or connected to any third-party website, and it neither hosts, streams, nor provides access to any media content. Users are responsible for complying with their local laws and the terms of service of the websites they visit.
