/* OU Linux website — single file to edit when publishing a new release.
   Add each public download URL to `mirrors`. Until then the page honestly
   shows a "link not published yet" state instead of a broken download. */
window.OU_CONFIG = {
  project: "OU Linux",
  fullName: "Orang Utan Linux",
  release: "Cabang Beta v136",
  version: "v136",
  codename: "Cabang",
  status: "Beta",
  file: "OU-Linux-Cabang-Beta-V136.iso",
  sizeBytes: 3549417472,
  sha256: "98d782077d8c5e4fac1ca5d83f4dde529fa420f038bdf00047208805a67ffedf",
  base: "Debian 13 (trixie)",
  desktop: "Xfce",
  sourceUrl: "https://github.com/PatrickNoFilter/ou-linux",
  repoMenu: "https://github.com/PatrickNoFilter/xfce4-ou-menu-plugin",
  repoQuickSettings: "https://github.com/PatrickNoFilter/ou-quick-settings",
  mirrors: [
    {
      name: "Cloudflare R2",
      url: "https://pub-2ec95528c38340d6a3d88f97aa7449aa.r2.dev/OU-Linux-Cabang-Beta-V136.iso",
      note: "Direct ISO download - 3.31 GiB"
    }
  ]
};
