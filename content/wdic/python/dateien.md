title: Dateien lesen und schreiben
parent: uebersicht.md
next: problem.md

# Allgemeines
Bisher liegen alle Daten eines Programms nur im Arbeitsspeicher und sind nach Programmende weg. Um Daten dauerhaft zu behalten, dienen *Dateien* (engl. *file*) auf einem Datenträger. Der Zugriff darauf erfolgt mittels der Funktion `open()`, die ein *Dateiobjekt* (engl. *file object*) liefert:

```python
file = open("Notizen.txt", "r", encoding="utf-8")
content = file.read()
file.close()
```

Der erste Parameter ist der Dateiname, der zweite der *Modus*:

| Modus | Bedeutung |
|:---|:---|
| `"r"` | Lesen (engl. *read*), Datei muss existieren |
| `"w"` | Schreiben (engl. *write*), Datei wird neu angelegt bzw. geleert |
| `"a"` | Anhängen (engl. *append*), neue Daten kommen ans Ende |
| `"x"` | Exklusiv neu anlegen, wirft `FileExistsError`, falls vorhanden |
| `"b"` | Binärmodus (z.B. `"rb"`), nötig für Bilder, PDFs usw. |

`encoding="utf-8"` sollte immer angegeben werden, damit Umlaute und Sonderzeichen korrekt gespeichert werden (siehe [Typische Probleme](problem.html)).

# Lesen
Das Dateiobjekt stellt mehrere Methoden zum Lesen bereit:

* `file.read()` liest die gesamte Datei als einen String
* `file.readline()` liest eine einzelne Zeile
* `file.readlines()` liest alle Zeilen als Liste von Strings
* Alternativ lässt sich das Dateiobjekt direkt in einer `for`-Schleife iterieren - zeilenweise, ohne die ganze Datei auf einmal in den Speicher zu laden

.. python::
    with open("einkaufsliste.txt", "w", encoding="utf-8") as file:
        file.write("Äpfel\n")
        file.write("Bananen\n")
        file.write("Milch\n")

    with open("einkaufsliste.txt", "r", encoding="utf-8") as file:
        for line in file:
            print(line.strip())

# Schreiben
Geschrieben wird mittels `file.write()`, das einen String erwartet und **keinen** Zeilenumbruch automatisch anhängt. Mehrere Zeilen schreibt man mittels `file.writelines()` aus einer Liste:

```python
file.write("Hallo")                 # schreibt ohne Zeilenumbruch
file.writelines(["a\n", "b\n", "c\n"])
```

# Der with-Block
Im obigen Beispiel wurde die Datei jeweils mittels `with open(...) as file:` geöffnet. Dabei handelt es sich um einen *Kontextmanager* (engl. *context manager*): Die Datei wird am Ende des eingerückten Blocks **automatisch geschlossen** - auch wenn innerhalb des Blocks eine Exception auftritt (siehe [Fehlerbehandlung](fehlerbehandlung.html)). Manuelles `close()` dagegen wird bei einem Fehler leicht vergessen, wodurch Daten verloren gehen können. Daher gilt: Dateien immer mittels `with` öffnen.

.. info:: Dateien im Browser
    Der ausführbare Code auf dieser Seite läuft mittels Pyodide im Browser. Dort steht nur ein virtuelles Dateisystem zur Verfügung: Dateien, die man schreibt, sind nach dem Neuladen der Seite wieder weg. Lokal in VSCode bleiben sie selbstverständlich erhalten.

# JSON
Für strukturierte Daten wie `dict` oder Listen eignet sich das Format *JSON* (engl. *JavaScript Object Notation*) besonders gut. Das Modul `json` wandelt Python-Objekte in Strings um und zurück:

* `json.dumps(obj)` serialisiert ein Objekt zu einem String (engl. *dump string*)
* `json.loads(string)` deserialisiert einen String zurück zu einem Objekt (engl. *load string*)
* `json.dump(obj, file)` bzw. `json.load(file)` schreiben bzw. lesen direkt aus einem Dateiobjekt

.. python::
    import json

    tasks = [
        {"titel": "Mathe lernen", "erledigt": False},
        {"titel": "Python üben", "erledigt": True},
    ]

    with open("tasks.json", "w", encoding="utf-8") as file:
        json.dump(tasks, file, indent=2, ensure_ascii=False)

    with open("tasks.json", "r", encoding="utf-8") as file:
        loaded_tasks = json.load(file)

    print(loaded_tasks)
    print(type(loaded_tasks[0]))

`ensure_ascii=False` sorgt dafür, dass Umlaute direkt als solche gespeichert werden, statt als `Ä`.

# Pfade mittels pathlib
Das Modul `pathlib` stellt die Klasse `Path` für Dateipfade bereit. Damit lassen sich Pfade plattformunabhängig zusammensetzen und komfortabel prüfen bzw. lesen:

.. python::
    from pathlib import Path

    path = Path("einkaufsliste.txt")
    print(path.exists())                     # existiert die Datei?
    print(path.read_text(encoding="utf-8"))  # kompletter Inhalt als String

# Aufgaben
* Schreibe ein Programm, das mittels `input()` mehrere Namen erfragt und diese zeilenweise in <samp>namen.txt</samp> speichert. Lies die Datei anschließend wieder ein und gib die Anzahl der Namen aus
* Erweitere die Todo-Liste aus der Übung [homework2](homework2.html), sodass die Aufgaben beim Beenden des Programms als JSON in <samp>todo.json</samp> gespeichert und beim Start wieder geladen werden
* Schreibe eine Funktion `save_dict(data, filename)`, die ein beliebiges `dict` mittels `json.dump` in eine Datei schreibt, sowie `load_dict(filename)`, die es wieder einliest. Teste mit `{"apfel": 3, "birne": 5}`
