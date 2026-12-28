# Gera o prumo.zip a partir de skills/prumo, com barras normais nos nomes. python empacotar.py
import zipfile, pathlib
raiz = pathlib.Path(__file__).parent; base = raiz / 'skills'
with zipfile.ZipFile(raiz / 'prumo.zip', 'w', zipfile.ZIP_DEFLATED) as z:
    for f in sorted((base / 'prumo').rglob('*')):
        if f.is_file():
            i = zipfile.ZipInfo(f.relative_to(base).as_posix(), (2026, 1, 1, 0, 0, 0)); i.compress_type = zipfile.ZIP_DEFLATED; i.external_attr = 0o100644 << 16
            z.writestr(i, f.read_bytes().replace(b'\r\n', b'\n'))
