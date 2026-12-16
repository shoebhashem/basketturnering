# Basketturnering

Webbapp för en skolturnering i basket (schweiziskt system).

- Först till 5 vinner, vinst = 3 poäng, förlust = 0.
- Tabell: poäng → målskillnad → flest gjorda poäng.
- Runda 1 lottas slumpvis, sedan möts lag bredvid varandra i tabellen, helst nya motståndare.

Allt ligger i `index.html`. Netlify är kopplat till repot och publicerar automatiskt vid varje commit till `main`.

## Lärarinloggning och live-läge (Firebase)

Alla med länken ser tabellen live. Bara läraren kan föra in resultat.

1. Skapa ett gratis projekt på https://console.firebase.google.com (Spark-planen räcker).
2. **Build → Firestore Database → Create database** (production mode, region `eur3`).
3. **Firestore → Rules:** klistra in innehållet i `firestore.rules`, byt `larare@skolan.se` mot lärarens e-post och publicera.
4. **Build → Authentication → Sign-in method:** slå på *Email/Password*. Under *Users* → *Add user*: lägg till lärarens e-post och ett lösenord.
5. **Authentication → Settings → Authorized domains:** lägg till sidans Netlify-adress (t.ex. `basketturnering.netlify.app`).
6. **Project settings → Your apps → Web app (</>)**: kopiera `apiKey`, `authDomain`, `projectId` och `appId` till `config.js`, och lägg lärarens e-post i `adminEmails`.

Utan Firebase-uppgifter i `config.js` körs appen i lokalt läge: allt sparas bara i webbläsaren där det skrivs in.
