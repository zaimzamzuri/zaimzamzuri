<div align="center">

<h1>Build it. Launch it. Own it.</h1>

<p><b>Free, open-source software that takes your idea from your PC to your own server,</b><br>
plus small Windows tools that each fix one thing well.<br>
No paid tiers, no accounts, no lock-in: every piece is yours to keep.</p>

<p><kbd>&nbsp;1&nbsp;·&nbsp;Build on your PC&nbsp;</kbd> → <kbd>&nbsp;2&nbsp;·&nbsp;Launch a finished SaaS&nbsp;</kbd> → <kbd>&nbsp;3&nbsp;·&nbsp;Own the server it runs on&nbsp;</kbd></p>

<p><a href="https://zaimzamzuri.github.io"><b>zaimzamzuri.github.io</b></a> · every project in one place</p>

</div>

<br>

## From idea to your own server

<table>
<tr>
<td width="33%" valign="top">

<a href="https://zaimzamzuri.github.io/own-devkit/"><img src="https://zaimzamzuri.github.io/own-devkit/devkit-mark.svg" width="52" height="52" alt="OWN DevKit"></a>

<sub><b>STEP 1 · BUILD</b></sub><br>
<b><a href="https://zaimzamzuri.github.io/own-devkit/">OWN DevKit</a></b>

**Your whole dev kit on any Windows PC.**

