# OU Linux — Batang (Beta)

**OU Linux** (Orang Utan Linux) is a Debian 13 (`trixie`) based GNU/Linux
distribution for the desktop. This repository documents the **Batang (Beta)**
series.

> ## ⚠️ Beta — test before use
>
> **Batang is in beta.** It is intended for testing and development
> only, not for production use. Installing or running this image
> **may damage your computer**, cause loss of data, or leave the system
> unbootable. Test it in a virtual machine or on a spare machine, back up
> everything first, and do **not** install it on a computer you rely on.

![OU Linux Batang Beta desktop with the Quick Settings panel open](assets/ou-linux-akar-alpha.png)

The project branding uses the orangutan ("Orang Utan") mascot of the OU Linux
distro. The default desktop is Xfce with the customized **OU Menu** launcher, configured
through **OU Setting**, and the **OU Quick Settings** tray panel (clock, date,
Wi-Fi, LAN, Bluetooth and sound).

## Website & download

- **Website:** https://ou-linux.salatigaeventmap.workers.dev (new Worker name; redeploy is required to activate it)
- **Current live site:** https://ou-linux-akar.salatigaeventmap.workers.dev
- **Direct ISO download:** https://pub-2ec95528c38340d6a3d88f97aa7449aa.r2.dev/OU-OS-Batang-Beta-V77.iso

## Latest ISO

| Item | Value |
|------|-------|
| File | `OU-OS-Batang-Beta-V77.iso` |
| Size | 3,599,564,800 bytes (~3.35 GiB) |
| SHA-256 | `e490c611ebaa9d9578f5f968d42683e56c9fea6a99fdf63a7cdac33592b9c8ac` |

The ISO is **not** stored in this Git repository. GitHub rejects files larger
than 100 MB in Git, and release assets are limited to 2 GB per file. The v77
image is hosted on Cloudflare R2 and linked from the website above. The v77 object was uploaded and verified with a signed range request; the public r2.dev host is not reachable from the build machine, so the browser download link still needs a final check.

Verify a downloaded image with:

```bash
sha256sum OU-OS-Batang-Beta-V77.iso
```

## System identity

```
PRETTY_NAME="OU (Orang Utan) Batang (Beta) OS Linux"
NAME="OU (Orang Utan) OS Linux"
VERSION="Batang (Beta)"
VERSION_CODENAME=batang
ID_LIKE=debian
```

## Components

- [Debian](https://www.debian.org/) 13 (`trixie`) — base distribution
- [Xfce](https://xfce.org/) — desktop environment
- [OU Menu](https://github.com/PatrickNoFilter/xfce4-ou-menu-plugin) — customized panel launcher
- [OU Setting](https://github.com/PatrickNoFilter/xfce4-ou-menu-plugin) — settings dialog for OU Menu; controls the day/night theme and the quick-settings opacity slider
- [OU Quick Settings](https://github.com/PatrickNoFilter/ou-quick-settings) — Android-style tray panel for Wi-Fi, LAN, Bluetooth and sound

## Credits

- The Debian Project
- The Xfce Development Team
- Matteo Bonanomi — Meow Menu (upstream of OU Menu)
- Graeme Gott — original Xfce Whisker Menu

## License

This repository's documentation is provided as-is. The ISO image contains
third-party packages, each under its own license; refer to the packages inside
the image for their license terms.
