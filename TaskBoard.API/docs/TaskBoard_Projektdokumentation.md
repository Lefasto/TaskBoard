# Projektdokumentation: TaskBoard

**Projekt:** Weiterentwicklung einer WPF-Aufgabenverwaltung zu einer webbasierten Kanban-Anwendung  
**Autor:** Gabriel Maiello  
**Rahmen:** Projektwoche Webprogrammierung, fünf Projekttage  
**Stand:** 11.12.2026, nach Umsetzung des Frontends an Tag 4  
**Entwicklungsumgebung:** Visual Studio

## 1. Einleitung

### 1.1 Ausgangssituation

Als Ausgangspunkt diente eine bereits entwickelte Aufgabenverwaltung mit C#, WPF und dem MVVM-Pattern. Die Desktop-Anwendung ermöglichte die Verwaltung von Aufgaben und verwendete JSON-Dateien zur dauerhaften Speicherung. Die bisherige Benutzeroberfläche war auf WPF und damit auf eine Windows-Desktopumgebung ausgerichtet.

### 1.2 Projektidee und Zielsetzung

Im Rahmen der Projektwoche wurde die Aufgabenverwaltung als browserbasierte Anwendung **TaskBoard** neu umgesetzt. Die wesentlichen Aufgabenfunktionen sollten erhalten bleiben und um ein Kanban-Board mit den Bearbeitungsphasen **To Do**, **In Progress** und **Done** ergänzt werden.

Weitere Ziele waren:

- Frontend mit HTML, CSS und Vanilla JavaScript
- Backend mit ASP.NET Core Web API und C#
- REST-Schnittstelle für Aufgaben und Statuswechsel
- Datenhaltung über Entity Framework Core und SQLite statt JSON-Dateien
- Serverseitige Validierung und nachvollziehbare HTTP-Fehlerantworten
- Nachweis der Funktionsfähigkeit durch API- und Browsertests

Das Projekt ist ein Ausbildungs- und Demonstrationsprojekt, kein produktiv abgesichertes Mehrbenutzersystem.

## 2. Anforderungen und Projektplanung

### 2.1 Funktionale Anforderungen

| ID | Anforderung | Umsetzung |
|---|---|---|
| F01 | Aufgaben anzeigen | GET-Endpunkte und Kanban-Karten |
| F02 | Aufgaben erstellen | POST und Eingabeformular |
| F03 | Aufgaben bearbeiten | PUT und Bearbeitungsdialog |
| F04 | Aufgaben löschen | DELETE mit Bestätigungsdialog |
| F05 | Bearbeitungsstatus ändern | PATCH und Statusauswahl |
| F06 | Aufgaben dauerhaft speichern | EF Core und SQLite |
| F07 | Ungültige Eingaben zurückweisen | DTO-Validierung und Fehlerstatuscodes |

### 2.2 Nichtfunktionale Anforderungen

- **Wartbarkeit:** Trennung von HTML, CSS, JavaScript, API und Datenzugriff.
- **Benutzbarkeit:** Übersichtliches Kanban-Board und verständliche Rückmeldungen.
- **Responsivität:** Spaltenlayout passt sich kleineren Bildschirmen an.
- **Datenintegrität:** Validierung auf Serverseite und definierte Statuswerte.
- **Nachvollziehbarkeit:** Versionierung mit Git und Dokumentation von Entscheidungen und Tests.

### 2.3 Zeitplanung

| Tag | Schwerpunkt | Ergebnis |
|---|---|---|
| 1 | Konzeption und Projektantrag | Projektidee, Ziele und Architektur festgelegt |
| 2 | Backend und Datenbank | ASP.NET Core, Modelle, DbContext, SQLite-Migration, Testseite |
| 3 | REST-API | CRUD, Statusverwaltung, Validierung und API-Tests |
| 4 | Frontend | HTML/CSS/JavaScript, Kanban-Board und API-Anbindung |
| 5 | Abschluss | Dokumentation, Abgabe und Präsentation vorgesehen |

**Abgrenzung:** Drag-and-drop, Anmeldung, Rollen, mehrere Boards und automatisierte Tests waren nicht Bestandteil des Mindestumfangs.

## 3. Technische Konzeption

### 3.1 Technologieauswahl

| Bereich | Technologie | Begründung |
|---|---|---|
| Frontend | HTML5, CSS3, JavaScript | Erfüllt die Webvorgabe ohne zusätzliche Framework-Abhängigkeiten |
| Backend | ASP.NET Core Web API, C# | Wiederverwendung vorhandener C#-Kenntnisse; klare HTTP-Endpunkte |
| ORM | Entity Framework Core | Objektorientierter Datenzugriff und versionierbare Migrationen |
| Datenbank | SQLite | Einfache lokale Bereitstellung ohne separaten Datenbankserver |
| Entwicklungsumgebung | Visual Studio | Projektverwaltung, Debugging, NuGet und HTTP-Testdateien |
| Versionsverwaltung | Git/GitHub | Nachvollziehbare Änderungen und Projektabgabe |

### 3.2 Architektur

