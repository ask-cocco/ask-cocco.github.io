// Shown when a Cocco link opens in the browser instead of the app (app not installed, or Android hasn't
// verified the domain yet). It reads the message from the part after "#", which never reaches the server,
// and hands it to the app. It sends nothing anywhere.
(function () {
  "use strict";

  var TEXT = {
    es: {
      intro: "Alguien te mandó un mensaje de Ask Cocco. Abrilo con la app para verlo: solo tu Cocco puede leerlo.",
      open: "Abrir en Ask Cocco",
      copy: "Copiar el mensaje",
      copied: "Copiado. Abrí Ask Cocco > Ajustes > Contactos Cocco y pegalo en “Abrir un mensaje de Cocco”.",
      copyFailed: "No se pudo copiar. Mantené apretado el enlace del chat, copialo y pegalo en Ask Cocco.",
      install: "¿No tenés Ask Cocco? Pedíle a quien te mandó el enlace cómo instalarla.",
      privacy: "Esta página no envía nada: el mensaje está cifrado y queda en tu teléfono.",
      missing: "Este enlace está incompleto. Pedí que te lo manden de nuevo.",
    },
    en: {
      intro: "Someone sent you an Ask Cocco message. Open it with the app to see it: only your Cocco can read it.",
      open: "Open in Ask Cocco",
      copy: "Copy the message",
      copied: "Copied. Open Ask Cocco > Settings > Cocco contacts and paste it in “Open a Cocco message”.",
      copyFailed: "Couldn't copy. Long-press the link in the chat, copy it and paste it in Ask Cocco.",
      install: "Don't have Ask Cocco? Ask whoever sent you the link how to install it.",
      privacy: "This page sends nothing: the message is encrypted and stays on your phone.",
      missing: "This link is incomplete. Ask for it to be sent again.",
    },
    fr: {
      intro: "Quelqu'un vous a envoyé un message Ask Cocco. Ouvrez-le avec l'app : seul votre Cocco peut le lire.",
      open: "Ouvrir dans Ask Cocco",
      copy: "Copier le message",
      copied: "Copié. Ouvrez Ask Cocco > Réglages > Contacts Cocco et collez-le dans « Ouvrir un message Cocco ».",
      copyFailed: "Impossible de copier. Appuyez longuement sur le lien dans la conversation, copiez-le et collez-le dans Ask Cocco.",
      install: "Vous n'avez pas Ask Cocco ? Demandez à la personne qui vous a envoyé le lien comment l'installer.",
      privacy: "Cette page n'envoie rien : le message est chiffré et reste sur votre téléphone.",
      missing: "Ce lien est incomplet. Demandez qu'on vous le renvoie.",
    },
  };

  var lang = (navigator.language || "es").slice(0, 2);
  var t = TEXT[lang] || TEXT.es;
  document.documentElement.lang = TEXT[lang] ? lang : "es";

  var match = /cocco1\.[A-Za-z0-9_-]{20,12000}/.exec(location.hash);
  var token = match ? match[0] : null;
  // Keep the message out of the address bar and the browser history once it's read.
  if (location.hash && history.replaceState) history.replaceState(null, "", location.pathname);

  var $ = function (id) { return document.getElementById(id); };
  $("privacy").textContent = t.privacy;

  if (!token) {
    $("intro").textContent = t.missing;
    return;
  }

  var appLink = "askcocco://c/" + token;
  var android = /android/i.test(navigator.userAgent);
  $("intro").textContent = t.intro;
  $("install").textContent = t.install;

  var open = $("open");
  open.textContent = t.open;
  // On Android an intent URL opens the app directly (and does nothing harmful if it isn't installed).
  open.href = android ? "intent://c/" + token + "#Intent;scheme=askcocco;package=com.askcocco.app;end" : appLink;
  open.hidden = false;

  var copy = $("copy");
  copy.textContent = t.copy;
  copy.hidden = false;
  copy.addEventListener("click", function () {
    var done = function () { $("status").textContent = t.copied; };
    var failed = function () { $("status").textContent = t.copyFailed; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(appLink).then(done, failed);
    else failed();
  });
})();
