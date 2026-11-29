/* OU Linux website — single file to edit when publishing a new release.
   Add each public download URL to `mirrors`. Until then the page honestly
   shows a "link not published yet" state instead of a broken download. */
window.OU_CONFIG = {
  project: "OU Linux",
  fullName: "Orang Utan Linux",
  release: "Batang Beta v77",
  version: "v77",
  codename: "Batang",
  status: "Beta",
  file: "OU-OS-Batang-Beta-V77.iso",
  sizeBytes: 3599564800,
  sha256: "e490c611ebaa9d9578f5f968d42683e56c9fea6a99fdf63a7cdac33592b9c8ac",
  base: "Debian 13 (trixie)",
  desktop: "Xfce",
  sourceUrl: "https://github.com/PatrickNoFilter/ou-linux",
  repoMenu: "https://github.com/PatrickNoFilter/xfce4-ou-menu-plugin",
  repoQuickSettings: "https://github.com/PatrickNoFilter/ou-quick-settings",
  mirrors: [
    {
      name: "Cloudflare R2",
      url: "https://pub-2ec95528c38340d6a3d88f97aa7449aa.r2.dev/OU-OS-Batang-Beta-V77.iso",
      note: "Direct ISO download - 3.35 GiB"
    }
  ]
};
