export const medidas = { ancho: 9.0, fondo: 24.3, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe3e3df, LADR = 0x96604c, LADR2 = 0x87523f, REJA = 0xe9e9e6;
  const VID = 0x8fa3a3, MARCO = 0xe6e8e6, GRIS = 0xa9a7a0, NEGRO = 0x1f2022;

  // ---------- Front yard paving ----------
  caja(0.2, 8.98, 0, 0.08, 0.75, 7.2, 'liso', 0x8c5549);
  for (let i = 1; i < 6; i++) caja(0.25, 8.9, 0.08, 0.09, 0.8 + i, 0.84 + i, 'liso', 0xb09a8c);

  // ---------- Main volumes ----------
  caja(0.2, 8.98, 0, 2.5, 7.0, 14.35, 'liso', BLANCO);
  caja(0.2, 8.98, 2.5, 5.4, 6.15, 14.35, 'liso', BLANCO);
  // white band at first-floor slab level
  caja(0.2, 8.98, 2.5, 2.9, 5.97, 6.15, 'liso', BLANCO);
  caja(5.2, 8.98, 2.5, 2.9, 4.97, 6.0, 'liso', BLANCO);
  // brick upper facade and projecting bay
  caja(0.2, 5.2, 2.9, 5.4, 6.0, 6.15, 'ladrillo', LADR);
  caja(5.2, 8.82, 2.9, 5.4, 5.0, 6.15, 'ladrillo', LADR);
  caja(8.82, 8.98, 2.9, 5.4, 4.97, 6.15, 'liso', 0xd2d2cd);

  // ---------- Roof ----------
  caja(0.2, 8.98, 5.4, 5.5, 6.1, 14.35, 'concreto', GRIS);
  caja(0.2, 5.2, 5.38, 5.7, 5.8, 6.15, 'liso', BLANCO);
  caja(5.02, 8.98, 5.38, 5.7, 4.8, 6.15, 'liso', BLANCO);
  caja(0.2, 5.02, 5.7, 5.75, 5.77, 6.18, 'concreto', 0x8d8b86);
  caja(5.0, 8.98, 5.7, 5.75, 4.77, 6.18, 'concreto', 0x8d8b86);
  caja(0.2, 0.35, 5.5, 5.7, 6.15, 14.35, 'liso', BLANCO);
  caja(8.83, 8.98, 5.5, 5.7, 6.15, 14.35, 'liso', BLANCO);
  caja(0.35, 8.83, 5.5, 5.7, 14.2, 14.35, 'liso', BLANCO);
  // water tank
  caja(7.1, 8.5, 5.5, 5.85, 8.2, 9.6, 'concreto', GRIS);
  {
    const cx = 7.8, cz = 8.9, n = 12, b = [], t = [];
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 2 / n;
      b.push([cx + 0.56 * Math.cos(a), 5.85, cz + 0.56 * Math.sin(a)]);
      t.push([cx + 0.64 * Math.cos(a), 6.8, cz + 0.64 * Math.sin(a)]);
    }
    for (let i = 0; i < n; i++) {
      const k = (i + 1) % n;
      cuad(b[i], b[k], t[k], t[i], 'liso', 0xb9b2a0);
    }
    for (let i = 1; i < n - 2; i += 2) cuad(t[0], t[i], t[i + 1], t[i + 2], 'liso', 0xa8a190);
    caja(7.6, 8.0, 6.78, 6.88, 8.7, 9.1, 'liso', 0xa8a190);
  }

  // ---------- Upper floor windows ----------
  ventana('frente', 0.3, 1.8, 3.9, 5.32, 6.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(0.22, 1.95, 3.8, 3.9, 5.86, 6.02, 'liso', BLANCO);
  // diamond security lattice, left half of the first window
  {
    const x0 = 0.37, x1 = 1.02, y0 = 3.97, y1 = 5.25, w = 0.012, z = 5.96;
    const W = x1 - x0, H = y1 - y0, s = 1.3;
    for (let c = -0.75; c < H; c += 0.22) {
      const ta = Math.max(0, -c / s), tb = Math.min(W, (H - c) / s);
      if (tb - ta < 0.04) continue;
      const ya = y0 + c + s * ta, yb = y0 + c + s * tb;
      cuad([x0 + ta - w, ya, z], [x0 + ta + w, ya, z], [x0 + tb + w, yb, z], [x0 + tb - w, yb, z], 'liso', MARCO);
      cuad([x1 - ta - w, ya, z], [x1 - ta + w, ya, z], [x1 - tb + w, yb, z], [x1 - tb - w, yb, z], 'liso', MARCO);
    }
  }
  ventana('frente', 3.4, 4.8, 3.9, 5.32, 6.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(3.3, 4.95, 3.8, 3.9, 5.86, 6.02, 'liso', BLANCO);
  // corner window of the bay
  ventana('izq', 5.05, 5.9, 3.9, 5.36, 5.2, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  pano('izq', 5.1, 5.85, 4.93, 4.98, 5.14, 'liso', MARCO);
  ventana('frente', 5.23, 7.1, 3.9, 5.36, 5.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  pano('frente', 6.2, 7.05, 4.93, 4.98, 4.94, 'liso', MARCO);
  caja(5.13, 5.25, 3.85, 5.38, 4.93, 5.06, 'liso', MARCO);
  caja(5.08, 7.25, 3.8, 3.9, 4.86, 5.02, 'liso', BLANCO);
  caja(5.08, 5.22, 3.8, 3.9, 5.0, 6.02, 'liso', BLANCO);

  // ---------- Ground floor, recessed under the upper storey ----------
  caja(0.2, 5.6, 0.05, 2.5, 6.9, 7.02, 'ladrillo', LADR2);
  ventana('frente', 0.7, 2.9, 0.95, 2.3, 6.9, {vidrio: 0x4d5c60, marco: MARCO, nx: 3, ny: 1});
  caja(0.6, 3.0, 0.85, 0.95, 6.78, 6.92, 'liso', BLANCO);
  caja(3.5, 4.5, 0.08, 2.25, 6.84, 6.92, 'liso', 0x4a3026);
  ventana('frente', 4.55, 5.0, 0.2, 2.25, 6.9, {vidrio: 0x4d5c60, marco: MARCO});
  caja(5.15, 5.6, 0.05, 2.5, 5.1, 7.0, 'ladrillo', LADR2);
  // white panelled garage door
  caja(5.6, 8.98, 0.05, 2.5, 6.2, 7.02, 'liso', 0xdedfdd);
  rejilla(5.7, 8.8, 0.15, 2.4, 6, 9, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 6.16, 6.21, 'liso', 0xeeefed);
  }, {margenX: 0.03, margenY: 0.025});
  caja(5.75, 5.95, 2.6, 2.74, 4.84, 4.98, 'metal', 0x3a3a3a);

  // ---------- White front railing on the oblique lot line ----------
  const zf = x => 0.98 - 0.078 * x;
  const poste = (x, w, h) => caja(x, x + w, 0, h, zf(x) - 0.06, zf(x) + 0.08, 'liso', REJA);
  poste(0.2, 0.18, 2.1);
  poste(5.75, 0.12, 2.1);
  poste(6.75, 0.1, 2.1);
  poste(8.82, 0.14, 2.1);
  const riel = (a, b, y0, y1) => {
    const za = zf(a), zb = zf(b), d = 0.035;
    cuad([a, y0, za - d], [b, y0, zb - d], [b, y1, zb - d], [a, y1, za - d], 'liso', REJA);
    cuad([a, y0, za + d], [b, y0, zb + d], [b, y1, zb + d], [a, y1, za + d], 'liso', REJA);
    cuad([a, y1, za - d], [b, y1, zb - d], [b, y1, zb + d], [a, y1, za + d], 'liso', REJA);
  };
  riel(0.25, 8.9, 0.1, 0.2);
  riel(0.25, 8.9, 1.87, 1.97);
  const punta = (x, z) => {
    const w = 0.02;
    cuad([x - w, 2.18, z], [x + w, 2.18, z], [x + w, 2.32, z - 0.07], [x - w, 2.32, z - 0.07], 'liso', REJA);
    cuad([x - w, 2.32, z - 0.07], [x + w, 2.32, z - 0.07], [x + w, 2.37, z - 0.19], [x - w, 2.37, z - 0.19], 'liso', REJA);
  };
  for (let i = 0; i < 57; i++) {
    const x = 0.46 + i * 0.148;
    const z = zf(x);
    caja(x - 0.02, x + 0.02, 0.12, 2.2, z - 0.02, z + 0.02, 'liso', REJA);
    punta(x, z);
  }
  caja(6.6, 6.78, 0.95, 1.15, zf(6.7) - 0.06, zf(6.7) + 0.05, 'metal', 0xb8b8b4);

  // right side railing back to the house
  caja(8.86, 8.94, 0.08, 0.2, 0.35, 6.25, 'liso', REJA);
  caja(8.86, 8.94, 1.87, 1.97, 0.35, 6.25, 'liso', REJA);
  for (let i = 0; i < 33; i++) {
    const z = 0.5 + i * 0.17;
    caja(8.88, 8.92, 0.1, 2.3, z - 0.02, z + 0.02, 'liso', REJA);
  }
  // left side: low white wall with dark railing
  caja(0.2, 0.34, 0, 0.55, 0.95, 7.0, 'liso', BLANCO);
  caja(0.24, 0.29, 1.8, 1.85, 0.95, 7.0, 'metal', NEGRO);
  for (let i = 0; i < 33; i++) {
    const z = 1.15 + i * 0.175;
    caja(0.25, 0.28, 0.5, 2.1, z - 0.015, z + 0.015, 'metal', NEGRO);
  }

  // ---------- Rear facade, patio wing and back volume ----------
  ventana('fondo', 0.8, 2.4, 3.8, 5.0, 14.35, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 3.0, 4.4, 3.8, 5.0, 14.35, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 5.8, 7.8, 3.8, 5.0, 14.35, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 0.9, 3.8, 0.1, 2.2, 14.35, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  caja(5.0, 8.98, 0, 2.8, 14.3, 22.4, 'liso', 0xd9d8d2);
  caja(5.0, 8.98, 2.8, 2.95, 14.35, 22.4, 'concreto', GRIS);
  ventana('izq', 15.3, 17.3, 0.95, 2.2, 5.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 18.8, 20.8, 0.95, 2.2, 5.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  caja(0.32, 8.98, 0, 2.8, 22.4, 24.25, 'liso', 0xd9d8d2);
  caja(0.32, 8.98, 2.8, 2.95, 22.4, 24.25, 'concreto', GRIS);
  caja(1.0, 1.9, 0, 2.1, 22.34, 22.42, 'liso', 0x5a4032);
  ventana('frente', 2.5, 4.2, 1.0, 2.2, 22.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
}
