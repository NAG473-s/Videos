# Anime-Ideen

Fünf eigenständige Entwürfe für Action- und Fantasyserien auf YouTube. Die Skizzen enthalten Spoiler. Die Pilotideen sind mögliche Einstiege.

| Serie | Leitfrage |
| --- | --- |
| [Dragonfall](Dragonfall.md) | Was bleibt von einem Helden, der mit jedem Sieg Erinnerungen verliert? |
| [Zero Crown](Zero-Crown.md) | Wer hat die Regeln der Magie geschrieben? |
| [Shadow Debt](Shadow-Debt.md) | Wer bezahlt für Akios scheinbar kostenlose Kräfte? |
| [God Hunter](God-Hunter.md) | Wie viele Götter kann die Welt verlieren, bevor sie zerfällt? |
| [Beastbound](Beastbound.md) | Kann man das hungrigste Monster der Welt erziehen? |

Die laufende Serie hat einen eigenen Ordner unter [LEVEL 1 – The Forgotten Boss](../LEVEL%201%20%E2%80%93%20The%20Forgotten%20Boss/).

## Technischer Hinweis

Geplant ist eine englischsprachige Produktion in der eigenen Projektumgebung.

- **[Three.js](https://threejs.org/)** für die 3D-Szenen, Figurenanimation, Kamerafahrten und Effekte. Ein eigener Zeichenstil mit Konturen und abgestuften Schatten gibt den Bildern den Anime-Look.
- **[KittenTTS Mini 0.8](https://huggingface.co/KittenML/kitten-tts-mini-0.8)** für lokal erzeugte englische Dialoge. Die Lautstärke der einzelnen Sprachspuren steuert die Mundbewegungen.
- **Node.js und Canvas** für das Zeichnen der Einzelbilder, **Python** für Tonmischung und Untertitel sowie **[FFmpeg](https://ffmpeg.org/)** für Schnitt und MP4-Export mit H.264 und AAC.

Nach der Einrichtung und dem Download der Modellgewichte laufen Bild- und Sprachberechnung lokal. Es ist kein externer Dienst für die Sprachsynthese nötig.