- PHP, Node.js, Python, Go and databases, side by side, from their makers' official builds
- Drop a project in and it runs at `NAME.localhost`
- Portable on a USB stick, editor included. No admin rights
- Backups on your schedule, and one click to publish to your server

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/own-devkit?label=latest&color=b8391f)](https://github.com/zaimzamzuri/own-devkit/releases/latest)

[Website](https://zaimzamzuri.github.io/own-devkit/) · [Download](https://github.com/zaimzamzuri/own-devkit/releases/latest) · [Code](https://github.com/zaimzamzuri/own-devkit)

</td>
<td width="33%" valign="top">

<a href="https://zaimzamzuri.github.io/launch-x/"><img src="https://zaimzamzuri.github.io/launch-x/img/logo.png" width="52" height="52" alt="LaunchX"></a>

<sub><b>STEP 2 · LAUNCH</b></sub><br>
<b><a href="https://zaimzamzuri.github.io/launch-x/">LaunchX</a></b>

**A finished SaaS, so your time goes into your product.**

- Sign-in, SSO, plans, payments, invoices, a store, an admin panel and an API, already built
- Plain PHP: no framework, zero dependencies, the home page built in about 7 ms
- Tested end to end before every release
- MIT licence: build on it, sell it, keep your code

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/launch-x?label=latest&color=c2410c)](https://github.com/zaimzamzuri/launch-x/releases/latest)

[Website](https://zaimzamzuri.github.io/launch-x/) · [Quick start](https://github.com/zaimzamzuri/launch-x#quick-start) · [Code](https://github.com/zaimzamzuri/launch-x)

</td>
<td width="33%" valign="top">

<a href="https://zaimzamzuri.github.io/project-own/"><img src="https://zaimzamzuri.github.io/project-own/own-mark.svg" width="52" height="52" alt="Project OWN (Open Web Node)"></a>

<sub><b>STEP 3 · OWN</b></sub><br>
<b><a href="https://zaimzamzuri.github.io/project-own/">Project OWN</a></b> (Open Web Node)

**Your own server, set up in one line.**

- Websites, apps, email, backups and game servers, on a cheap VPS or an old PC
- A step-by-step panel in plain words, in about 37 MB of memory
- Never phones home. Remove the panel and your sites keep running
- Early beta: try it on a spare machine first

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/project-own?label=latest&color=b8391f)](https://github.com/zaimzamzuri/project-own/releases/latest)

[Website](https://zaimzamzuri.github.io/project-own/) · [Install](https://github.com/zaimzamzuri/project-own#install) · [Code](https://github.com/zaimzamzuri/project-own)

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

## Small tools for your Windows PC

<table>
<tr>
<td width="33%" valign="top">

<a href="https://zaimzamzuri.github.io/riftline/"><img src="https://zaimzamzuri.github.io/riftline/img/riftline.svg" width="44" height="44" alt="Riftline"></a>

<b><a href="https://zaimzamzuri.github.io/riftline/">Riftline</a></b>

**Lower your ping. Free.** Finds a faster route to your game's server and puts only your game on it, through a relay you run. The relay is one line on Linux, or one click on Project OWN.

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/riftline?label=latest&color=0e7490)](https://github.com/zaimzamzuri/riftline/releases/latest)

[Download](https://github.com/zaimzamzuri/riftline/releases/latest/download/Riftline.exe) · [Website](https://zaimzamzuri.github.io/riftline/) · [Code](https://github.com/zaimzamzuri/riftline)

</td>
<td width="33%" valign="top">

<a href="https://zaimzamzuri.github.io/oled-saver/"><img src="https://zaimzamzuri.github.io/oled-saver/mark.svg" width="44" height="44" alt="OLED Saver"></a>

<b><a href="https://zaimzamzuri.github.io/oled-saver/">OLED Saver</a></b>

**Burn-in protection for just your OLED.** Blanks the screens you pick when you're away, or runs a swapping pixel pattern, while the rest of your desk stays on. About 100 KB.

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/oled-saver?label=latest&color=0969da)](https://github.com/zaimzamzuri/oled-saver/releases/latest)

[Download](https://github.com/zaimzamzuri/oled-saver/releases/latest/download/OledSaver.exe) · [Website](https://zaimzamzuri.github.io/oled-saver/) · [Code](https://github.com/zaimzamzuri/oled-saver)

</td>
<td width="33%" valign="top">

<a href="https://zaimzamzuri.github.io/dns-picker/"><img src="https://zaimzamzuri.github.io/dns-picker/mark.svg" width="44" height="44" alt="DNS Picker"></a>

<b><a href="https://zaimzamzuri.github.io/dns-picker/">DNS Picker</a></b>

**The fastest DNS for your PC, measured, not guessed.** Times worldwide and regional DNS services from your own PC, switches in one click, and switches back in one more. About 100 KB.

[![Latest release](https://img.shields.io/github/v/release/zaimzamzuri/dns-picker?label=latest&color=1658d2)](https://github.com/zaimzamzuri/dns-picker/releases/latest)

[Download](https://github.com/zaimzamzuri/dns-picker/releases/latest/download/DnsPicker.exe) · [Website](https://zaimzamzuri.github.io/dns-picker/) · [Code](https://github.com/zaimzamzuri/dns-picker)

</td>
</tr>
</table>

## Start in one line

On your Windows PC:

```powershell
# OWN DevKit: no admin rights, opens when it's done
irm https://github.com/zaimzamzuri/own-devkit/releases/latest/download/install.ps1 | iex

# Riftline
irm https://zaimzamzuri.github.io/riftline/win | iex
```

On a fresh Debian or Ubuntu server:

```sh
# Project OWN (Open Web Node): then finish in the browser, step by step
curl -fsSL https://zaimzamzuri.github.io/project-own/install | sudo bash

# Or only a Riftline relay
curl -fsSL https://zaimzamzuri.github.io/riftline/relay | sudo bash
```

## What every project promises

| | |
|:---|:---|
| **Free,&nbsp;all&nbsp;of&nbsp;it** | No paid tier, no licence key, no feature held back for a "pro" plan. |
| **Yours&nbsp;to&nbsp;keep** | Open source, running on your PC or your server. Nothing to rent, no account to make. |
| **No&nbsp;lock&#8209;in** | Plain code and standard config files. Remove Project OWN and your sites keep running; LaunchX is PHP you can read top to bottom. |
| **Light** | OLED Saver and DNS Picker are about 100 KB each, a LaunchX home page builds in about 7 ms, the Project OWN panel and its helper use about 37 MB. |
| **Private** | No ads, no tracking, no telemetry. |

<sub>Licences: AGPL-3.0 for Project OWN and OWN DevKit, so they stay open, changed versions included. MIT for LaunchX, Riftline, OLED Saver and DNS Picker, so you can build on them freely.</sub>

<div align="center">

<br>

**[zaimzamzuri.github.io](https://zaimzamzuri.github.io)**<br>
<sub>Found a bug or have an idea? Open an issue on that project's repo.</sub>

</div>
