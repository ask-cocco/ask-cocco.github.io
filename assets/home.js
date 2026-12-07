// Download page for Ask Cocco's Android beta. Texts in the phone's language; links built from the repository the
// workflow published to. Nothing is sent anywhere.
(function () {
  "use strict";

  var TEXT = {
    es: {
      tagline: "Tu asistente con IA que prepara todo y vos decidís. Beta para Android.",
      download: "Descargar para Android",
      downloadHint: "Android 7.0 o superior. Archivo APK, unos 60 MB.",
      whatTitle: "Qué hace",
      what1: "Te ayuda a organizar la semana, prepara mails, mensajes de WhatsApp y eventos: nada sale sin tu aprobación.",
      what2: "Sin cuenta ni contraseña: elegís un nick y tus datos quedan cifrados en tu teléfono.",
      what3: "Usás la IA que prefieras con tu propia clave, o el modo básico sin IA.",
      what4: "Opcional: conectar Google (calendario, enviar mails), copias de seguridad cifradas y coordinar reuniones con otros usuarios de Ask Cocco.",
      installTitle: "Cómo instalarla",
      install1: "Tocá «Descargar para Android» y abrí el archivo cuando termine.",
      install2: "Si Android lo pide, permití «Instalar apps desconocidas» para tu navegador. Es normal fuera de Google Play.",
      installSamsung: "En Samsung, si aparece «Aplicaciones desconocidas bloqueadas», desactivá Ajustes > Seguridad y privacidad > Bloqueador automático y volvé a abrir el archivo. Después de instalar podés reactivarlo (cada versión nueva lo vuelve a pedir).",
      installProtect: "Si Play Protect avisa «App no reconocida», tocá «Más detalles» > «Instalar de todas formas»: pasa con toda app que no está en Google Play.",
      install3: "Si ya tenías Ask Cocco, la versión nueva se instala encima y conserva tus datos.",
      expiry: "Es una versión de prueba: cada versión deja de funcionar 10 días después de publicada. Antes de eso sale una nueva; instalala encima y seguís con todo.",
      googleTitle: "Conectar Google durante la beta",
      google1: "Es opcional: Ask Cocco funciona sin Google. Si querés que use tu calendario, envíe los mails que apruebes o guarde copias en tu Drive:",
      google2: "Pedile a quien te pasó la app que agregue tu Gmail a la lista de prueba. Mientras la app esté en prueba, Google solo deja conectar cuentas invitadas.",
      google3: "Al conectar, Google muestra «Google no verificó esta app». Es normal durante la beta: tocá «Continuar» (a veces está dentro de «Configuración avanzada») y aceptá solo los permisos que quieras dar.",
      updatesTitle: "Actualizaciones automáticas",
      updates: "Con la app gratuita Obtainium podés recibir cada versión nueva sin entrar a esta página: en Obtainium tocá «Agregar app» y pegá la dirección de las versiones de abajo.",
      allVersions: "Notas de la versión (y dirección para Obtainium)",
      version: "Versión {v}, publicada el {d}",
      verifyTitle: "Verificar que es la app original",
      verify: "Todas las versiones están firmadas con la misma clave. Android no deja instalar encima una app firmada con otra. La huella del certificado es:",
      donateTitle: "Apoyá el proyecto",
      donate: "Ask Cocco es gratis durante la beta. Si te ahorra tiempo, podés apoyar su desarrollo.",
      donateButton: "Donar",
      privacy: "Esta página no usa cookies ni rastreo. Ask Cocco no tiene servidores: tus datos quedan en tu teléfono.",
    },
    en: {
      tagline: "Your AI assistant that prepares everything while you decide. Android beta.",
      download: "Download for Android",
      downloadHint: "Android 7.0 or later. APK file, about 60 MB.",
      whatTitle: "What it does",
      what1: "Helps you organise your week and prepares emails, WhatsApp messages and events: nothing goes out without your approval.",
      what2: "No account or password: pick a nick, and your data stays encrypted on your phone.",
      what3: "Use the AI you prefer with your own key, or basic mode without AI.",
      what4: "Optional: connect Google (calendar, sending email), encrypted backups, and meetings with other Ask Cocco users.",
      installTitle: "How to install it",
      install1: "Tap “Download for Android” and open the file when it finishes.",
      install2: "If Android asks, allow “Install unknown apps” for your browser. That's normal outside Google Play.",
      installSamsung: "On Samsung, if you see “Unknown apps blocked”, turn off Settings > Security and privacy > Auto Blocker and open the file again. You can turn it back on after installing (each new version asks again).",
      installProtect: "If Play Protect says “Unrecognized app”, tap “More details” > “Install anyway”: that happens with any app not on Google Play.",
      install3: "If you already have Ask Cocco, the new version installs over it and keeps your data.",
      expiry: "This is a test version: each version stops working 10 days after it's published. A new one comes out before that; install it over the old one and keep everything.",
      googleTitle: "Connecting Google during the beta",
      google1: "It's optional: Ask Cocco works without Google. If you want it to use your calendar, send the emails you approve or keep backups in your Drive:",
      google2: "Ask whoever gave you the app to add your Gmail to the test list. While the app is in testing, Google only lets invited accounts connect.",
      google3: "When you connect, Google shows “Google hasn't verified this app”. That's normal during the beta: tap “Continue” (sometimes under “Advanced”) and accept only the permissions you want to give.",
      updatesTitle: "Automatic updates",
      updates: "With the free Obtainium app you get every new version without coming back here: in Obtainium tap “Add app” and paste the versions address below.",
      allVersions: "Release notes (and the address for Obtainium)",
      version: "Version {v}, published {d}",
      verifyTitle: "Check it's the original app",
      verify: "Every version is signed with the same key, and Android won't install an app signed with another one over it. The certificate fingerprint is:",
      donateTitle: "Support the project",
      donate: "Ask Cocco is free during the beta. If it saves you time, you can support its development.",
      donateButton: "Donate",
      privacy: "This page uses no cookies or tracking. Ask Cocco has no servers: your data stays on your phone.",
    },
    fr: {
      tagline: "Votre assistant IA qui prépare tout pendant que vous décidez. Bêta Android.",
      download: "Télécharger pour Android",
      downloadHint: "Android 7.0 ou plus récent. Fichier APK, environ 60 Mo.",
      whatTitle: "Ce qu'il fait",
      what1: "Il vous aide à organiser votre semaine et prépare e-mails, messages WhatsApp et événements : rien ne part sans votre accord.",
      what2: "Ni compte ni mot de passe : choisissez un pseudo, vos données restent chiffrées sur votre téléphone.",
      what3: "Utilisez l'IA de votre choix avec votre propre clé, ou le mode basique sans IA.",
      what4: "En option : connecter Google (agenda, envoi d'e-mails), sauvegardes chiffrées et rendez-vous avec d'autres utilisateurs d'Ask Cocco.",
      installTitle: "Comment l'installer",
      install1: "Touchez « Télécharger pour Android » et ouvrez le fichier une fois téléchargé.",
      install2: "Si Android le demande, autorisez « Installer des applis inconnues » pour votre navigateur. C'est normal hors Google Play.",
      installSamsung: "Sur Samsung, si « Applications inconnues bloquées » s'affiche, désactivez Paramètres > Sécurité et confidentialité > Blocage automatique, puis rouvrez le fichier. Vous pouvez le réactiver après l'installation (chaque nouvelle version le redemande).",
      installProtect: "Si Play Protect indique « Appli non reconnue », touchez « Plus de détails » > « Installer quand même » : c'est le cas de toute appli absente de Google Play.",
      install3: "Si vous avez déjà Ask Cocco, la nouvelle version s'installe par-dessus et garde vos données.",
      expiry: "C'est une version d'essai : chaque version cesse de fonctionner 10 jours après sa publication. Une nouvelle sort avant ; installez-la par-dessus et gardez tout.",
      googleTitle: "Connecter Google pendant la bêta",
      google1: "C'est facultatif : Ask Cocco fonctionne sans Google. Si vous voulez qu'il utilise votre agenda, envoie les e-mails que vous approuvez ou garde des sauvegardes dans votre Drive :",
      google2: "Demandez à la personne qui vous a donné l'appli d'ajouter votre Gmail à la liste de test. Tant que l'appli est en test, Google ne laisse se connecter que les comptes invités.",
      google3: "À la connexion, Google affiche « Google n'a pas validé cette application ». C'est normal pendant la bêta : touchez « Continuer » (parfois sous « Paramètres avancés ») et n'acceptez que les autorisations que vous voulez donner.",
      updatesTitle: "Mises à jour automatiques",
      updates: "Avec l'appli gratuite Obtainium, vous recevez chaque nouvelle version sans revenir ici : dans Obtainium, touchez « Ajouter une appli » et collez l'adresse des versions ci-dessous.",
      allVersions: "Notes de version (et adresse pour Obtainium)",
      version: "Version {v}, publiée le {d}",
      verifyTitle: "Vérifier que c'est l'application d'origine",
      verify: "Toutes les versions sont signées avec la même clé, et Android n'installe pas par-dessus une appli signée avec une autre. L'empreinte du certificat est :",
      donateTitle: "Soutenir le projet",
      donate: "Ask Cocco est gratuite pendant la bêta. Si elle vous fait gagner du temps, vous pouvez soutenir son développement.",
      donateButton: "Faire un don",
      privacy: "Cette page n'utilise ni cookies ni pistage. Ask Cocco n'a pas de serveurs : vos données restent sur votre téléphone.",
    },
  };

  var lang = (navigator.language || "es").slice(0, 2);
  var t = TEXT[lang] || TEXT.es;
  document.documentElement.lang = TEXT[lang] ? lang : "es";
  var nodes = document.querySelectorAll("[data-t]");
  for (var i = 0; i < nodes.length; i++) nodes[i].textContent = t[nodes[i].getAttribute("data-t")] || "";

  var main = document.querySelector("main");
  var repo = main.getAttribute("data-repo");
  // Filled in by the workflow; a page served before that keeps placeholders and shows no broken links.
  if (/^[\w.-]+\/[\w.-]+$/.test(repo)) {
    var releases = "https://github.com/" + repo + "/releases";
    document.getElementById("download").href = releases + "/latest/download/ask-cocco.apk";
    var all = document.getElementById("releases");
    all.href = releases;
    all.textContent = t.allVersions + ": " + releases;
    // The version the button downloads: written into the page when it was published. A page that wasn't (a local
    // preview) asks GitHub's public API instead; if that can't be read, the line just stays hidden.
    var showVersion = function (version, publishedAt) {
      var when = new Date(publishedAt);
      var date = isNaN(when) ? "" : when.toLocaleDateString(document.documentElement.lang, { day: "numeric", month: "long", year: "numeric" });
      var line = document.getElementById("version");
      line.textContent = t.version.replace("{v}", version).replace(date ? "{d}" : /,? [^,]*\{d\}/, date);
      line.hidden = false;
    };
    var written = /^\d+\.\d+\.\d+$/.exec(main.getAttribute("data-version") || "");
    if (written) showVersion(written[0], main.getAttribute("data-published"));
    else
      fetch("https://api.github.com/repos/" + repo + "/releases/latest")
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (release) {
          var tag = release && /^v?(\d+\.\d+\.\d+)$/.exec(release.tag_name || "");
          if (tag) showVersion(tag[1], release.published_at);
        })
        .catch(function () {});
  }
  var donate = main.getAttribute("data-donate");
  if (/^https:\/\/\S+$/.test(donate)) {
    document.getElementById("donate").href = donate;
    document.getElementById("donate-box").hidden = false;
  }
})();
