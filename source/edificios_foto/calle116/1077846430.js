export const medidas = { ancho: 10.1, fondo: 19.7, alto: 13.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8644a, BR2 = 0x96553f, MAR = 0x7f4a47, GATE = 0xa3946c, GATE2 = 0x6d6145;
  const GLASS = 0x5f8278, GLASS2 = 0x486860, FR = 0x46534e, CON = 0xa9a196, DARK = 0x2b2a27;
  const H = 13.0, R = 12.5;

  // ---------- Main body, with the light well on the left side ----------
  caja(0.03, 10.05, 0, R, 1.2, 8.8, 'liso', MAR);
  caja(2.53, 10.05, 0, R, 8.8, 12.3, 'liso', MAR);
  caja(0.03, 10.05, 0, R, 12.3, 19.5, 'liso', MAR);
  // brick skin on the left side and the back
  pano('izq', 1.2, 8.8, 0, R, 0.015, 'ladrillo', BR2);
  pano('izq', 12.3, 19.5, 0, R, 0.015, 'ladrillo', BR2);
  pano('fondo', 0.03, 10.05, 0, R, 19.515, 'ladrillo', BR2);

  // ---------- Roof ----------
  techo(0.05, 10.03, 1.2, 8.8, R + 0.02, 'concreto', 0x8b8881);
  techo(2.55, 10.03, 8.8, 12.3, R + 0.02, 'concreto', 0x8b8881);
  techo(0.05, 10.03, 12.3, 19.48, R + 0.02, 'concreto', 0x8b8881);
  caja(9.87, 10.05, R, H, 1.2, 19.5, 'liso', MAR);
  caja(0.03, 0.21, R, H, 1.2, 8.8, 'ladrillo', BR2);
  caja(0.03, 0.21, R, H, 12.3, 19.5, 'ladrillo', BR2);
  caja(0.21, 9.87, R, H, 19.32, 19.5, 'ladrillo', BR2);
  caja(0.21, 2.71, R, H, 8.62, 8.8, 'ladrillo', BR2);
  caja(0.21, 2.71, R, H, 12.3, 12.48, 'ladrillo', BR2);
  caja(2.53, 2.71, R, H, 8.8, 12.3, 'ladrillo', BR2);
  caja(4.6, 7.0, R, R + 0.4, 9.2, 11.8, 'metal', 0x8f979a);
  techo(4.7, 6.9, 9.3, 11.7, R + 0.42, 'vidrio', 0x7f9aa0);

  // ---------- Upper facade: brick frame overhanging the ground floor ----------
  const zf = 0.1, zg = 0.5;
  caja(0, 10.1, 3.0, 4.2, zf, 1.2, 'ladrillo', BR);
  caja(0, 1.0, 4.2, 12.1, zf, 1.2, 'ladrillo', BR);
  caja(4.2, 5.4, 4.2, 12.1, zf, 1.2, 'ladrillo', BR);
  caja(8.8, 10.1, 4.2, 12.1, zf, 1.2, 'ladrillo', BR);
  caja(0, 10.1, 12.1, H, zf, 1.2, 'ladrillo', BR);
  // stepped brick at the foot of the central pier
  caja(3.75, 4.2, 4.2, 4.6, zf, zg, 'ladrillo', BR);
  caja(3.3, 3.75, 4.2, 4.4, zf, zg, 'ladrillo', BR);
  caja(5.4, 5.85, 4.2, 4.6, zf, zg, 'ladrillo', BR);
  caja(5.85, 6.3, 4.2, 4.4, zf, zg, 'ladrillo', BR);
  // sill and soffit
  caja(0.02, 10.08, 2.96, 3.0, 0.12, 1.2, 'concreto', CON);

  // two tall glazed bays, three storeys each
  const bays = [[1.0, 4.2, 3], [5.4, 8.8, 3]];
  const floors = [[4.2, 6.85], [6.85, 9.5], [9.5, 12.1]];
  for (const [a, b, n] of bays) {
    caja(a, b, 4.2, 12.1, zg, 1.2, 'liso', 0x35473f);
    for (let f = 0; f < 3; f++) {
      const y0 = floors[f][0], y1 = floors[f][1];
      // low row of panes, main panes, spandrel glass at the slab
      ventana('frente', a, b, y0, y0 + 0.75, zg, {vidrio: f === 0 ? 0x8fa79e : GLASS2, marco: FR, grosor: 0.05, saliente: 0.05, nx: n, ny: 1});
      ventana('frente', a, b, y0 + 0.75, y1 - 0.4, zg, {vidrio: GLASS, marco: FR, grosor: 0.05, saliente: 0.05, nx: n, ny: 1});
      pano('frente', a, b, y1 - 0.4, y1, zg - 0.015, 'vidrio', GLASS2);
      caja(a, b, y1 - 0.06, y1, zg - 0.07, zg, 'metal', FR);
    }
  }

  // ---------- Recessed ground floor ----------
  const zp = 1.0;
  caja(0, 10.1, 0, 2.96, zp, 1.2, 'ladrillo', BR);
  caja(0, 0.5, 0, 2.96, zf, zp, 'ladrillo', BR);
  caja(9.5, 10.1, 0, 2.96, zf, zp, 'ladrillo', BR);
  // projecting boundary pier on the right
  caja(9.65, 10.1, 0, 4.7, -0.25, zf, 'ladrillo', BR);
  caja(9.62, 10.1, 4.7, 4.76, -0.28, zf, 'concreto', CON);

  // vertical-bar metal gates
  const gate = (a, b, y1, leaves) => {
    pano('frente', a, b, 0.03, y1, zp - 0.02, 'metal', GATE2);
    const n = Math.round((b - a) / 0.15);
    const s = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const c = a + s * (i + 0.5);
      caja(c - 0.045, c + 0.045, 0.05, y1, zp - 0.07, zp, 'metal', GATE);
    }
    for (const y of [0.03, 1.4, y1 - 0.09]) caja(a, b, y, y + 0.09, zp - 0.09, zp, 'metal', GATE);
    for (let i = 0; i <= leaves; i++) {
      const c = a + 0.05 + (b - a - 0.1) * i / leaves;
      caja(c - 0.05, c + 0.05, 0, y1, zp - 0.1, zp, 'metal', GATE);
    }
  };
  gate(0.55, 3.15, 2.85, 2);
  gate(6.35, 9.45, 2.85, 3);

  // round no-parking sign on the left gate
  const disc = (cx, cy, r, z, col) => {
    const p = [];
    for (let i = 0; i < 12; i++) {
      const t = Math.PI * 2 * i / 12;
      p.push([cx + r * Math.cos(t), cy + r * Math.sin(t), z]);
    }
    for (let i = 0; i < 12; i += 2) cuad([cx, cy, z], p[i], p[i + 1], p[(i + 2) % 12], 'liso', col);
  };
  caja(2.3, 2.6, 2.0, 2.3, 0.885, zp, 'liso', 0xe8e6e0);
  disc(2.45, 2.15, 0.26, 0.882, 0xb52a2a);
  disc(2.45, 2.15, 0.19, 0.876, 0xeeece6);
  aviso('frente', 2.35, 2.55, 2.03, 2.27, 0.87, 'P', {fondo: 0xeeece6, tinta: 0x222222});

  // louvred window above the planter
  pano('frente', 3.3, 4.6, 1.5, 2.8, zp - 0.015, 'liso', DARK);
  for (let i = 0; i < 9; i++) {
    const y = 1.53 + i * 0.14;
    caja(3.3, 4.6, y, y + 0.065, zp - 0.06, zp, 'metal', GATE);
  }
  for (const x of [3.3, 3.92, 4.54]) caja(x, x + 0.06, 1.5, 2.8, zp - 0.08, zp, 'metal', GATE);

  // raised entrance door with slats
  pano('frente', 5.25, 6.05, 1.08, 2.88, zp - 0.015, 'liso', DARK);
  for (let i = 0; i < 12; i++) {
    const y = 1.14 + i * 0.14;
    caja(5.25, 6.05, y, y + 0.05, zp - 0.05, zp, 'metal', GATE2);
  }
  for (const x of [5.2, 6.0]) caja(x, x + 0.07, 1.08, 2.9, zp - 0.08, zp, 'metal', GATE2);
  caja(5.2, 6.07, 2.84, 2.92, zp - 0.08, zp, 'metal', GATE2);
  // intercom / letter box
  caja(4.8, 5.02, 1.75, 2.05, zp - 0.1, zp, 'metal', 0x2e2e2e);

  // entrance steps
  const N = 6;
  for (let i = 0; i < N; i++) {
    caja(5.2, 6.08, 0, 0.18 * (i + 1), -1.0 + i * 0.27, zp, 'concreto', 0xb0a596);
  }
  // stepped brick side walls
  for (let i = 0; i < 4; i++) {
    const z0 = -1.0 + i * 0.5, h = 0.45 + i * 0.27;
    caja(4.98, 5.2, 0, h, z0, z0 + 0.5, 'ladrillo', BR);
    caja(6.08, 6.3, 0, h, z0, z0 + 0.5, 'ladrillo', BR);
    caja(4.96, 5.21, h, h + 0.05, z0, z0 + 0.5, 'concreto', CON);
    caja(6.07, 6.32, h, h + 0.05, z0, z0 + 0.5, 'concreto', CON);
  }
  // brick planter with hedge
  caja(3.2, 4.98, 0, 0.9, -0.5, zp, 'ladrillo', BR);
  caja(3.18, 4.98, 0.9, 0.96, -0.53, zp, 'concreto', CON);
  for (let i = 0; i < 6; i++) {
    const x = 3.3 + i * 0.27;
    caja(x, x + 0.27, 0.96, 1.2 + (i % 3) * 0.06, -0.35 + (i % 2) * 0.06, 0.7, 'liso', i % 2 ? 0x4f6b2c : 0x5e7a35);
  }

  // ---------- Light well and rear windows ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 1.0 : 4.95 + (f - 1) * 2.65;
    ventana('izq', 9.4, 11.7, y, y + 1.4, 2.53, {vidrio: GLASS, marco: FR, nx: 2, ny: 1});
    rejilla(0.8, 9.3, y, y + 1.5, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 19.515, {vidrio: GLASS, marco: FR, nx: 2, ny: 1});
    }, {margenX: 0.35, margenY: 0});
  }
}
