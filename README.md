# TaskBoard

## Webbasierte Aufgabenverwaltung mit Kanban-Board

TaskBoard ist eine webbasierte Aufgabenverwaltungsanwendung, die im Rahmen einer fünftägigen Projektwoche zur Webprogrammierung entwickelt wurde.

Das Projekt basiert auf einer zuvor entwickelten WPF-Desktopanwendung mit dem MVVM-Pattern und wurde zu einer modernen Webanwendung weiterentwickelt.

Die Anwendung ermöglicht es, Aufgaben zu erstellen, zu bearbeiten, zu löschen und innerhalb eines Kanban-Boards zu organisieren.

Die Daten werden mithilfe von Entity Framework Core in einer SQLite-Datenbank gespeichert.

---

## Funktionen

### Aufgabenverwaltung

- Neue Aufgaben erstellen
- Bestehende Aufgaben bearbeiten
- Aufgaben löschen
- Aufgaben anzeigen
- Aufgabenstatus ändern
- Dauerhafte Speicherung der Aufgaben

### Kanban-Board

Die Aufgaben werden in drei Kategorien dargestellt:

- **To Do:** Noch nicht begonnene Aufgaben
- **In Progress:** Aufgaben in Bearbeitung
- **Done:** Abgeschlossene Aufgaben

Der Status einer Aufgabe kann über ein Dropdown-Menü geändert werden.

### Benutzeroberfläche

- Responsive Webdesign
- Dynamische Darstellung der Aufgaben
- Bearbeitungsdialog
- Bestätigung vor dem Löschen
- Fehlermeldungen bei ungültigen Eingaben
- Aktualisierung ohne vollständiges Neuladen der Webseite

---

## Verwendete Technologien

| Bereich | Technologie |
|---------|-------------|
| Frontend | HTML5 |
| Styling | CSS3 |
| Clientseitige Logik | JavaScript |
| Backend | ASP.NET Core Web API |
| Programmiersprache | C# |
| ORM | Entity Framework Core |
| Datenbank | SQLite |
| Datenübertragung | JSON |
| API-Architektur | REST |
| Entwicklungsumgebung | Visual Studio |
| Versionsverwaltung | Git |
| Repository | GitHub |

---

## Systemarchitektur

Die Anwendung basiert auf einer Client-Server-Architektur.

```text
+--------------------------------+
|            Frontend            |
|                                |
|      HTML / CSS / JavaScript   |
+---------------+----------------+
                |
                | HTTP / REST
                | JSON
                |
+---------------v----------------+
|            Backend             |
|                                |
|       ASP.NET Core Web API     |
|                                |
|        TasksController         |
+---------------+----------------+
                |
                |
+---------------v----------------+
|       Entity Framework Core    |
|                                |
|        TaskBoardDbContext      |
+---------------+----------------+
                |
                |
+---------------v----------------+
|         SQLite-Datenbank       |
|                                |
|           taskboard.db         |
+--------------------------------+
```

### Frontend

Das Frontend wurde mit HTML, CSS und Vanilla JavaScript umgesetzt.

JavaScript übernimmt die Benutzerinteraktion und kommuniziert über die Fetch-API mit dem Backend.

Die Darstellung der Aufgaben erfolgt dynamisch im Browser.

### Backend

Das Backend wurde mit ASP.NET Core Web API entwickelt.

Es stellt REST-Endpunkte bereit, über die Aufgaben erstellt, abgerufen, bearbeitet und gelöscht werden können.

Die Verarbeitung erfolgt über den TasksController.

### Datenhaltung

Für die Datenpersistenz wird Entity Framework Core zusammen mit SQLite verwendet.

Die Datenbankstruktur wird über EF-Core-Migrationen verwaltet.

Die ursprüngliche JSON-Dateispeicherung der WPF-Anwendung wurde dadurch ersetzt.

JSON wird weiterhin als Datenaustauschformat zwischen Frontend und Backend verwendet.

---

## Projektstruktur

