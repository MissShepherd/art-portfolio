# Sim-IPA-Tatjana-Schaefer

Dies ist ein Webprojekt mit separatem Frontend und Backend. Diese Anleitung zeigt, wie das Projekt lokal gestartet wird und welche Voraussetzungen dafür erfüllt sein müssen.

## Voraussetzungen

- **Node.js** installiert
- **npm** (wird mit Node.js installiert)
- Datenbankzugriff (konfiguriert über eine `.env` Datei)

## Installation

1. **Projekt klonen**  
   Klone das Repository auf deinen lokalen Rechner:
   ```bash
   git clone https://gitlab.santis-basis.ch/santis-zuerich/appli-ll/sim-ipa-tatjana-schaefer.git
   cd sim-ipa-tatjana-schaefer
   ```

2. **.env Datei einrichten**  
   Erstelle eine `.env` Datei im Hauptverzeichnis, um die Datenbankverbindung zu konfigurieren. Beispiel:
   ```env
   DB_HOST=your_database_host
   DB_USER=your_database_user
   DB_PASS=your_database_password
   ```

## Startanleitung

### Frontend

1. **In das Frontend-Verzeichnis wechseln**  
   ```bash
   cd frontend
   ```

2. **Abhängigkeiten installieren**  
   ```bash
   npm install
   ```

3. **Frontend im Entwicklungsmodus starten**  
   ```bash
   npm run dev
   ```
   Das Frontend sollte nun unter `http://localhost:<PORT>` verfügbar sein (je nach Konfiguration).

### Backend

1. **In das Backend-Verzeichnis wechseln**  
   ```bash
   cd ../backend
   ```

2. **Abhängigkeiten installieren**  
   ```bash
   npm install
   ```

3. **Backend starten**  
   ```bash
   node server.js
   ```
   Der Backend-Server sollte nun unter `http://localhost:<PORT>` erreichbar sein.

## Troubleshooting

- **Fehlende Module**: Stelle sicher, dass `npm install` sowohl im Frontend- als auch im Backend-Verzeichnis erfolgreich durchgeführt wurde.
- **Datenbankverbindung**: Überprüfe die `.env` Datei und stelle sicher, dass die Anmeldedaten für die Datenbank korrekt sind.

---

## Weitere Informationen

- **Issues melden**: Falls du auf Probleme stößt, kannst du ein Issue im GitLab-Repository eröffnen.
- **Beiträge und Verbesserungsvorschläge**: Beiträge sind willkommen. Erstelle einfach einen Merge Request!

