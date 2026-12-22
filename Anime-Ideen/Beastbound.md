# BEASTBOUND – Das Monster in mir

*Monster, Verwandlungen, Akademie und Action*

Jeder Jugendliche schließt einen Vertrag mit einer magischen Bestie. An der Akademie erscheinen Phönixe, Greifen und gewaltige Wölfe. Aus dem letzten Beschwörungskreis kullert eine winzige schwarze Fellkugel. Ihr Name ist Momo.

## Entwicklung

Momo kann andere Monster verschlingen und ihre Fähigkeiten übernehmen. Seine Verwandlungen verändern auch die Beziehung zu seinem menschlichen Partner.

1. Kleine schwarze Fellkugel
2. Schattenwolf
3. Dreiköpfige Bestie
4. Geflügelter Dämon
5. Weltenverschlinger
6. Unbekannte göttliche Form

## Pilotidee · Bitte nicht füttern

Ein ausgewachsener Greif reißt sich in der Prüfungshalle los. Das Licht geht aus. Als es zurückkehrt, ist der Greif verschwunden und Momo niest eine goldene Feder aus. Im verbotenen Bestiarium schlägt von selbst die letzte Seite auf.

## Wendung

Momo hat die vorherige Welt bereits verschlungen. Sein Partner entdeckt, dass die Wesen, die Momo frisst, von innen zu ihm sprechen können.

## Technischer Hinweis

Geplant ist eine englischsprachige Produktion in der eigenen Projektumgebung.

- **[Three.js](https://threejs.org/)** für die 3D-Szenen, Figurenanimation, Kamerafahrten und Effekte. Ein eigener Zeichenstil mit Konturen und abgestuften Schatten gibt den Bildern den Anime-Look.
- **[KittenTTS Mini 0.8](https://huggingface.co/KittenML/kitten-tts-mini-0.8)** für lokal erzeugte englische Dialoge. Die Lautstärke der einzelnen Sprachspuren steuert die Mundbewegungen.
- **Node.js und Canvas** für das Zeichnen der Einzelbilder, **Python** für Tonmischung und Untertitel sowie **[FFmpeg](https://ffmpeg.org/)** für Schnitt und MP4-Export mit H.264 und AAC.

Nach der Einrichtung und dem Download der Modellgewichte laufen Bild- und Sprachberechnung lokal. Es ist kein externer Dienst für die Sprachsynthese nötig.

### Umsetzungsidee

Für jede Evolutionsstufe erhält Momo eine eigene Silhouette. In einer kurzen Wolke aus Federn oder Funken wechselt das 3D-Modell. Augenfarbe und ein kurzes Lautmotiv bleiben über alle Formen gleich.
