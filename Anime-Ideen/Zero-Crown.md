# ZERO CROWN – König der Machtlosen

*Magie, Action, Königreiche und Rivalität*

Mit sechzehn erhält jeder Mensch eine magische Krone. Ihre Farbe entscheidet über Begabung und gesellschaftlichen Rang. Ren erhält als erster Mensch eine zerbrochene schwarze Krone. Der Hof lässt ihn bei der Zeremonie durch den Dienstbotenausgang abführen.

## Die Kronen

| Farbe | Magie |
| --- | --- |
| Rot | Feuer |
| Blau | Wasser |
| Grün | Natur |
| Violett | Raum |
| Gold | Göttliche Magie |
| Schwarz | Zunächst unbekannt |

Ren kann die Regeln fremder Magie ändern. Ein Feuerball kann eine Wunde heilen, wenn er die Wirkung des Zaubers umschreibt.

## Pilotidee · Die falsche Farbe

Bei einem Turnier fliegt ein Feuerball in die Zuschauertribüne. Ren streckt die Hand aus. Für einen Augenblick sieht er Schriftzeichen im Feuer. Als er eines davon vertauscht, kann die verletzte Wächterin zum ersten Mal seit Jahren wieder stehen.

## Wendung

Die Götter kontrollieren die Menschen über ihre Kronen. Ren kann die Befehle lesen, die alle anderen für Naturgesetze halten.

## Technischer Hinweis

Geplant ist eine englischsprachige Produktion in der eigenen Projektumgebung.

- **[Three.js](https://threejs.org/)** für die 3D-Szenen, Figurenanimation, Kamerafahrten und Effekte. Ein eigener Zeichenstil mit Konturen und abgestuften Schatten gibt den Bildern den Anime-Look.
- **[KittenTTS Mini 0.8](https://huggingface.co/KittenML/kitten-tts-mini-0.8)** für lokal erzeugte englische Dialoge. Die Lautstärke der einzelnen Sprachspuren steuert die Mundbewegungen.
- **Node.js und Canvas** für das Zeichnen der Einzelbilder, **Python** für Tonmischung und Untertitel sowie **[FFmpeg](https://ffmpeg.org/)** für Schnitt und MP4-Export mit H.264 und AAC.

Nach der Einrichtung und dem Download der Modellgewichte laufen Bild- und Sprachberechnung lokal. Es ist kein externer Dienst für die Sprachsynthese nötig.

### Umsetzungsidee

Die schwebenden Kronen bestehen aus drehbaren Segmenten mit eigenen Leuchtfarben. Bei Rens Eingriff lösen sich die Schriftzeichen des Feuerballs aus der Flugbahn und ordnen sich zum Heilzauber neu.
