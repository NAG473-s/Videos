# SHADOW DEBT – Der Preis der Dunkelheit

*Dark Fantasy, Dämonen, Action und Mystery*

Jeder Mensch besitzt einen lebendigen Schatten. Er verleiht seinem Menschen übernatürliche Kräfte und zieht für jeden Einsatz Lebenszeit ab. Nur Akios Uhr bewegt sich nie. Sein Schatten macht Witze, streitet mit ihm und rettet ihm regelmäßig das Leben.

## Kräfte

Akio kann Portale zwischen dunklen Orten öffnen, lebendige Waffen formen und fremde Schatten übernehmen. In der verbotenen Dämonenform löst sich der Schatten ganz von seinen Füßen.

## Pilotidee · Eine Minute gratis

Akio holt einen Jungen durch dessen Schatten aus einem brennenden Haus. Die Uhr an seinem eigenen Handgelenk bleibt stehen. Später sieht er im Spiegel, wie sein Schatten eine Strähne graues Haar aus dem Gesicht streicht. Akio trägt die Haare kurz.

## Wendung

Der Schatten ist Akios älteres Ich. Er versucht, die Zerstörung der Welt zu verhindern, und bezahlt aus seiner eigenen verbleibenden Lebenszeit. Akio muss entscheiden, ob er diesem Mann jede Einzelheit seiner Zukunft glauben kann.

## Technischer Hinweis

Geplant ist eine englischsprachige Produktion in der eigenen Projektumgebung.

- **[Three.js](https://threejs.org/)** für die 3D-Szenen, Figurenanimation, Kamerafahrten und Effekte. Ein eigener Zeichenstil mit Konturen und abgestuften Schatten gibt den Bildern den Anime-Look.
- **[KittenTTS Mini 0.8](https://huggingface.co/KittenML/kitten-tts-mini-0.8)** für lokal erzeugte englische Dialoge. Die Lautstärke der einzelnen Sprachspuren steuert die Mundbewegungen.
- **Node.js und Canvas** für das Zeichnen der Einzelbilder, **Python** für Tonmischung und Untertitel sowie **[FFmpeg](https://ffmpeg.org/)** für Schnitt und MP4-Export mit H.264 und AAC.

Nach der Einrichtung und dem Download der Modellgewichte laufen Bild- und Sprachberechnung lokal. Es ist kein externer Dienst für die Sprachsynthese nötig.

### Umsetzungsidee

Akios Schatten erhält ein eigenes Gelenkskelett auf der Bodenebene. So kann er mitten im Kampf in die entgegengesetzte Richtung laufen. Für beide Figuren eignet sich dieselbe englische Stimme mit unterschiedlichem Tempo und Klang.