```text
Browser
  HTML / CSS / JavaScript
           |
           | HTTP(S), JSON
           v
ASP.NET Core Web API
      TasksController
           |
           v
Entity Framework Core
    TaskBoardDbContext
           |
           v
      SQLite-Datenbank
```

Das Frontend wird als statische Seite aus `wwwroot` ausgeliefert. JavaScript lädt die Aufgaben über `fetch()` und aktualisiert die Darstellung im Browser. Die Datenverarbeitung und Persistenz erfolgen im Backend. Diese Umsetzung entspricht **Client Side Rendering (CSR)** für die dynamischen Aufgabeninhalte.

Der Controller greift im realisierten Stand direkt auf den `DbContext` zu. Ein eigener Service Layer wurde zwar in der ursprünglichen Struktur vorgesehen, aber für die Kernfunktionen nicht benötigt. Eine spätere Auslagerung ist möglich.

### 3.3 Datenmodell

**Entität `TaskItem`:**

| Feld | Typ | Zweck |
|---|---|---|
| `Id` | `int` | Primärschlüssel |
| `Title` | `string` | Titel, erforderlich, maximal 100 Zeichen |
| `Description` | `string` | Beschreibung, maximal 1000 Zeichen |
| `Status` | `KanbanStatus` | `Todo`, `InProgress`, `Done` |
| `CreatedAt` | `DateTime` | Erstellungszeitpunkt |

Der Enum `KanbanStatus` wird in der Datenbank als Text gespeichert. Der `TaskBoardDbContext` bildet die Entität auf die Tabelle `Tasks` ab.

### 3.4 Wechsel der Datenhaltung

Die ursprüngliche Desktopanwendung verwendete JSON-Dateien als Speicher. In der Webanwendung übernimmt SQLite die dauerhafte Speicherung; Entity Framework Core verwaltet den Datenzugriff. Über **Code First** und die Migration `InitialCreate` wurde das Schema erzeugt. JSON bleibt als **Transportformat** zwischen Browser und REST-API erhalten.

## 4. Implementierung

### 4.1 Projektaufbau

```text
TaskBoard/
├── TaskBoard.slnx
├── TaskBoard.API/
│   ├── Controllers/TasksController.cs
│   ├── Data/TaskBoardDbContext.cs
│   ├── DTOs/
│   │   ├── CreateTaskDto.cs
│   │   ├── UpdateTaskDto.cs
│   │   └── UpdateTaskStatusDto.cs
│   ├── Models/
│   │   ├── TaskItem.cs
│   │   └── KanbanStatus.cs
│   ├── Migrations/
│   ├── wwwroot/
│   │   ├── index.html
│   │   ├── css/style.css
│   │   └── js/app.js
│   ├── Program.cs
│   └── appsettings.json
├── README.md
└── docs/
```

Die `.slnx` liegt bewusst eine Ebene oberhalb des API-Projekts, damit die Projektmappe später weitere Projekte aufnehmen kann.

### 4.2 Backend und Datenbank

In `Program.cs` wurden Controller und `TaskBoardDbContext` für Dependency Injection registriert. Die SQLite-Verbindung wird aus `appsettings.json` geladen. Die Migration wurde in Visual Studio mit folgenden Befehlen erstellt und angewendet:

```powershell
Add-Migration InitialCreate
Update-Database
```

Anschließend war die lokale Datenbankdatei vorhanden. Das Projekt ließ sich erfolgreich kompilieren und starten.

### 4.3 REST-API

| Methode | Endpunkt | Bedeutung | Erfolgsantwort |
|---|---|---|---|
| GET | `/api/tasks` | Alle Aufgaben lesen | 200 OK |
| GET | `/api/tasks/{id}` | Einzelne Aufgabe lesen | 200 OK |
| POST | `/api/tasks` | Aufgabe erstellen | 201 Created |
| PUT | `/api/tasks/{id}` | Aufgabe bearbeiten | 204 No Content |
| PATCH | `/api/tasks/{id}/status` | Nur Status ändern | 204 No Content |
| DELETE | `/api/tasks/{id}` | Aufgabe löschen | 204 No Content |

DTOs definieren die zulässigen Eingabefelder. Beim Erstellen legt der Server ID, Anfangsstatus und Erstellungszeitpunkt fest. Unbekannte IDs führen zu `404 Not Found`, ungültige Eingaben zu `400 Bad Request`.

### 4.4 Frontend

Die Benutzeroberfläche enthält:

- Ein Formular mit Titel und Beschreibung
- Drei Kanban-Spalten für die Statuswerte
- Aufgaben-Karten mit Beschreibung und Statusauswahl
- Einen Bearbeitungsdialog
- Eine Löschbestätigung
- Rückmeldungen zu erfolgreichen und fehlgeschlagenen Aktionen

Das Layout wurde mit CSS Grid und einer Media Query responsiv gestaltet. JavaScript kommuniziert über die Fetch-API mit denselben REST-Endpunkten, die zuvor separat getestet wurden. Nach Änderungen werden die Aufgaben erneut geladen und im DOM dargestellt. Für Nutzereingaben wird `textContent` statt `innerHTML` verwendet, damit eingegebener Text nicht als HTML ausgeführt wird.

