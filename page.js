"use strict";
const SI = {
  skip: "ඇතුළට යන්න", n_install: "Install කරන හැටි", n_faq: "ප්‍රශ්න", lead: "Files, videos, torrents download කරන්න. PC එකටත්, phone එකටත්.",
  free: "Ads නැහැ. Account එකක් ඕන නැහැ. නොමිලේ.", get_pc: "Windows වලට download කරන්න", get_apk: "Android වලට download කරන්න", get_64: "64-bit phones වලට පොඩි file එක",
  pc_h: "PC version එක", pc_p: "Browser එකේ link එකක් click කළාම පොඩි window එකක් ඇවිත් save වෙන තැන අහනවා. Connections කිහිපයකින් එකපාර file එක බානවා.",
  pc1: "එක file එකකට connections කිහිපයක්. Pause, resume වැඩ, connection එක කැඩුණත් ඉතුරු ටික යනවා", pc2: "Torrents, magnet links (libtorrent). ඕන files විතරක් තෝරන්න පුළුවන්",
  pc3: "Sites ගොඩක videos, playlists. නැත්නම් cover එකත් එක්ක MP3 විතරක්", pc4: "Ad blocker එකක් තියෙන browser එකක් ඇතුළෙම. Chrome, Edge වලට extension එකක්",
  pc5: "වර්ග, search, වෙලාවකට download, speed limit, ඉවර වුණාම PC එක off කරන්න", pc6: "ඉවර වුණ files PC එකේ virus scanner එකෙන් check කරනවා",
  need: "ඕන දේවල්", pc_need: "Windows 10 හෝ 11, 64-bit, 400 MB විතර ඉඩ", ver: "Version",
  mo_h: "Mobile version එක", mo_p: "Browser, downloader, player, private safe එක ඔක්කොම එක app එකක.",
  mo1: "Videos, සින්දු, photos, files තුනක් එකපාර, app එක වැහුවත් යනවා", mo2: "Download වෙන්න කලින් quality එකයි size එකයි පේනවා", mo3: "Tabs, private tabs, ad සහ tracker blocker තියෙන browser එක",
  mo4: "Video සහ music player, නමයි photo එකයි එක්ක MP3", mo5: "App lock, encrypt කරපු private files (AES-256)", mo6: "English, සිංහල, தமிழ்", mo_need: "Android 10 හෝ ඊට අලුත්",
  cmp: "එක එක version එකට කරන්න පුළුවන් දේවල්", c1: "Files, videos, සින්දු", c2: "Torrents, magnet links", c3: "Ad blocker එකත් එක්ක browser එක", c4: "Chrome, Edge extension එක", c5: "Speed limit, වෙලාවකට download",
  c6: "Player, library", c7: "App lock, encrypt කරපු files", c8: "භාෂා", shots: "Screenshots",
  iw1: "LOADLEO-Setup file එක download කරලා open කරන්න.", iw2: "Windows SmartScreen එකෙන් \"Windows protected your PC\" කියලා එන්න පුළුවන්. ඒ file එකට සල්ලි දීලා ගන්න certificate එකක් නැති නිසා සහ ඒක අලුත් නිසා. පහළ SHA-256 අගය සමානද බලන්න. සමාන නම් \"More info\", ඊට පස්සේ \"Run anyway\" ඔබන්න.",
  iw3: "පියවර ටික යන්න. Browser extension එක දාන හැටිත් Setup එකේ පෙන්නනවා.", ia1: "Phone එකෙන් මේ page එක open කරලා Android button එක ඔබන්න.",
  ia2: "Play Store එකෙන් එන්නේ නැති නිසා, browser එකට apps install කරන්න දෙනවද කියලා Android එකෙන් එක පාරක් අහනවා. ඒකට ඉඩ දීලා Install ඔබන්න.", ia3: "App එක scan කරන්නද ඇහුවොත් \"Scan app\", ඊට පස්සේ \"Install\" ඔබන්න.",
  new: "අලුත් දේවල්", new_p: "1.0.1 කියන්නේ LOADLEO නමින් එන පළවෙනි PC version එක. කලින් නම NEXLOAD. Torrents දැන් libtorrent වලින් යනවා, browser එකෙන් එන downloads පොඩි window එකක පේනවා, අලුත් versions app එකම බලනවා.", all: "හැම version එකක්ම GitHub එකේ",
  q1: "සල්ලි යනවද?", a1: "නැහැ. Ads නැහැ, account එකකුත් ඕන නැහැ.", q2: "හැම site එකකම වැඩද?", a2: "නැහැ. Copy protection (DRM), ගෙවීම්, logins, රටවල් අනුව දාපු සීමා මගහරින්නේ නැහැ. YouTube වගේ sites සමහර වෙලාවට sign-in වෙන්න කියනවා, එතකොට download වෙන්නේ නැහැ.",
  q3: "ආරක්ෂිතද?", a3: "Files check කරනවා, කිසි දෙයක් ඉබේ open කරන්නේ නැහැ. ඒත් කිසිම program එකකින් සම්පූර්ණ ආරක්ෂාවක් නැහැ. VPN එකක් නැත්නම් ඔයාගේ IP address එක websites වලටත්, torrent එකක අනිත් අයටත් පේනවා.",
  q4: "මොනවද download කරන්න පුළුවන්?", a4: "ඔයාගේම files, නොමිලේ දෙන දේවල්, නැත්නම් අයිතිකාරයා ඉඩ දීපු දේවල්. රටේ නීතියයි site එකේ නීතියි පිළිපදින්න.",
  q5: "අලුත් versions එන්නේ කොහොමද?", a5: "Apps දෙකම දවසට සැරයක් GitHub එකෙන් අහලා ඔයාට කියනවා. ඔයා ඔබන්නේ නැතුව කිසි දෙයක් install වෙන්නේ නැහැ.",
  contact: "අදහස්, ප්‍රශ්න", contact_p: "මොකක් හරි වැඩ නැද්ද? කරපු දේයි වුණ දේයි ලියන්න. හැමෝටම පේන නිසා private links, නම් දාන්න එපා.", contact_a: "GitHub එකේ issue එකක් දාන්න",
  foot: "Photos වල: Big Buck Bunny, Sintel, Elephants Dream, © Blender Foundation, CC BY; NASA photos. මේ page එක cookies දාන්නේ නැහැ. අලුත්ම version එක GitHub එකෙන් අහනවා."
};
const $ = (q) => document.querySelectorAll(q), EN = {};
$("[data-t]").forEach((e) => { EN[e.dataset.t] = e.textContent; });
let lang = "en";
function speak(l) {
  lang = l;
  document.documentElement.lang = l;
  $("[data-t]").forEach((e) => { e.textContent = (l === "si" && SI[e.dataset.t]) || EN[e.dataset.t]; });
  const b = document.getElementById("lang");
  b.textContent = l === "si" ? "English" : "සිංහල";
  b.lang = l === "si" ? "en" : "si";
}
document.getElementById("lang").addEventListener("click", () => {
  speak(lang === "si" ? "en" : "si");
  try { localStorage.setItem("lang", lang); } catch { /* private window */ }
});
let saved = null;
try { saved = localStorage.getItem("lang"); } catch { /* private window */ }
speak(saved || (navigator.language.startsWith("si") ? "si" : "en"));

