# 🦄 Unicorn AI - Lokale KI Infrastruktur

Dieses Projekt ist eine private, vollständig lokal ausgeführte KI-Umgebung, die auf dem eigenen Rechner läuft. Es kombiniert eine moderne Container-Infrastruktur mit einem Python-Backend und einem ansprechenden User Interface.

## Features

* **Datensouveränität:** Nichts von dem, was in den Chat getippt wird, verlässt den lokalen Rechner. Alle Eingaben und Analysen bleiben zu 100% intern und privat.
* **Leistungsstarkes Modell:** Als "Gehirn" dient das Modell qwen 2.5:7b (7 Milliarden Parameter) von Alibaba, das besonders bei komplexen Instruktionen und Mehrsprachigkeit glänzt.
* **Automatisierung & Persistenz:** Durch Docker wird das System virtualisiert ("Ready-to-use"). Das Modell wird automatisch geladen und dank Docker-Volumes dauerhaft auf der Festplatte gespeichert.
* **Echtzeit-Streaming:** Die Antworten der KI werden live und wortweise im Browser generiert.
* **Modernes UI/UX:** Ein responsives Frontend.
* **Saubere Architektur:** Trennung von Infrastruktur (Docker), Backend (Python/Flask) und Frontend (HTML/CSS/JS).

## Architektur & Tech-Stack


1. **Infrastruktur:** Docker und `docker-compose` kapseln die Umgebung und öffnen den Kommunikations-Port `11434`.
2. **KI-Engine:** Ollama fungiert als Manager für das lokale Sprachmodell.
3. **Backend:** Python/Flask-Skript dient als Webserver.
4. **Frontend:** Ein minimalistisches, aber modernes Interface nutzt die REST-API (`/api/generate`), um mit der KI zu interagieren.

## Installation & Start

### Voraussetzungen

* Installiertes **Docker Desktop**
* Installiertes **Python 3.x**

### Schritt 1: Docker-Container starten

Im Terminal (im Hauptverzeichnis LOKALE_KI_UNICORN) Server starten:

```bash
docker-compose up -d
```

Hinweis: Beim allerersten Start kann das Laden je nach Internetverbindung eine Weile dauern.

## Schritt 2: Python-Backend vorbereiten

Im Web-App Ordner das Framework installieren:

```javascript
cd unicorn_app
pip install flask
```

## Schritt 3: Unicorn AI starten

Starte den lokalen Webserver:

```javascript
py app.py
```

*(Alternativ unter Windows:* `python app.py`)

## Schritt 4: Loslegen

Öffne deinen Webbrowser und rufe folgende Adresse auf: **http://localhost:5000**