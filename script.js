const SCREEN_IMAGES = {
  home: "assets/screenshots/home.jpg",
  map: "assets/screenshots/map.jpg",
  directions: "assets/screenshots/directions.jpg",
  tracking: "assets/screenshots/tracking.jpg",
  saved: "assets/screenshots/saved.jpg",
};

const TRANSLATIONS = {
  fr: {
    "page.title": "CY Campus Explorer — Télécharger l'application Android (APK)",
    "header.status": "APK v1.0 · 9,1 Mo",
    "hero.tag": "MOBILE COMPUTING · CY CERGY PARIS UNIVERSITÉ",
    "hero.title1": "Votre campus,",
    "hero.title2": "à portée de main.",
    "hero.desc":
      "Explorez les bâtiments de CY Cergy Paris Université, obtenez un guidage piéton pas à pas et enregistrez vos parcours — directement sur votre smartphone Android.",
    "hero.cta": "Télécharger l'APK Android",
    "hero.ctaSub": "CampusExplorer.apk · v1.0 · 9,1 Mo",
    "hero.howTo": "Comment installer l'APK ? ↓",
    "hero.watchDemo": "Voir la démo vidéo ↓",
    "hero.driveFallback": "Ouvrir sur Google Drive ↗",
    "hero.specGps": "Suivi GPS & Hors-ligne",
    "tabs.home": "Accueil",
    "tabs.map": "Carte",
    "tabs.directions": "Guidage",
    "tabs.tracking": "Suivi",
    "tabs.saved": "Enregistrés",
    "install.title": "Installer l'application sur Android",
    "install.subtitle":
      "L'application est distribuée hors Play Store pour l'évaluation du projet. Suivez ces 3 étapes rapides :",
    "install.s1Tag": "ÉTAPE 01",
    "install.s1Title": "Télécharger l'APK",
    "install.s1Desc":
      "Appuyez sur « Télécharger l'APK Android » ci-dessus pour récupérer CampusExplorer.apk (9,1 Mo).",
    "install.s2Tag": "ÉTAPE 02",
    "install.s2Title": "Autoriser l'installation",
    "install.s2Desc":
      "Ouvrez le fichier téléchargé. Si Android le demande, activez « Autoriser depuis cette source » dans les paramètres.",
    "install.s3Tag": "ÉTAPE 03",
    "install.s3Title": "Explorer le campus",
    "install.s3Desc":
      "Lancez CY Campus Explorer, filtrez les bâtiments de Cergy et testez le guidage ou le suivi en arrière-plan.",
    "features.title": "Une carte conçue pour les étudiants",
    "features.f1Title": "Sites CY Cergy & Île-de-France",
    "features.f1Desc":
      "Les Chênes, Saint-Martin, Neuville, CY Tech, Bibliothèque universitaire, Restaurant universitaire et Maison des étudiants.",
    "features.f2Title": "Guidage piéton en direct",
    "features.f2Desc":
      "Calcul d'itinéraire, temps de marche estimé, distance restante et prochaine direction affichée en haut de la carte.",
    "features.f3Title": "Suivi GPS transparent",
    "features.f3Desc":
      "Le suivi ne démarre qu'à votre demande, via un service de premier plan avec notification persistante et bouton ARRÊTER.",
    "features.f4Title": "Favoris & Historique SQLite",
    "features.f4Desc":
      "Enregistrez vos bâtiments préférés (SharedPreferences) et retrouvez vos parcours passés avec date, durée et distance.",
    "video.title": "Démo vidéo complète de l'application",
    "video.badge": "02:47 · Capture vidéo réelle sur Android",
    "video.desc":
      "Découvrez CY Campus Explorer en fonctionnement sur smartphone Android : navigation par catégories, carte OpenStreetMap avec filtres, guidage piéton pas à pas, suivi GPS en arrière-plan et lieux enregistrés.",
    "video.p1": "Écran d'accueil, catégories et lieux phares de CY Cergy",
    "video.p2": "Carte interactive, filtres, recherche et guidage piéton",
    "video.p3": "Suivi de parcours en arrière-plan, notification et historique",
    "gallery.title": "Aperçu des écrans réels",
    "gallery.note": "Captures issues de l'application Android",
    "gallery.s1": "Accueil",
    "gallery.s1Desc": "Catégories rapides et lieux à découvrir",
    "gallery.s2": "Carte & Filtres",
    "gallery.s2Desc": "Marqueurs colorés et recherche de lieux",
    "gallery.s3": "Fiche détaillée",
    "gallery.s3Desc": "Description, favoris et bouton « Y aller »",
    "gallery.s4": "Guidage en direct",
    "gallery.s4Desc": "Temps estimé, distance et prochaine rue",
    "gallery.s5": "Suivi de parcours",
    "gallery.s5Desc": "Chronomètre, distance en direct et tracé",
    "gallery.s6": "Enregistrés",
    "gallery.s6Desc": "Lieux gardés et historique des marches",
    "summary.kicker": "PRÊT POUR LE TEST · APK DEBUG SIGNÉ",
    "summary.title": "Tester CY Campus Explorer maintenant",
    "summary.course": "Mobile Computing · 11 décembre 2026",
    "summary.cta": "Télécharger l'APK",
    "summary.qrBtn": "Afficher le QR Code de cette page",
    "footer.drive": "Lien Google Drive",
    "footer.source": "Code source Android",
    "toast.started": "Téléchargement de CampusExplorer.apk lancé…",
    "toast.copied": "Lien copié dans le presse-papiers.",
    "qr.title": "QR Code pour le PowerPoint",
    "qr.desc":
      "Scannez ce code avec votre téléphone ou enregistrez l'image pour l'insérer dans la présentation.",
    "qr.copy": "Copier le lien",
    "qr.saveImg": "Télécharger le QR (PNG)",
  },
  en: {
    "page.title": "CY Campus Explorer — Download Android App (APK)",
    "header.status": "APK v1.0 · 9.1 MB",
    "hero.tag": "MOBILE COMPUTING · CY CERGY PARIS UNIVERSITÉ",
    "hero.title1": "Your campus,",
    "hero.title2": "right in your pocket.",
    "hero.desc":
      "Explore CY Cergy Paris Université buildings, get turn-by-turn walking directions and track your walks — directly on your Android phone.",
    "hero.cta": "Download Android APK",
    "hero.ctaSub": "CampusExplorer.apk · v1.0 · 9.1 MB",
    "hero.howTo": "How to install the APK? ↓",
    "hero.watchDemo": "Watch video demo ↓",
    "hero.driveFallback": "Open in Google Drive ↗",
    "hero.specGps": "GPS Tracking & Offline Ready",
    "tabs.home": "Home",
    "tabs.map": "Map",
    "tabs.directions": "Directions",
    "tabs.tracking": "Tracking",
    "tabs.saved": "Saved",
    "install.title": "Install the app on Android",
    "install.subtitle":
      "The app is distributed directly outside Google Play for project evaluation. Follow these 3 quick steps:",
    "install.s1Tag": "STEP 01",
    "install.s1Title": "Download the APK",
    "install.s1Desc":
      "Tap “Download Android APK” above to download CampusExplorer.apk (9.1 MB).",
    "install.s2Tag": "STEP 02",
    "install.s2Title": "Allow installation",
    "install.s2Desc":
      "Open the downloaded file. If prompted by Android, enable “Allow from this source” in Settings.",
    "install.s3Tag": "STEP 03",
    "install.s3Title": "Explore the campus",
    "install.s3Desc":
      "Launch CY Campus Explorer, filter Cergy campus places and test live directions or walk tracking.",
    "features.title": "A campus map you control",
    "features.f1Title": "CY Cergy & Île-de-France Sites",
    "features.f1Desc":
      "Les Chênes, Saint-Martin, Neuville, CY Tech, University Library, University Restaurant and Student House.",
    "features.f2Title": "Live walking directions",
    "features.f2Desc":
      "Route computation, estimated walking time, remaining distance and next turn shown right on top of the map.",
    "features.f3Title": "Transparent GPS tracking",
    "features.f3Desc":
      "Tracking runs only when you start it, via an Android foreground service with an ongoing notification and STOP action.",
    "features.f4Title": "Bookmarks & SQLite History",
    "features.f4Desc":
      "Save your favourite buildings (SharedPreferences) and review past walks with date, duration and distance.",
    "video.title": "Full app video demo",
    "video.badge": "02:47 · Live Android screen recording",
    "video.desc":
      "Watch CY Campus Explorer running on an Android phone before installing: browse campus categories, filter places on OpenStreetMap, launch turn-by-turn walking directions, start background GPS tracking, and review saved places.",
    "video.p1": "Home screen, categories & featured CY Cergy places",
    "video.p2": "Interactive map, filters, search & route guidance",
    "video.p3": "Background walk tracking, notification & saved history",
    "gallery.title": "Real app screens",
    "gallery.note": "Screenshots taken from the Android app",
    "gallery.s1": "Home",
    "gallery.s1Desc": "Quick categories and featured campus places",
    "gallery.s2": "Map & Filters",
    "gallery.s2Desc": "Colour-coded markers and instant search",
    "gallery.s3": "Place details",
    "gallery.s3Desc": "Description, bookmarking and “Go there” button",
    "gallery.s4": "Live guidance",
    "gallery.s4Desc": "Walking time, distance and next street turn",
    "gallery.s5": "Walk tracking",
    "gallery.s5Desc": "Live timer, distance counter and route trail",
    "gallery.s6": "Saved",
    "gallery.s6Desc": "Bookmarked places and walk history",
    "summary.kicker": "READY TO TEST · SIGNED DEBUG APK",
    "summary.title": "Test CY Campus Explorer now",
    "summary.course": "Mobile Computing · 11 December 2026",
    "summary.cta": "Download APK",
    "summary.qrBtn": "Show QR Code for this page",
    "footer.drive": "Google Drive Link",
    "footer.source": "Android Source Code",
    "toast.started": "Downloading CampusExplorer.apk…",
    "toast.copied": "Link copied to clipboard.",
    "qr.title": "QR Code for PowerPoint",
    "qr.desc":
      "Scan this code with your phone or save the PNG image to paste it directly into the presentation.",
    "qr.copy": "Copy link",
    "qr.saveImg": "Download QR (PNG)",
  },
};

