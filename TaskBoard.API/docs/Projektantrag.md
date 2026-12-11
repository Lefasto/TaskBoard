# Projektantrag

## Projekttitel

**Weiterentwicklung einer bestehenden WPF-Aufgabenverwaltung zu einer webbasierten Kanban-Anwendung mit ASP.NET Core, Entity Framework Core und SQLite**

---

## Ausgangssituation

Im Rahmen eines vorangegangenen Projekts wurde eine Desktop-Anwendung zur Aufgabenverwaltung mit WPF (Windows Presentation Foundation) und dem MVVM-Pattern (Model-View-ViewModel) entwickelt.

Die Anwendung ermöglicht bereits das Anlegen, Bearbeiten, Löschen und Verwalten von Aufgaben. Die Daten werden aktuell über JSON-Dateien gespeichert und geladen.

Obwohl die Anwendung ihre fachlichen Anforderungen erfüllt, ist sie auf einzelne Windows-Systeme beschränkt.

Aus diesem Grund soll die bestehende Desktop-Anwendung im Rahmen der Projektwoche technisch und architektonisch weiterentwickelt und als Webanwendung neu umgesetzt werden.

---

## Projektbeschreibung

Ziel des Projekts ist die Entwicklung einer webbasierten Aufgabenverwaltung nach dem Kanban-Prinzip.

Die bereits vorhandene Fachlogik der ursprünglichen WPF-Anwendung wird dabei als Grundlage genutzt und auf eine moderne Webarchitektur übertragen.

Die Anwendung soll Benutzern ermöglichen, Aufgaben anzulegen, zu bearbeiten, zu löschen und verschiedenen Bearbeitungszuständen zuzuordnen. Die Darstellung erfolgt in Form eines Kanban-Boards mit den Statusbereichen:

- To Do
- In Progress
- Done

Die Benutzeroberfläche wird mit HTML, CSS und JavaScript realisiert. Die Kommunikation mit dem Backend erfolgt über eine RESTful API.

Das Backend wird mit ASP.NET Core entwickelt. Die bisherige JSON-basierte Speicherung wird durch eine relationale Datenbank ersetzt. Hierfür wird Entity Framework Core als ORM (Object Relational Mapper) zusammen mit SQLite eingesetzt.

---

## Projektziel

Das Projekt soll eine vollständig funktionsfähige Webanwendung bereitstellen, welche die folgenden Funktionen umfasst:

### Aufgabenverwaltung

- Aufgaben erstellen
- Aufgaben bearbeiten
- Aufgaben löschen
- Aufgaben anzeigen

### Kanban-Board

- Darstellung von Aufgaben in verschiedenen Bearbeitungsphasen
- Statusänderung von Aufgaben
- Übersichtliche Visualisierung des aktuellen Projektfortschritts

### Datenhaltung

- Speicherung aller Aufgaben in einer SQLite-Datenbank
- Persistierung über Entity Framework Core
- Ablösung der bisherigen JSON-Dateien

### REST-API

Bereitstellung einer RESTful API mit den HTTP-Methoden:

- GET
- POST
- PUT
- PATCH
- DELETE

---

## Fachliches Modell

### Entität: Task

| Attribut | Datentyp | Beschreibung |
|-----------|-----------|-------------|
| Id | int | Eindeutige Identifikation |
| Title | string | Titel der Aufgabe |
| Description | string | Detaillierte Beschreibung |
| Status | Enum | Bearbeitungsstatus |
| CreatedAt | DateTime | Erstellungsdatum |

### Statuswerte

```text
Todo
InProgress
Done
```

---

## Systemarchitektur

```text
+--------------------------------+
| HTML / CSS / JavaScript        |
|           Frontend             |
+---------------+----------------+
                |
                | HTTP / REST
                |
+---------------v----------------+
| ASP.NET Core Web API           |
|            Backend            |
+---------------+----------------+
                |
                |
+---------------v----------------+
| Entity Framework Core          |
+---------------+----------------+
                |
                |
+---------------v----------------+
| SQLite Datenbank               |
+--------------------------------+
```

