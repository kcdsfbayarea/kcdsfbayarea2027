// ---------------------------------------------------------------------------
// Site settings: edit these when real links are ready.
// ---------------------------------------------------------------------------
const LINKS = {
  prospectus: "assets/docs/kcd-sf-bay-area-2027-sponsorship-prospectus.pdf",
  tickets: "#",    // TODO: Tickets URL
  cfp: "#",        // TODO: CFP URL (e.g. Sessionize)
};

// The CFP links hide themselves once the CFP has closed (end of Mar 1, 2027, Pacific time).
const CFP_CLOSES = new Date("2027-03-02T00:00:00-08:00");
const EVENT_START = new Date("2027-06-15T08:00:00-07:00");

// Past sponsors (KCD SF Bay Area 2025 and 2026), from the CNCF community event pages.
// Logos live in assets/img/sponsors/.
const LOGO_DIR = "assets/img/sponsors/";
const SPONSORS = [
  ["Intuit", "https://www.linkedin.com/showcase/intuitoss", "intuit.png", "2025 · 2026"],
  ["Red Hat", "https://www.redhat.com/", "red-hat.png", "2025 · 2026"],
  ["Teleport", "https://goteleport.com/", "teleport.png", "2025 · 2026"],
  ["Plural", "https://www.plural.sh/", "plural.png", "2026"],
  ["Akuity", "https://akuity.io/", "akuity.png", "2026"],
  ["Solo.io", "https://www.solo.io/", "solo-io.png", "2026"],
  ["Testkube", "https://testkube.io/", "testkube.png", "2026"],
  ["DuploCloud", "https://duplocloud.com/", "duplocloud.png", "2026"],
  ["Tyk", "https://tyk.io/", "tyk.png", "2026"],
  ["Google", "https://opensource.google/", "google.png", "2025"],
  ["vCluster", "https://www.vcluster.com/", "vcluster.png", "2025"],
  ["Nirmata", "https://nirmata.com/", "nirmata.png", "2025"],
  ["Mirantis", "https://www.mirantis.com/", "mirantis.png", "2025"],
  ["Komodor", "https://komodor.com/", "komodor.png", "2025"],
  ["SUSE", "https://www.suse.com/", "suse.png", "2025"],
  ["groundcover", "https://www.groundcover.com/", "groundcover.png", "2025"],
  ["Cast AI", "https://cast.ai/", "cast-ai.png", "2025"],
  ["Sidero Labs", "https://www.siderolabs.com/", "sidero-labs.png", "2025"],
  ["AWS", "https://aws.amazon.com/", "aws.png", "2025"],
  ["Tigera", "https://www.tigera.io/", "tigera.png", "2025"],
  ["Dagger", "https://dagger.io/", "dagger.png", "2025"],
  ["Isovalent", "https://isovalent.com/", "isovalent.png", "2025"],
  ["Octopus Deploy", "https://octopus.com/", "octopus-deploy.png", "2025"],
  ["CircleCI", "https://circleci.com/", "circleci.png", "2025"],
  ["Nutanix", "https://www.nutanix.com/", "nutanix.png", "2025"],
  ["AppsCode", "https://appscode.com/", "appscode.png", "2025"],
  ["Heroku", "https://www.heroku.com/", "heroku.png", "2025"],
];
const PARTNERS = [
  ["KubeCrash", "https://www.kubecrash.io/", "kubecrash.png", "2025 · 2026"],
  ["Merge Forward", "https://community.cncf.io/merge-forward/", "merge-forward.png", "2025 · 2026"],
  ["KubeEvents", "https://kube.events/", "kubeevents.png", "2025 · 2026"],
  ["WeMakeDevs", "https://www.wemakedevs.org/", "wemakedevs.png", "2026"],
  ["Kubesimplify", "https://kubesimplify.com/", "kubesimplify.png", "2026"],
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

// Drop the "Available soon" line once a tickets URL is set
if (LINKS.tickets && LINKS.tickets !== "#") {
  document.querySelectorAll(".tickets-soon").forEach((el) => el.remove());
}

// Drop the "Opens Jan 4, 2027" line once the CFP is open
const CFP_OPENS = new Date("2027-01-04T00:00:00-08:00");
if (now >= CFP_OPENS) {
  document.querySelectorAll(".cfp-opens").forEach((el) => el.remove());
}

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
      <img src="${LOGO_DIR + logo}" alt="${name}" loading="lazy" onerror="logoFallback(this)">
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
