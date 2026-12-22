# GOD HUNTER – Die sieben falschen Götter

*Epische Fantasy, Götter, Rache und Action*

Sieben Götter regieren sieben Kontinente. Jeder verlangt einmal im Jahr ein Menschenopfer. Als das Los auf Ryos kleine Schwester fällt, schwört er, alle sieben zu töten. Er besitzt nur ein rostiges Schwert. Es übernimmt die stärkste Erinnerung jedes besiegten Gegners.

## Die sieben Gegner

| Gottheit | Macht |
| --- | --- |
| Vaelor | Zeit |
| Nyra | Träume |
| Draven | Unsterblichkeit |
| Solkar | Sonnenfeuer |
| Elyra | Gefühle |
| Morveth | Herrschaft über Tote |
| Aion | Veränderung der Realität |

## Pilotidee · Der achte Name

Ryo besiegt den Priester, der das Los gezogen hat. In dessen Erinnerung sieht er eine frühere Opferzeremonie. Seine Schwester steht dort, unverändert jung, und zieht selbst einen Namen aus der Schale.

## Wendung

Mit jedem getöteten Gott zerfällt ein Teil der Realität. Schon der erste Sieg lässt die Nacht in einigen Dörfern endlos werden. Die Erinnerungen im Schwert könnten Ryo verraten, wie sich die Welt nach dem letzten Duell zusammenhalten lässt.

## Technischer Hinweis

Geplant ist eine englischsprachige Produktion in der eigenen Projektumgebung.

- **[Three.js](https://threejs.org/)** für die 3D-Szenen, Figurenanimation, Kamerafahrten und Effekte. Ein eigener Zeichenstil mit Konturen und abgestuften Schatten gibt den Bildern den Anime-Look.
- **[KittenTTS Mini 0.8](https://huggingface.co/KittenML/kitten-tts-mini-0.8)** für lokal erzeugte englische Dialoge. Die Lautstärke der einzelnen Sprachspuren steuert die Mundbewegungen.
- **Node.js und Canvas** für das Zeichnen der Einzelbilder, **Python** für Tonmischung und Untertitel sowie **[FFmpeg](https://ffmpeg.org/)** für Schnitt und MP4-Export mit H.264 und AAC.

Nach der Einrichtung und dem Download der Modellgewichte laufen Bild- und Sprachberechnung lokal. Es ist kein externer Dienst für die Sprachsynthese nötig.

### Umsetzungsidee

Beim ersten Kontakt der Klingen wechselt die Kamera aus Ryos Perspektive in die Erinnerung des Gegners. Für jede Gottheit können Licht, Partikel und Musik ein wiederkehrendes Motiv bilden.
