<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/masthead-dark.svg">
  <img src=".github/readme/masthead-light.svg" width="830" alt="zaimzamzuri. Free and open source: Windows, Linux servers, PHP, AI. No accounts, no ads, no tracking. Nine tools, every feature free. Build it. Launch it. Own it.">
</picture>

<div align="center">

<p><b>Free, open-source software that takes your idea from your PC to your own server,</b><br>
sales funnels and checkout for people who sell online,<br>
free AI from eleven services and your own PCs, in one app,<br>
and small Windows tools that each fix one thing well.<br>
No paid tiers, no accounts, no lock-in: every piece is yours to keep.</p>

<p><kbd>&nbsp;1&nbsp;·&nbsp;Build on your PC&nbsp;</kbd> → <kbd>&nbsp;2&nbsp;·&nbsp;Launch a finished SaaS&nbsp;</kbd> → <kbd>&nbsp;3&nbsp;·&nbsp;Own the server it runs on&nbsp;</kbd></p>

<p><a href="https://zaimzamzuri.my"><b>zaimzamzuri.my</b></a> · every project in one place</p>

</div>

<br>

## From idea to your own server

<table>
<tr>
<td width="33%" valign="top">

<a href="https://zaimzamzuri.my/own-devkit/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://zaimzamzuri.my/own-devkit/img/app-projects-dark.webp"><img src="https://zaimzamzuri.my/own-devkit/img/app-projects-light.webp" width="100%" alt="The OWN DevKit window, Projects: four projects running on one PC, each at its .localhost address."></picture></a><br>
<sub><b>PLATE I.</b> Four projects, one PC.</sub>

<sub><b>STEP 1 · BUILD</b></sub><br>
<a href="https://zaimzamzuri.my/own-devkit/"><img src="https://zaimzamzuri.my/own-devkit/devkit-mark.svg" width="22" height="22" alt=""></a>&nbsp;<b><a href="https://zaimzamzuri.my/own-devkit/">OWN DevKit</a></b>

**Your whole dev kit on any Windows PC or Mac.**

