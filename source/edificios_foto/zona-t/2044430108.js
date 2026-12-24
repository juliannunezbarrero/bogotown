export const medidas = { ancho: 16, fondo: 34.5, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16, ZB = 34.4, G = 0.12;
  const BLANCO = 0xdedcd5, PANTALLA = 0xdcd9cf, BORDE = 0xe9e6dd, HUECO = 0x77756f;
  const GRIS = 0x9b9a95, OSCURO = 0x2b2d2f, MARCO = 0xb9bab7, NEGRO = 0x222426;
  const VCLARO = 0xc6cbcb, VOSC = 0x2c3234, CORTINA = 0xa79d8e;

  // ---------- Main volumes ----------
  caja(0, W, 0, 14.4, G, ZB, 'liso', 0xcfcdc6);
  caja(0, W, 14.4, 15.2, 1.3, ZB, 'liso', OSCURO);
  caja(0, W, 15.2, 16.4, 0.3, ZB, 'liso', BLANCO);

  // ---------- Facade frame: plinth, piers, slab bands ----------
  caja(0, W, 0, 0.22, -0.04, G, 'concreto', GRIS);
  caja(0, 0.75, 0.22, 7.95, 0, G, 'liso', BLANCO);
  caja(7.4, 8.1, 0.22, 3.95, 0.02, G, 'liso', BLANCO);
  caja(7.5, 8.0, 4.95, 7.7, 0.02, G, 'liso', BLANCO);
  caja(15.3, W, 0.22, 7.95, 0, G, 'liso', BLANCO);
  caja(0.75, 15.3, 3.95, 4.95, 0, G, 'liso', BLANCO);
  caja(0.75, 15.3, 7.7, 7.95, 0, G, 'liso', 0xc4c2bb);

  // ---------- Ground floor shopfront ----------
  const fino = (vidrio, nx) => ({ vidrio: vidrio, marco: MARCO, grosor: 0.04, saliente: 0.05, nx: nx, ny: 1 });
  const negro = (vidrio, nx) => ({ vidrio: vidrio, marco: NEGRO, grosor: 0.05, saliente: 0.05, nx: nx, ny: 1 });
  ventana('frente', 0.75, 5.55, 0.22, 3.95, G, fino(VCLARO, 3));
  ventana('frente', 5.55, 7.4, 0.22, 3.95, G, fino(VOSC, 1));
  ventana('frente', 8.1, 15.3, 0.22, 3.95, G, negro(VOSC, 4));

  // ---------- Second floor shopfront ----------
  ventana('frente', 0.75, 5.55, 4.95, 7.7, G, fino(VCLARO, 3));
  ventana('frente', 5.55, 7.5, 4.95, 7.7, G, fino(VOSC, 1));
  ventana('frente', 8.0, 9.8, 4.95, 7.7, G, fino(CORTINA, 1));
  ventana('frente', 9.8, 13.6, 4.95, 7.7, G, negro(VOSC, 2));
  ventana('frente', 13.6, 15.3, 4.95, 7.7, G, fino(CORTINA, 1));

  // Vinyl lettering on the display windows
  aviso('frente', 1.55, 2.3, 1.15, 1.4, G - 0.02, 'LA EDICIÓN DE DENIM', { fondo: VCLARO, tinta: 0x202020 });
  aviso('frente', 1.55, 2.3, 0.92, 1.15, G - 0.02, 'JEANS DESDE $109.900', { fondo: VCLARO, tinta: 0x202020 });
  aviso('frente', 1.55, 2.3, 5.5, 5.72, G - 0.02, 'LA EDICIÓN DE DENIM', { fondo: VCLARO, tinta: 0x202020 });

  // Small fittings on the left pier: brass sockets and camera
  caja(0.2, 0.36, 0.68, 0.84, -0.03, 0, 'metal', 0x7d6544);
  caja(0.42, 0.58, 0.68, 0.84, -0.03, 0, 'metal', 0x7d6544);
  caja(0.36, 0.46, 4.05, 4.15, -0.22, 0, 'metal', NEGRO);

  // ---------- Undulating perforated screen ----------
  const Y0 = 7.95, Y1 = 14.6, N = 80, dx = W / N, ondas = 10;
  const zp = x => -0.4 - 0.27 * Math.cos(2 * Math.PI * ondas * x / W);
  const juntas = [Y0 + 0.06, 10.12, 12.24, 14.0, Y1 - 0.06];
  for (let i = 0; i < N; i++) {
    const a = i * dx, b = (i + 1) * dx, za = zp(a), zb = zp(b);
    // Folded sheet
    cuad([a, Y0, za], [b, Y0, zb], [b, Y1, zb], [a, Y1, za], 'liso', PANTALLA);
    // Soffit and top lip
    cuad([a, Y0, za], [b, Y0, zb], [b, Y0, G], [a, Y0, G], 'liso', 0xb8b5ac);
    cuad([a, Y1, za], [b, Y1, zb], [b, Y1, zb + 0.1], [a, Y1, za + 0.1], 'liso', BORDE);
    // Solid horizontal seams between panels
    for (const y of juntas) {
      cuad([a, y - 0.06, za - 0.02], [b, y - 0.06, zb - 0.02],
           [b, y + 0.06, zb - 0.02], [a, y + 0.06, za - 0.02], 'liso', BORDE);
    }
    // Staggered perforations
    const xm = (a + b) / 2, zm = (za + zb) / 2 - 0.02;
    const h = 0.072, pend = (zb - za) / dx;
    for (let j = 0; j < 26; j++) {
      const y = 8.12 + j * 0.25 + (i % 2) * 0.125;
      let libre = y < Y1 - 0.19;
      for (const s of juntas) if (Math.abs(y - s) < 0.115) libre = false;
      if (!libre) continue;
      cuad([xm - h, y, zm - h * pend], [xm, y - 0.088, zm],
           [xm + h, y, zm + h * pend], [xm, y + 0.088, zm], 'liso', HUECO);
    }
  }
  // Screen end returns
  cuad([0, Y0, zp(0)], [0, Y0, G], [0, 14.4, G], [0, Y1, zp(0)], 'liso', PANTALLA);
  cuad([W, Y0, zp(W)], [W, Y0, G], [W, 14.4, G], [W, Y1, zp(W)], 'liso', PANTALLA);

  // ---------- Party walls ----------
  pano('izq', G, ZB, 0, 14.4, 0, 'concreto', 0x8f8f8c);
  pano('der', G, ZB, 0, 14.4, W, 'concreto', 0xb5b3ac);

  // ---------- Rear facade ----------
  rejilla(0.8, 15.2, 4.9, 14.2, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: 0x46545a, marco: 0x55585a, nx: 3, ny: 1 });
  }, { margenX: 0.45, margenY: 0.7 });
  pano('fondo', 2, 5.5, 0, 3.2, ZB + 0.02, 'metal', 0x777a7b);
  pano('fondo', 7, 8.1, 0, 2.3, ZB + 0.02, 'metal', 0x55585a);
  ventana('fondo', 10, 14.4, 1.5, 3.2, ZB, { vidrio: 0x46545a, marco: 0x55585a, nx: 4, ny: 1 });

  // ---------- Roof ----------
  techo(0.2, W - 0.2, 0.7, ZB - 0.2, 16.42, 'concreto', 0x8d8c87);
  baranda('frente', 0.05, W - 0.05, 16.4, 0.5, { alto: 0.85, color: 0xb4b8b9, vidrio: 0xa9babf });
  caja(0, 0.2, 16.4, 16.75, 0.7, ZB, 'liso', BLANCO);
  caja(W - 0.2, W, 16.4, 16.75, 0.7, ZB, 'liso', BLANCO);
  caja(0.2, W - 0.2, 16.4, 16.75, ZB - 0.2, ZB, 'liso', BLANCO);
  // Low skylight and mechanical units
  caja(5.5, 10.5, 16.4, 16.8, 11, 17, 'liso', 0xc4c2bb);
  techo(5.7, 10.3, 11.2, 16.8, 16.83, 'vidrio', 0x71868d);
  for (let k = 0; k < 3; k++) {
    caja(2.2 + k * 2.2, 3.8 + k * 2.2, 16.4, 17.2, 24, 25.4, 'metal', 0xa8abac);
  }
  caja(11, 14.5, 16.4, 17.25, 23, 28, 'liso', 0xc9c7c0);
}
