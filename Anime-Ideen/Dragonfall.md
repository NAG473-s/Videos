# DRAGONFALL – Das Herz der Bestie

*Dark Fantasy, Action und Abenteuer*

Vor tausend Jahren rotteten Menschen die Drachen aus. Aus ihren Herzen schmiedeten sie Waffen. Als der 17-jährige Kael einen tödlichen Angriff überlebt, hört er zum ersten Mal das Herz des letzten Drachen in seiner Brust schlagen. Die mächtigsten Königreiche der Welt machen Jagd auf ihn.

## Kräfte und Preis

Jede Verletzung macht Kael stärker. Erst wachsen ihm Schuppen, dann Klauen und schließlich Flügel. Jede Verwandlung kostet ihn eine menschliche Erinnerung. Kael beginnt, die Gesichter seiner Freunde in ein kleines Buch zu zeichnen.

## Pilotidee · Das zweite Herz

Kael fängt die Klinge eines königlichen Jägers mit der bloßen Hand. Das Drachenherz im Schwert schlägt im gleichen Takt wie sein eigenes. Als seine Schwester ihm zu Hilfe kommt, findet er ihr Gesicht im Notizbuch. Daneben steht nur ein Name, den er nicht mehr kennt.

## Wendung

Die Drachen beschützten die Menschheit vor etwas, das seit ihrem Tod immer näher kommt. Die letzte vollständige Verwandlung könnte die Welt retten. Wird Kael dann noch wissen, wen er beschützen wollte?

## Technischer Hinweis

Geplant ist eine englischsprachige Produktion in der eigenen Projektumgebung.

- **[Three.js](https://threejs.org/)** für die 3D-Szenen, Figurenanimation, Kamerafahrten und Effekte. Ein eigener Zeichenstil mit Konturen und abgestuften Schatten gibt den Bildern den Anime-Look.
- **[KittenTTS Mini 0.8](https://huggingface.co/KittenML/kitten-tts-mini-0.8)** für lokal erzeugte englische Dialoge. Die Lautstärke der einzelnen Sprachspuren steuert die Mundbewegungen.
- **Node.js und Canvas** für das Zeichnen der Einzelbilder, **Python** für Tonmischung und Untertitel sowie **[FFmpeg](https://ffmpeg.org/)** für Schnitt und MP4-Export mit H.264 und AAC.

Nach der Einrichtung und dem Download der Modellgewichte laufen Bild- und Sprachberechnung lokal. Es ist kein externer Dienst für die Sprachsynthese nötig.

### Umsetzungsidee

Kaels Drachenschuppen lassen sich als Gruppe kleiner 3D-Platten entlang seines Arms anordnen. Bei jeder Verwandlung klappen mehr davon auf. Für den Drachenklang kann eine zweite, tiefer gestimmte Spur unter Kaels englischer Stimme liegen.