```text
TaskBoard/
│
├── TaskBoard.slnx
│
├── TaskBoard.API/
│   │
│   ├── Controllers/
│   │   └── TasksController.cs
│   │
│   ├── Data/
│   │   └── TaskBoardDbContext.cs
│   │
│   ├── DTOs/
│   │   ├── CreateTaskDto.cs
│   │   ├── UpdateTaskDto.cs
│   │   └── UpdateTaskStatusDto.cs
│   │
│   ├── Models/
│   │   ├── TaskItem.cs
│   │   └── KanbanStatus.cs
│   │
│   ├── Migrations/
│   │
│   ├── Services/
│   │
│   ├── Properties/
│   │   └── launchSettings.json
│   │
│   ├── wwwroot/
│   │   ├── css/
│   │   │   └── style.css
│   │   │
│   │   ├── js/
│   │   │   └── app.js
│   │   │
│   │   └── index.html
│   │
│   ├── TaskBoard.API.csproj
│   ├── Program.cs
│   └── appsettings.json
│
├── .gitignore
└── README.md
```

---

## Voraussetzungen

Für die lokale Ausführung werden folgende Komponenten benötigt:

- Visual Studio mit ASP.NET- und Webentwicklungsunterstützung
- Passendes .NET SDK
- Entity Framework Core
- Git (optional)

Die benötigten NuGet-Pakete werden beim Wiederherstellen des Projekts installiert.

### Benötigte NuGet-Pakete

```text
Microsoft.EntityFrameworkCore.Sqlite
Microsoft.EntityFrameworkCore.Tools
Microsoft.EntityFrameworkCore.Design
```

Die Paketversionen müssen mit dem verwendeten .NET-Zielframework kompatibel sein.

---

## Installation

### 1. Repository klonen

Das Repository kann über Git heruntergeladen werden.

```bash
git clone https://github.com/USERNAME/TaskBoard.git
```

Anschließend in das Projektverzeichnis wechseln:

```bash
cd TaskBoard
```

`USERNAME` muss durch den tatsächlichen GitHub-Benutzernamen ersetzt werden.

Alternativ kann das Repository als ZIP-Datei heruntergeladen werden.

### 2. Projekt öffnen

Die Datei

```text
TaskBoard.slnx
```

mit Visual Studio öffnen.

### 3. NuGet-Pakete wiederherstellen

In Visual Studio:

1. Rechtsklick auf die Projektmappe
2. NuGet-Pakete wiederherstellen auswählen
3. Wiederherstellung abwarten

Alternativ über das Terminal:

```bash
dotnet restore
```

---

## Datenbank einrichten

Die Anwendung verwendet SQLite als relationale Datenbank.

Die Datenbankdatei wird lokal erstellt und nicht im GitHub-Repository gespeichert.

### 1. Verbindung konfigurieren

