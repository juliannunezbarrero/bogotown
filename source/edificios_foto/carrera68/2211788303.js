export const medidas = { ancho: 5.0, fondo: 34.5, alto: 5.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb9b9b5, BLANCO = 0xdcdcd6, VERDE = 0x1f6b45, AMARILLO = 0xd9b52e;
  const AZUL = 0x2f4a8f, OSCURO = 0x2b2e30, VIDRIO = 0x3b4a50, ROJO = 0xb8322a;
  const yB = 4.6, yT = 5.5, F = 34.46;

  // ---------- CANOPY ----------
  // roof deck, slightly sunk behind the fascia
  caja(0.15, 4.85, yB, 5.25, 0.15, 34.35, 'metal', 0xa3a5a2);
  // front fascia, grey
  caja(0.35, 4.65, yB, yT, 0.03, 0.22, 'liso', GRIS);
  pano('frente', 0.35, 4.65, yB, yB + 0.06, 0.015, 'liso', 0x8b8c89);
  aviso('frente', 0.75, 4.25, 4.74, 5.36, 0.01, 'PETROBRAS', {fondo: GRIS, tinta: AZUL});
  // rounded front corners
  const N = 5, R = 0.32;
  for (const s of [0, 1]) {
    const cx = s ? 4.65 : 0.35, d = s ? 1 : -1, cz = 0.35;
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI / 2, b = (i + 1) / N * Math.PI / 2;
      const xa = cx + d * R * Math.sin(a), za = cz - R * Math.cos(a);
      const xb = cx + d * R * Math.sin(b), zb = cz - R * Math.cos(b);
      cuad([xa, yB, za], [xb, yB, zb], [xb, yT, zb], [xa, yT, za], 'liso', 0xc9c9c5);
      cuad([cx, yT, cz], [xa, yT, za], [xb, yT, zb], [cx, yT, cz], 'liso', GRIS);
      cuad([cx, yB, cz], [xa, yB, za], [xb, yB, zb], [cx, yB, cz], 'liso', BLANCO);
    }
  }
  // long side fascias: green with yellow upper band
  for (const s of [0, 1]) {
    const x0 = s ? 4.78 : 0.03, x1 = s ? 4.97 : 0.22;
    caja(x0, x1, yB, 5.3, 0.35, F, 'liso', VERDE);
    caja(s ? 4.77 : 0.01, s ? 4.99 : 0.23, 5.3, yT, 0.35, F, 'liso', AMARILLO);
    const cara = s ? 'der' : 'izq', p = s ? 4.985 : 0.015;
    pano(cara, 0.35, F, yB, yB + 0.07, p, 'liso', 0xc4c8c2);
    for (let z = 3.8; z < 34; z += 3.45)
      pano(cara, z, z + 0.025, yB + 0.07, 5.3, p, 'liso', 0x17543a);
  }
  // rear fascia
  caja(0.03, 4.97, yB, 5.3, 34.28, F, 'liso', VERDE);
  caja(0.03, 4.97, 5.3, yT, 34.28, F, 'liso', AMARILLO);

  // panelled soffit, joints and lights
  cuad([0.05, 4.59, 0.33], [4.95, 4.59, 0.33], [4.95, 4.59, 34.4], [0.05, 4.59, 34.4], 'liso', BLANCO);
  cuad([0.35, 4.59, 0.04], [4.65, 4.59, 0.04], [4.65, 4.59, 0.33], [0.35, 4.59, 0.33], 'liso', BLANCO);
  for (let x = 0.5; x < 4.8; x += 0.4)
    cuad([x, 4.58, 0.25], [x + 0.025, 4.58, 0.25], [x + 0.025, 4.58, 28.9], [x, 4.58, 28.9], 'liso', 0xaeb0ab);
  for (let i = 0; i < 6; i++) {
    const z = 1.2 + i * 4.9;
    for (const x of [0.65, 3.75]) {
      caja(x, x + 0.6, 4.54, 4.6, z, z + 0.6, 'metal', 0x9da09d);
      cuad([x + 0.06, 4.53, z + 0.06], [x + 0.54, 4.53, z + 0.06], [x + 0.54, 4.53, z + 0.54], [x + 0.06, 4.53, z + 0.54], 'liso', 0xf6f4e6);
    }
  }

  // ---------- COLUMNS, ISLANDS AND PUMPS ----------
  const surtidor = (x, z) => {
    const w = 1.05, d = 0.6;
    caja(x, x + w, 0.15, 0.85, z, z + d, 'liso', VERDE);
    caja(x + 0.1, x + w - 0.1, 0.85, 1.75, z + 0.08, z + d - 0.08, 'metal', 0xb4b7b5);
    caja(x, x + 0.1, 0.85, 2.05, z + 0.04, z + d - 0.04, 'liso', OSCURO);
    caja(x + w - 0.1, x + w, 0.85, 2.05, z + 0.04, z + d - 0.04, 'liso', OSCURO);
    caja(x - 0.04, x + w + 0.04, 2.05, 2.24, z, z + d, 'liso', 0x34466f);
    caja(x + 0.1, x + w - 0.1, 1.75, 2.05, z + 0.15, z + d - 0.15, 'liso', OSCURO);
    for (const c of ['frente', 'fondo']) {
      const s = c === 'frente' ? -1 : 1;
      const p = c === 'frente' ? z : z + d;
      const q = c === 'frente' ? z + 0.08 : z + d - 0.08;
      pano(c, x + 0.05, x + w - 0.05, 0.62, 0.82, p + s * 0.012, 'liso', AMARILLO);
      aviso(c, x + 0.2, x + w - 0.2, 0.64, 0.8, p + s * 0.02, 'PETROBRAS', {fondo: AMARILLO, tinta: VERDE});
      ventana(c, x + 0.25, x + w - 0.25, 1.25, 1.65, q, {vidrio: 0x26343a, marco: OSCURO, grosor: 0.04, saliente: 0.03});
      pano(c, x + 0.3, x + w - 0.3, 0.95, 1.15, q + s * 0.012, 'liso', 0xe4e4de);
    }
    // hoses and nozzles
    for (const hx of [x - 0.05, x + w]) {
      caja(hx, hx + 0.05, 0.45, 1.9, z + 0.12, z + 0.17, 'liso', 0x17191a);
      caja(hx, hx + 0.05, 0.45, 1.6, z + 0.4, z + 0.45, 'liso', 0x17191a);
      caja(hx, hx + 0.05, 0.42, 0.48, z + 0.12, z + 0.45, 'liso', 0x17191a);
    }
  };

  const vitrina = (x, z) => {
    caja(x, x + 1.12, 0.15, 1.5, z, z + 0.5, 'liso', 0xc9ccca);
    aviso('frente', x + 0.06, x + 1.06, 1.28, 1.46, z - 0.015, 'PETROBRAS', {fondo: 0xe6e8e4, tinta: VERDE});
    ventana('frente', x + 0.12, x + 1.0, 0.35, 1.24, z, {vidrio: 0x35584a, marco: 0xe0e2de, grosor: 0.05, saliente: 0.04, nx: 1, ny: 3});
    for (let r = 0; r < 3; r++) for (let k = 0; k < 5; k++) {
      const bx = x + 0.2 + k * 0.15, by = 0.42 + r * 0.28;
      pano('frente', bx, bx + 0.09, by, by + 0.17, z - 0.045, 'liso', (k + r) % 3 ? 0x2c7a4b : 0xc9a53a);
    }
  };

  for (let i = 0; i < 5; i++) {
    const z = 2.2 + i * 5.7;
    // kerbed island
    caja(0.25, 4.75, 0, 0.15, z - 0.65, z + 1.05, 'concreto', 0x8f8e88);
    pano('frente', 0.25, 4.75, 0.03, 0.13, z - 0.665, 'liso', AMARILLO);
    // column
    caja(1.62, 2.1, 0.15, yB, z, z + 0.45, 'liso', 0xc3c4c0);
    caja(1.56, 2.16, 0.15, 0.4, z - 0.06, z + 0.51, 'concreto', 0x85857f);
    caja(1.5, 2.22, 4.05, yB, z - 0.1, z + 0.55, 'liso', 0xcfd0cc);
    aviso('frente', 1.76, 1.96, 2.62, 2.9, z - 0.015, String(i + 1), {fondo: 0xc3c4c0, tinta: 0x222222});
    // safety notices
    pano('frente', 1.67, 2.05, 1.05, 1.75, z - 0.015, 'liso', 0xd98a35);
    pano('frente', 1.7, 2.02, 1.45, 1.7, z - 0.025, 'liso', ROJO);
    pano('frente', 1.7, 2.02, 1.1, 1.38, z - 0.025, 'liso', 0xe6dfc8);
    surtidor(3.05, z - 0.1);
    if (i < 3) vitrina(0.36, z - 0.35);
    // yellow bollards
    for (const bx of [0.27, 4.55]) {
      caja(bx, bx + 0.13, 0.15, 1.1, z - 0.55, z - 0.42, 'liso', 0xd8a326);
      caja(bx, bx + 0.13, 0.15, 1.1, z + 0.82, z + 0.95, 'liso', 0xd8a326);
    }
    // hanging product sign
    if (i < 4) {
      const h = z + 1.6;
      caja(2.5, 2.55, 3.75, yB, h + 0.04, h + 0.09, 'metal', 0x9a9d9b);
      caja(4.2, 4.25, 3.75, yB, h + 0.04, h + 0.09, 'metal', 0x9a9d9b);
      caja(2.3, 4.5, 3.15, 3.8, h, h + 0.14, 'liso', 0xe2e4e0);
      aviso('frente', 2.36, 3.55, 3.3, 3.65, h - 0.015, 'PETROBRAS', {fondo: 0xe2e4e0, tinta: AZUL});
      aviso('frente', 3.6, 4.5, 3.15, 3.8, h - 0.015, 'Corriente', {fondo: VERDE, tinta: 0xffffff});
      aviso('fondo', 2.36, 4.44, 3.25, 3.7, h + 0.155, 'PETROBRAS', {fondo: 0xe2e4e0, tinta: AZUL});
    }
  }
  // slanted green banner tied to the first column
  cuad([2.05, 3.45, 2.08], [3.65, 2.95, 1.7], [3.4, 3.25, 1.7], [2.05, 4.45, 2.08], 'liso', 0x1d7044);

  // ---------- REAR SHOP / SERVITECA ----------
  const z0 = 29.2, z1 = 34.28;
  caja(0.2, 4.8, 0, yB, z0, z1, 'liso', 0xd5d6d0);
  caja(0.17, 4.83, 0, 0.3, z0 - 0.03, z1 + 0.03, 'concreto', 0x7e7f7a);
  // shopfront
  ventana('frente', 0.35, 1.75, 0.4, 2.65, z0, {vidrio: VIDRIO, marco: 0xd8dad6, nx: 2, ny: 2});
  ventana('frente', 1.9, 3.1, 0.05, 2.65, z0 - 0.03, {vidrio: VIDRIO, marco: VERDE, nx: 2});
  ventana('frente', 3.25, 4.65, 0.4, 2.65, z0, {vidrio: VIDRIO, marco: 0xd8dad6, nx: 2, ny: 2});
  caja(0.2, 4.8, 2.85, 3.55, z0 - 0.18, z0, 'liso', VERDE);
  aviso('frente', 0.35, 2.4, 2.95, 3.45, z0 - 0.195, 'Serviteca', {fondo: VERDE, tinta: 0xffffff});
  aviso('frente', 2.5, 4.7, 2.9, 3.5, z0 - 0.195, 'auto spa', {fondo: 0x1c2320, tinta: 0xf0f0ea});
  ventana('frente', 0.5, 4.5, 3.75, 4.35, z0, {vidrio: VIDRIO, marco: 0xb7bab7, nx: 5});
  // right side
  ventana('der', 29.6, 31.4, 0.4, 2.65, 4.8, {vidrio: VIDRIO, marco: 0xd8dad6, nx: 2, ny: 2});
  ventana('der', 31.8, 33.8, 0.4, 2.65, 4.8, {vidrio: VIDRIO, marco: 0xd8dad6, nx: 2, ny: 2});
  caja(4.8, 4.93, 2.85, 3.55, z0, z1, 'liso', VERDE);
  aviso('der', 29.6, 33.8, 2.93, 3.47, 4.945, 'Serviteca Lubricantes', {fondo: VERDE, tinta: 0xffffff});
  // left side: plain wall with green band and high windows
  pano('izq', z0, z1, 2.85, 3.55, 0.185, 'liso', VERDE);
  ventana('izq', 30.0, 31.4, 1.5, 2.5, 0.2, {vidrio: VIDRIO, marco: 0xb7bab7, nx: 2});
  ventana('izq', 32.2, 33.6, 1.5, 2.5, 0.2, {vidrio: VIDRIO, marco: 0xb7bab7, nx: 2});
  // back: service door and vent window
  pano('fondo', 0.7, 1.6, 0.02, 2.15, z1 + 0.045, 'metal', 0x6f7673);
  ventana('fondo', 2.6, 4.0, 1.7, 2.4, z1, {vidrio: VIDRIO, marco: 0xb7bab7, nx: 3});
}
