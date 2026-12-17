"""Pone un icono nuevo en las dos versiones de la app (móvil y web).

  python3 herramientas/icono.py nuevo.png   -> crea todos los tamaños y actualiza las direcciones
  python3 herramientas/icono.py             -> solo actualiza las direcciones

Android cambia el icono de la app ya instalada cuando cambia la DIRECCIÓN del icono en el manifiesto, por eso
cada dirección lleva una huella del dibujo (icon-192.png?v=ab12cd34). El nombre del manifiesto no debe cambiar nunca.
En el iPhone el sistema guarda el icono al instalar y ninguna web puede cambiarlo después.
"""
import hashlib
import re
import sys
from pathlib import Path

R = Path(__file__).resolve().parent.parent
SITIOS = (R, R / "web" / "static")


def crear(origen):
    from PIL import Image, ImageDraw, ImageFilter
    s = Image.open(origen).convert("RGB")
    lado = min(s.size)
    x, y = (s.width - lado) // 2, (s.height - lado) // 2
    s = s.crop((x, y, x + lado, y + lado))
    # Android recorta en círculo: el dibujo va más pequeño sobre su propio fondo difuminado
    n = int(lado * 1.2)
    fondo = s.resize((512, 512)).filter(ImageFilter.GaussianBlur(40)).resize((n, n))
    m = Image.new("L", (lado, lado), 0)
    b = int(lado * .07)
    ImageDraw.Draw(m).rectangle((b, b, lado - b, lado - b), fill=255)
    fondo.paste(s, ((n - lado) // 2,) * 2, m.filter(ImageFilter.GaussianBlur(lado * .03)))
    for d in SITIOS:
        for t in (180, 192, 512):
            s.resize((t, t), Image.LANCZOS).save(d / f"icon-{t}.png")
        fondo.resize((512, 512), Image.LANCZOS).save(d / "icon-maskable-512.png")


def direcciones():
    for f in (R / "manifest.webmanifest", R / "web/static/manifest.webmanifest", R / "index.html", R / "web/templates/_head.html"):
        s = f.read_text(encoding="utf-8")

        def pon(m):
            h = hashlib.sha256((R / m[1]).read_bytes()).hexdigest()[:8]
            return f"{m[1]}{m[2] or ''}?v={h}"
        if f.suffix == ".html":  # solo las etiquetas <link>, no las imágenes de dentro
            s = re.sub(r"<link rel=\"(?:icon|apple-touch-icon)\"[^>]*>", lambda l: re.sub(r"(icon-[a-z0-9-]+\.png)('\) \}\})?(?:\?v=\w+)?", pon, l[0]), s)
        else:
            s = re.sub(r"(icon-[a-z0-9-]+\.png)()(?:\?v=\w+)?", pon, s)
        f.write_text(s, encoding="utf-8")


if len(sys.argv) > 1:
    crear(sys.argv[1])
direcciones()
