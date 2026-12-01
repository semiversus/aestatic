title: Module und Importe
parent: uebersicht.md
next: funktionen.md

# Allgemeines
Bisher wurde der Code in einer einzigen Datei geschrieben. Sobald Programme größer werden, teilt man sie auf mehrere Dateien auf - sogenannte *Module* (engl. *module*). Auch fertige Pakete (siehe [Paketmanagement](paketmanagement.html)) sind nichts anderes als eine Sammlung von Modulen. Eingebracht wird ein Modul mittels `import`:

.. python::
    import math

    print(math.sqrt(16))
    print(round(math.pi, 2))

* `import math` lädt das gesamte Modul, der Zugriff erfolgt über den Modulnamen (`math.sqrt`)
* Alternativ lassen sich einzelne Namen direkt importieren:

.. python::
    from random import randint

    print(randint(1, 6))   # Würfelwurf

* `from random import randint` importiert nur die Funktion `randint`, das Präfix `random.` spart man sich
* Mittels `from random import *` werden alle Namen eines Moduls importiert - bei größeren Modulen schnell unübersichtlich, daher selten verwendet
* Ein Modul lässt sich auch umbenennen, z.B. `import numpy as np` (üblich für Pakete mit langem Namen)

# Eigene Module
Eine eigene Python-Datei ist bereits ein Modul. Liegt neben <samp>main.py</samp> die Datei <samp>helfer.py</samp>:

```python
# helfer.py
def begruessung(name):
    return "Hallo " + name + "!"
```

dann lässt sie sich in <samp>main.py</samp> importieren:

```python
# main.py
import helfer

print(helfer.begruessung("Anna"))

from helfer import begruessung
print(begruessung("Bernd"))
```

* Der Dateiname ohne `.py` ist der Modulname
* Beim Import wird die Datei einmal ausgeführt - alles auf oberster Ebene (außerhalb von Funktionen und Klassen) wird dabei abgearbeitet
* `import` sucht zuerst im selben Ordner, dann in den installierten Paketen und in der Standardbibliothek

# Das __main__-Idiom
Führt man eine Datei direkt aus, ist die Variable `__name__` gleich `"__main__"`, beim Import dagegen gleich dem Modulnamen. Damit lässt sich unterscheiden, ob eine Datei als Skript läuft oder importiert wird:

```python
def greet(name):
    return "Hallo " + name + "!"

if __name__ == "__main__":
    print(greet("Anna"))
```

Der Block unter `if __name__ == "__main__":` dient also für Testcode und den Programmstart, der beim Import nicht mitlaufen soll.

# Projektstruktur
Legt man mittels `uv init` ein Projekt an (siehe [Paketmanagement](paketmanagement.html)), entsteht ein Ordner mit <samp>pyproject.toml</samp> und <samp>main.py</samp>. Weitere eigene Module werden als `.py`-Dateien danebengelegt:

```
projekt/
├── pyproject.toml
├── main.py
└── helfer.py
```

# Aufgaben
* Schreibe ein Modul <samp>wetter.py</samp> mit einer Funktion `celsius_to_fahrenheit(c)`. Importiere sie in <samp>main.py</samp> mittels `from wetter import celsius_to_fahrenheit` und gib die Umrechnung von 20 °C aus. Das Ergebnis sollte `68.0` sein
* Ergänze in <samp>wetter.py</samp> einen Block `if __name__ == "__main__":`, der ein paar Testwerte umrechnet. Prüfe, dass diese Ausgaben beim Import in <samp>main.py</samp> nicht erscheinen
* Importiere mittels `from datetime import date` das heutige Datum und gib es aus
