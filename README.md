# Notat-siden

Enkel mobiloptimalisert notatapp som Progressive Web App (PWA).

## Funksjoner

- 📝 Enkel notatliste med ren, hvit design
- 📱 Fullt responsiv for mobilenheter
- 💾 Lagring i nettleserens localStorage
- 🎯 PWA-støtte for installering på hjemskjerm
- ⚛️ Moderne, mobilvennlig brukergrensesnitt

## Teknologi

- **HTML5** - Semantisk markup
- **CSS3** - Mobiloptimalisert styling med flexbox
- **Vanilla JavaScript** - Ren, lettvektet funksjonalitet
- **PWA** - Progressive Web App manifest

## Struktur

```
Notat-siden/
├── index.html          # Hoved HTML-fil
├── manifest.json       # PWA manifest
├── src/
│   ├── css/
│   │   └── style.css  # Stiler og responsiv design
│   └── js/
│       └── app.js    # JavaScript-funksjonalitet
└── icons/             # App-ikoner
    ├── icon-192x192.png
    └── icon-512x512.png
```

## Bruk

### Uten devserver (enkelt)
1. Åpne `index.html` direkte i en nettleser
2. Skriv inn notater i tekstfeltet
3. Klikk "Legg til" eller trykk Enter
4. Notater vises i listen med tidsstempel
5. Slett notater ved å klikke på X-knappen

### Med devserver (anbefalt)
1. Installer avhengigheter:
   ```bash
   npm install
   ```

2. Start devserver:
   ```bash
   npm run dev
   ```

3. Åpne nettleseren og gå til `http://localhost:3000`

4. Serveren vil automatisk laste inn endringer

### Kommandoer
- `npm start` - Start server i produksjonsmodus
- `npm run dev` - Start server med auto-restart (nodemon)
- `npm run build` - Bygg (ingen operasjon for denne enkle appen)

## Fremtidige funksjoner

- 🎤 Tale-til-tekst funksjonalitet
- 📚 Historikklogg for notater
- 🔄 Synkronisering mellom enheter
- 🎨 Temaer og tilpasning