## 5. Tests und Qualitätssicherung

### 5.1 API-Tests an Tag 3

Die Anfragen wurden in einer `.http`-Datei direkt aus Visual Studio gesendet.

| Testfall | Erwartet | Ergebnis |
|---|---|---|
| GET bei leerer Datenbank | 200 und `[]` | Bestanden |
| POST mit gültiger Aufgabe | 201 | Bestanden |
| GET einer vorhandenen Aufgabe | 200 | Bestanden |
| PUT einer vorhandenen Aufgabe | 204 | Bestanden |
| PATCH mit gültigem Status | 204 | Bestanden |
| DELETE einer vorhandenen Aufgabe | 204 | Bestanden |
| GET einer gelöschten oder unbekannten ID | 404 | Bestanden |
| POST mit leerem Titel | 400 | Bestanden |
| PATCH mit ungültigem Status | 400 | Bestanden |

### 5.2 Frontend-Test an Tag 4

Die neue Oberfläche wurde gestartet und ist funktionsfähig. Die API-Anbindung und das Kanban-Board sind damit grundsätzlich nutzbar.

### 5.3 Grenzen der Testabdeckung

Automatisierte Unit- und Integrationstests wurden im Projektverlauf nicht durchgeführt. Die dokumentierten Prüfungen sind manuelle Funktions- und API-Tests.

## 6. Probleme und Lösungen

| Problem | Ursache / Einordnung | Lösung / Ergebnis |
|---|---|---|
| EF-Core-Pakete nicht auffindbar | Visual Studio verwendete die Offline-NuGet-Paketquelle | Wechsel auf `nuget.org`, Pakete installiert |
| `TaskStatus` ohne `Todo` | Namenskonflikt mit .NET-Typ | Eigenen Enum in `KanbanStatus` umbenannt |
| `Add-Migration` zunächst fehlgeschlagen | Projekt konnte wegen Compilerfehler nicht gebaut werden | Fehler behoben, Migration erfolgreich erstellt |
| Browser öffnete nicht automatisch | Debug-Startprofil | `launchBrowser` aktiviert |
| HTTP-Anfrage nicht sofort auffindbar | Kleiner Link „Anforderung senden“ in Visual Studio | `.http`-Editor verwendet und API erfolgreich getestet |


## 7. Soll-Ist-Vergleich

| Geplantes Ziel | Stand am Ende von Tag 4 |
|---|---|
| Weboberfläche mit HTML/CSS/JavaScript | Umgesetzt |
| Kanban-Board mit drei Statusspalten | Umgesetzt |
| REST-API für CRUD | Umgesetzt und getestet |
| Separate Statusänderung | Umgesetzt und getestet |
| Serverseitige Validierung | Umgesetzt; Negativtests bestanden |
| SQLite und Entity Framework Core | Umgesetzt |
| Dynamische API-Anbindung im Frontend | Umgesetzt |
| GitHub-Abgabe und Präsentation | Für Tag 5 vorgesehen |


## 8. Sicherheit, Grenzen und Ausblick

Die API prüft Eingaben serverseitig und gibt geeignete HTTP-Statuscodes zurück. Im Frontend werden Aufgabentexte über `textContent` eingefügt, wodurch eine direkte HTML-Interpretation dieser Inhalte vermieden wird. HTTPS wird in der lokalen Entwicklungsumgebung verwendet.

Die Anwendung besitzt keine Anmeldung, keine Benutzerrechte und keine Trennung von Aufgaben unterschiedlicher Nutzer. Sie sollte deshalb nicht als öffentlich zugängliches Produktivsystem betrieben werden.

Mögliche Erweiterungen:

1. Drag-and-drop zwischen Kanban-Spalten
2. Prioritäten, Fälligkeitsdaten und Filter
3. Benutzeranmeldung und Autorisierung
4. Mehrere Boards
5. Automatisierte Tests
6. Service Layer und klarere Trennung der Geschäftslogik
7. Deployment und CI/CD

## 9. Fazit

Das Projekt zeigt die technische Weiterentwicklung einer bestehenden WPF-/MVVM-Aufgabenverwaltung zu einer browserbasierten Client-Server-Anwendung. Besonders lehrreich waren der Wechsel von JSON-Dateispeicherung zu Entity Framework Core mit SQLite, die Implementierung einer REST-API und die dynamische Anbindung des Frontends über JavaScript.

Die aufgetretenen Probleme konnten überwiegend durch gezielte Fehlersuche in Visual Studio und Anpassungen der Projektkonfiguration behoben werden. Die API-Tests bestätigen die Kernfunktionen und die Behandlung typischer Fehleingaben.

## 10. Anlagen und ergänzende Unterlagen

- `README.md`: Installation, Projektübersicht und API-Nutzung
- `Projektantrag.md`: Ursprüngliche Zielsetzung und Zeitplanung
- Quellcode und EF-Core-Migrationen im Git-Repository