// The button for the visitor's own device comes first.
if (/Android/i.test(navigator.userAgent)) {
  const g = document.getElementById("go"), pc = g.children[0], a = g.children[1];
  g.prepend(a);
  a.classList.add("main");
  pc.classList.remove("main");
}

// Version, size and address of the files, from the releases on GitHub: PC and mobile have a release each, the newest one with the file counts. Without an answer the buttons lead to the list of releases.
const want = { pc: /^LOADLEO-Setup-[\d.]+\.exe$/, apk: /^LOADLEO-[\d.]+-universal\.apk$/, apk64: /^LOADLEO-[\d.]+-arm64\.apk$/ };
const mine = "https://github.com/sachintha-dev27/loadleo/releases/download/";
fetch("https://api.github.com/repos/sachintha-dev27/loadleo/releases?per_page=30").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((all) => {
  const files = all.filter((r) => !r.draft && !r.prerelease).flatMap((r) => r.assets);
  for (const [k, re] of Object.entries(want)) {
    const f = files.find((a) => re.test(a.name));
    if (!f || !f.browser_download_url.startsWith(mine)) continue;
    const v = f.name.match(/\d+(\.\d+)+/)[0], size = (f.size / 1048576).toFixed(0) + " MB";
    $(`[data-get="${k}"]`).forEach((e) => { e.href = f.browser_download_url; });
    $(`[data-size="${k}"]`).forEach((e) => { e.textContent = size; });
    $(`[data-ver="${k}"]`).forEach((e) => { e.textContent = v; });
    $(`[data-info="${k}"]`).forEach((e) => { e.textContent = `${v} · ${size}`; });
    if (/^sha256:[0-9a-f]{64}$/.test(f.digest || "")) $(`[data-hash="${k}"]`).forEach((e) => { e.textContent = f.digest.slice(7); });
  }
}).catch(() => { /* the links in the page already lead to the releases */ });

const big = document.getElementById("big");
$(".shot").forEach((b) => b.addEventListener("click", () => {
  const i = b.querySelector("img"), t = big.querySelector("img");
  t.src = i.src;
  t.alt = i.alt;
  big.showModal();
}));
big.addEventListener("click", () => big.close());
