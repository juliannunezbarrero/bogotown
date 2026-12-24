"""Cuadros reales del sobrevuelo ?avioneta=medir en un Chromium sin ventana.

python3 source/medir_vuelo_chrome.py [--sin-vida] [--desde KM] [--km KM] [--salida f.json]
No abre ventanas ni usa el perfil de Chrome. No correr dos a la vez: comparten la GPU.
"""
import argparse, json, sys, time
from playwright.sync_api import sync_playwright

cli = argparse.ArgumentParser()
cli.add_argument("--puerto", type=int, default=8020)
cli.add_argument("--sin-vida", action="store_true")
cli.add_argument("--desde", type=float, default=0)
cli.add_argument("--km", type=float, default=99)
cli.add_argument("--salida")
cli.add_argument("--foto")
a = cli.parse_args()
with sync_playwright() as pw:
    flags = ["--enable-gpu", "--mute-audio"] + (["--use-angle=metal"] if sys.platform == "darwin" else [])
    b = pw.chromium.launch(channel="chromium", args=flags)
    pg = b.new_page(viewport={"width": 1440, "height": 810})
    errores = []
    pg.on("pageerror", lambda e: errores.append(str(e)))
    pg.goto(f"http://127.0.0.1:{a.puerto}/?avioneta=medir&desde={a.desde}&km={a.km}" + ("&vida=no" if a.sin_vida else ""))
    pg.wait_for_function("window.medicionVuelo", timeout=90000)
    limite = time.time() + 60 + min(a.km, 24.4 - a.desde) * 1000 / 55 * 1.6
    mitad = False
    while time.time() < limite and not pg.evaluate("!!window.resultadoVuelo"):
        time.sleep(1)
        if a.foto and not mitad and pg.evaluate("medicionVuelo.progreso>.5"):
            mitad = True
            pg.screenshot(path=a.foto)
    r = pg.evaluate("window.resultadoVuelo||medicionVuelo.parcial")
    r["errores"] = errores[:5]
    b.close()
print(json.dumps(r, ensure_ascii=False))
if a.salida:
    open(a.salida, "w").write(json.dumps(r, ensure_ascii=False, indent=1))
