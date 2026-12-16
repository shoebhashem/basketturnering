// Inställningar för Basketturnering.
// Fyll i värdena från Firebase-konsolen: Project settings → Your apps → Web app → SDK setup (Config).
// Utan apiKey körs appen i lokalt läge (sparar bara i den här webbläsaren).
window.TURNERING_CONFIG = {
  firebase: {
    apiKey: "",
    authDomain: "",
    projectId: "",
    appId: ""
  },
  // SHA-256 av lärarlösenordet (används när Firebase inte är inställt). Tomt = inget lås.
  adminPasswordSha256: "",
  // E-postadresser som får föra in resultat (måste också stå i firestore.rules).
  adminEmails: ["larare@skolan.se"]
};