- PHP, Node.js, Python, Go and databases, side by side, from their makers' official builds
- Drop a project in and it runs at `NAME.localhost`
- Portable on a USB stick, editor included. No admin rights
- Backups on your schedule, and one click to publish to your server

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/own-devkit?label=latest&color=b8391f)](https://github.com/zaimzamzuri/own-devkit/releases/latest)

[Website](https://zaimzamzuri.my/own-devkit/) · [Download](https://github.com/zaimzamzuri/own-devkit/releases/latest) · [Code](https://github.com/zaimzamzuri/own-devkit)

</td>
<td width="33%" valign="top">

<a href="https://zaimzamzuri.my/launch-x/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/plate-launchx-dark.webp"><img src=".github/readme/plate-launchx-light.webp" width="100%" alt="The LaunchX admin statistics page: sign-ins, paying users, revenue, new users and a revenue-by-month chart."></picture></a><br>
<sub><b>PLATE II.</b> Who signs in, who pays.</sub>

<sub><b>STEP 2 · LAUNCH</b></sub><br>
<a href="https://zaimzamzuri.my/launch-x/"><img src="https://zaimzamzuri.my/launch-x/img/logo.png" width="22" height="22" alt=""></a>&nbsp;<b><a href="https://zaimzamzuri.my/launch-x/">LaunchX</a></b>

**A finished SaaS, so your time goes into your product.**

- Sign-in, SSO, plans, payments, invoices, a store, an admin panel and an API, already built
- Plain PHP: no framework, zero dependencies, the home page built in about 7 ms
- Tested end to end before every release
- MIT licence: build on it, sell it, keep your code

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/launch-x?label=latest&color=c2410c)](https://github.com/zaimzamzuri/launch-x/releases/latest)

[Website](https://zaimzamzuri.my/launch-x/) · [Quick start](https://github.com/zaimzamzuri/launch-x#quick-start) · [Code](https://github.com/zaimzamzuri/launch-x)

</td>
<td width="33%" valign="top">

<a href="https://zaimzamzuri.my/project-own/"><picture><img src="https://zaimzamzuri.my/project-own/img/apps.webp" width="100%" alt="The Apps page of Project OWN (Open Web Node): Uptime Kuma, Vaultwarden, Forgejo and Roundcube webmail running, each at its own address."></picture></a><br>
<sub><b>PLATE III.</b> Apps on a server you own.</sub>

<sub><b>STEP 3 · OWN</b></sub><br>
<a href="https://zaimzamzuri.my/project-own/"><img src="https://zaimzamzuri.my/project-own/own-mark.svg" width="22" height="22" alt=""></a>&nbsp;<b><a href="https://zaimzamzuri.my/project-own/">Project OWN</a></b> (Open Web Node)

**Your own server, set up in one line.**

- Websites, apps, email, backups and game servers, on a cheap VPS or an old PC
- A step-by-step panel in plain words, in about 37 MB of memory
- Never phones home. Remove the panel and your sites keep running
- Early beta: try it on a spare machine first

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/project-own?label=latest&color=b8391f)](https://github.com/zaimzamzuri/project-own/releases/latest)

[Website](https://zaimzamzuri.my/project-own/) · [Install](https://github.com/zaimzamzuri/project-own#install) · [Code](https://github.com/zaimzamzuri/project-own)

</td>
</tr>
</table>

## How they fit together

```mermaid
flowchart LR
    dev["OWN DevKit<br/>on your PC"]
    lx["LaunchX<br/>plain PHP, MIT"]
    app["Your SaaS"]
    own["Project OWN<br/>(Open Web Node)<br/>hosts it on your server"]
    pad["#160;#160;#160;#160;#160;#160;"]
    dev -->|"runs it"| app
    lx -->|"start from it"| app
    app -->|"publish in one click"| own
    dev -.->|"fetches its backups, encrypted"| own
    own ~~~ pad
    classDef ownk stroke:#e4572e,stroke-width:2px
    classDef lxk stroke:#f97316,stroke-width:2px
    class dev,own ownk
    class lx lxk
    classDef ghost fill:transparent,stroke:transparent,color:transparent
    class pad ghost
```

Each piece works on its own, and each is better with the others: OWN DevKit gives a LaunchX app the PHP and database it needs on your PC, publishes it to your Project OWN server, and keeps an encrypted copy of that server's backups at home.

## Online without a server

<table>
<tr>
<td width="50%" valign="top">

<a href="https://zaimzamzuri.my/skyrig/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/plate-skyrig-dark.svg"><img src=".github/readme/plate-skyrig-light.svg" width="100%" alt="Skyrig. The app my-shop hangs from three clouds: TiDB Cloud for the database, Cloudflare R2 for files and Cloud Run as the server. It is online while the computer is switched off."></picture></a><br>
<sub><b>PLATE IV.</b> The computer is off. The app is online.</sub>

</td>
<td width="50%" valign="top">

<sub><b>OR STEP 3 · NO SERVER</b></sub><br>
<a href="https://zaimzamzuri.my/skyrig/"><img src="https://zaimzamzuri.my/skyrig/favicon.svg" width="22" height="22" alt=""></a>&nbsp;<b><a href="https://zaimzamzuri.my/skyrig/">Skyrig</a></b>

**Free cloud hosting for websites, shops and apps, on accounts that belong to you.**

- Five levels with a guided setup: from a static site to an app in two regions with a load balancer and encrypted offsite backups
- Laravel, Next.js, Django, Rails, Spring Boot, ASP.NET Core and more, with MySQL, PostgreSQL or SQLite. [Nine real apps to start from](https://github.com/zaimzamzuri/skyrig#nine-real-apps-to-start-from)
- Works on your own accounts at Google Cloud Run, TiDB Cloud, Neon, Turso, Cloudflare and Backblaze. A website cannot cost anything; Google can bill above its free amount
- JavaScript or TypeScript? Then one Cloudflare account is enough, database included, with no payment method unless the app keeps files
- Shows what will be made, where, why, and whether it can cost money, before anything exists
- Your AI agent can run it with 23 tools over MCP. Only you can approve
- Goes on after a crash, goes back to an earlier version with one click, and stops all changes with one button
- The clouds were not tried with real accounts yet: open an issue if something needs a fix

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/skyrig?label=latest&color=b93800)](https://github.com/zaimzamzuri/skyrig/releases/latest)

[Website](https://zaimzamzuri.my/skyrig/) · [Guide](https://github.com/zaimzamzuri/skyrig/blob/main/docs/GUIDE.md) · [What is free](https://github.com/zaimzamzuri/skyrig#what-is-free-and-what-is-not) · [Code](https://github.com/zaimzamzuri/skyrig)

</td>
</tr>
</table>

## For sellers and marketers

<table>
<tr>
<td width="50%" valign="top">

<a href="https://zaimzamzuri.my/venturi/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://zaimzamzuri.my/venturi/img/studio-dark.webp"><img src="https://zaimzamzuri.my/venturi/img/studio-light.webp" width="100%" alt="Venturi Studio's Today page: sales, orders, visitors and conversion, sales for the last 14 days, each flow drawn as a stream of visitors that narrows to sales, and the latest orders."></picture></a><br>
<sub><b>PLATE V.</b> Wide where visitors arrive, narrow where they pay.</sub>

</td>
<td width="50%" valign="top">

<sub><b>THEN · SELL IT</b></sub><br>
<b><a href="https://zaimzamzuri.my/venturi/">Venturi</a></b>

**Sales funnels and checkout you own. Narrow the path, speed up the sale.**

- Your ad money lands on a page that's already built: a published sales page answered in 0.57 ms (median of 500 requests on a test server)
- Every lead and sale sent to Meta and TikTok from your server too, so ad blockers and iPhones don't hide them (Google gets them from the page)
- See which ads pay: each campaign's spend next to the sales it brought, with ROAS and cost per order
- A sales page that answers back: buyers ask in a chat and get your answers at once, and your own AI key (Claude, OpenAI, Gemini or a model on your server) answers the rest from your pages, with prices only from your products
- More from every buyer: order bumps, one-click upsells, downsells and discount codes
- Get paid every month: subscriptions and payment plans that work with FPX too, and members-only pages buyers open with an emailed link
- 14 online payment services (FPX through five of them), cash on delivery and bank transfer, or add one as a zip
- Couriers booked from the order (EasyParcel, Delyva), tax, and invoices with LHDN MyInvois e-invoices
- Affiliates who earn only on sales that stay paid, and daily backups sealed with your passphrase on S3 or SFTP
- Free and open source: nothing to pay per funnel, per contact or per store

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/venturi?label=latest&color=c23a1c)](https://github.com/zaimzamzuri/venturi/releases/latest)

[Website](https://zaimzamzuri.my/venturi/) · [Install](https://github.com/zaimzamzuri/venturi#install) · [Code](https://github.com/zaimzamzuri/venturi)

</td>
</tr>
</table>

## AI without the bill

<table>
<tr>
<td width="50%" valign="top">

<a href="https://zaimzamzuri.my/savonius/"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/plate-savonius-dark.svg"><img src=".github/readme/plate-savonius-light.svg" width="100%" alt="A till prints an example bill from Savonius: three questions, each with its model, its service, its tokens and the price 0.00. The total is 0.00, with a circle around it in blue pen."></picture></a><br>
<sub><b>PLATE VI.</b> The bill that always says 0.00.</sub>

</td>
<td width="50%" valign="top">

<sub><b>ALL ALONG · ASK</b></sub><br>
<a href="https://zaimzamzuri.my/savonius/"><img src="https://zaimzamzuri.my/savonius/favicon.svg" width="22" height="22" alt=""></a>&nbsp;<b><a href="https://zaimzamzuri.my/savonius/">Savonius</a></b>

**Free AI, from every direction. You pay 0.00.**

- The free parts of eleven AI services and the open models on your own PCs, together in one app for Windows and Mac
- Picks a model for every question and tells you why. When one service is used up, the next one takes over, and after them your own PC
- Never spends a cent: a model runs only when its price is proven to be zero, and "not sure" means no
- Works in your projects: it reads and changes files, runs tests, shows the page it builds beside the chat, and asks before it does
- Talks and listens, remembers what matters, makes pictures, music and short clips on your graphics card, and cuts your videos when you ask
- Comes along: write to it through Telegram or Discord, or open the whole app on your phone
- Big jobs go to a team of agents, important questions to several models that you can compare
- Your editor, your scripts and other AIs such as Claude Code can hand it their work
- The connections to the services follow their public documents and were not tried with real accounts yet: open an issue if something needs a fix

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/savonius?label=latest&color=00765a)](https://github.com/zaimzamzuri/savonius/releases/latest)

[Website](https://zaimzamzuri.my/savonius/) · [Download](https://github.com/zaimzamzuri/savonius/releases/latest/download/Savonius-setup.exe) · [What is free](https://github.com/zaimzamzuri/savonius#what-is-free-today) · [Code](https://github.com/zaimzamzuri/savonius)

</td>
</tr>
</table>

## Small tools for your Windows PC

<table>
<tr>
<td width="33%" valign="top">

<a href="https://zaimzamzuri.my/riftline/"><img src="https://zaimzamzuri.my/riftline/img/social.png" width="100%" alt="Riftline: Lower your ping. Skip the scenic route. An example: 92 ms through your provider's detour via Hong Kong, 14 ms through your relay in Singapore."></a><br>
<sub><b>PLATE VII.</b> Skip the scenic route.</sub>

<a href="https://zaimzamzuri.my/riftline/"><img src="https://zaimzamzuri.my/riftline/img/riftline.svg" width="22" height="22" alt=""></a>&nbsp;<b><a href="https://zaimzamzuri.my/riftline/">Riftline</a></b>

**Lower your ping. Free.** Finds a faster route to your game's server and puts only your game on it, through a relay you run. The relay is one line on Linux, or one click on Project OWN.

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/riftline?label=latest&color=0e7490)](https://github.com/zaimzamzuri/riftline/releases/latest)

[Download](https://github.com/zaimzamzuri/riftline/releases/latest/download/Riftline.exe) · [Website](https://zaimzamzuri.my/riftline/) · [Code](https://github.com/zaimzamzuri/riftline)

</td>
<td width="33%" valign="top">

<a href="https://zaimzamzuri.my/oled-saver/"><img src="https://zaimzamzuri.my/oled-saver/social.png" width="100%" alt="OLED Saver: burn-in protection for just your OLED. The OLED in the middle of the desk is blanked while the two screens beside it are left alone."></a><br>
<sub><b>PLATE VIII.</b> Only the OLED goes dark.</sub>

<a href="https://zaimzamzuri.my/oled-saver/"><img src="https://zaimzamzuri.my/oled-saver/oled-saver.svg" width="22" height="22" alt=""></a>&nbsp;<b><a href="https://zaimzamzuri.my/oled-saver/">OLED Saver</a></b>

**Burn-in protection for just your OLED.** Blanks the screens you pick when you're away, or runs a swapping pixel pattern, while the rest of your desk stays on. About 140 KB.

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/oled-saver?label=latest&color=0969da)](https://github.com/zaimzamzuri/oled-saver/releases/latest)

[Download](https://github.com/zaimzamzuri/oled-saver/releases/latest/download/OledSaver.exe) · [Website](https://zaimzamzuri.my/oled-saver/) · [Code](https://github.com/zaimzamzuri/oled-saver)

</td>
<td width="33%" valign="top">

<a href="https://zaimzamzuri.my/dns-picker/"><img src="https://zaimzamzuri.my/dns-picker/social.png" width="100%" alt="DNS Picker: the fastest DNS for your PC, measured, not guessed. A results board ranking DNS services by time from one PC in Asia."></a><br>
<sub><b>PLATE IX.</b> Measured on your own PC.</sub>

<a href="https://zaimzamzuri.my/dns-picker/"><img src="https://zaimzamzuri.my/dns-picker/dns-picker.svg" width="22" height="22" alt=""></a>&nbsp;<b><a href="https://zaimzamzuri.my/dns-picker/">DNS Picker</a></b>

**The fastest DNS for your PC, measured, not guessed.** Times worldwide and regional DNS services from your own PC, switches in one click, and switches back in one more. About 140 KB.

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/dns-picker?label=latest&color=1658d2)](https://github.com/zaimzamzuri/dns-picker/releases/latest)

[Download](https://github.com/zaimzamzuri/dns-picker/releases/latest/download/DnsPicker.exe) · [Website](https://zaimzamzuri.my/dns-picker/) · [Code](https://github.com/zaimzamzuri/dns-picker)

</td>
</tr>
</table>

## Start in one line

On your Windows PC:

```powershell
# OWN DevKit: no admin rights, opens when it's done
irm https://github.com/zaimzamzuri/own-devkit/releases/latest/download/install.ps1 | iex

# Savonius: free AI from eleven services and your own PC, no admin rights, opens when it's done
irm https://zaimzamzuri.my/savonius/win | iex

# Skyrig: free cloud hosting on your own accounts, no admin rights
irm https://zaimzamzuri.my/skyrig/win | iex

# Riftline
irm https://zaimzamzuri.my/riftline/win | iex
```

On your Mac (Apple silicon, macOS 14 or newer), in Terminal:

```sh
# OWN DevKit: no password, opens when it's done
curl -fsSL https://zaimzamzuri.my/own-devkit/mac | sh

# Savonius: free AI, for macOS 15 or newer, no password either
curl -fsSL https://zaimzamzuri.my/savonius/mac | sh

# Skyrig: free cloud hosting on your own accounts (for Linux too)
curl -fsSL https://zaimzamzuri.my/skyrig/get | sh
```

On a fresh Debian or Ubuntu server:

```sh
# Project OWN (Open Web Node): then finish in the browser, step by step
curl -fsSL https://zaimzamzuri.my/project-own/install | sudo bash

# Or only a Riftline relay
curl -fsSL https://zaimzamzuri.my/riftline/relay | sudo bash
```

On any host with PHP 8.3 and MySQL 8 or MariaDB 10.6:

```sh
# Venturi: point the site at its public/ folder, then open it in a browser to install
git clone https://github.com/zaimzamzuri/venturi.git
```

## What every project promises

| | |
|:---|:---|
| **Free,&nbsp;all&nbsp;of&nbsp;it** | No paid tier, no licence key, no feature held back for a "pro" plan. |
| **Yours&nbsp;to&nbsp;keep** | Open source, running on your PC or your server. Nothing to rent, nowhere to sign up. |
| **No&nbsp;lock&#8209;in** | Plain code and standard config files. Remove Project OWN and your sites keep running; LaunchX is PHP you can read top to bottom; Venturi keeps every page, order and contact in your own database; Savonius saves all your chats as plain text whenever you like; remove Skyrig and your apps stay online, in your own accounts. |
| **Light** | OLED Saver and DNS Picker are about 140 KB each, Savonius is a download of about 28 MB, a LaunchX home page builds in about 7 ms, a Venturi sales page answers in about 0.57 ms, the Project OWN panel and its helper use about 37 MB. |
| **Private** | No ads, no tracking, no telemetry. Savonius sends a question only to the service that answers it, says beforehand what that service does with it, and keeps it at home when a model on your own PC answers. |

<sub>Licences: AGPL-3.0 for Project OWN, OWN DevKit, Skyrig, Venturi, Savonius and Riftline, so they stay open, changed versions included. MIT for LaunchX, OLED Saver and DNS Picker, so you can build on them freely.</sub>

<div align="center">

<br>

**[zaimzamzuri.my](https://zaimzamzuri.my)**<br>
<sub>Found a bug or have an idea? Open an issue on that project's repo.</sub>

</div>
