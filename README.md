# OU Linux — Cabang (Beta)

**OU Linux** (Orang Utan Linux) is a Debian 13 (`trixie`) based GNU/Linux
distribution for the desktop. This repository documents the **Cabang (Beta)**
series.

> ## ⚠️ Beta — test before use
>
> **Cabang is in beta.** It is intended for testing and development
> only, not for production use. Installing or running this image
> **may damage your computer**, cause loss of data, or leave the system
> unbootable. Test it in a virtual machine or on a spare machine, back up
> everything first, and do **not** install it on a computer you rely on.

![OU Linux Cabang Beta desktop with the Quick Settings panel open](assets/ou-linux-akar-alpha.png)

The project branding uses the orangutan ("Orang Utan") mascot of the OU Linux
distro. The default desktop is **OU Desktop**, a shell built on Xfce's window
manager (`xfwm4`) and settings daemon, with the customized **OU Menu** launcher,
configured through **OU Setting**, and the **OU Quick Settings** tray panel
(clock, date, Wi-Fi, LAN, Bluetooth and sound).

## Website & download

- **Website:** https://ou-linux.salatigaeventmap.workers.dev
- **Legacy URL:** https://ou-linux-akar.salatigaeventmap.workers.dev (still responds)
- **Direct ISO download:** https://pub-2ec95528c38340d6a3d88f97aa7449aa.r2.dev/OU-Linux-Cabang-Beta-V136.iso

## Latest ISO

| Item | Value |
|------|-------|
| File | `OU-Linux-Cabang-Beta-V136.iso` |
| Size | 3,549,417,472 bytes (~3.31 GiB) |
| SHA-256 | `98d782077d8c5e4fac1ca5d83f4dde529fa420f038bdf00047208805a67ffedf` |

The ISO is **not** stored in this Git repository. GitHub rejects files larger
than 100 MB in Git, and release assets are limited to 2 GB per file. The v136
image is hosted on Cloudflare R2 and linked from the website above. The v136 object was uploaded and verified with a signed range request, and the public download URL responds with HTTP 200 and the expected content length.

Verify a downloaded image with:

```bash
sha256sum OU-Linux-Cabang-Beta-V136.iso
```

## Screenshots

| Desktop | Applications |
|---------|--------------|
| <img src="site/assets/ou-desktop.webp" alt="OU Linux desktop with the panel at the top and the dock at the bottom" width="480"> | <img src="site/assets/ou-applications.webp" alt="Applications menu listing the installed apps and AI agents" width="480"> |
| **Quick Settings** | **OU Settings** |
| <img src="site/assets/ou-quick-settings.webp" alt="Quick Settings panel with Ethernet, sound, SSH, night mode and the date" width="480"> | <img src="site/assets/ou-settings-appearance-window.webp" alt="OU Settings window showing the Appearance page" width="480"> |
| **OU Settings — Appearance** | **Terminal** |
| <img src="site/assets/ou-settings-appearance.webp" alt="OU Settings appearance page with day and night themes, wallpaper and accent colours" width="480"> | <img src="site/assets/ou-terminal-monitor.webp" alt="OU Terminal running a system monitor with CPU, memory and disk usage" width="480"> |
| **OU Update Manager** | **Files** |
| <img src="site/assets/ou-update-manager.webp" alt="OU Update Manager reporting that no updates are available" width="480"> | <img src="site/assets/ou-files-home.webp" alt="File manager showing the home folders and mounted volumes" width="480"> |
| **Files — Volumes** | **Image viewer** |
| <img src="site/assets/ou-files-volumes.webp" alt="File manager showing mounted volumes including a Ventoy USB drive" width="480"> | <img src="site/assets/ou-image-viewer.webp" alt="Image viewer displaying a screenshot at a high zoom level" width="480"> |

More screenshots and artwork are on the [website](https://ou-linux.salatigaeventmap.workers.dev).

## System identity

```
PRETTY_NAME="OU (Orang Utan) Batang (Beta) OS Linux"
NAME="OU (Orang Utan) OS Linux"
VERSION="Batang (Beta)"
VERSION_CODENAME=batang
ID_LIKE=debian
```

## Tested hardware

The Cabang Beta image has only been tested on the machine below. Other hardware may work, but it has not been verified.

| | |
|---|---|
| CPU | Intel Core i5-6500 (4 cores, 4 threads, 3.20 GHz, VT-x) |
| Graphics | Intel HD Graphics 530 (integrated) |
| Memory | 16 GB (15 GiB usable) |
| Storage | V-GEN08MX23AR512HYNVME 512 GB NVMe, Seagate ST3500312CS 500 GB SATA |
| Motherboard | AFOX IH110-MA4 (BIOS 5.12, 2022-06-18) |
| Network | Realtek RTL8111/8168/8411 Gigabit Ethernet |
| Audio | Intel 100 Series/C230 HD Audio |
| Display | 1920×1080 over HDMI |

## Components

OU Linux develops its own desktop software in-house to complement the distribution.

- [Debian](https://www.debian.org/) 13 (`trixie`) — base distribution
- [Xfce](https://xfce.org/) components used by OU Desktop: `xfwm4` (window manager) and `xfce4-settings`
- [OU Desktop](https://github.com/PatrickNoFilter/ou-desktop) — desktop shell, panel and session
- [OU Menu](https://github.com/PatrickNoFilter/xfce4-ou-menu-plugin) — customized panel launcher
- [OU Setting](https://github.com/PatrickNoFilter/xfce4-ou-menu-plugin) — settings dialog for OU Menu; controls the day/night theme and the quick-settings opacity slider
- [OU Quick Settings](https://github.com/PatrickNoFilter/ou-quick-settings) — Android-style tray panel for Wi-Fi, LAN, Bluetooth and sound
- [OU File Manager](https://github.com/PatrickNoFilter/ou-file-manager) — Rust file manager
- [OU Clip](https://github.com/PatrickNoFilter/ou-clip) — clipboard history manager
- [OU Update Manager](https://github.com/PatrickNoFilter/ou-update-manager) — tray update manager with per-package risk assessment, impact analysis and recovery guidance
- [OU Themes](https://github.com/PatrickNoFilter/ou-themes) — GTK/Xfce themes and icon sets
- [OU Terminal](https://github.com/PatrickNoFilter/ou-terminal) — Rust terminal

## Credits

- The Debian Project
- The Xfce Development Team
- Matteo Bonanomi — Meow Menu (upstream of OU Menu)
- Graeme Gott — original Xfce Whisker Menu

## License

This repository's documentation is provided as-is. The ISO image contains
third-party packages, each under its own license; refer to the packages inside
the image for their license terms.
