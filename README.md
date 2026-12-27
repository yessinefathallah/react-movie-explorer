# Movie Explorer

[Deutsch](#deutsch) · [English](#english)

## Deutsch

Movie Explorer ist ein kleiner Filmkatalog mit drei Beispielfilmen. Du kannst nach einem Titel suchen, eine Mindestbewertung festlegen und einen Film auswählen, um den Trailer auf einer eigenen Seite anzusehen.

Über **Add a movie** kannst du weitere Filme hinzufügen. Titel und Bewertung (0 bis 10) sind Pflichtfelder. Beschreibung, Poster und YouTube-Trailer sind optional. Die Liste wird im Arbeitsspeicher gehalten. Wenn du die Seite neu lädst, siehst du wieder die drei Beispielfilme.

### Technik

JavaScript, React, React Router, CSS und Vite. React Router verbindet die Filmliste unter `/` mit der Trailerseite unter `/movies/:title`.

### Lokal starten

Du brauchst Node.js 22.12 oder neuer und npm. Führe im Projektordner diese Befehle aus.

```sh
npm ci
npm run dev
```

Öffne die lokale Adresse, die Vite im Terminal anzeigt. Für externe Poster und Trailer brauchst du eine Internetverbindung. Ein API-Schlüssel ist nicht erforderlich.

### Was ich gelernt habe

Ich habe gelernt, mit React Router zwischen der Filmliste und der Trailerseite zu wechseln und Filme nach Titel und Mindestbewertung zu filtern.

## English

Movie Explorer is a small catalogue with three sample movies. Search by title, set a minimum rating and select a movie to watch its trailer on a separate page.

Use **Add a movie** to add another entry. A title and a rating from 0 to 10 are required. The description, poster and YouTube trailer are optional. The list stays in memory, so reloading the page restores the three sample movies.

### Technology

JavaScript, React, React Router, CSS and Vite. React Router connects the catalogue at `/` to the trailer page at `/movies/:title`.

### Run locally

Install Node.js 22.12 or later and npm. From the project directory, run these commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. Remote posters and trailers need an internet connection. No API key is required.

### What I learned

I learned how to use React Router to navigate between the movie list and the trailer page, and how to filter movies by title and minimum rating.