---

## Begründung der Architektur

Die Anwendung wird als klassische Client-Server-Anwendung umgesetzt.

Das Frontend übernimmt ausschließlich die Darstellung und Benutzerinteraktion. Die Geschäftslogik sowie die Datenverarbeitung werden serverseitig im ASP.NET-Core-Backend ausgeführt.

Die Kommunikation erfolgt über eine REST-Schnittstelle, wodurch Frontend und Backend unabhängig voneinander entwickelt werden können.

Die Verwendung von Entity Framework Core vereinfacht den objektorientierten Zugriff auf die Datenbank und reduziert den manuellen SQL-Aufwand.

---

## Rendering-Konzept

Für die Anwendung wird Client Side Rendering (CSR) verwendet.

Nach dem Laden der Webseite ruft JavaScript die benötigten Daten über die REST-API ab und erzeugt die Benutzeroberfläche dynamisch im Browser.

Dieses Vorgehen ermöglicht eine moderne und reaktionsschnelle Benutzeroberfläche ohne vollständige Seitenneuladungen.

---

## Verwendete Technologien

| Bereich | Technologie |
|----------|-------------|
| Frontend | HTML5 |
| Frontend | CSS3 |
| Frontend | JavaScript |
| Backend | ASP.NET Core Web API |
| Programmiersprache | C# |
| ORM | Entity Framework Core |
| Datenbank | SQLite |
| Versionskontrolle | Git |
| Repository | GitHub |

---

## Geplanter Projektablauf

### Tag 1 – Analyse und Planung

- Projektidee konkretisieren
- Anforderungen definieren
- Fachliches Modell erstellen
- Architektur festlegen
- GitHub-Repository anlegen
- Projektantrag erstellen

### Tag 2 – Backend und Datenmodell

- ASP.NET-Core-Web-API erstellen
- Entity-Klassen implementieren
- Entity Framework Core konfigurieren
- SQLite-Datenbank anbinden
- Erste Migration durchführen

### Tag 3 – REST-API entwickeln

- CRUD-Endpunkte erstellen
- Statusverwaltung implementieren
- Validierung integrieren
- API testen

### Tag 4 – Frontend entwickeln

- HTML-Struktur erstellen
- CSS-Layout entwickeln
- Kanban-Board umsetzen
- JavaScript für API-Kommunikation integrieren

### Tag 5 – Abschluss und Präsentation

- Anwendung testen
- Fehler beheben
- Quellcode bereinigen
- Dokumentation abschließen
- Präsentation vorbereiten und durchführen

---

## Erwartetes Projektergebnis

Das Ergebnis des Projekts ist eine moderne, webbasierte Aufgabenverwaltung mit Kanban-Board-Funktionalität.

Die Anwendung ermöglicht die Verwaltung von Aufgaben über einen Webbrowser und demonstriert die Nutzung aktueller Webtechnologien sowie moderner Softwarearchitekturen.

Gegenüber der ursprünglichen WPF-Anwendung wird insbesondere die technische Architektur erweitert:

- Migration von Desktop zu Web
- Einführung einer RESTful API
- Nutzung einer relationalen Datenbank
- Einsatz von Entity Framework Core
- Trennung von Frontend und Backend

---

## Fazit

Mit diesem Projekt wird eine bestehende Desktop-Anwendung nicht lediglich nachgebaut, sondern fachlich und technisch weiterentwickelt. Die Umsetzung verbindet bereits vorhandene Kenntnisse aus der WPF-Entwicklung mit modernen Technologien der Webentwicklung und ermöglicht einen praxisnahen Einstieg in die Entwicklung verteilter Anwendungen auf Basis von ASP.NET Core und REST-Architekturen.