In der Datei `appsettings.json` befindet sich die Datenbankverbindung:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=taskboard.db"
  }
}
```

Der Dateiname kann bei Bedarf angepasst werden.

### 2. Datenbank erstellen

In Visual Studio die Paket-Manager-Konsole öffnen:

**Extras → NuGet-Paket-Manager → Paket-Manager-Konsole**

Als Standardprojekt `TaskBoard.API` auswählen.

Anschließend folgenden Befehl ausführen:

```powershell
Update-Database
```

Entity Framework Core erstellt die Datenbank und wendet die vorhandenen Migrationen an.

### 3. Ergebnis

Nach erfolgreicher Ausführung existiert die SQLite-Datenbank.

Sie enthält unter anderem folgende Tabellen:

```text
Tasks
__EFMigrationsHistory
```

Die Tabelle `Tasks` enthält die gespeicherten Aufgaben.

Die Tabelle `__EFMigrationsHistory` dokumentiert die angewendeten Datenbankmigrationen.

### Hinweis

Die vorhandene Migration `InitialCreate` ist bereits Bestandteil des Projekts.

Es muss daher keine neue Initialmigration erstellt werden.

---

## Anwendung starten

### Start über Visual Studio

1. `TaskBoard.slnx` öffnen
2. `TaskBoard.API` als Startprojekt auswählen
3. HTTPS-Startprofil auswählen
4. Anwendung mit F5 starten

Visual Studio startet den ASP.NET-Core-Webserver.

Die Anwendung wird anschließend im Browser geöffnet.

Beispiel:

```text
https://localhost:7123
```

Die tatsächliche Portnummer ist abhängig von der lokalen Konfiguration.

Sie kann in folgender Datei überprüft werden:

```text
Properties/launchSettings.json
```

### Automatischer Browserstart

Damit Visual Studio den Browser automatisch öffnet, muss im verwendeten Startprofil folgende Einstellung aktiviert sein:

```json
"launchBrowser": true
```

---

## REST-API

Das Backend stellt folgende REST-Endpunkte bereit:

| HTTP-Methode | Endpunkt | Beschreibung |
|--------------|----------|--------------|
| GET | `/api/tasks` | Alle Aufgaben abrufen |
| GET | `/api/tasks/{id}` | Einzelne Aufgabe abrufen |
| POST | `/api/tasks` | Neue Aufgabe erstellen |
| PUT | `/api/tasks/{id}` | Aufgabe bearbeiten |
| PATCH | `/api/tasks/{id}/status` | Aufgabenstatus ändern |
| DELETE | `/api/tasks/{id}` | Aufgabe löschen |

### GET: Alle Aufgaben abrufen

```http
GET /api/tasks
```

Beispielantwort:

```json
[
  {
    "id": 1,
    "title": "Dokumentation schreiben",
    "description": "README erstellen",
    "status": "Todo",
    "createdAt": "2026-12-11T09:00:00Z"
  }
]
```

### POST: Aufgabe erstellen

```http
POST /api/tasks
Content-Type: application/json
```

Request Body:

```json
{
  "title": "Frontend entwickeln",
  "description": "Kanban-Board mit JavaScript erstellen"
}
```

Erfolgreiche Antwort:

```text
201 Created
```

### PUT: Aufgabe bearbeiten

```http
PUT /api/tasks/1
Content-Type: application/json
```

Request Body:

```json
{
  "title": "Frontend fertigstellen",
  "description": "Benutzeroberfläche testen",
  "status": "InProgress"
}
```

Erfolgreiche Antwort:

```text
204 No Content
```

### PATCH: Aufgabenstatus ändern

```http
PATCH /api/tasks/1/status
Content-Type: application/json
```

Request Body:

```json
{
  "status": "Done"
}
```

Erfolgreiche Antwort:

```text
204 No Content
```

### DELETE: Aufgabe löschen

```http
DELETE /api/tasks/1
```

Erfolgreiche Antwort:

```text
204 No Content
```

---

## Datenmodell

### TaskItem

Die Entität `TaskItem` repräsentiert eine Aufgabe.

| Eigenschaft | Datentyp | Beschreibung |
|-------------|----------|--------------|
| Id | int | Eindeutige ID |
| Title | string | Aufgabentitel |
| Description | string | Aufgabenbeschreibung |
| Status | KanbanStatus | Bearbeitungsstatus |
| CreatedAt | DateTime | Erstellungsdatum |

### KanbanStatus

Der Bearbeitungsstatus wird über einen Enum definiert.

```csharp
public enum KanbanStatus
{
    Todo,
    InProgress,
    Done
}
```

Die Statuswerte werden in der SQLite-Datenbank als Zeichenfolgen gespeichert.

---

## Validierung und Fehlerbehandlung

Die API verwendet serverseitige Validierung, um ungültige Eingaben zu verhindern.

### Validierungsregeln

- Der Aufgabentitel darf nicht leer sein.
- Der Titel darf maximal 100 Zeichen enthalten.
- Die Beschreibung darf maximal 1000 Zeichen enthalten.
- Es sind nur gültige Kanban-Statuswerte erlaubt.

### HTTP-Statuscodes

| Statuscode | Bedeutung |
|------------|-----------|
| 200 OK | Anfrage erfolgreich |
| 201 Created | Ressource erstellt |
| 204 No Content | Änderung erfolgreich |
| 400 Bad Request | Ungültige Eingabe |
| 404 Not Found | Ressource nicht gefunden |

---

## API-Tests

Die REST-API wurde mit HTTP-Testdateien direkt in Visual Studio getestet.

Folgende Tests wurden erfolgreich durchgeführt:

- Alle Aufgaben abrufen
- Einzelne Aufgabe abrufen
- Aufgabe erstellen
- Aufgabe bearbeiten
- Aufgabenstatus ändern
- Aufgabe löschen
- Gelöschte Aufgabe erneut abrufen
- Aufgabe mit leerem Titel erstellen
- Ungültigen Status übergeben
- Nicht vorhandene Aufgabe abrufen

Dabei wurden sowohl erfolgreiche Anfragen als auch Fehlerfälle überprüft.

---

## Rendering-Konzept

Die Anwendung verwendet Client Side Rendering (CSR).

Das bedeutet, dass die Benutzeroberfläche durch JavaScript dynamisch aktualisiert wird.

### Ablauf

1. Der Browser lädt die HTML-Seite.
2. JavaScript sendet eine Anfrage an die REST-API.
3. Das Backend lädt die Aufgaben aus SQLite.
4. Die API liefert die Aufgaben als JSON zurück.
5. JavaScript erstellt die entsprechenden HTML-Elemente.
6. Die Aufgaben werden im Kanban-Board dargestellt.

Dadurch können Aufgaben aktualisiert werden, ohne die gesamte Webseite neu laden zu müssen.

---

## Sicherheit

Bei der Entwicklung wurden grundlegende Sicherheitsaspekte berücksichtigt.

### Serverseitige Validierung

Eingaben werden nicht ausschließlich im Browser, sondern zusätzlich im Backend validiert.

### Schutz vor Cross-Site Scripting

Benutzereingaben werden im Frontend mithilfe von `textContent` dargestellt.

Dadurch werden eingegebene HTML-Tags nicht als ausführbarer HTML-Code interpretiert.

### Datenbankzugriff

Der Datenbankzugriff erfolgt über Entity Framework Core.

LINQ-Abfragen werden vom Framework in parametrisierte SQL-Abfragen übersetzt.

### HTTPS

Für die lokale Entwicklung wird HTTPS verwendet.

### Einschränkungen

Die Anwendung besitzt derzeit keine Benutzeranmeldung oder rollenbasierte Berechtigungsverwaltung.

Sie ist als Lern- und Demonstrationsprojekt konzipiert.

---

## Weiterentwicklung der WPF-Anwendung

TaskBoard basiert auf einer zuvor entwickelten WPF-Desktopanwendung.

Die ursprüngliche Anwendung verwendete:

- C#
- WPF
- MVVM-Pattern
- Repository Pattern
- JSON-Dateispeicherung

Im Rahmen der Projektwoche wurde die Anwendung technisch weiterentwickelt.

| Ursprüngliche Anwendung | Neue Webanwendung |
|-------------------------|-------------------|
| WPF | HTML, CSS, JavaScript |
| Desktop-Anwendung | Browserbasierte Anwendung |
| MVVM | Client-Server-Architektur |
| JSON-Dateien | SQLite |
| JSON-Repository | Entity Framework Core |
| Lokale Benutzeroberfläche | REST-API mit Frontend |
| Windows | Plattformübergreifender Browserzugriff |

Die grundlegende Aufgabenverwaltung wurde übernommen und um ein Kanban-Board erweitert.

---

## Mögliche Erweiterungen

Folgende Funktionen könnten zukünftig ergänzt werden:

- Drag-and-drop zwischen Kanban-Spalten
- Aufgabenprioritäten
- Fälligkeitsdaten
- Kategorien und Tags
- Such- und Filterfunktionen
- Benutzerverwaltung
- Authentifizierung und Autorisierung
- Mehrere Kanban-Boards
- Automatisierte Unit- und Integrationstests
- Bereitstellung über einen Webserver

---

## Projektkontext

Das Projekt wurde im Rahmen einer fünftägigen Projektwoche zur Webprogrammierung entwickelt.

### Projektablauf

| Tag | Schwerpunkt |
|-----|-------------|
| Tag 1 | Projektplanung und Konzeption |
| Tag 2 | ASP.NET Core, Entity Framework Core und SQLite |
| Tag 3 | REST-API, CRUD und Validierung |
| Tag 4 | HTML, CSS, JavaScript und Kanban-Board |
| Tag 5 | Projektabschluss und Präsentation |

### Projektziel

Ziel war die praktische Anwendung moderner Webtechnologien und die Weiterentwicklung einer bestehenden Desktop-Anwendung zu einer webbasierten Lösung.

Im Mittelpunkt standen:

- Client-Server-Architektur
- RESTful APIs
- Datenbankentwicklung
- Entity Framework Core
- Client Side Rendering
- Trennung von Verantwortlichkeiten
- Versionsverwaltung mit Git

---

## Lizenz

Dieses Projekt wurde als Ausbildungs- und Lernprojekt entwickelt.

Eine gesonderte Open-Source-Lizenz wurde bisher nicht festgelegt.