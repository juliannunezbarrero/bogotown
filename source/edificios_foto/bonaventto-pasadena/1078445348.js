export const medidas = { ancho: 9.1, fondo: 23.7, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xd58c98, ROSA2 = 0xc87c8a, REJA = 0x8f825c, REJA2 = 0xa3966e;
  const MARRON = 0x4a302a, CORNISA = 0x9b8078, BLANCO = 0xd9d6d0, VID = 0x3c4850;
  const GRIS = 0x99958c, TRAS = 0xcfc4bb;

  // ---------- Main volumes ----------
  const zF = 3.0, zG = 3.8, zB = 15.7, yL = 2.9, yT = 5.6;
  caja(0, 9.1, 0, yL, zG, zB, 'liso', ROSA2);               // ground floor, set back
  caja(0, 5.0, yL, yT, zF, zB, 'liso', ROSA);               // upper floor, left part
  caja(5.0, 8.75, yL, yT, zF + 1.0, zB, 'liso', ROSA);      // upper floor behind the balcony
  caja(8.75, 9.1, yL, yT, zF, zB, 'liso', ROSA);
  caja(0, 9.1, yL - 0.15, yL + 0.06, zF - 0.05, zG + 0.3, 'liso', ROSA2); // overhanging slab
  caja(0, 4.6, 0, 5.3, zB, 23.45, 'liso', TRAS);            // rear wing

  // Projecting side fins
  caja(8.8, 9.1, 0, yT, 2.65, zG + 0.1, 'liso', ROSA);
  caja(0, 0.22, 0, yT, 2.75, zG + 0.1, 'liso', ROSA);

  // ---------- Roof ----------
  caja(0, 9.1, yT, yT + 0.2, 2.5, zB, 'liso', CORNISA);
  caja(0, 9.1, yT + 0.2, yT + 0.27, 2.42, 2.75, 'metal', 0xb9aca4);
  caja(0.22, 8.8, yT - 0.1, yT, 2.72, zF + 0.02, 'liso', ROSA2);
  const y0 = yT + 0.2, yr = 6.3, zr = 9.1;
  inclinado(0, 9.1, y0, 2.7, yr, zr, 'concreto', GRIS);
  inclinado(0, 9.1, yr, zr, y0, zB, 'concreto', GRIS);
  cuad([0, y0, 2.7], [0, y0, zr], [0, y0, zB], [0, yr, zr], 'liso', ROSA2);
  cuad([9.1, y0, 2.7], [9.1, y0, zr], [9.1, y0, zB], [9.1, yr, zr], 'liso', ROSA2);
  caja(0, 9.1, yr - 0.05, yr + 0.05, zr - 0.15, zr + 0.15, 'concreto', 0x858178);
  caja(0, 4.6, 5.3, 5.45, zB, 23.6, 'concreto', GRIS);

  // Blue water tank
  const tx = 6.7, tz = 6.0;
  caja(tx - 0.6, tx + 0.6, y0, 6.4, tz - 0.6, tz + 0.6, 'concreto', 0xa9a39a);
  const N = 10;
  const ring = (r, y, i) => [tx + r * Math.cos(i * 2 * Math.PI / N), y, tz + r * Math.sin(i * 2 * Math.PI / N)];
  for (let i = 0; i < N; i++) {
    cuad(ring(0.5, 6.4, i), ring(0.5, 6.4, i + 1), ring(0.6, 7.25, i + 1), ring(0.6, 7.25, i), 'liso', 0x2460b0);
    cuad(ring(0.6, 7.25, i), ring(0.6, 7.25, i + 1), ring(0.2, 7.5, i + 1), ring(0.2, 7.5, i), 'liso', 0x2f72c4);
  }
  caja(tx - 0.2, tx + 0.2, 7.4, 7.58, tz - 0.2, tz + 0.2, 'liso', 0x1e4f94);

  // ---------- Upper floor facade ----------
  ventana('frente', 0.85, 4.2, 3.85, 5.3, zF, {vidrio: 0x7d8790, marco: BLANCO, nx: 4, ny: 1, grosor: 0.06});
  caja(0.75, 4.3, 3.75, 3.85, zF - 0.1, zF + 0.02, 'liso', ROSA2);
  // Curtains seen as pale panes behind the glass line
  // Recessed balcony: door on the left, wide window with brown frames
  const zR = zF + 1.0;
  ventana('frente', 5.08, 5.78, yL + 0.08, 5.35, zR, {vidrio: 0x2f302f, marco: MARRON, nx: 1, ny: 2, grosor: 0.09});
  ventana('frente', 5.88, 8.65, 3.75, 5.35, zR, {vidrio: VID, marco: MARRON, nx: 4, ny: 1, grosor: 0.09});
  caja(5.0, 8.75, 5.38, yT, zF, zR + 0.02, 'liso', ROSA);
  // Balcony slab, low pink parapet and railing
  caja(4.95, 8.8, yL - 0.1, yL + 0.08, 2.55, zR + 0.02, 'liso', ROSA2);
  caja(4.95, 8.8, yL + 0.08, 3.6, 2.6, 2.72, 'liso', ROSA);
  caja(4.95, 5.05, yL + 0.08, 3.6, 2.72, zF + 0.02, 'liso', ROSA);
  baranda('frente', 5.0, 8.78, yL + 0.08, 2.57, {alto: 0.82, color: 0x7b4a4a, cada: 0.17});

  // ---------- Ground floor behind the fence ----------
  ventana('frente', 0.7, 3.2, 0.95, 2.4, zG, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
  caja(0.6, 3.3, 0.85, 0.95, zG - 0.1, zG + 0.02, 'liso', ROSA2);
  caja(3.75, 4.75, 0, 2.35, zG - 0.06, zG + 0.02, 'liso', MARRON);
  caja(3.85, 4.65, 0.05, 2.25, zG - 0.09, zG, 'liso', 0x6b4632);
  ventana('frente', 5.2, 8.5, 1.1, 2.45, zG, {vidrio: 0x30383c, marco: MARRON, nx: 5, ny: 2});
  caja(5.2, 8.5, 0, 1.1, zG - 0.07, zG + 0.02, 'metal', 0x6b5140);
  for (let i = 1; i < 5; i++) {
    const x = 5.2 + i * 0.66;
    caja(x - 0.03, x + 0.03, 0, 1.1, zG - 0.1, zG, 'metal', MARRON);
  }
  // Front yard floor, joined to the house
  caja(0, 9.1, 0, 0.06, 0.14, zG + 0.05, 'concreto', 0xa7776a);

  // ---------- Golden metal front fence ----------
  const f0 = 0.2, f1 = 0.26, h1 = 1.05, h2 = 2.7;
  caja(0, 0.25, 0, 0.75, 0.12, 0.45, 'liso', ROSA);
  caja(8.85, 9.1, 0, 0.75, 0.12, 0.45, 'liso', ROSA);
  caja(0.05, 9.05, 0.1, h1, f0, f1, 'metal', REJA);
  caja(0.05, 9.05, h1 - 0.03, h1 + 0.05, f0 - 0.03, f1 + 0.03, 'metal', REJA2);
  caja(0.05, 9.05, 0.06, 0.15, f0 - 0.03, f1 + 0.03, 'metal', REJA2);
  caja(0.05, 9.05, h2, h2 + 0.1, f0 - 0.03, f1 + 0.03, 'metal', REJA);
  caja(0.05, 9.05, 2.38, 2.43, f0, f1, 'metal', REJA);

  const posts = [0.05, 1.5, 2.9, 3.95, 5.6, 7.3, 8.97];
  for (const x of posts) caja(x, x + 0.08, 0, h2 + 0.1, f0 - 0.04, f1 + 0.04, 'metal', REJA2);
  for (let i = 0; i < 59; i++) {
    const x = 0.2 + i * 0.15;
    caja(x - 0.02, x + 0.02, h1, h2, f0 + 0.01, f1 - 0.01, 'metal', REJA2);
  }

  // Embossed ovals on the lower panels
  const oval = (cx, cy, rx, ry, z, c) => {
    const p = k => [cx + rx * Math.cos((k + 0.5) * Math.PI / 4), cy + ry * Math.sin((k + 0.5) * Math.PI / 4), z];
    cuad(p(0), p(1), p(2), p(3), 'metal', c);
    cuad(p(0), p(3), p(4), p(7), 'metal', c);
    cuad(p(4), p(5), p(6), p(7), 'metal', c);
  };
  for (let s = 0; s < posts.length - 1; s++) {
    const a = posts[s] + 0.08, b = posts[s + 1];
    const n = Math.max(2, Math.round((b - a) / 0.5)), w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const c = a + (i + 0.5) * w;
      caja(c - w * 0.42, c + w * 0.42, 0.22, 0.94, f0 - 0.015, f0 + 0.01, 'metal', REJA2);
      for (const cy of [0.41, 0.75]) {
        oval(c, cy, w * 0.33, 0.13, f0 - 0.02, 0x746947);
        oval(c, cy, w * 0.23, 0.08, f0 - 0.025, REJA2);
      }
    }
  }

  // Pedestrian gate: heavier frame and lock plate
  caja(2.98, 3.95, 2.1, 2.2, f0 - 0.04, f1 + 0.04, 'metal', REJA2);
  caja(3.05, 3.11, 0.1, 2.1, f0 - 0.04, f1 + 0.03, 'metal', REJA);
  caja(3.82, 3.88, 0.1, 2.1, f0 - 0.04, f1 + 0.03, 'metal', REJA);
  caja(3.66, 3.84, 1.1, 1.32, f0 - 0.04, f1 + 0.03, 'metal', 0x5d543a);

  // Side returns of the fence back to the house
  for (const x of [0.05, 8.99]) {
    caja(x, x + 0.06, 0.06, h1, f1, 2.8, 'metal', REJA);
    caja(x, x + 0.06, h2, h2 + 0.1, f1, 2.8, 'metal', REJA);
    for (let i = 1; i < 16; i++) {
      const z = f1 + i * 0.158;
      caja(x + 0.01, x + 0.05, h1, h2, z - 0.02, z + 0.02, 'metal', REJA2);
    }
  }
  // Open grille over the front yard
  for (let i = 1; i < 18; i++) {
    const x = 0.05 + i * 0.5;
    caja(x - 0.02, x + 0.02, h2 + 0.03, h2 + 0.08, f0, zF + 0.05, 'metal', REJA);
  }
  caja(0.05, 9.05, h2 + 0.02, h2 + 0.08, 1.5, 1.56, 'metal', REJA);

  // ---------- Back and patio facades ----------
  ventana('fondo', 5.2, 8.4, 3.8, 5.1, zB, {vidrio: VID, marco: BLANCO, nx: 4, ny: 1});
  ventana('fondo', 5.2, 7.2, 0.1, 2.3, zB, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 7.6, 8.5, 1.1, 2.3, zB, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  for (const y of [1.0, 3.75]) {
    ventana('fondo', 1.1, 3.5, y, y + 1.2, 23.45, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
    ventana('der', 16.8, 18.6, y, y + 1.2, 4.6, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('der', 20.2, 22.0, y, y + 1.2, 4.6, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  }
}
