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
distro. The default desktop is Xfce with the customized **OU Menu** launcher, configured
through **OU Setting**, and the **OU Quick Settings** tray panel (clock, date,
Wi-Fi, LAN, Bluetooth and sound).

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
