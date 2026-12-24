"""Mide intervalos del bucle durante medias vueltas. Requiere Playwright y Chromium.

python3 source/medir_giros.py dist --lugar andino --salida /tmp/andino.json
Se sirve dist en localhost y se instrumenta sólo la copia en memoria de juego.js.
"""
import argparse
import json
import math
import re
import sys
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlencode, urlsplit

from playwright.sync_api import sync_playwright


CAMARA = """
const ensayoGiros=(()=>{
 const gl=renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
 const gpu=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'desconocida'
 const cuadros=[],angulos=[0,Math.PI,-.2,1.37,-1.6,2.35,-.5,-2.2,0]
 let previo=0,inicio=0,rumbo,n=0,fila,enlaces=0,bytes=0
 // Sólo subidas iniciales. Las actualizaciones con bufferSubData son aparte.
 const enviar=gl.bufferData.bind(gl)
 gl.bufferData=(...args)=>{
  const datos=args[1]
  if(typeof datos!=='number'&&datos){
   const porElemento=datos.BYTES_PER_ELEMENT||1
   bytes+=args[4]?args[4]*porElemento:datos.byteLength-(args[3]||0)*porElemento
  }
  return enviar(...args)
 }
 const link=gl.linkProgram.bind(gl)
 gl.linkProgram=(...args)=>{enlaces++;return link(...args)}
 function mover(){
  const t=performance.now()
  if(fila){
   fila.ms=t-previo
   if(n===CUADROS){
    window.resultadoGiros={inicio,gpu,ancho:gl.drawingBufferWidth,alto:gl.drawingBufferHeight,
     temporal:suavizado.activo,cuadros}
    return true
   }
  }else{inicio=t;rumbo=p.a}
  previo=t
  fila={n:-1}
  cuadros.push(fila)
  if(t-inicio<ESPERA||cuadros.length<12)return
  // Ocho giros de cuatro cuadros, con ocho de pausa. Repetir la serie
  // exacta para distinguir el primer uso del coste sostenido.
  const i=n%96,k=Math.floor(i/12)
  p.a=rumbo+angulos[k]+(angulos[k+1]-angulos[k])*Math.min(1,(i%12)/4)
  p.pitch=-.08+.12*Math.sin(i*Math.PI/24)
  fila.n=n++
 }
 function fin(){
  if(fila){fila.hilo=performance.now()-previo;fila.enlaces=enlaces;fila.bytes=bytes}
  enlaces=bytes=0
 }
 return {mover,fin}
})()
"""


def instrumentar(archivo, espera, series=2):
    juego = archivo.read_text(encoding="utf8")
    inicio = "function tick(now){"
    # La llamada puede recibir diagnóstico y estar dentro de try/finally.
    juego, llamadas = re.subn(r"\bdraw\(medirFase[^)\n]*\)", r"\g<0>;ensayoGiros.fin()", juego)
    if llamadas != 1 or juego.count(inicio) != 1:
        raise ValueError("No se reconoce el bucle de esta versión del juego")
    camara = CAMARA.replace("ESPERA", str(espera)).replace("CUADROS", str(96 * series))
    juego = juego.replace(inicio, camara + inicio +
                          "\n if(cargaInicial.hidden&&ensayoGiros.mover())return")
    return juego.encode()


class Local(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_GET(self):
        if urlsplit(self.path).path != "/juego.js":
            return super().do_GET()
        datos = self.server.juego
        self.send_response(200)
        self.send_header("Content-Type", "text/javascript")
        self.send_header("Content-Length", str(len(datos)))
        self.end_headers()
        self.wfile.write(datos)


def medir(args):
    dist = args.dist.resolve()
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Local, directory=str(dist))) as servidor:
        servidor.juego = instrumentar(dist / "juego.js", args.espera, args.series)
        threading.Thread(target=servidor.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as pw:
                flags = ["--enable-gpu"]
                if sys.platform == "darwin":
                    flags.append("--use-angle=metal")
                browser = pw.chromium.launch(channel="chromium", args=flags)
                page = browser.new_page(viewport={"width": 1120, "height": 630})
                errores = []
                page.on("pageerror", lambda e: errores.append(str(e)))
                page.on("console", lambda m: errores.append(m.text) if m.type == "error" else None)
                query = urlencode({"calidad": "maxima", "lugar": args.lugar})
                page.goto(f"http://127.0.0.1:{servidor.server_port}/?{query}", timeout=120000)
                page.wait_for_function("!!window.resultadoGiros", timeout=180000)
                resultado = page.evaluate("window.resultadoGiros")
                browser.close()
                if errores:
                    raise RuntimeError(errores[:4])
                return resultado
        finally:
            servidor.shutdown()


def resumen(filas):
    def percentil(clave, p):
        return round(sorted(f[clave] for f in filas)[math.ceil(len(filas)*p)-1], 2)
    return dict(n=len(filas), p50=percentil("ms", .5), p99=percentil("ms", .99),
                maximo=percentil("ms", 1), hilo99=percentil("hilo", .99),
                pausas50=sum(f["ms"] >= 50 for f in filas),
                bytesIniciales=sum(f["bytes"] for f in filas),
                enlaces=sum(f["enlaces"] for f in filas))


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("dist", type=Path)
    cli.add_argument("--lugar", default="")
    cli.add_argument("--espera", type=int, default=6500, help="Espera inicial en ms")
    cli.add_argument("--series", type=int, default=2, help="Series de 96 cuadros, mínimo dos")
    cli.add_argument("--salida", type=Path)
    args = cli.parse_args()
    if args.series < 2:
        cli.error("--series debe ser al menos 2")
    n = 96 * args.series
    datos = medir(args)
    filas = datos.pop("cuadros")
    datos.update(lugar=args.lugar or "Chicó", espera=args.espera,
                 preparacion=resumen(filas[:-n]), giros=resumen(filas[-n:]),
                 primera=resumen(filas[-n:96-n]), repeticion=resumen(filas[96-n:]))
    print(json.dumps(datos, ensure_ascii=False))
    if args.salida:
        datos["cuadros"] = filas
        args.salida.write_text(json.dumps(datos))
