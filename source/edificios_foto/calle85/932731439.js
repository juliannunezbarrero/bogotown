export const medidas = { ancho: 17.0, fondo: 22.8, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xcfc7b8, BLANCO = 0xe2dfd7, BANDA = 0xb9ae9c, ALERO = 0x8d8272;
  const ZOCALO = 0x6d5b4e, OSC = 0x3b3a39, VID = 0x39444b, MARCO = 0xd8d5cc;
  const PERSIANA = 0x77706a, PANEL = 0xa8977f, TECHO = 0x8b8780, METAL = 0x4b5054;
  const X0 = 0.5, X1 = 16.5, ZB = 18.8;
  const pisos = [3.2, 6.1, 9.0];
  const H = 11.9, R = 12.15;

  // ---- Main volumes ----
  caja(X0, X1, 0, 3.2, 0.4, 15.7, 'concreto', MURO);
  caja(X0, X1, 3.2, 9.0, 0, 15.7, 'concreto', MURO);
  caja(X0, X1, 9.0, H, 1.6, 15.7, 'concreto', MURO);
  caja(5.5, X1, 0, H, 15.7, ZB, 'concreto', MURO);
  // lower rear wing
  caja(5.5, 15.5, 0, 9.0, ZB, 19.7, 'concreto', MURO);
  caja(0.4, 15.5, 0, 9.0, 19.7, 22.5, 'concreto', MURO);
  caja(0.3, 15.6, 9.0, 9.2, 19.6, 22.6, 'concreto', ALERO);
  caja(5.5, 15.5, 9.0, 9.2, ZB, 19.6, 'concreto', ALERO);

  // ---- Top floor front: solid piers and two recessed balconies ----
  caja(X0, 1.2, 9.0, H, 0, 1.6, 'concreto', MURO);
  caja(4.8, 8.8, 9.0, H, 0, 1.6, 'concreto', MURO);
  caja(15.7, X1, 9.0, H, 0, 1.6, 'concreto', MURO);
  caja(1.2, 4.8, 11.5, H, 0, 1.6, 'concreto', MURO);
  caja(8.8, 15.7, 11.5, H, 0, 1.6, 'concreto', MURO);
  caja(1.2, 4.8, 9.0, 10.05, 0, 0.18, 'liso', BLANCO);
  caja(8.8, 15.7, 9.0, 10.15, -0.06, 0.18, 'liso', BLANCO);
  pano('frente', 1.2, 4.8, 9.0, 11.5, 1.58, 'liso', BANDA);
  pano('frente', 8.8, 15.7, 9.0, 11.5, 1.58, 'liso', BLANCO);
  ventana('frente', 1.7, 4.3, 9.1, 11.2, 1.57, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 9.2, 11.2, 9.1, 11.2, 1.57, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 12.2, 15.0, 9.9, 11.2, 1.57, {vidrio: VID, marco: BLANCO, nx: 3});

  // ---- Projecting roof slab ----
  caja(0.22, 16.78, H, R, -0.45, 15.75, 'concreto', ALERO);
  caja(5.35, 16.78, H, R, 15.75, 18.88, 'concreto', ALERO);
  techo(0.3, 16.7, -0.35, 15.7, R + 0.02, 'concreto', TECHO);
  techo(5.45, 16.7, 15.7, 18.8, R + 0.02, 'concreto', TECHO);

  // Thin floor lines, front and right side
  for (const y of pisos) {
    caja(X0, X1, y - 0.12, y + 0.06, -0.05, 0.02, 'concreto', BANDA);
    caja(X1 - 0.02, X1 + 0.05, y - 0.12, y + 0.06, 0, ZB, 'concreto', BANDA);
  }

  // ---- Front windows ----
  function vent(cara, a0, a1, y0, y1, p, nx) {
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, nx: nx || 2});
  }
  const cols = [[1.4, 3.1], [5.1, 6.4], [7.2, 8.5], [10.0, 11.4], [13.3, 14.7]];
  for (const y of [3.2, 6.1]) {
    for (const c of cols) {
      vent('frente', c[0], c[1], y + 0.95, y + 2.4, 0);
      caja(c[0] - 0.08, c[1] + 0.08, y + 0.83, y + 0.93, -0.1, 0.02, 'concreto', BANDA);
      pano('frente', c[0], c[1], y + 0.3, y + 0.83, -0.015, 'liso', PANEL);
    }
  }
  vent('frente', 5.6, 7.3, 9.95, 11.3, 0);
  caja(5.52, 7.38, 9.83, 9.93, -0.1, 0.02, 'concreto', BANDA);

  // ---- Ground floor: shutters, glazed shopfronts, entrance ----
  const G = 0.4;
  caja(X0, X1, 2.75, 3.08, 0.3, 0.42, 'liso', ZOCALO);
  const locales = [
    [0.9, 3.5, 'reja'], [3.9, 6.3, 'reja'], [6.7, 7.9, 'puerta'],
    [8.3, 10.7, 'vidrio'], [11.1, 13.5, 'persiana'], [13.9, 16.1, 'persiana']
  ];
  for (const [a, b, t] of locales) {
    if (t === 'reja') {
      ventana('frente', a, b, 0.08, 2.7, G, {vidrio: VID, marco: BLANCO, nx: 5});
      for (let i = 0; i < 5; i++) {
        const w = (b - a) / 5;
        pano('frente', a + i * w + 0.09, a + (i + 1) * w - 0.09, 0.1, 1.0, G - 0.035, 'liso', BLANCO);
      }
    } else if (t === 'puerta') {
      ventana('frente', a, b, 0.05, 2.6, G, {vidrio: 0x2b3236, marco: OSC, nx: 2});
    } else if (t === 'vidrio') {
      ventana('frente', a, b, 0.45, 2.7, G, {vidrio: VID, marco: OSC, nx: 3});
      caja(a, b, 0, 0.42, 0.32, 0.42, 'liso', ZOCALO);
    } else {
      pano('frente', a, b, 0.02, 2.7, G - 0.02, 'metal', PERSIANA);
      for (let k = 1; k < 9; k++) {
        pano('frente', a, b, k * 0.3 - 0.02, k * 0.3 + 0.02, G - 0.03, 'liso', OSC);
      }
      caja(a - 0.08, a, 0, 2.75, 0.32, 0.42, 'liso', ZOCALO);
      caja(b, b + 0.08, 0, 2.75, 0.32, 0.42, 'liso', ZOCALO);
    }
  }

  // ---- Right facade: regular columns with panels below the windows ----
  caja(X1 - 0.02, X1 + 0.05, 0, 0.7, 0.4, ZB, 'concreto', ZOCALO);
  for (let i = 0; i < 5; i++) {
    const a = 1.7 + i * 3.5, b = a + 1.55;
    for (const y of pisos) {
      vent('der', a, b, y + 0.95, y + 2.4, X1);
      pano('der', a, b, y + 0.35, y + 0.83, X1 + 0.02, 'liso', PANEL);
      caja(X1 - 0.02, X1 + 0.1, y + 0.83, y + 0.93, a - 0.08, b + 0.08, 'concreto', BANDA);
    }
    if (i !== 2) {
      vent('der', a, b, 1.2, 2.5, X1);
    } else {
      pano('der', a, b, 0.02, 2.4, X1 + 0.07, 'metal', OSC);
    }
  }

  // ---- Left side: blank party wall, windows onto the light well ----
  for (const y of [0, 3.2, 6.1]) {
    vent('fondo', 1.6, 3.4, y + 1.0, y + 2.4, 15.7);
    vent('izq', 16.6, 18.0, y + 1.0, y + 2.4, 5.5);
  }
  vent('fondo', 1.6, 3.4, 10.0, 11.4, 15.7);
  vent('izq', 16.6, 18.0, 10.0, 11.4, 5.5);

  // ---- Back ----
  for (const y of [0, 3.2, 6.1]) {
    for (let i = 0; i < 4; i++) {
      if (y === 0 && i === 1) {
        pano('fondo', 5.2, 6.3, 0.02, 2.3, 22.52, 'metal', OSC);
      } else {
        const a = 1.4 + i * 3.7;
        vent('fondo', a, a + 1.7, y + 1.0, y + 2.4, 22.5);
      }
    }
  }
  for (const a of [6.7, 10.2, 13.5]) vent('fondo', a, a + 1.6, 10.0, 11.4, ZB);

  // ---- Roof terrace: metal canopy on posts ----
  const PX0 = 4.5, PX1 = 15.6, PZ0 = 1.2, PZ1 = 8.6, PY = 14.1;
  for (let i = 0; i < 5; i++) {
    const x = PX0 + 0.15 + i * (PX1 - PX0 - 0.4) / 4;
    for (const z of [PZ0 + 0.2, PZ1 - 0.3]) {
      caja(x, x + 0.1, R, PY, z, z + 0.1, 'metal', METAL);
    }
    caja(x, x + 0.1, PY - 0.15, PY, PZ0, PZ1, 'metal', METAL);
  }
  caja(PX0, PX1, PY, PY + 0.1, PZ0, PZ1, 'metal', 0x5d6466);
  caja(PX0, PX1, PY - 0.12, PY + 0.14, PZ0 - 0.06, PZ0 + 0.02, 'metal', METAL);
  for (let i = 1; i < 9; i++) {
    const x = PX0 + i * (PX1 - PX0) / 9;
    caja(x - 0.03, x + 0.03, PY + 0.08, PY + 0.15, PZ0, PZ1, 'metal', METAL);
  }
  baranda('frente', PX0, PX1, R, PZ0 + 0.2, {alto: 0.95, color: METAL, cada: 0.6});
  baranda('der', PZ0 + 0.2, PZ1, R, PX1 - 0.1, {alto: 0.95, color: METAL, cada: 0.6});

  // Stair house, chimneys and antenna
  caja(10.6, 15.4, R, 14.5, 10.2, 14.6, 'liso', BLANCO);
  caja(10.45, 15.55, 14.5, 14.65, 10.05, 14.75, 'concreto', BANDA);
  vent('der', 11.4, 13.0, 13.0, 14.1, 15.4);
  pano('frente', 11.3, 12.2, R + 0.02, 14.2, 10.18, 'metal', OSC);
  caja(13.9, 14.5, 14.6, 15.4, 10.6, 11.2, 'liso', BLANCO);
  caja(14.7, 15.2, 14.6, 15.2, 11.6, 12.1, 'liso', BLANCO);
  caja(13.8, 14.6, 15.4, 15.5, 10.5, 11.3, 'concreto', BANDA);
  caja(11.5, 11.56, 14.6, 16.4, 13.0, 13.06, 'metal', METAL);
  caja(10.9, 12.16, 16.15, 16.2, 13.0, 13.06, 'metal', METAL);
  caja(11.15, 11.91, 15.85, 15.9, 13.0, 13.06, 'metal', METAL);
}
