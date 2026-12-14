// ---------------------------------------------------------------------------
// Site settings: edit these when real links are ready.
// ---------------------------------------------------------------------------
const LINKS = {
  prospectus: "#", // TODO: Sponsorship Prospectus URL
  tickets: "#",    // TODO: Tickets URL
  cfp: "#",        // TODO: CFP URL (e.g. Sessionize)
};

// The CFP links hide themselves once the CFP has closed (end of Mar 1, 2027, Pacific time).
const CFP_CLOSES = new Date("2027-03-02T00:00:00-08:00");
const EVENT_START = new Date("2027-06-15T08:00:00-07:00");

// Past sponsors (KCD SF Bay Area 2025 and 2026), from the CNCF community event pages.
const CDN = "https://res.cloudinary.com/startup-grind/image/upload/c_fill,dpr_2,f_auto,g_center,q_auto:good/v1/gcs/platform-data-cncf/";
const SPONSORS = [
  ["Red Hat", "https://www.redhat.com/", "events/Logo-Red_Hat-A-Standard-RGB.Large-logo-transparent_e8HP8My.png", "2025 · 2026"],
  ["Intuit", "https://www.linkedin.com/showcase/intuitoss", "events/intuit-logo-super-blue_CJnoXYV.png", "2025 · 2026"],
  ["Teleport", "https://goteleport.com/", "events/Teleport-Logo_3aMRnrP.png", "2025 · 2026"],
  ["Plural", "https://www.plural.sh/", "events/Plural-logo-black_HIw7tY7.png", "2026"],
  ["Akuity", "https://akuity.io/", "events/Akuity-Logo-Color_5wiRTL1.png", "2026"],
  ["Solo.io", "https://www.solo.io/", "sponsors/blob_jUwM2le", "2026"],
  ["Testkube", "https://testkube.io/", "events/Testkube_logo_landscape_color-for-light-bgnd-1_xnkG4jp.png", "2026"],
  ["DuploCloud", "https://duplocloud.com/", "sponsors/blob_b5i4CPY", "2026"],
  ["Tyk", "https://tyk.io/", "sponsors/blob_S3S6QCu", "2026"],
  ["vCluster", "https://www.vcluster.com/", "events/vCluster_Horizontal_2colors_UMaFozV.png", "2025"],
  ["Google", "https://opensource.google/", "events/logo_Google_FullColor_3x_830x271px.original%2520cropped_LHjusbW.png", "2025"],
  ["Nirmata", "https://nirmata.com/", "events/kyverno-tagline_horizontal-color_large_rvu6O2y.png", "2025"],
  ["Mirantis", "https://www.mirantis.com/", "events/mirantis-logo-two-color_qpRo6MQ.png", "2025"],
  ["Komodor", "https://komodor.com/", "events/Komodor-Logo_5d7wjnz.png", "2025"],
  ["SUSE", "https://www.suse.com/", "events/SUSE_Logo-hor_L_Green-pos_sRGB_8hJMooy.jpg", "2025"],
  ["groundcover", "https://www.groundcover.com/", "events/groundcover-2_ZpXIqoh.png", "2025"],
  ["Cast AI", "https://cast.ai/", "events/full-logo-black_aXDHHoM.png", "2025"],
  ["Sidero Labs", "https://www.siderolabs.com/", "sponsors/Sidero_Black_7w4kcSz.png", "2025"],
  ["AWS", "https://aws.amazon.com/", "events/AWS_logo_RGB_k3KcK4d.png", "2025"],
  ["Tigera", "https://www.tigera.io/", "events/TIGERA-Logo-Square_L273zV4.png", "2025"],
  ["Dagger", "https://dagger.io/", "events/Dagger_Logo_2024_LOGO_Dagger_Color_On-White_Landscape_pkuNKnk.png", "2025"],
  ["Isovalent", "https://isovalent.com/", "events/Icon-Isovalent_Transition_Right-1_b3PvWMD.png", "2025"],
  ["Octopus Deploy", "https://octopus.com/", "events/Octopus%2520Deploy_Logo_LightMode_Digital_2024_AtDAV1u.png", "2025"],
  ["CircleCI", "https://circleci.com/", "events/black-png%25403x_T07MXjy.png", "2025"],
  ["Nutanix", "https://www.nutanix.com/", "events/Nutanix-Logo-Charcoal-Gray-Digital_3clsw0h.png", "2025"],
  ["AppsCode", "https://appscode.com/", "events/appscode-logo-1280x640_0d4WKiU.png", "2025"],
  ["Heroku", "https://www.heroku.com/", "events/Logo_dark%2520_CMYK_heroku-1_HsW02cu.png", "2025"],
];
const PARTNERS = [
  ["KubeCrash", "https://www.kubecrash.io/", "events/KubeCrash-Logo-Dark1_fXyIeug.png", "2025 · 2026"],
  ["Merge Forward", "https://community.cncf.io/merge-forward/", "events/Merge-Forward-Horizontal-Artwork_hxGR6kN.png", "2025 · 2026"],
  ["KubeEvents", "https://kube.events/", "sponsors/logo-light-bg_ojOuQQp.png", "2025 · 2026"],
  ["WeMakeDevs", "https://www.wemakedevs.org/", "sponsors/blob_U7AJGrO", "2026"],
  ["Kubesimplify", "https://kubesimplify.com/", "sponsors/blob_AXMBn8s", "2026"],
];

// ---------------------------------------------------------------------------

const now = new Date();

// Placeholder links
document.querySelectorAll("[data-link]").forEach((a) => {
  const url = LINKS[a.dataset.link];
  if (url && url !== "#") {
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
  } else {
    a.addEventListener("click", (e) => e.preventDefault());
    a.title = "Link coming soon";
  }
});

// Hide CFP links after the CFP closes
if (now >= CFP_CLOSES) {
  document.querySelectorAll(".cfp-only").forEach((el) => el.remove());
}

// Key date statuses
const items = [...document.querySelectorAll("#timeline li")];
let nextMarked = false;
items.forEach((li) => {
  const d = new Date(li.dataset.date + "T23:59:59-08:00");
  const s = li.querySelector(".status");
  if (now > d) {
    s.textContent = "Done";
    s.classList.add("is-done");
  } else if (!nextMarked) {
    s.textContent = "Up next";
    s.classList.add("is-next");
    nextMarked = true;
  }
});

// Countdown
const cd = document.getElementById("countdown");
function tick() {
  const ms = EVENT_START - new Date();
  if (ms <= 0) { cd.hidden = true; return; }
  const d = Math.floor(ms / 864e5);
  const h = Math.floor((ms % 864e5) / 36e5);
  const m = Math.floor((ms % 36e5) / 6e4);
  cd.innerHTML = [[d, "days"], [h, "hours"], [m, "minutes"]]
    .map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("");
  cd.hidden = false;
}
tick();
setInterval(tick, 30000);

// Sponsor logos (falls back to the name if a logo can't load)
function renderLogos(list, el) {
  el.innerHTML = list.map(([name, url, logo, years]) => `
    <li><a href="${url}" target="_blank" rel="noopener" title="${name}">
      <img src="${CDN + logo}" alt="${name}" loading="lazy" referrerpolicy="no-referrer" onerror="logoFallback(this)">
      <span class="years">${years}</span>
    </a></li>`).join("");
}
function logoFallback(img) {
  const span = document.createElement("span");
  span.className = "name";
  span.textContent = img.alt;
  img.replaceWith(span);
}
renderLogos(SPONSORS, document.getElementById("sponsor-logos"));
renderLogos(PARTNERS, document.getElementById("partner-logos"));
