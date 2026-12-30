<div align="center">

<img src="pictures/icon.svg" width="112" alt="LOADLEO">

# LOADLEO Download Manager

**Download files, videos, music and torrents.<br>One app for your PC, one for your phone.**

No advertising · No tracking · No account · Free of charge

### [⬇️ Download LOADLEO](../../releases/latest)

| 💻 [PC version](#-pc-version-windows) | 📱 [Mobile version](#-mobile-version-android) |
|:---:|:---:|
| Windows 10 and 11, 64-bit | Android 10 or later |
| `LOADLEO-Setup-1.0.3.exe` | `LOADLEO-1.0.2-….apk` |
| English, සිංහල | English, සිංහල, தமிழ் |

[සිංහලෙන් කියවන්න](README.si.md)

</div>

---

# 💻 PC version (Windows)

**A download manager like the classic ones: click a link in the browser, a small window asks where to save it, and several connections fetch the file at once.**

<div align="center">

<img src="pictures/pc-main.webp" width="97%" alt="The list with running and finished downloads">

**The list, with speed and the pieces of the file**

<img src="pictures/pc-add.webp" width="32%" alt="A small window asks where to save the file">
<img src="pictures/pc-run.webp" width="32%" alt="A running download with its connections">
<img src="pictures/pc-done.webp" width="32%" alt="The download is complete">

**New download · Progress · Complete**

<img src="pictures/pc-torrent.webp" width="97%" alt="A torrent with its files">

**Torrents: choose the files first**

</div>

### Why LOADLEO on the PC?

- **Fast.** Many connections for one file, as far as the server allows it
- **Nothing is lost.** Connection gone, PC restarted, link expired: the part that is there stays, and the download goes on
- **Everything in one place.** Files, videos, music and torrents in one list
- **Quiet.** No advertising, no account, nothing about you is sent to its developer

### Everything it can do

#### ⬇️ Files
- http, https and ftp, with pause and resume
- Takes over the downloads of Chrome and Edge with its own extension
- Small windows for each download, as you know them from classic download managers
- Categories with their own folders, search, schedule, speed limit, shut down when finished
- Finished files are checked by the virus scanner of your PC; nothing is ever started by itself

#### 🎬 Videos and music
- Videos and whole playlists of many sites, with quality and size to choose from
- The best quality is saved as the site gives it, without converting it again
- **MP3 and M4A** from the best sound there is, with the cover picture

#### 🧲 Torrents
- Torrent files and magnet links with libtorrent; you choose the files before it starts
- Seeds, peers, trackers and pieces while it runs, limits for each torrent
- Seeding rules, RSS, proxy, IP filter, and all the settings for those who want them

#### 🌐 Browser
- A browser inside the app, with an ad blocker that can be switched off
- Files go straight into the list; for a video, one button shows every quality with its size

#### 🔒 Safe
- Every update has two signatures, one of them post-quantum (ML-DSA). A changed update is not installed
- Passwords of a proxy are kept encrypted for your Windows user only
- Torrents and magnet links from outside always ask first

#### ✨ Design
- Dark glass, soft light, or as Windows

### Install

1. Download `LOADLEO-Setup-1.0.3.exe` from the [newest release](../../releases/latest) and open it. Everything is inside; about 400 MB of free space are needed. No administrator rights.
2. Windows SmartScreen may show "Windows protected your PC", because the file has no paid certificate and is new. Compare its SHA-256 value first: GitHub shows it beside the file; on your PC, `Get-FileHash <file>` in PowerShell. If both are the same, choose **More info**, then **Run anyway**.
3. For the downloads of Chrome and Edge: open **Settings > Browser** in the app and follow the three steps there.

**Updates:** the app asks GitHub once a day and tells you when there is a newer version. The update is checked and then installed by itself when you close or open the app, or while nobody uses it; a switch in **Settings > Update** turns that off. `LOADLEO-Update.llu` in the release is the file it reads; you can also choose it by hand in **Settings > Update**.

### Good to know

- LOADLEO does not get around copy protection (DRM), payment, logins or country locks.
- YouTube and others sometimes ask for a sign-in. Then the download does not work.
- Websites see your IP address, and in a torrent the other people see it too, unless you use a VPN. No protection is complete.
- **Download only what you may:** your own files, free works, or what the owner allows. Respect the terms of the sites and the copyright law of your country.

---

# 📱 Mobile version (Android)

**Download videos, music, photos and files. Browse without ads. Play everything.<br>One beautiful app for Android.**

<div align="center">

<img src="pictures/home.png" width="24%" alt="The start page of the browser">
<img src="pictures/quality.png" width="24%" alt="A video with its qualities and sizes">
<img src="pictures/downloads.png" width="24%" alt="Three downloads at the same time">
<img src="pictures/library.png" width="24%" alt="The library with videos">

**Start · Quality and size · Fast downloads · Library**

<img src="pictures/page.png" width="24%" alt="A web page under the glass bar">
<img src="pictures/photos.png" width="24%" alt="The library with photos">
<img src="pictures/music.png" width="24%" alt="The music player">
<img src="pictures/light.png" width="24%" alt="The light look">

**Browser · Photos · Music player · Light look**

<img src="pictures/player.png" width="97%" alt="The video player, sideways">

**Video player**

</div>

### Why LOADLEO?

- **One app instead of five.** Browser, downloader, video player, music player and a private safe
- **You see what you get.** Quality and size are shown before the download starts
- **It keeps going.** Close the app, switch the screen off: the download is finished in the background
- **It leaves you alone.** No advertising, no account, nothing about you is sent to its developer

### Everything it can do

#### ⬇️ Downloads
- Videos, music, photos, documents and apps, from links and from web pages
- Several connections for each file and three files at a time; small files first
- Pause and resume, also after the connection was lost
- Quality from small files up to 4K, where the site offers it
- **MP3:** the sound of a video as a music file with its name and picture
- Copy or share a link: LOADLEO sees it when you open the app and offers the download
- Everything lands in tidy folders: `Movies`, `Music`, `Pictures`, `Download`

#### 🌐 Browser
- Tabs, tab groups and private tabs
- **Ad and tracker blocker**, with a warning before known harmful sites
- Finds the videos, music and pictures of the page you are on
- Dark websites, pull to refresh, find in page, bookmarks and history
- Can be the default browser of your phone

#### ▶️ Player and library
- Video: swipe for volume, brightness and position; speed, subtitles, small window, screen lock
- Keep a picture of a video, or make a GIF of it
- Music: equalizer, sleep timer, favorites and your own lists; it goes on in the background, with controls on the lock screen
- Videos, music, photos and files each in their own place; rename, move and select many at once

#### 🔒 Private
- App lock with PIN, pattern or password, fingerprint or face
- Private files are encrypted (AES-256) and leave the gallery
- Videos of YouTube, TikTok, Instagram and Facebook are in "Video"; videos of all other websites are listed apart, behind the screen lock
- The app's own connections use post-quantum key exchange (X25519MLKEM768) where the server knows it

#### 🧰 Tools
- Check a file or a link before you open it
- Many links at once: paste a list and download everything
- Convert and cut: music out of a video, or only a part of a file
- Speed test, QR codes (read on the phone itself), free up storage

#### ✨ Design
- Live glass that blurs and bends what lies behind it, in dark and light
- For small phones, large phones, foldables and tablets, upright and sideways

### Install

| Your phone | File |
|---|---|
| Phones of the last years (64-bit) | `LOADLEO-…-arm64.apk`, the smallest |
| Every other phone, or if you are not sure | `LOADLEO-…-universal.apk` |

1. Open the [newest version](../../releases/latest) on your phone and tap the file.
2. Android asks once whether your browser may install apps. Allow it and tap **Install**.
3. Android may say "App scan recommended", because the app is new. Tap **Scan app**, then **Install**.
4. The app tells you when there is a newer version: it asks GitHub once a day. You can switch that off, or look yourself, in Settings, About LOADLEO, Updates. Nothing is installed without your tap.

**Is it the real file?** Compare its SHA-256 value with `SHA256SUMS` of the same release. In PowerShell: `Get-FileHash <file>`

### Good to know

- LOADLEO does not get around copy protection (DRM), payment, logins or country locks.
- Some sites, YouTube too, sometimes ask "Sign in to confirm you're not a bot". Then the download does not work.
- YouTube does not work on 32-bit phones yet.
- Websites see your IP address, as with every browser, unless you use a VPN. No protection is complete.
- **Download only what you may:** your own videos, free works, or what the owner allows. Respect the terms of the sites and the copyright law of your country.

---

## Something does not work?

Open an [issue](../../issues): PC or phone, version of Windows or Android, version of LOADLEO, what you did and what happened. Please no private links, names or pictures; everybody can read issues.

---

<sub>**PC version:** FFmpeg and aria2 are inside with their source (`tools\source`), and yt-dlp, Deno, libtorrent, uBlock Origin Lite and others; all names, licenses and addresses are in the app under Settings, Update, Licences. The programs in the pictures (Blender, Notepad++, PuTTY, 7-Zip, Debian) belong to their owners and have nothing to do with LOADLEO.</sub>

<sub>**Mobile version:** The names and licenses of all libraries are in the app under Settings, "Free software in this app". The MP3 encoder is [jump3r](https://git.iem.at/sciss/jump3r) (LGPL); whoever wants to use the app with another version of it, please open an issue. LOADLEO is not connected with YouTube, TikTok, Instagram, Facebook, Google or any other site; all names belong to their owners.</sub>

<sub>In the pictures: "Big Buck Bunny", "Sintel" and "Elephants Dream", © Blender Foundation, CC BY; photos by NASA; the web page is "Butterfly" of Wikipedia, CC BY-SA 4.0, with a photo by fesoj, CC BY 2.0. None of them has anything to do with LOADLEO.</sub>
