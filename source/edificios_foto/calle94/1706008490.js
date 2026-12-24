export const medidas = { ancho: 34.5, fondo: 17.8, alto: 22.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0x9c6751, L2 = 0x8a5745, LO = 0x7d4f3f, CO = 0x8d877d, MA = 0x2b2623;
  const V = 0x8fa3ad, VO = 0x3a454c, GR = 0x85827c;
  const F = 2.8;
  const sill = k => 4.7 + k * F;
  const head = k => 6.35 + k * F;
  const op = (nx, vidrio) => ({ vidrio: vidrio || V, marco: MA, nx: nx, ny: 1, grosor: 0.07, saliente: 0.06 });

  // ---------- ground floor (recessed) ----------
  caja(1.6, 23, 0, 3.1, 1.3, 17.3, 'ladrillo', LO);
  caja(23, 27.4, 0, 3.1, 6, 17.3, 'liso', 0x2a2827);
  caja(27.4, 28.9, 0, 3.1, 1.3, 17.3, 'ladrillo', L);
  // pillars
  caja(21.9, 23, 0, 3.1, 0.5, 1.3, 'ladrillo', L);
  caja(27.4, 28.9, 0, 3.1, 0.5, 1.3, 'ladrillo', L);
  caja(12.2, 13, 0, 3.1, 0.5, 1.3, 'ladrillo', L);
  caja(0.9, 1.6, 0, 3.1, 0.5, 1.6, 'ladrillo', L);
  caja(0.9, 1.6, 0, 3.1, 6.5, 7.3, 'ladrillo', L);
  caja(0.9, 1.6, 0, 3.1, 12.6, 13.4, 'ladrillo', L);
  // lobby glazing
  ventana('frente', 13.1, 17.2, 0.12, 2.85, 1.3, op(3, 0x4b555a));
  ventana('frente', 17.2, 19, 0.05, 2.85, 1.3, op(2, 0x3f484d));
  ventana('frente', 19, 21.8, 0.12, 2.85, 1.3, op(2, 0x4b555a));
  caja(17.95, 18.0, 0.9, 1.5, 1.14, 1.28, 'metal', 0xb8b8b4);
  caja(18.2, 18.25, 0.9, 1.5, 1.14, 1.28, 'metal', 0xb8b8b4);
  // garage: lintel and inner door
  caja(23, 27.4, 2.75, 3.1, 0.9, 1.2, 'metal', 0x3a3634);
  caja(23.1, 23.2, 0, 2.75, 1.2, 1.35, 'metal', MA);
  caja(27.2, 27.3, 0, 2.75, 1.2, 1.35, 'metal', MA);
  rejilla(23.2, 27.2, 0.1, 2.7, 4, 1, (a, b, c, d) => {
    pano('frente', a, b, c, d, 5.97, 'metal', 0x454341);
  }, { margenX: 0.05, margenY: 0.03 });
  // round metal plaque on the pillar
  for (let i = 0; i < 4; i++) {
    const t0 = -Math.PI / 2 + 0.15 + i * (Math.PI - 0.3) / 4;
    const t1 = -Math.PI / 2 + 0.15 + (i + 1) * (Math.PI - 0.3) / 4;
    const r = 0.27, cx = 22.45, cy = 2.5;
    cuad([cx - r * Math.cos(t0), cy + r * Math.sin(t0), 0.47],
         [cx + r * Math.cos(t0), cy + r * Math.sin(t0), 0.47],
         [cx + r * Math.cos(t1), cy + r * Math.sin(t1), 0.47],
         [cx - r * Math.cos(t1), cy + r * Math.sin(t1), 0.47], 'metal', 0xc4c8ca);
  }
  // barred window, left part of the ground floor
  ventana('frente', 6.2, 8, 1.2, 2.7, 1.3, op(2, VO));
  for (let i = 0; i < 9; i++) caja(6.3 + i * 0.2, 6.33 + i * 0.2, 1.2, 2.7, 1.16, 1.25, 'metal', MA);
  for (let i = 0; i < 2; i++) ventana('izq', 3 + i * 5.5, 5 + i * 5.5, 1.2, 2.6, 1.6, op(2, VO));

  // ---------- upper core ----------
  caja(0.6, 29, 3.1, 17.5, 0.3, 13.8, 'ladrillo', L);
  caja(1.6, 29, 3.1, 17.5, 13.8, 17.5, 'ladrillo', L);
  caja(0.6, 5.6, 3.1, 17.5, 0, 0.3, 'ladrillo', L);
  caja(25, 29, 3.1, 21.1, 0, 0.3, 'ladrillo', L);
  // sixth floor and roof volumes
  caja(0.6, 5.6, 17.5, 21.1, 1.6, 13.8, 'ladrillo', L);
  caja(0.6, 5.6, 20.35, 21.1, 0, 1.6, 'ladrillo', L);
  caja(5.6, 13.2, 17.5, 22.3, 0.3, 8, 'ladrillo', L);
  caja(5.6, 13.2, 17.5, 21.1, 8, 13.8, 'ladrillo', L);
  caja(1.6, 13.2, 17.5, 21.1, 13.8, 17.5, 'ladrillo', L);
  caja(13.2, 29, 17.5, 21.1, 0.3, 17.5, 'ladrillo', L);

  // concrete slab edge above the ground floor
  caja(5.6, 25, 2.98, 3.3, -0.07, 0.6, 'concreto', CO);
  caja(0.08, 5.6, 2.98, 3.3, -0.42, 2.9, 'concreto', CO);
  caja(25, 29.4, 2.98, 3.3, -0.42, 2.9, 'concreto', CO);
  caja(0.5, 0.9, 2.98, 3.3, 2.9, 13.7, 'concreto', CO);

  // ---------- main facade skin: real recesses around windows ----------
  for (let k = 0; k < 6; k++) {
    const y0 = k === 0 ? 3.3 : head(k - 1), s = sill(k), h = head(k);
    caja(5.6, 25, y0, s, 0, 0.3, 'ladrillo', L);
    if (k < 5) {
      caja(5.6, 6.2, s, h, 0, 0.3, 'ladrillo', L);
      caja(6.2, 7.9, s, s + 0.7, 0, 0.3, 'ladrillo', L);
      caja(7.9, 9.2, s, h, 0, 0.3, 'ladrillo', L);
      ventana('frente', 6.2, 7.9, s + 0.7, h, 0.27, op(3, 0x59666d));
      caja(6.1, 8.0, s + 0.5, s + 0.7, -0.025, 0.05, 'ladrillo', L2);
      // long strip: four units of two panes
      for (let u = 0; u < 4; u++) {
        const a = 9.2 + u * 3.1;
        const tono = (u + k) % 3 === 0 ? 0x64747d : ((u + k) % 3 === 1 ? V : 0x7b8c95);
        ventana('frente', a, a + 3.1, s, h - 0.1, 0.27, op(2, tono));
      }
      caja(9.2, 21.6, h - 0.1, h, 0.08, 0.3, 'concreto', CO);
      caja(9.1, 21.7, s - 0.24, s, -0.025, 0.05, 'ladrillo', L2);
    } else {
      caja(5.6, 13.2, s, 22.3, 0, 0.3, 'ladrillo', L);
      caja(13.2, 13.4, s, h, 0, 0.3, 'ladrillo', L);
      rejilla(13.4, 21.6, s, h, 4, 1, (a, b, c, d) => {
        ventana('frente', a, b, c, d, 0.27, op(3, VO));
      }, { margenX: 0, margenY: 0 });
      caja(13.3, 21.7, s - 0.24, s, -0.025, 0.05, 'ladrillo', L2);
      caja(13.2, 25, h, 21.1, 0, 0.3, 'ladrillo', L);
    }
    // narrow window column at the right
    caja(21.6, 22.7, s, h, 0, 0.3, 'ladrillo', L);
    caja(22.7, 23.6, s, s + 0.7, 0, 0.3, 'ladrillo', L);
    caja(23.6, 25, s, h, 0, 0.3, 'ladrillo', L);
    ventana('frente', 22.7, 23.6, s + 0.7, h, 0.27, op(2, 0x59666d));
    caja(22.6, 23.7, s + 0.5, s + 0.7, -0.025, 0.05, 'ladrillo', L2);
  }
  // high slit in the tall block
  ventana('frente', 9.1, 10.7, 21.3, 21.65, 0, op(3, 0x23282b));
  // round sticker on a third-floor pane, as a small panel
  pano('frente', 9.65, 10.25, sill(2) + 0.75, sill(2) + 1.2, 0.18, 'liso', 0x8fc4bb);
  // horizontal blinds in the first-floor strip
  for (let i = 0; i < 6; i++)
    pano('frente', 9.3, 12.2, sill(0) + 0.15 + i * 0.24, sill(0) + 0.24 + i * 0.24, 0.19, 'liso', 0xa7b3b5);

  // ---------- projecting corner bays ----------
  for (let k = 0; k < 6; k++) {
    const y0 = k === 0 ? 3.3 : head(k - 1), s = sill(k), h = head(k);
    // left bay band, wrapping the corner
    if (k < 5) {
      caja(0.03, 5.6, y0, s, -0.5, 2.9, 'ladrillo', L);
      ventana('frente', 0.65, 4.7, s, h - 0.1, 0, op(2, k % 2 ? 0xa3b1b8 : 0x82949d));
      ventana('frente', 4.7, 5.3, s, h - 0.1, 0, op(1, 0x4d5a61));
      ventana('izq', 0.05, 2.5, s, h - 0.1, 0.6, op(2));
      caja(0.45, 5.4, h - 0.1, h, -0.2, 0.05, 'concreto', CO);
    } else {
      // terrace parapet
      caja(0.03, 5.6, y0, 17.5, -0.5, 2.9, 'ladrillo', L);
      caja(0.03, 5.6, 17.5, s, -0.5, -0.2, 'ladrillo', L);
      caja(0.03, 0.33, 17.5, s, -0.2, 2.9, 'ladrillo', L);
      caja(0.33, 0.6, 17.5, s, 1.6, 2.9, 'ladrillo', L);
    }
    caja(0.01, 5.62, s - 0.24, s + 0.01, -0.525, -0.3, 'ladrillo', L2);
    caja(0.01, 0.2, s - 0.24, s + 0.01, -0.3, 2.92, 'ladrillo', L2);
    // right bay
    caja(25, 29.45, y0, s, -0.5, 2.9, 'ladrillo', L);
    caja(24.98, 29.47, s - 0.24, s + 0.01, -0.525, -0.3, 'ladrillo', L2);
    caja(29.28, 29.47, s - 0.24, s + 0.01, -0.3, 2.92, 'ladrillo', L2);
    ventana('frente', 25.25, 28.95, s, h - 0.1, 0, op(2, k % 2 ? 0xa9b6bc : 0x91a3ac));
    ventana('der', 0.05, 2.5, s, h - 0.1, 29, op(2));
    caja(25.2, 29.15, h - 0.1, h, -0.2, 0.05, 'concreto', CO);
  }
  caja(25, 29.45, head(5), 21.1, -0.4, 2.9, 'ladrillo', L);
  // left terrace: recessed glazing, railing, corner post
  ventana('frente', 1.5, 5.4, 17.6, 20.25, 1.6, op(3));
  baranda('frente', 0.1, 5.5, sill(5), -0.35, { alto: 0.35, color: MA, cada: 0.6 });
  baranda('izq', -0.3, 1.5, sill(5), 0.18, { alto: 0.35, color: MA, cada: 0.6 });
  caja(0.65, 0.85, 17.5, 20.35, 0.05, 0.25, 'metal', MA);

  // ---------- left side ----------
  for (let k = 0; k < 6; k++) {
    const y0 = k === 0 ? 3.3 : head(k - 1), s = sill(k), h = head(k);
    ventana('izq', 4.3, 5.3, s + 0.6, h, 0.6, op(2, 0x59666d));
    caja(0.05, 0.6, y0, s, 7, 12.8, 'ladrillo', L);
    caja(0.03, 0.2, s - 0.24, s + 0.01, 6.98, 12.82, 'ladrillo', L2);
    ventana('izq', 7.4, 12.4, s, h - 0.1, 0.6, op(4));
  }
  caja(0.05, 0.6, head(5), 21.1, 7, 12.8, 'ladrillo', L);

  // ---------- right side ----------
  for (let k = 0; k < 6; k++) {
    const s = sill(k), h = head(k);
    ventana('der', 5.4, 6.4, s + 0.5, h, 29, op(2, 0x59666d));
    caja(29, 29.06, s + 0.28, s + 0.5, 5.3, 6.5, 'ladrillo', L2);
    if (k < 4) {
      ventana('der', 9.4, 12.8, s, h, 29, op(3));
      caja(29, 29.06, s - 0.24, s, 9.3, 12.9, 'ladrillo', L2);
    }
    ventana('der', 15, 16.3, s + 0.3, h, 29, op(2, 0x59666d));
  }
  // projecting two-storey bay with arched glazing
  caja(29, 29.9, 15.9, 21.6, 8, 14.2, 'ladrillo', L);
  caja(29, 30.2, 14.75, 15.9, 7.8, 14.4, 'ladrillo', L);
  caja(30.18, 30.23, 15.66, 15.92, 7.78, 14.42, 'ladrillo', L2);
  const cz = 9.8, R = 1.3, ya = 19.4, xa = 29.94;
  pano('der', cz - R, cz + R, 15.95, ya, xa, 'vidrio', 0x596b76);
  const N = 12;
  for (let i = 0; i < N; i++) {
    const z0 = cz - R + 2 * R * i / N, z1 = cz - R + 2 * R * (i + 1) / N;
    const f = z => ya + 0.03 + Math.sqrt(Math.max(0, R * R - (z - cz) * (z - cz)));
    cuad([xa, ya, z0], [xa, ya, z1], [xa, f(z1), z1], [xa, f(z0), z0], 'vidrio', 0x596b76);
    cuad([xa + 0.03, f(z0) - 0.03, z0], [xa + 0.03, f(z1) - 0.03, z1],
         [xa + 0.03, f(z1) + 0.09, z1], [xa + 0.03, f(z0) + 0.09, z0], 'metal', MA);
  }
  for (let i = 0; i < 5; i++) {
    const z = cz - R + 2 * R * i / 4;
    const t = ya + Math.sqrt(Math.max(0, R * R - (z - cz) * (z - cz)));
    caja(29.88, 29.99, 15.9, t, z - 0.035, z + 0.035, 'metal', MA);
  }
  for (const y of [16.9, 18.15, 19.4]) caja(29.88, 29.99, y - 0.035, y + 0.035, cz - R, cz + R, 'metal', MA);
  ventana('der', 11.4, 13.9, 15.95, 17.6, 29.9, op(3));
  ventana('der', 11.4, 13.9, 18.6, 20.3, 29.9, op(3));

  // ---------- single-storey side podium with fenced terrace ----------
  caja(28.9, 34.3, 0, 4, 4.5, 17.6, 'ladrillo', L);
  caja(29.5, 34.33, 2.98, 3.2, 4.43, 4.6, 'concreto', CO);
  caja(29.5, 34.33, 3.78, 4.02, 4.46, 4.6, 'ladrillo', L2);
  pano('der', 6, 17.6, 0, 3.98, 34.33, 'concreto', 0xc6c3bb);
  pano('der', 11.6, 12.9, 0, 2.5, 34.35, 'metal', 0x8b9092);
  techo(29.5, 34.2, 4.7, 17.5, 4.03, 'concreto', GR);
  baranda('frente', 29.6, 34.2, 4, 4.65, { alto: 1.4, color: MA, cada: 0.2 });
  baranda('der', 4.65, 17.4, 4, 34.2, { alto: 1.4, color: MA, cada: 0.25 });

  // ---------- back ----------
  for (let k = 0; k < 6; k++) {
    const s = sill(k), h = head(k);
    ventana('fondo', 2.6, 6.4, s, h, 17.5, op(3));
    ventana('fondo', 8, 9.2, s + 0.6, h, 17.5, op(2, 0x59666d));
    ventana('fondo', 10.8, 15.8, s, h, 17.5, op(4));
    ventana('fondo', 17.4, 18.6, s + 0.6, h, 17.5, op(2, 0x59666d));
    ventana('fondo', 20.2, 27.4, s, h, 17.5, op(5));
    caja(2, 28, s - 0.22, s, 17.5, 17.55, 'ladrillo', L2);
  }

  // ---------- roof ----------
  techo(0.9, 5.6, 0.4, 13.5, 21.12, 'concreto', GR);
  techo(5.6, 13.2, 8, 17.2, 21.12, 'concreto', GR);
  techo(13.2, 28.7, 0.4, 17.2, 21.12, 'concreto', GR);
  techo(5.9, 12.9, 0.35, 7.7, 22.32, 'concreto', GR);
  // copings
  caja(5.58, 13.22, 22.2, 22.36, -0.03, 0.2, 'ladrillo', L2);
  caja(13.2, 25, 21, 21.2, -0.03, 0.2, 'ladrillo', L2);
  caja(25, 29.47, 21, 21.2, -0.43, -0.2, 'ladrillo', L2);
  caja(0.57, 5.6, 21, 21.2, -0.03, 0.2, 'ladrillo', L2);
  caja(28.8, 29.03, 21, 21.35, 2.9, 17.5, 'ladrillo', L2);
  caja(1.6, 28.8, 21, 21.35, 17.3, 17.52, 'ladrillo', L2);
  caja(0.58, 0.8, 21, 21.35, 0.2, 13.8, 'ladrillo', L2);
  // raised blocks, lift housing, chimney
  caja(22, 24.6, 21.1, 21.8, 0.02, 3, 'ladrillo', L);
  caja(21.95, 24.65, 21.8, 21.92, -0.03, 3.05, 'concreto', CO);
  caja(14.5, 19, 21.1, 22.9, 7.5, 12, 'ladrillo', L);
  techo(14.7, 18.8, 7.7, 11.8, 22.9, 'concreto', GR);
  caja(1.4, 2.2, 21.1, 22.5, 11.5, 12.3, 'ladrillo', L);
  caja(1.3, 2.3, 22.5, 22.65, 11.4, 12.4, 'concreto', 0x4a4644);
  // thin posts along the roof edge
  for (let i = 0; i < 7; i++)
    caja(13.9 + i * 1.25, 13.94 + i * 1.25, 21.1, 21.85, 0.1, 0.14, 'metal', 0x77797a);
  caja(12.6, 12.64, 22.3, 22.9, 0.1, 0.14, 'metal', 0x77797a);
}