let currentLang = "en";

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = TRANSLATIONS[lang];
  if (dict["page.title"]) {
    document.title = dict["page.title"];
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });
}

function setPhoneScreen(screenKey) {
  const img = document.getElementById("phone-preview-img");
  if (!img || !SCREEN_IMAGES[screenKey]) return;

  img.src = SCREEN_IMAGES[screenKey];

  document.querySelectorAll(".subtab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-screen") === screenKey);
  });

  const bottomNavKey = screenKey === "directions" || screenKey === "tracking" ? "map" : screenKey;
  document.querySelectorAll(".pnav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-screen") === bottomNavKey);
  });
}

let toastTimer = null;
function showToast(key) {
  const toast = document.getElementById("download-toast");
  const msg = document.getElementById("toast-message");
  if (!toast || !msg) return;

  msg.textContent = TRANSLATIONS[currentLang][key] || "";
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 4200);
}

function openQrModal() {
  const modal = document.getElementById("qr-modal");
  const qrImg = document.getElementById("qr-img");
  const urlLabel = document.getElementById("qr-url-label");
  const dlBtn = document.getElementById("download-qr-btn");
  if (!modal || !qrImg || !urlLabel || !dlBtn) return;

  const pageUrl = window.location.href.split("#")[0];
  const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=480x480&margin=12&data=${encodeURIComponent(pageUrl)}`;
  qrImg.src = qrSrc;
  dlBtn.href = qrSrc;
  urlLabel.textContent = pageUrl;
  modal.hidden = false;
}

function closeQrModal() {
  const modal = document.getElementById("qr-modal");
  if (modal) modal.hidden = true;
}

document.addEventListener("DOMContentLoaded", () => {
  applyLanguage(currentLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang) applyLanguage(lang);
    });
  });

  document.querySelectorAll("[data-screen]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const screen = btn.getAttribute("data-screen");
      if (screen) setPhoneScreen(screen);
    });
  });

  document.querySelectorAll(".download-trigger").forEach((link) => {
    link.addEventListener("click", () => {
      showToast("toast.started");
    });
  });

  const openQrBtn = document.getElementById("open-qr-btn");
  const closeQrBtn = document.getElementById("close-qr-btn");
  const qrModal = document.getElementById("qr-modal");
  const copyUrlBtn = document.getElementById("copy-url-btn");
  const downloadQrBtn = document.getElementById("download-qr-btn");

  if (openQrBtn) openQrBtn.addEventListener("click", openQrModal);
  if (closeQrBtn) closeQrBtn.addEventListener("click", closeQrModal);
  if (qrModal) {
    qrModal.addEventListener("click", (e) => {
      if (e.target === qrModal) closeQrModal();
    });
  }
  if (copyUrlBtn) {
    copyUrlBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(window.location.href.split("#")[0]);
        showToast("toast.copied");
      } catch {
        showToast("toast.copied");
      }
    });
  }
  if (downloadQrBtn) {
    downloadQrBtn.addEventListener("click", async (e) => {
      const href = downloadQrBtn.getAttribute("href");
      if (!href || href === "#") return;
      e.preventDefault();
      try {
        const res = await fetch(href);
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const tmp = document.createElement("a");
        tmp.href = url;
        tmp.download = "cy-campus-explorer-qr.png";
        document.body.appendChild(tmp);
        tmp.click();
        tmp.remove();
        URL.revokeObjectURL(url);
      } catch {
        window.open(href, "_blank", "noopener,noreferrer");
      }
    });
  }
});
