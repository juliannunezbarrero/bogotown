export const medidas = { ancho: 10.5, fondo: 23.5, alto: 8.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.5, D = 23.5;
  const ROJO = 0xb5342f, ROJO_OSC = 0x8f2a27, GRIS = 0xa6a8ad, NEGRO = 0x24262b;
  const OSC = 0x303238, BLANCO = 0xe8e8e6, MURO = 0xb9b6ae, VID = 0x3a474f;

  // ---------- Massing ----------
  caja(0, W, 0, 2.7, 0.5, D, 'concreto', MURO);
  caja(0, W, 2.7, 7.2, 0, D, 'concreto', MURO);
  // recess soffit
  cuad([0, 2.69, 0], [W, 2.69, 0], [W, 2.69, 0.5], [0, 2.69, 0.5], 'liso', OSC);
  // end piers of the ground floor
  caja(0, 0.25, 0, 2.7, 0, 0.5, 'liso', NEGRO);
  caja(W - 0.25, W, 0, 2.7, 0, 0.5, 'liso', ROJO_OSC);

  // parapets
  caja(0, W, 7.2, 8.1, 0, 0.2, 'liso', ROJO);
  caja(0, 0.2, 7.2, 7.85, 0.2, D, 'concreto', MURO);
  caja(W - 0.2, W, 7.2, 7.85, 0.2, D, 'concreto', MURO);
  caja(0.2, W - 0.2, 7.2, 7.5, D - 0.2, D, 'concreto', MURO);

  // light metal roof behind the parapet
  const yr = z => 7.75 - 0.5 * (z - 0.2) / (D - 0.4);
  inclinado(0.2, W - 0.2, yr(0.2), 0.2, yr(D - 0.2), D - 0.2, 'metal', 0x8d9194);
  for (let i = 1; i < 14; i++) {
    const x = 0.2 + i * (W - 0.4) / 14;
    inclinado(x - 0.04, x + 0.04, yr(0.2) + 0.03, 0.2, yr(D - 0.2) + 0.03, D - 0.2, 'metal', 0x74787b);
  }
  for (const z of [5, 11, 17]) {
    for (const x of [2.6, 6.9]) {
      inclinado(x, x + 1, yr(z) + 0.05, z, yr(z + 2.2) + 0.05, z + 2.2, 'liso', 0xc9d3d3);
    }
  }

  // ---------- Upper facade bands ----------
  // grey panel band
  pano('frente', 0.3, W, 4.15, 5.65, -0.01, 'liso', GRIS);
  for (let i = 1; i < 5; i++) {
    const x = 0.3 + i * (W - 0.3) / 5;
    pano('frente', x - 0.01, x + 0.01, 4.15, 5.65, -0.02, 'liso', 0x93959a);
  }
  // red cladding, with its strip coming down on the left
  caja(0, W, 5.65, 8.1, -0.07, 0, 'liso', ROJO);
  caja(0, 0.3, 4.15, 5.65, -0.07, 0, 'liso', ROJO);
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('frente', x - 0.008, x + 0.008, 5.65, 8.1, -0.075, 'liso', 0xa52f2b);
  }
  caja(0, W, 8.1, 8.16, -0.09, 0.22, 'metal', 0x4a2a2a);
  caja(0.3, W, 5.6, 5.65, -0.06, 0, 'metal', 0x777a80);
  // black sign fascia
  caja(0, W, 2.65, 4.15, -0.14, 0, 'liso', NEGRO);
  caja(0, W, 2.6, 2.65, -0.15, 0, 'metal', 0x15161a);

  // side returns of the red cladding
  pano('izq', 0, 0.5, 4.15, 7.85, -0.0, 'liso', ROJO);

  // ---------- Signs ----------
  aviso('frente', 4.15, 8.15, 6.32, 7.25, -0.09, 'Tell me the Way', {fondo: ROJO, tinta: 0xf4f1ee});
  aviso('frente', 4.95, 7.4, 5.94, 6.24, -0.1, 'ENGLISH INSTITUTE', {fondo: 0x25407f, tinta: 0xffffff});

  // winged emblem: white silhouette, blue head, red feathers
  const f = -0.09, g = -0.1;
  cuad([2.5, 7.42, f], [3.2, 6.98, f], [3.3, 6.12, f], [2.78, 6.5, f], 'liso', BLANCO);
  cuad([3.12, 6.98, f], [3.98, 7.32, f], [3.86, 6.62, f], [3.28, 6.12, f], 'liso', BLANCO);
  cuad([2.6, 7.31, g], [3.12, 6.95, g], [3.2, 6.55, g], [2.8, 6.75, g], 'liso', 0x27427f);
  cuad([2.84, 6.62, g], [3.18, 6.46, g], [3.24, 6.22, g], [2.98, 6.4, g], 'liso', 0x27427f);
  for (let i = 0; i < 4; i++) {
    const y = 6.86 - i * 0.17;
    const xr = 3.9 - i * 0.12;
    cuad([3.23, y, g], [xr, y + 0.32, g], [xr - 0.03, y + 0.2, g], [3.25, y - 0.11, g], 'liso', 0xc83a36);
  }

  // BIOSMEDIC sign with its symbol
  const n = -0.16, S = 0xd4d6d8;
  pano('frente', 2.7, 2.77, 3.3, 3.75, n, 'liso', S);
  pano('frente', 2.77, 2.98, 3.3, 3.37, n, 'liso', S);
  pano('frente', 2.91, 2.98, 3.12, 3.75, n, 'liso', S);
  pano('frente', 2.98, 3.2, 3.68, 3.75, n, 'liso', S);
  pano('frente', 2.98, 3.2, 3.45, 3.51, n, 'liso', S);
  pano('frente', 2.77, 3.2, 3.12, 3.18, n, 'liso', S);
  const pulso = [[3.2, 3.42], [3.3, 3.42], [3.38, 3.72], [3.48, 3.18], [3.56, 3.5], [3.62, 3.42], [3.78, 3.42]];
  for (let i = 0; i < pulso.length - 1; i++) {
    const a = pulso[i], b = pulso[i + 1];
    cuad([a[0], a[1] - 0.03, n], [b[0], b[1] - 0.03, n], [b[0], b[1] + 0.03, n], [a[0], a[1] + 0.03, n], 'liso', S);
  }
  aviso('frente', 3.8, 5.9, 3.2, 3.66, n, 'BIOSMEDIC', {fondo: NEGRO, tinta: S});
  pano('frente', 6.05, 6.08, 3.08, 3.8, n, 'liso', S);
  aviso('frente', 6.2, 7.6, 3.46, 3.74, n, 'Ortopédicos', {fondo: NEGRO, tinta: S});
  aviso('frente', 6.2, 8.3, 3.13, 3.41, n, 'y Equipos Médicos', {fondo: NEGRO, tinta: S});

  // ---------- Ground floor (recessed) ----------
  const p = 0.5;
  pano('frente', 0.25, W - 0.25, 0, 2.69, p - 0.01, 'liso', OSC);
  caja(0.25, W - 0.25, 0, 0.08, 0.05, 0.5, 'liso', 0x7d3b32);
  // left bay, light panel and window
  pano('frente', 0.35, 2.4, 0.08, 2.6, p - 0.02, 'liso', 0x8f9194);
  ventana('frente', 0.6, 2.2, 0.9, 2.4, p - 0.02, {vidrio: VID, marco: BLANCO, nx: 2});
  // white framed double entrance
  for (const x of [2.7, 3.75]) {
    ventana('frente', x, x + 1.0, 0.1, 2.55, p - 0.02, {vidrio: 0x52616a, marco: BLANCO, grosor: 0.11, saliente: 0.08, nx: 2, ny: 3});
  }
  caja(3.6, 3.64, 0.95, 1.45, 0.34, 0.49, 'metal', 0xb8bcc0);
  caja(3.81, 3.85, 0.95, 1.45, 0.34, 0.49, 'metal', 0xb8bcc0);
  // display window with the pale figures poster
  ventana('frente', 5.0, 6.85, 0.2, 2.55, p - 0.02, {vidrio: 0x66757a, marco: 0x4a4d52, nx: 2});
  for (let i = 0; i < 4; i++) {
    const x = 5.17 + i * 0.41;
    const h = 1.65 + (i % 2) * 0.1;
    pano('frente', x, x + 0.27, 0.95, h, 0.445, 'liso', 0xc5c8c6);
    pano('frente', x + 0.03, x + 0.24, 0.35, 0.95, 0.445, 'liso', 0x7d8788);
    pano('frente', x + 0.07, x + 0.2, h + 0.03, h + 0.22, 0.445, 'liso', 0xa98f80);
  }
  // barred bays on the right
  for (const b of [[7.1, 8.65], [8.8, 10.15]]) {
    ventana('frente', b[0], b[1], 0.12, 2.55, p - 0.02, {vidrio: 0x20272b, marco: 0x17181b, nx: 2});
    baranda('frente', b[0], b[1], 0.08, 0.38, {alto: 2.5, color: 0x17181b, cada: 0.14});
    caja(b[0], b[1], 1.3, 1.35, 0.36, 0.49, 'metal', 0x17181b);
  }
  // dark mullion piers
  for (const x of [2.45, 4.8, 6.9, 8.66]) {
    caja(x, x + 0.13, 0, 2.7, 0.33, 0.5, 'liso', NEGRO);
  }

  // ---------- Floodlights over the parapet ----------
  for (const x of [3.7, 6.7, 8.9]) {
    caja(x - 0.03, x + 0.03, 8.12, 8.3, 0.05, 0.12, 'metal', 0x3a3c40);
    caja(x - 0.025, x + 0.025, 8.26, 8.31, -0.65, 0.12, 'metal', 0x3a3c40);
    caja(x - 0.2, x + 0.2, 8.24, 8.36, -0.9, -0.6, 'metal', 0x4b4e53);
  }
  // small fixtures and camera
  caja(1.3, 1.9, 7.86, 8.05, -0.16, -0.07, 'metal', 0x25272a);
  caja(9.9, 10.1, 3.85, 3.98, -0.4, -0.14, 'metal', 0xd8d8d6);

  // ---------- Party walls: blank, with structural bands ----------
  for (let i = 1; i < 5; i++) {
    const z = i * D / 5;
    pano('izq', z - 0.12, z + 0.12, 0, 7.2, -0.0, 'concreto', 0xa5a299);
    pano('der', z - 0.12, z + 0.12, 0, 7.2, W, 'concreto', 0xa5a299);
  }

  // ---------- Back ----------
  rejilla(0.6, W - 0.6, 4.4, 6.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: 0x8a8d90, nx: 2});
  }, {margenX: 0.35, margenY: 0.1});
  ventana('fondo', 1.0, 3.0, 1.0, 2.3, D, {vidrio: VID, marco: 0x8a8d90, nx: 2});
  ventana('fondo', 7.4, 9.4, 1.0, 2.3, D, {vidrio: VID, marco: 0x8a8d90, nx: 2});
  pano('fondo', 4.7, 5.7, 0, 2.2, D, 'metal', 0x5a5e62);
}
