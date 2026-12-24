export const medidas = { ancho: 13.1, fondo: 13.3, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e8, AZUL = 0x2f66c4, AZULOSC = 0x2553a6, PANEL = 0xe6eae8,
        LINEA = 0xaab2b3, VID = 0x39424a, OSC = 0x22272c, GRIS = 0x8b8d8e, LADR = 0x9a5f48;
  const X0 = 0.4, XR = 12.6, XC = 12.4, F = 0.3, S = 0.45, ZB = 13.2;

  // ---------- main volumes ----------
  caja(X0, XC, 0, 6.3, 1.5, ZB, 'liso', BLANCO);
  // front layer: piers (blue base, white above)
  const piers = [[0.4, 1.8], [6.5, 7.8], [11.4, 12.6]];
  for (const [a, b] of piers) {
    caja(a, b, 0, 3.5, F, 1.5, 'liso', AZUL);
    caja(a, b, 3.5, 5.2, F, 1.5, 'liso', BLANCO);
  }
  // walls above the shopfronts
  caja(1.8, 6.5, 2.9, 5.2, F + 0.05, 1.5, 'liso', BLANCO);
  caja(7.8, 11.4, 2.9, 5.2, F + 0.05, 1.5, 'liso', BLANCO);
  // upper band and front parapet, slightly projecting
  caja(X0, XR, 5.2, 6.3, F - 0.08, 1.5, 'liso', BLANCO);
  caja(X0, XR, 6.3, 6.9, F - 0.08, 0.5, 'liso', BLANCO);
  caja(X0, XR, 6.9, 6.95, F - 0.12, 0.54, 'liso', 0xc9cbce);

  // ---------- front shopfront 1 ----------
  caja(1.8, 6.5, 0.12, 2.9, S, 1.5, 'liso', AZUL);
  caja(1.8, 6.5, 0, 0.12, S - 0.05, 1.5, 'ladrillo', LADR);

  // white lattice shutter with staggered joints
  function reja(cara, a0, a1, y0, y1, p, s) {
    pano(cara, a0, a1, y0, y1, p, 'liso', PANEL);
    const n = Math.max(2, Math.round((a1 - a0) / 0.22));
    const w = (a1 - a0) / n, q = p + s * 0.012;
    for (let i = 0; i <= n; i++) {
      const c = Math.min(a1 - 0.012, Math.max(a0 + 0.012, a0 + i * w));
      pano(cara, c - 0.012, c + 0.012, y0, y1, q, 'liso', LINEA);
    }
    for (let i = 0; i < n; i++) {
      for (let y = y0 + (i % 2 ? 0.22 : 0.44); y < y1 - 0.05; y += 0.44) {
        pano(cara, a0 + i * w, a0 + (i + 1) * w, y, y + 0.02, q, 'liso', LINEA);
      }
    }
  }

  // large upper window, white frame and sill
  ventana('frente', 1.8, 6.5, 2.95, 5.15, F + 0.05, {vidrio: VID, marco: 0xe9ebed, grosor: 0.1, saliente: 0.14, nx: 3, ny: 1});
  caja(1.75, 6.55, 2.88, 2.97, F - 0.1, S, 'liso', 0xe9ebed);
  // dark transom strip with blue mullions
  ventana('frente', 1.85, 6.45, 2.5, 2.86, S, {vidrio: OSC, marco: AZUL, grosor: 0.06, nx: 4, ny: 1});
  // side shutters
  reja('frente', 1.88, 2.92, 0.14, 2.42, S - 0.015, -1);
  reja('frente', 5.38, 6.42, 0.14, 2.42, S - 0.015, -1);
  // posters over the shutters
  for (const a of [1.98, 5.48]) {
    pano('frente', a, a + 0.84, 2.05, 2.4, S - 0.04, 'liso', 0xc6c5c4);
    pano('frente', a + 0.32, a + 0.62, 2.09, 2.33, S - 0.05, 'liso', 0x77716d);
    pano('frente', a + 0.05, a + 0.27, 2.2, 2.32, S - 0.05, 'liso', 0xf0f0f0);
  }
  // double door
  const zd = S - 0.08;
  reja('frente', 3.08, 4.11, 0.2, 2.2, S - 0.015, -1);
  reja('frente', 4.21, 5.24, 0.2, 2.2, S - 0.015, -1);
  caja(2.95, 3.08, 0, 2.35, zd, S, 'metal', AZUL);
  caja(5.24, 5.37, 0, 2.35, zd, S, 'metal', AZUL);
  caja(4.11, 4.21, 0, 2.2, zd, S, 'metal', AZUL);
  caja(3.08, 5.24, 2.2, 2.35, zd, S, 'metal', AZUL);
  caja(3.08, 4.11, 0.05, 0.2, zd, S, 'metal', AZUL);
  caja(4.21, 5.24, 0.05, 0.2, zd, S, 'metal', AZUL);
  pano('frente', 3.8, 4.07, 0.25, 0.52, S - 0.05, 'liso', 0x4b8fd6);
  aviso('frente', 3.98, 4.28, 2.55, 2.69, S - 0.08, 'SALIDA', {fondo: 0x2f8f5a, tinta: 0xffffff});

  // ---------- front shopfront 2 ----------
  caja(7.8, 8.8, 0.12, 2.9, S, 1.5, 'liso', AZUL);
  caja(10.6, 11.4, 0.12, 2.9, S, 1.5, 'liso', AZUL);
  caja(7.8, 8.8, 0, 0.12, S - 0.05, 1.5, 'ladrillo', LADR);
  caja(10.6, 11.4, 0, 0.12, S - 0.05, 1.5, 'ladrillo', LADR);
  caja(8.8, 10.6, 2.4, 2.9, S, 1.5, 'liso', AZUL);
  reja('frente', 7.88, 8.72, 0.14, 2.75, S - 0.015, -1);
  reja('frente', 10.72, 11.34, 0.14, 2.75, S - 0.015, -1);
  pano('frente', 7.92, 8.68, 2.4, 2.74, S - 0.04, 'liso', 0xbfc0c0);
  pano('frente', 8.2, 8.5, 2.44, 2.68, S - 0.05, 'liso', 0x77716d);
  // blue portal and recessed entrance
  caja(8.75, 8.9, 0, 2.55, F, S + 0.05, 'metal', AZUL);
  caja(10.5, 10.65, 0, 2.55, F, S + 0.05, 'metal', AZUL);
  caja(8.9, 10.5, 2.35, 2.55, F, S + 0.05, 'metal', AZUL);
  for (let i = 0; i < 12; i++) {
    const a = 8.92 + i * 0.13;
    pano('frente', a, a + 0.04, 2.57, 2.84, S - 0.015, 'liso', AZULOSC);
  }
  ventana('frente', 8.82, 10.58, 0.02, 2.38, 1.49, {vidrio: OSC, marco: 0x4a4038, nx: 3, ny: 1});
  caja(9.75, 10.25, 0, 1.95, 1.1, 1.5, 'liso', 0xe6e8ea);
  pano('frente', 9.79, 10.21, 0.1, 0.55, 1.08, 'liso', AZUL);
  pano('frente', 9.79, 10.21, 1.05, 1.8, 1.08, 'liso', 0x9fb4c8);

  // green billboard
  caja(7.75, 11.45, 2.85, 5.12, F - 0.12, F + 0.06, 'liso', 0xd5d9d6);
  const zb = F - 0.135;
  pano('frente', 7.79, 11.41, 2.89, 5.08, zb, 'liso', 0x5f9a5c);
  pano('frente', 7.79, 11.41, 4.45, 5.08, zb - 0.008, 'liso', 0x8dba85);
  pano('frente', 7.79, 11.41, 2.89, 3.25, zb - 0.008, 'liso', 0x497f43);
  aviso('frente', 7.95, 9.75, 4.2, 4.42, zb - 0.02, 'RENUEVA TUS AMBIENTES', {fondo: 0x3f86bd, tinta: 0xffffff});
  aviso('frente', 7.95, 9.95, 3.96, 4.18, zb - 0.02, 'CAMBIÁNDOTE A PORCELANATO', {fondo: 0x5f9a5c, tinta: 0xffffff});
  aviso('frente', 7.95, 9.95, 3.72, 3.94, zb - 0.02, 'Y PREGUNTA POR CREDICORONA', {fondo: 0x5f9a5c, tinta: 0xffffff});
  // simplified picture: shelves, chair, seated person
  pano('frente', 10.2, 10.75, 4.3, 4.75, zb - 0.02, 'liso', 0x6d7c3c);
  pano('frente', 10.28, 10.67, 4.38, 4.55, zb - 0.03, 'liso', 0xb9a45c);
  pano('frente', 10.15, 10.55, 3.7, 4.05, zb - 0.02, 'liso', 0x3f6b3a);
  pano('frente', 10.78, 11.12, 3.6, 4.35, zb - 0.02, 'liso', 0xc9b75a);
  pano('frente', 10.84, 11.04, 4.35, 4.62, zb - 0.02, 'liso', 0x6a4a38);
  aviso('frente', 9.85, 10.5, 2.92, 3.45, zb - 0.03, 'corona', {fondo: 0x2a62b5, tinta: 0xffffff});
  aviso('frente', 10.52, 11.38, 2.92, 3.45, zb - 0.03, 'CREDICORONA', {fondo: 0x2f7fae, tinta: 0xffffff});

  // ---------- signs on the front piers ----------
  caja(0.62, 1.62, 1.4, 2.05, F - 0.04, F, 'liso', 0xd9dcdf);
  pano('frente', 0.68, 0.94, 1.48, 1.97, F - 0.05, 'liso', 0xc4573f);
  aviso('frente', 0.98, 1.29, 1.48, 1.85, F - 0.05, 'corona', {fondo: 0x2450a0, tinta: 0xffffff});
  pano('frente', 1.33, 1.57, 1.48, 1.97, F - 0.05, 'liso', 0x35528f);
  pano('frente', 1.35, 1.55, 1.72, 1.92, F - 0.06, 'liso', 0xd0694a);
  aviso('frente', 6.85, 7.2, 1.42, 1.75, F - 0.03, 'corona', {fondo: 0x24489a, tinta: 0xffffff});
  pano('frente', 7.2, 7.5, 1.42, 1.75, F - 0.03, 'liso', 0xd8d2cf);
  pano('frente', 7.3, 7.43, 1.47, 1.7, F - 0.04, 'liso', 0xc4573f);
  // small barred window near the corner
  ventana('frente', 11.72, 12.22, 1.35, 1.95, F, {vidrio: OSC, marco: AZULOSC, grosor: 0.05, nx: 4, ny: 3});
  // downpipe on the left joint
  caja(0.42, 0.5, 3.5, 6.2, F - 0.14, F, 'metal', 0xc4c7ca);

  // ---------- right side facade ----------
  // piers
  caja(XC, XR, 0, 3.4, 1.5, 1.75, 'liso', AZUL);
  caja(XC, XR, 3.4, 5.2, 1.5, 1.75, 'liso', BLANCO);
  for (const [a, b] of [[6.6, 8.0], [12.2, ZB]]) {
    caja(XC, XR, 0, 3.4, a, b, 'liso', AZUL);
    caja(XC, XR, 3.4, 5.2, a, b, 'liso', BLANCO);
  }
  // wall above, and parapet
  caja(XC, XR, 3.75, 5.2, 1.75, 6.6, 'liso', BLANCO);
  caja(XC, XR, 5.2, 6.3, 1.5, ZB, 'liso', BLANCO);
  caja(XC - 0.1, XR, 6.3, 6.9, 0.5, ZB, 'liso', BLANCO);
  caja(XC - 0.14, XR + 0.03, 6.9, 6.95, 0.54, ZB, 'liso', 0xc9cbce);

  // projecting blue "corona" box
  caja(XC - 0.1, 13.04, 3.75, 7.3, 0.9, 8.0, 'liso', AZUL);
  aviso('der', 2.2, 6.9, 4.95, 6.35, 13.06, 'corona', {fondo: AZUL, tinta: 0xffffff});

  // bay 1, below the box
  ventana('der', 1.75, 6.6, 2.65, 3.75, XC, {vidrio: VID, marco: 0xd5d8da, nx: 4, ny: 1});
  caja(XC, XR - 0.05, 2.3, 2.65, 1.75, 6.6, 'liso', AZUL);
  caja(XC, XR - 0.05, 0, 0.15, 1.75, 6.6, 'ladrillo', LADR);
  reja('der', 1.78, 3.1, 0.15, 2.3, XC + 0.015, 1);
  reja('der', 5.35, 6.57, 0.15, 2.3, XC + 0.015, 1);
  ventana('der', 3.12, 5.33, 0.15, 2.3, XC, {vidrio: OSC, marco: AZUL, grosor: 0.1, saliente: 0.1, nx: 2, ny: 1});
  for (let i = 1; i < 14; i++) {
    const c = 3.2 + i * 0.146;
    pano('der', c - 0.012, c + 0.012, 0.25, 2.2, XC + 0.05, 'metal', 0x9aa3aa);
  }

  // bay 2, tall upper window with bars, blue band, lower glazing
  ventana('der', 8.0, 12.2, 2.7, 5.2, XC, {vidrio: VID, marco: 0xd5d8da, grosor: 0.08, saliente: 0.08, nx: 4, ny: 1});
  caja(XC, XR - 0.05, 2.3, 2.7, 8.0, 12.2, 'liso', AZUL);
  ventana('der', 8.0, 12.2, 0.3, 2.3, XC, {vidrio: OSC, marco: AZUL, grosor: 0.08, saliente: 0.1, nx: 4, ny: 1});
  caja(XC, XR - 0.05, 0, 0.3, 8.0, 12.2, 'liso', AZUL);
  for (let i = 1; i < 24; i++) {
    const c = 8.0 + i * 0.175;
    pano('der', c - 0.012, c + 0.012, 2.78, 5.12, XC + 0.05, 'metal', 0xa9aeb2);
    pano('der', c - 0.012, c + 0.012, 0.38, 2.22, XC + 0.05, 'metal', 0x7f93b5);
  }
  pano('der', 9.2, 10.0, 0.9, 1.9, XC + 0.065, 'liso', 0xb9c4cc);

  // ---------- party walls: left and back parapets ----------
  caja(X0, X0 + 0.2, 6.3, 6.9, 0.5, ZB, 'liso', 0xd6d7d9);
  caja(X0 + 0.2, XC - 0.1, 6.3, 6.9, ZB - 0.2, ZB, 'liso', 0xd6d7d9);
  pano('izq', 1.5, ZB, 0, 6.3, X0 - 0.01, 'concreto', 0xc4c5c5);
  pano('fondo', X0, XC, 0, 6.3, ZB + 0.01, 'concreto', 0xc4c5c5);

  // ---------- roof: low metal pitches hidden behind the parapet ----------
  techo(X0 + 0.2, XC - 0.1, 0.5, ZB - 0.2, 6.32, 'concreto', GRIS);
  inclinado(X0 + 0.2, XC - 0.1, 6.34, 0.9, 6.75, 6.8, 'metal', 0x9b9fa1);
  inclinado(X0 + 0.2, XC - 0.1, 6.75, 6.8, 6.34, 12.7, 'metal', 0x9b9fa1);
  caja(X0 + 0.2, XC - 0.1, 6.7, 6.8, 6.7, 6.9, 'metal', 0x85898c);
}
