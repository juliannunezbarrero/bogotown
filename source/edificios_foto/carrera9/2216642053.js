export const medidas = { ancho: 15.3, fondo: 10.0, alto: 6.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc8202f, NEGRO = 0x24272b, BLANCO = 0xe9e9e6, GRIS = 0xa3a6a6;
  const VID = 0x46535c, MARCO = 0xc9cccc, OSC = 0x33383c;

  function cilindro(cx, cz, r, y0, y1, n, mat, col){
    for (let i = 0; i < n; i++){
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
    }
  }
  // Vertical disc facing the street
  function disco(cx, cy, r, z, n, col){
    for (let i = 0; i < n; i += 2){
      const p = k => {
        const a = k / n * Math.PI * 2;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
      };
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  }
  function estrella(cx, cy, r, z, col){
    const ri = r * 0.4;
    for (let i = 0; i < 5; i++){
      const a = Math.PI / 2 + i * Math.PI * 2 / 5, d = Math.PI / 5;
      cuad([cx, cy, z],
        [cx + ri * Math.cos(a - d), cy + ri * Math.sin(a - d), z],
        [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
        [cx + ri * Math.cos(a + d), cy + ri * Math.sin(a + d), z], 'liso', col);
    }
  }

  // ---------- FORECOURT CANOPY ----------
  const CX = 10.4, Z0 = 0.1, Z1 = 9.9, YB = 4.5, YT = 5.6;
  caja(0.1, CX - 0.1, YB, 5.42, Z0 + 0.1, Z1 - 0.1, 'metal', 0xb9bcbc);
  // front fascia: red with black coping
  caja(0, CX, YB, 5.36, Z0, Z0 + 0.12, 'liso', ROJO);
  caja(0, CX, 5.36, YT, Z0 - 0.04, Z0 + 0.14, 'liso', NEGRO);
  pano('frente', 0, 0.14, YB, 5.36, Z0 - 0.015, 'liso', NEGRO);
  pano('frente', CX - 0.14, CX, YB, 5.36, Z0 - 0.015, 'liso', NEGRO);
  // side fascias: black with lower red stripe
  caja(0, 0.12, YB, 4.88, Z0 + 0.12, Z1, 'liso', ROJO);
  caja(0, 0.12, 4.88, YT, Z0 + 0.12, Z1, 'liso', NEGRO);
  caja(CX - 0.12, CX, YB, 4.88, Z0 + 0.12, Z1, 'liso', ROJO);
  caja(CX - 0.12, CX, 4.88, YT, Z0 + 0.12, Z1, 'liso', NEGRO);
  // back fascia
  caja(0.12, CX - 0.12, YB, 5.36, Z1 - 0.12, Z1, 'liso', ROJO);
  caja(0.12, CX - 0.12, 5.36, YT, Z1 - 0.12, Z1, 'liso', NEGRO);
  aviso('frente', 0.4, 3.4, 4.6, 5.28, Z0 - 0.02, 'TEXACO', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 7.5, 8.2, 4.5, 4.62, Z0 - 0.025, 'ALT. MAX 4.5 M', {fondo: 0xf2f2f2, tinta: 0x222222});
  // soffit, panel joints and lamps
  cuad([0, YB - 0.01, Z0], [CX, YB - 0.01, Z0], [CX, YB - 0.01, Z1], [0, YB - 0.01, Z1], 'liso', 0xdcdcd6);
  for (let i = 1; i < 26; i++){
    const x = i * 0.4;
    cuad([x, YB - 0.02, Z0 + 0.1], [x + 0.03, YB - 0.02, Z0 + 0.1],
         [x + 0.03, YB - 0.02, Z1 - 0.1], [x, YB - 0.02, Z1 - 0.1], 'liso', 0xb4b5b0);
  }
  for (const x of [1.2, 4.6, 6.0, 9.4]) for (const z of [1.8, 5.0, 8.2]){
    cuad([x - 0.28, YB - 0.03, z - 0.28], [x + 0.28, YB - 0.03, z - 0.28],
         [x + 0.28, YB - 0.03, z + 0.28], [x - 0.28, YB - 0.03, z + 0.28], 'liso', 0xfafaf2);
  }

  // ---------- ISLANDS, COLUMNS AND PUMPS ----------
  let num = 1;
  for (const c of [2.9, 7.9]){
    caja(c - 0.6, c + 0.6, 0, 0.16, 1.0, 9.0, 'concreto', 0x9b9c98);
    for (const z of [3.4, 6.5]){
      cilindro(c, z, 0.23, 0.1, YB, 12, 'metal', GRIS);
      // number roundels at both sides of the column
      caja(c - 0.62, c + 0.62, 3.2, 3.58, z - 0.06, z + 0.06, 'liso', 0x3a2b2b);
      for (const s of [-1, 1]){
        disco(c + s * 0.43, 3.39, 0.17, z - 0.075, 12, ROJO);
        aviso('frente', c + s * 0.43 - 0.08, c + s * 0.43 + 0.08, 3.29, 3.49, z - 0.09,
          String(num), {fondo: ROJO, tinta: 0xffffff});
        num++;
      }
    }
    for (const z of [2.1, 4.95, 7.9]){
      const a = z - 0.4, b = z + 0.4;
      caja(c - 0.42, c + 0.42, 0.1, 0.85, a, b, 'liso', ROJO);
      caja(c - 0.42, c + 0.42, 0.85, 1.95, a, b, 'liso', 0xd5d7d6);
      pano('frente', c - 0.32, c + 0.32, 1.3, 1.8, a - 0.015, 'liso', OSC);
      pano('fondo', c - 0.32, c + 0.32, 1.3, 1.8, b + 0.015, 'liso', OSC);
      for (const s of [-1, 1]){
        const cara = s < 0 ? 'izq' : 'der';
        pano(cara, a + 0.08, b - 0.08, 1.35, 1.82, c + s * 0.435, 'liso', OSC);
        for (let k = 0; k < 3; k++){
          const h = a + 0.12 + k * 0.22;
          const x0 = s < 0 ? c - 0.52 : c + 0.42;
          caja(x0, x0 + 0.1, 0.6, 1.25, h, h + 0.1, 'liso', NEGRO);
        }
      }
      // illuminated header with the red sweep
      caja(c - 0.34, c - 0.24, 1.95, 2.4, z - 0.06, z + 0.06, 'metal', GRIS);
      caja(c + 0.24, c + 0.34, 1.95, 2.4, z - 0.06, z + 0.06, 'metal', GRIS);
      const y0 = 2.35, y1 = 3.05, l = c - 0.9, r = c + 0.9;
      caja(l, r, y0, y1, z - 0.28, z + 0.28, 'liso', 0xf0f0ee);
      cuad([l, y0, z - 0.28], [r, y0, z - 0.28], [r, y0, z + 0.28], [l, y0, z + 0.28], 'liso', 0xd0d0cc);
      for (const q of [z - 0.295, z + 0.295]){
        for (let k = 0; k < 5; k++){
          const t0 = k / 5, t1 = (k + 1) / 5;
          const f = t => l + 0.12 + 0.75 * (1 - t) * (1 - t);
          cuad([f(t0), y0 + 0.7 * t0, q], [r, y0 + 0.7 * t0, q],
               [r, y0 + 0.7 * t1, q], [f(t1), y0 + 0.7 * t1, q], 'liso', ROJO);
        }
      }
      disco(c + 0.12, 2.72, 0.17, z - 0.305, 12, 0xffffff);
      estrella(c + 0.12, 2.72, 0.16, z - 0.315, ROJO);
      aviso('frente', c + 0.34, c + 0.86, 2.6, 2.84, z - 0.31, 'TEXACO', {fondo: ROJO, tinta: 0xffffff});
    }
    // grey cylindrical bin and bollards at the island head
    cilindro(c + 0.1, 1.3, 0.2, 0.1, 1.15, 10, 'metal', 0xa9adac);
    caja(c - 0.13, c + 0.33, 1.15, 1.32, 1.07, 1.53, 'liso', 0x2e6b50);
    disco(c + 0.1, 0.72, 0.13, 1.085, 10, 0xf2f2f2);
    for (const s of [-0.85, 0.85]){
      cilindro(c + s, 1.2, 0.06, 0, 1.0, 8, 'liso', 0xf0f0ee);
      cilindro(c + s, 1.2, 0.065, 0.72, 0.86, 8, 'liso', ROJO);
    }
  }

  // ---------- TWO-STOREY SHOP ----------
  const A = 11.2, B = 15.3, F = 0.3, G = 10.0, H = 6.6;
  caja(A, B, 0, 6.25, F, G, 'liso', BLANCO);
  caja(A, B, 6.25, H, F, F + 0.18, 'liso', BLANCO);
  caja(A, B, 6.25, H, G - 0.18, G, 'liso', BLANCO);
  caja(A, A + 0.18, 6.25, H, F + 0.18, G - 0.18, 'liso', BLANCO);
  caja(B - 0.18, B, 6.25, H, F + 0.18, G - 0.18, 'liso', BLANCO);
  techo(A + 0.18, B - 0.18, F + 0.18, G - 0.18, 6.27, 'concreto', 0x9a9b97);
  // thin metal coping on the visible edges
  caja(A, B, 6.52, H, F - 0.04, F, 'metal', 0xb8bbbb);
  caja(A - 0.04, A, 6.52, H, F - 0.04, G, 'metal', 0xb8bbbb);
  // rooftop unit
  caja(12.6, 13.6, 6.25, 6.58, 6.6, 7.6, 'metal', 0xb0b3b3);

  // Steel tie beams joining the canopy to the shop wall, placed between the windows
  for (const z of [3.5, 6.78, 9.6]){
    caja(CX - 0.02, A + 0.02, 4.95, 5.13, z - 0.07, z + 0.07, 'metal', NEGRO);
    cuad([CX - 0.02, 4.95, z - 0.07], [A + 0.02, 4.95, z - 0.07],
         [A + 0.02, 4.95, z + 0.07], [CX - 0.02, 4.95, z + 0.07], 'metal', NEGRO);
  }

  // Double-height glazed front with the Texaco emblem
  const gx0 = 11.55, gx1 = 15.0, gy0 = 0.3, gy1 = 5.55;
  pano('frente', gx0, gx1, gy0, gy1, F - 0.015, 'vidrio', VID);
  const ex = 13.35, ey = 3.2;
  disco(ex, ey, 1.38, F - 0.03, 32, 0xc65a50);
  estrella(ex, ey, 1.36, F - 0.045, 0xd9dcda);
  pano('frente', ex - 0.32, ex + 0.32, ey + 0.13, ey + 0.32, F - 0.06, 'liso', 0xc65a50);
  pano('frente', ex - 0.1, ex + 0.1, ey - 0.4, ey + 0.13, F - 0.06, 'liso', 0xc65a50);
  aviso('frente', 11.95, 14.85, 0.72, 1.32, F - 0.035, 'TEXACO', {fondo: 0x3b464e, tinta: 0xe4e6e5});
  for (let i = 0; i <= 4; i++){
    const x = gx0 + (gx1 - gx0) * i / 4;
    const w = (i === 0 || i === 4) ? 0.04 : 0.022;
    caja(x - w, x + w, gy0, gy1, F - 0.09, F, 'metal', 0x9da3a5);
  }
  for (const y of [gy0, 1.42, 2.5, 3.58, 4.66, gy1]){
    caja(gx0, gx1, y - 0.025, y + 0.025, F - 0.085, F, 'metal', 0x9da3a5);
  }

  // Forecourt side: large upper windows, shopfront and entrance
  const w = {vidrio: VID, marco: MARCO};
  ventana('izq', 0.65, 3.25, 3.5, 5.5, A, {...w, nx: 3, ny: 2});
  ventana('izq', 3.75, 6.25, 3.5, 5.5, A, {...w, nx: 3, ny: 2});
  ventana('izq', 7.3, 9.1, 4.5, 5.4, A, {...w, nx: 3, ny: 1});
  ventana('izq', 0.65, 1.95, 0.3, 2.65, A, {...w, nx: 2, ny: 3});
  ventana('izq', 2.1, 3.45, 0.05, 2.65, A, {...w, nx: 2, ny: 1});
  caja(A - 0.1, A - 0.05, 0.95, 1.35, 2.68, 2.72, 'metal', 0xdddddd);
  caja(A - 0.1, A - 0.05, 0.95, 1.35, 2.83, 2.87, 'metal', 0xdddddd);
  ventana('izq', 3.8, 6.3, 0.35, 2.65, A, {...w, nx: 3, ny: 3});
  // white service door
  caja(A - 0.04, A, 0, 2.2, 6.75, 7.65, 'liso', 0xd6d8d7);
  pano('izq', 6.82, 7.58, 0.05, 2.13, A - 0.05, 'liso', 0xf1f1ef);
  caja(A - 0.09, A - 0.04, 1.0, 1.08, 7.4, 7.52, 'metal', 0x777777);
  ventana('izq', 8.0, 9.4, 1.1, 2.4, A, {...w, nx: 2, ny: 2});
  // grey plinth, interrupted at the doors
  for (const [a, b] of [[0.3, 2.05], [3.5, 6.7], [7.7, 10.0]]){
    caja(A - 0.025, A, 0, 0.22, a, b, 'liso', 0x9fa2a1);
  }

  // Sloped translucent awning with metal ribs
  const wx = 10.58, ya = 2.86, yb = 3.16;
  cuad([wx, ya, 0.45], [A, yb, 0.45], [A, yb, 9.5], [wx, ya, 9.5], 'liso', 0xbfc6c7);
  caja(wx, wx + 0.05, ya - 0.05, ya + 0.02, 0.45, 9.5, 'metal', 0xe2e4e3);
  caja(A - 0.05, A, yb - 0.04, yb + 0.03, 0.45, 9.5, 'metal', 0xe2e4e3);
  for (let i = 0; i <= 12; i++){
    const z = 0.47 + i * 0.75;
    cuad([wx, ya - 0.06, z], [A, ya - 0.06, z], [A, yb + 0.02, z], [wx, ya + 0.02, z], 'metal', 0xd8dbda);
  }

  // Rear windows; the right side remains a blank party wall
  rejilla(A + 0.35, B - 0.35, 3.7, 5.2, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.2, a1 - 0.2, y0, y1, G - 0.0, {...w, nx: 2, ny: 1, saliente: 0});
  });
}
