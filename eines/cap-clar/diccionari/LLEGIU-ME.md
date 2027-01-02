# Com es fa public/cap-clar/diccionari.js

En una carpeta de treball, amb els fitxers baixats a `fonts/`:

- `cawiktionary-latest-pages-articles.xml.bz2` (dumps.wikimedia.org/cawiktionary): significats i traduccions, CC BY-SA 4.0
- `kaikki.org-dictionary-Catalan.jsonl` (kaikki.org/dictionary/Catalan): per contrastar l'anglès, CC BY-SA 4.0
- `ca_50k.txt` (hermitdave/FrequencyWords): com de corrent és cada paraula, CC BY-SA 4.0
- `ec/`: clon de Softcatala/diccionari-angles-catala, per contrastar l'anglès, CC BY 4.0

```bash
python3 -I viq.py fonts/cawiktionary-latest-pages-articles.xml.bz2 ca.jsonl
python3 extreu.py
python3 tria.py <camí>/public/cap-clar/diccionari.js
```

`tria.py` té les llistes `FORA` (paraules que no han de sortir) i `A_MA` (significats escrits a mà): per corregir-ne una, canvia-la allà.
El fitxer que en surt és CC BY-SA 4.0.
