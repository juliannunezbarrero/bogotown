export const medidas = { ancho: 6.6, fondo: 26.4, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.5, D = 16.8;
  const BLANCO = 0xe6e4de, LISO = 0xd9d8d4, GRIS = 0xc3c3c4, TEJA = 0x8a6a58, TEJA2 = 0x735546;
  const MARCO = 0x5a5048, CORTINA = 0xb4b7b4, OSCURO = 0x24282b, NEGRO = 0x26272b, METAL = 0x9aa0a8;

  // ---------- Volumes ----------
  caja(0, W, 0, 2.6, 0.3, D, 'concreto', BLANCO);       // recessed ground floor
  caja(0, W, 2.6, 6.42, 0, D, 'concreto', BLANCO);      // upper floor and parapet
  caja(0, 3.5, 0, 5.5, D, 26.2, 'concreto', 0xd8d5cd);  // rear wing
  caja(0, 3.5, 5.5, 5.7, D, D + 0.15, 'liso', LISO);
  caja(0, 3.5, 5.5, 5.7, 26.05, 26.2, 'liso', LISO);
  caja(0, 0.15, 5.5, 5.7, D + 0.15, 26.05, 'liso', LISO);
  caja(3.35, 3.5, 5.5, 5.7, D + 0.15, 26.05, 'liso', LISO);
  techo(0.15, 3.35, D + 0.15, 26.05, 5.52, 'concreto', 0x8d8a85);

  // ---------- Tiled gable roof ----------
  const zR = 8.4, yR = 7.2, yE = 6.46, zF = -0.16;
  inclinado(0, W, yE, zF, yR, zR, 'ladrillo', TEJA);
  inclinado(0, W, yR, zR, yE, D, 'ladrillo', TEJA);
  for (const x of [0.005, W - 0.005]) {
    cuad([x, 6.4, 0], [x, 6.4, D], [x, yR - 0.01, zR + 0.05], [x, yR - 0.01, zR - 0.05], 'concreto', LISO);
  }
  caja(0, W, 6.38, 6.46, zF, 0, 'liso', TEJA2);
  const nT = 26, pT = W / nT;
  for (let i = 0; i < nT; i++) {
    const a = i * pT + 0.03, b = (i + 1) * pT - 0.03, m = (a + b) / 2, h = 0.07;
    cuad([a, yE, zF], [m, yE + h, zF], [m, yR + h, zR], [a, yR, zR], 'liso', TEJA);
    cuad([m, yE + h, zF], [b, yE, zF], [b, yR, zR], [m, yR + h, zR], 'liso', TEJA2);
    cuad([a, yE, D], [m, yE + h, D], [m, yR + h, zR], [a, yR, zR], 'liso', TEJA);
    cuad([m, yE + h, D], [b, yE, D], [b, yR, zR], [m, yR + h, zR], 'liso', TEJA2);
    caja(a, b, 6.4, 6.51, zF - 0.05, zF + 0.05, 'liso', i % 3 === 0 ? 0x9a7a66 : TEJA);
  }

  // ---------- Upper facade ----------
  pano('frente', 0, W, 5.98, 6.38, -0.012, 'liso', GRIS);
  caja(0, W, 5.94, 5.99, -0.04, 0, 'liso', LISO);
  caja(0, W, 5.16, 5.45, -0.16, 0, 'liso', 0xe2e1dd);
  caja(0, W, 5.45, 5.48, -0.19, 0, 'liso', 0xbdbbb5);

  // left window: narrow / wide / wide / narrow
  const v = { vidrio: CORTINA, marco: MARCO, grosor: 0.05, saliente: 0.05 };
  ventana('frente', 1.0, 1.48, 3.85, 4.72, 0, v);
  ventana('frente', 1.0, 1.48, 4.72, 5.08, 0, v);
  ventana('frente', 1.48, 2.32, 3.85, 5.08, 0, v);
  ventana('frente', 2.32, 3.1, 3.85, 5.08, 0, v);
  ventana('frente', 3.1, 3.5, 3.85, 4.72, 0, v);
  ventana('frente', 3.1, 3.5, 4.72, 5.08, 0, v);
  caja(0.95, 3.53, 3.7, 3.85, -0.09, 0, 'liso', 0xe2e1dd);
  // right window: taller
  ventana('frente', 3.64, 4.08, 3.44, 4.72, 0, v);
  ventana('frente', 3.64, 4.08, 4.72, 5.08, 0, v);
  ventana('frente', 4.08, 5.73, 3.44, 5.08, 0, v);
  ventana('frente', 5.73, 6.13, 3.44, 4.72, 0, v);
  ventana('frente', 5.73, 6.13, 4.72, 5.08, 0, v);
  caja(3.6, 6.17, 3.37, 3.44, -0.09, 0, 'liso', 0xe2e1dd);

  // ---------- MUL-T SECURITY sign ----------
  caja(0, 3.48, 2.58, 3.62, -0.2, 0, 'metal', 0x34373c);
  const s1 = -0.21;
  const disco = (cx, cy, r, p, col) => {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const q = k => {
        const t = k / n * Math.PI * 2;
        return [cx + r * Math.cos(t), cy + r * Math.sin(t), p];
      };
      cuad([cx, cy, p], q(i), q(i + 1), q(i + 2), 'liso', col);
    }
  };
  disco(0.48, 3.1, 0.46, -0.212, 0xc9cbcc);
  disco(0.48, 3.1, 0.37, -0.22, 0x25282c);
  disco(0.48, 3.1, 0.25, -0.228, 0xd8dadb);
  disco(0.48, 3.1, 0.22, -0.236, 0x25282c);
  aviso('frente', 0.35, 0.61, 2.99, 3.21, -0.244, 'M', { fondo: 0x25282c, tinta: 0xffffff });
  aviso('frente', 1.12, 3.42, 3.37, 3.6, s1, 'MUL-T SECURITY 127', { fondo: 0x34373c, tinta: 0xffffff });
  aviso('frente', 2.1, 3.3, 3.26, 3.37, s1, '• protección inteligente •', { fondo: 0x34373c, tinta: 0xffffff });
  aviso('frente', 1.05, 3.42, 3.05, 3.26, s1, '612-6538 / 321 209 93 04', { fondo: 0x34373c, tinta: 0x62b4ea });
  aviso('frente', 1.4, 3.1, 2.87, 3.05, s1, 'www.multisecurity.co', { fondo: 0x34373c, tinta: 0xffffff });
  aviso('frente', 1.1, 3.3, 2.64, 2.86, s1, 'PUERTAS DE SEGURIDAD', { fondo: 0x34373c, tinta: 0x3d9be0 });

  // ---------- DEKO INNOVA sign ----------
  caja(3.51, 6.4, 2.62, 3.35, -0.16, 0, 'metal', NEGRO);
  const s2 = -0.17;
  const cuadro = (x0, x1, y0, y1, p) => {
    const g = 0.03, c = 0xc9b98a;
    pano('frente', x0, x1, y0, y0 + g, p, 'liso', c);
    pano('frente', x0, x1, y1 - g, y1, p, 'liso', c);
    pano('frente', x0, x0 + g, y0, y1, p, 'liso', c);
    pano('frente', x1 - g, x1, y0, y1, p, 'liso', c);
  };
  cuadro(3.6, 3.93, 2.86, 3.2, s2);
  cuadro(3.73, 4.07, 2.75, 3.09, s2 - 0.008);
  aviso('frente', 4.2, 6.34, 3.08, 3.32, s2, 'DEKO INNOVA', { fondo: NEGRO, tinta: 0xf2f2f2 });
  aviso('frente', 4.22, 5.5, 2.94, 3.07, s2, 'Diseño y Acabados', { fondo: NEGRO, tinta: 0xd8d8d8 });
  aviso('frente', 4.2, 6.36, 2.79, 2.93, s2, 'CORTINAS - PERSIANAS - PISOS - AUTOMATIZACIÓN', { fondo: NEGRO, tinta: 0xffffff });
  aviso('frente', 4.3, 6.2, 2.66, 2.77, s2, 'www.dekoinnova.com', { fondo: NEGRO, tinta: 0xd0d0d0 });

  // ---------- Ground floor: MUL-T shopfront ----------
  const G = 0.3;
  caja(0, 0.84, 0, 2.6, 0, G, 'concreto', BLANCO);
  caja(3.58, 3.84, 0, 2.6, 0, G, 'concreto', BLANCO);
  caja(6.2, W, 0, 2.6, 0, G, 'concreto', BLANCO);
  caja(0.84, 1.8, 0, 0.35, 0.15, G, 'liso', 0x4a4b4d);
  ventana('frente', 0.86, 1.8, 0.35, 2.25, G, { vidrio: OSCURO, marco: 0x6b6e70, grosor: 0.05, nx: 2 });
  aviso('frente', 0.88, 1.78, 2.27, 2.56, G - 0.02, 'PUERTAS DE SEGURIDAD', { fondo: 0x2b2d30, tinta: 0xe8e8e8 });
  // glazed entrance with round emblem
  ventana('frente', 1.83, 2.62, 0.03, 2.25, G, { vidrio: 0x30363a, marco: 0x3a3330, grosor: 0.08 });
  aviso('frente', 1.85, 2.62, 2.28, 2.52, G - 0.02, 'AC 127 14-68', { fondo: 0xe4e4e0, tinta: 0x222222 });
  disco(2.23, 1.5, 0.21, G - 0.075, 0xd4d6d6);
  disco(2.23, 1.5, 0.16, G - 0.083, 0x2a2d30);
  caja(2.33, 2.37, 0.85, 1.2, G - 0.1, G, 'metal', 0xc0c0c0);
  // grey security door beside it
  caja(2.68, 3.54, 0, 2.5, G - 0.05, G, 'metal', 0x6d6f70);
  rejilla(2.76, 3.46, 0.15, 2.05, 2, 4, (a, b, c, d) => {
    pano('frente', a, b, c, d, G - 0.06, 'metal', 0x55585a);
  }, { margenX: 0.04, margenY: 0.05 });
  aviso('frente', 2.72, 3.5, 2.15, 2.42, G - 0.065, 'MUL-T-LOCK', { fondo: 0x3b3e42, tinta: 0xffffff });

  // ---------- Ground floor: DEKO shopfront ----------
  ventana('frente', 3.87, 4.68, 0.03, 2.2, G, { vidrio: 0x39403f, marco: 0x8d7b62, grosor: 0.08 });
  caja(4.54, 4.58, 0.85, 1.25, G - 0.1, G, 'metal', 0xc0c0c0);
  pano('frente', 3.87, 4.68, 2.25, 2.55, G - 0.02, 'liso', 0x2c2d30);
  caja(4.7, 6.2, 0, 2.6, 0.05, G, 'concreto', BLANCO);
  ventana('frente', 4.72, 6.2, 1.05, 2.5, 0.05, { vidrio: 0x3a4447, marco: 0x2a2b2d, grosor: 0.05, nx: 2 });
  pano('frente', 4.72, 6.2, 0.74, 1.05, 0.03, 'liso', NEGRO);
  aviso('frente', 4.85, 6.12, 0.79, 1.01, 0.02, 'Hunter Douglas · Toso · ama.', { fondo: NEGRO, tinta: 0xf0f0f0 });
  aviso('frente', 4.8, 5.4, 2.3, 2.46, -0.02, 'AC 127 14-66', { fondo: 0x2c2d30, tinta: 0xffffff });
  disco(5.98, 2.13, 0.2, -0.022, 0x3f86c6);
  disco(5.98, 2.13, 0.17, -0.03, 0xe6eff5);
  aviso('frente', 5.85, 6.11, 2.05, 2.21, -0.038, 'TOLDOS', { fondo: 0xe6eff5, tinta: 0x2a6fb0 });

  // ---------- Folded grey metal gate at the right edge ----------
  caja(6.42, W, 0, 3.0, -1.0, 0, 'metal', METAL);
  caja(6.36, 6.42, 0, 2.95, -1.0, -0.92, 'metal', 0x858b94);
  caja(6.36, 6.42, 0, 2.95, -0.55, -0.48, 'metal', 0x858b94);

  // security camera, cable box and service conduit
  caja(6.28, 6.36, 4.06, 4.14, -0.24, 0, 'liso', 0xe8e8e8);
  caja(6.33, 6.45, 5.2, 5.36, -0.24, -0.16, 'metal', 0x3a3a3a);
  caja(6.4, 6.43, 3.4, 5.16, -0.035, 0, 'metal', 0x55565a);

  // ---------- Rear facades (inferred) ----------
  const vt = { vidrio: 0x7d8a90, marco: MARCO, nx: 2 };
  ventana('fondo', 4.1, 6.0, 3.7, 5.0, D, { vidrio: 0x7d8a90, marco: MARCO, nx: 3 });
  ventana('fondo', 4.1, 4.95, 0.03, 2.2, D, { vidrio: 0x4b5559, marco: MARCO });
  ventana('fondo', 5.1, 6.2, 1.0, 2.2, D, vt);
  ventana('fondo', 0.7, 2.8, 3.6, 4.8, 26.2, { vidrio: 0x7d8a90, marco: MARCO, nx: 3 });
  ventana('fondo', 0.7, 2.8, 1.0, 2.2, 26.2, { vidrio: 0x7d8a90, marco: MARCO, nx: 3 });
  for (let i = 0; i < 3; i++) {
    const z = 17.8 + i * 2.8;
    ventana('der', z, z + 1.6, 3.6, 4.8, 3.5, vt);
    ventana('der', z, z + 1.6, 1.0, 2.2, 3.5, vt);
  }
  pano('fondo', 3.5, W, 2.7, 2.85, D + 0.01, 'liso', LISO);
}
