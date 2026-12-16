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
  adminPasswordSha256: "72385f726a6ed2f5265f3159a2b9bbf1812c8ccd38e225df42b76694d9020051",
  // E-postadresser som får föra in resultat (måste också stå i firestore.rules).
  adminEmails: ["larare@skolan.se"]
};
