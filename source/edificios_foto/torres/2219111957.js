// Casa club del conjunto de la Carrera 6 con Calle 151A: tres pisos, cubo blanco acristalado y cuerpo de ladrillo (no es torre).
export const medidas = { ancho: 20.2, fondo: 34.3, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Trama de una cara: lámina de vidrio, franja de muro por piso (a 8 cm) y muro entre columnas de ventanas (a 14 cm).
  // vs = columnas de ventana [desde, hasta]; f0/f1 = cuánto baja y sube la franja respecto al piso.
  const S = { frente: -1, izq: -1, fondo: 1, der: 1 };
  const trama = (c, a0, a1, p, y0, n, P, vs, o) => {
    const s = S[c], y1 = y0 + n * P, { v = V, m = 'ladrillo', k, kp = k, f0 = 0.4, f1 = 0.95 } = o;
    pano(c, vs[0][0], vs[vs.length - 1][1], y0, y1, p + s * 0.04, 'vidrio', v);
    for (let f = 0; f <= n; f++) pano(c, a0, a1, Math.max(y0, y0 + f * P - f0), f === n ? y1 : y0 + f * P + f1, p + s * 0.12, m, k);
    let u = a0;
    for (const q of [...vs, [a1, a1]]) { if (q[0] - u > 0.05) pano(c, u, q[0], y0, y1, p + s * 0.18, m, kp); u = q[1]; }
  };

  const V = 0x66747a, LA = 0x9a583b, BL = 0xb6b5af, GR = 0x6f7476, OSC = 0x262a2c;
  // cuerpo de ladrillo escalonado y cubo blanco en la esquina de la calle
  caja(4.6, 20, 0, 10, 8.7, 34.2, 'ladrillo', LA); caja(0.6, 4.6, 0, 6.6, 14.2, 34.2, 'ladrillo', LA); caja(7, 12.2, 0, 8.4, 4.8, 8.7, 'ladrillo', LA);
  caja(0.3, 7, 0, 10.4, 0.2, 10.8, 'liso', BL); caja(0, 8.4, 10.4, 11.2, 0, 11.4, 'liso', GR);
  cuad([0, 10.4, 0], [8.4, 10.4, 0], [8.4, 10.4, 11.4], [0, 10.4, 11.4], 'liso', 6053986);
  ventana('frente', 1, 6.4, 0.6, 9.6, 0.2, { vidrio: V, marco: OSC, nx: 3, ny: 6 });
  ventana('izq', 1.2, 9.6, 3.6, 9.6, 0.3, { vidrio: V, marco: OSC, nx: 4, ny: 3 });
  ventana('frente', 13.2, 19.2, 6.6, 8.6, 8.7, { vidrio: V, marco: OSC, nx: 3 }); ventana('frente', 13.2, 19.2, 1.2, 4.4, 8.7, { vidrio: 0x3d484d, marco: OSC, nx: 4 });
  ventana('frente', 7.6, 11.6, 5, 7.4, 4.8, { vidrio: V, marco: OSC, nx: 2 });
  for (const z of [11, 17.4, 23.8]) { pano('der', z, z + 4.4, 6.4, 8.8, 20.05, 'vidrio', V); pano('der', z, z + 4.4, 2.2, 4, 20.05, 'vidrio', 0x3d484d); }
  pano('fondo', 7, 18, 6.4, 8.6, 34.25, 'vidrio', V); pano('izq', 17, 31, 2.4, 4.6, 0.5, 'vidrio', V);
}
