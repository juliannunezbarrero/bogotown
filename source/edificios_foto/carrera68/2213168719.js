export const medidas = { ancho: 9.9, fondo: 24.8, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.9, D = 17.5, F = 24.8;
  const MURO = 0xc9c8c2, MURO2 = 0xb4b3ad, LAD = 0xa8755a, CONC = 0x99948a;
  const BLANCO = 0xe4e6e6, MARCO = 0xd5d9db, OSC = 0x24282c;

  // ---------- main volumes ----------
  caja(0.06, W - 0.06, 0, 3.6, 1.6, D, 'ladrillo', LAD);
  caja(0.06, W - 0.06, 3.6, 12.6, 0.15, D, 'ladrillo', LAD);
  // low rear volume
  caja(0.06, W - 0.06, 0, 3.4, D, F, 'ladrillo', LAD);
  techo(0.06, W - 0.06, D, F, 3.42, 'concreto', 0x8b8982);
  caja(0.06, 0.24, 3.4, 3.8, D, F, 'ladrillo', LAD);
  caja(W - 0.24, W - 0.06, 3.4, 3.8, D, F, 'ladrillo', LAD);
  caja(0.24, W - 0.24, 3.4, 3.8, F - 0.18, F, 'ladrillo', LAD);

  // ---------- roof and parapets ----------
  techo(0.2, W - 0.2, 0.2, D - 0.1, 12.62, 'concreto', 0x85837d);
  caja(0.06, 0.24, 12.6, 13.1, 0.15, D, 'ladrillo', LAD);
  caja(W - 0.24, W - 0.06, 12.6, 13.1, 0.15, D, 'ladrillo', LAD);
  caja(0.24, W - 0.24, 12.6, 13.1, D - 0.18, D, 'ladrillo', LAD);
  caja(0.02, 0.27, 13.1, 13.17, 0.15, D, 'concreto', CONC);
  caja(W - 0.27, W - 0.02, 13.1, 13.17, 0.15, D, 'concreto', CONC);
  caja(0.27, W - 0.27, 13.1, 13.17, D - 0.2, D, 'concreto', CONC);

  // ---------- main facade: painted bands with recessed ribbon windows ----------
  const pisos = [[4.4, 6.75], [7.8, 9.4], [10.45, 12.0]];
  const bandas = [[3.6, 4.4], [6.75, 7.8], [9.4, 10.45], [12.0, 13.2]];
  for (const b of bandas) caja(0, W, b[0], b[1], 0, 0.2, 'concreto', MURO);
  for (const p of pisos) {
    caja(0, 0.2, p[0], p[1], 0, 0.2, 'concreto', MURO);
    caja(W - 0.2, W, p[0], p[1], 0, 0.2, 'concreto', MURO);
    caja(0.15, W - 0.15, p[0] - 0.07, p[0], -0.05, 0.05, 'concreto', MURO2);
  }
  caja(0, W, 13.2, 13.26, -0.03, 0.24, 'concreto', 0x8f8d87);
  // construction joints in the spandrels
  for (const y of [7.12, 9.78, 12.5]) pano('frente', 0.02, W - 0.02, y, y + 0.025, -0.006, 'liso', 0x9d9b95);

  const n = 7, x0 = 0.2, cw = (W - 0.4) / n;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * cw, b = a + cw;
    // 2nd storey: large dark panes, two equal rows
    ventana('frente', a, b, 4.4, 5.55, 0.15, {vidrio: i % 3 === 1 ? 0x344b60 : 0x2c4154, marco: MARCO, grosor: 0.05});
    ventana('frente', a, b, 5.55, 6.75, 0.15, {vidrio: i % 3 === 2 ? 0x3a5268 : 0x30475b, marco: MARCO, grosor: 0.05});
    // 3rd storey: central bays with blinds
    const ciego = i >= 2 && i <= 4;
    ventana('frente', a, b, 7.8, 8.48, 0.15, {vidrio: ciego ? 0x4c6478 : 0x6b8ca6, marco: MARCO, grosor: 0.05});
    ventana('frente', a, b, 8.48, 9.4, 0.15, {vidrio: ciego ? 0x526c81 : 0x7396b1, marco: MARCO, grosor: 0.05});
    // 4th storey: light blue reflections
    ventana('frente', a, b, 10.45, 11.2, 0.15, {vidrio: 0x7ba4c4, marco: MARCO, grosor: 0.05});
    ventana('frente', a, b, 11.2, 12.0, 0.15, {vidrio: 0x86aecb, marco: MARCO, grosor: 0.05});
  }

  // ---------- ground floor: recessed front behind white grilles ----------
  caja(0, 0.3, 0, 3.6, 0, 1.62, 'concreto', MURO);
  caja(W - 0.3, W, 0, 3.6, 0, 1.62, 'concreto', MURO);
  caja(0.3, W - 0.3, 0, 0.08, 0, 1.62, 'concreto', 0x8d8b86);
  caja(0.3, W - 0.3, 3.5, 3.6, 0.02, 1.62, 'liso', 0xd8d8d4);
  caja(0.3, W - 0.3, 3.2, 3.5, 0.12, 0.3, 'liso', BLANCO);
  pano('frente', 0.3, W - 0.3, 0.08, 3.5, 1.585, 'liso', 0xd9dad7);
  caja(2.55, 2.85, 0.08, 3.5, 1.2, 1.62, 'liso', BLANCO);
  caja(6.65, 6.9, 0.08, 3.5, 1.2, 1.62, 'liso', BLANCO);
  // side door and meter cabinets
  caja(1.6, 2.45, 0.08, 2.3, 1.53, 1.6, 'metal', 0x4a5055);
  rejilla(0.5, 1.4, 1.2, 2.3, 2, 3, (a, b, c, d) => {
    caja(a, b, c, d, 1.51, 1.6, 'metal', 0x8c9296);
  }, {margenX: 0.06, margenY: 0.06});
  // shop glazing
  ventana('frente', 2.9, 6.6, 0.15, 2.75, 1.58, {vidrio: 0x5b7b8c, marco: BLANCO, nx: 4, ny: 1});
  ventana('frente', 2.9, 6.6, 2.75, 3.45, 1.58, {vidrio: 0x425a68, marco: BLANCO, nx: 4, ny: 1});
  pano('frente', 3.0, 3.75, 0.8, 2.3, 1.5, 'liso', 0x3f8fc0);
  // open shop entrance
  pano('frente', 6.95, 8.15, 0.08, 2.75, 1.57, 'liso', OSC);
  caja(6.9, 8.2, 2.75, 2.85, 1.48, 1.6, 'metal', BLANCO);
  ventana('frente', 8.25, 9.5, 0.6, 2.85, 1.58, {vidrio: 0x6f9aa8, marco: BLANCO, nx: 2});
  pano('frente', 8.4, 8.8, 1.2, 2.2, 1.5, 'liso', 0x62b5a4);

  // white steel grilles
  const reja = (a, b, hojas) => {
    const h = 3.0, z0 = 0.03, z1 = 0.08;
    caja(a, b, 0.1, 0.18, z0, z1, 'metal', BLANCO);
    caja(a, b, 1.05, 1.12, z0, z1, 'metal', BLANCO);
    caja(a, b, 2.4, 2.46, z0, z1, 'metal', BLANCO);
    caja(a, b, h - 0.07, h, z0, z1, 'metal', BLANCO);
    const w = (b - a) / hojas;
    for (let k = 0; k <= hojas; k++) {
      const c = Math.min(b - 0.04, Math.max(a + 0.04, a + k * w));
      caja(c - 0.04, c + 0.04, 0, 3.25, 0.01, 0.1, 'metal', BLANCO);
    }
    const m = Math.round((b - a) / 0.15);
    for (let k = 1; k < m; k++) {
      const c = a + (b - a) * k / m;
      caja(c - 0.018, c + 0.018, 0.12, h - 0.03, 0.035, 0.075, 'metal', BLANCO);
    }
  };
  reja(0.3, 1.9, 2);
  reja(2.9, 6.9, 4);
  reja(8.1, 9.6, 2);
  // open gate leaf folded inward at the pedestrian entrance
  for (let k = 0; k <= 6; k++) caja(1.86, 1.9, 0.08, 2.9, 0.1 + k * 0.15, 0.135 + k * 0.15, 'metal', BLANCO);
  caja(1.86, 1.9, 2.85, 2.92, 0.08, 1.04, 'metal', BLANCO);
  caja(1.86, 1.9, 1.05, 1.12, 0.08, 1.04, 'metal', BLANCO);

  // sign
  caja(1.8, 5.95, 3.56, 4.22, -0.1, 0.02, 'metal', 0xc3cbd0);
  aviso('frente', 1.84, 5.35, 3.6, 4.18, -0.115, 'AUDIFARMA', {fondo: 0xd3dce1, tinta: 0x2c5792});
  pano('frente', 5.35, 5.91, 3.6, 4.18, -0.115, 'liso', 0xd3dce1);
  // teal cross-like logo
  pano('frente', 5.5, 5.62, 3.72, 3.98, -0.125, 'liso', 0x55b2c0);
  pano('frente', 5.62, 5.78, 3.86, 4.08, -0.125, 'liso', 0x3b8fb8);

  // ---------- party walls: exposed concrete frame on brick ----------
  const ejes = [0.55, 5.8, 11.2, 16.9];
  const losas = [3.75, 7.1, 9.8, 12.45];
  for (let s = 0; s < 2; s++) {
    const a = s ? W - 0.08 : 0.02, b = s ? W - 0.02 : 0.08;
    for (let k = 0; k < 4; k++) {
      const z = (!s && k === 0) ? 1.35 : ejes[k];
      caja(a, b, 0, 13.1, Math.max(0.2, z - 0.25), z + 0.25, 'concreto', CONC);
    }
    for (const y of losas) caja(a + 0.01, b - 0.01, y - 0.15, y + 0.15, 0.2, D, 'concreto', 0x918b80);
  }
  // dark damp patch and old render on the right wall
  const xd = W - 0.012;
  cuad([xd, 4.0, 0.9], [xd, 4.0, 5.4], [xd, 5.3, 5.2], [xd, 6.5, 1.0], 'concreto', 0x55534f);
  cuad([xd, 5.3, 3.2], [xd, 5.3, 5.2], [xd, 6.1, 4.7], [xd, 6.3, 3.5], 'concreto', 0x605c56);

  // ---------- back ----------
  for (const y of losas) caja(0.06, W - 0.06, y - 0.15, y + 0.15, D - 0.02, D + 0.04, 'concreto', CONC);
  for (const x of [0.3, 4.95, W - 0.3]) caja(x - 0.2, x + 0.2, 3.4, 13.1, D - 0.02, D + 0.05, 'concreto', CONC);
  for (const y of [4.9, 8.0, 10.6]) {
    ventana('fondo', 1.2, 4.0, y, y + 1.4, D, {vidrio: 0x5a7486, marco: 0xb9bdbf, nx: 3});
    ventana('fondo', 5.9, 8.7, y, y + 1.4, D, {vidrio: 0x5a7486, marco: 0xb9bdbf, nx: 3});
  }

  // ---------- unfinished column stubs with rebar ----------
  const muñon = (x, z, h) => {
    const r = 0.2, y1 = 12.6 + h;
    caja(x - r, x + r, 12.6, y1, z - r, z + r, 'concreto', 0xa39e94);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
      const cx = x - 0.13 + i * 0.13, cz = z - 0.12 + j * 0.24;
      caja(cx - 0.012, cx + 0.012, y1 - 0.05, y1 + 0.5 + ((i + j) % 3) * 0.07, cz - 0.012, cz + 0.012, 'metal', 0x6b5a50);
    }
  };
  muñon(0.3, 1.35, 1.7);
  muñon(W - 0.3, 0.55, 1.7);
  for (let k = 1; k < 4; k++) {
    muñon(0.3, ejes[k], 1.45);
    muñon(W - 0.3, ejes[k], 1.6);
    // short bracket left by the beam formwork
    caja(W - 0.65, W - 0.3, 13.45, 13.65, ejes[k] - 0.12, ejes[k] + 0.12, 'concreto', 0x7d7870);
  }

  // ---------- rooftop antennas ----------
  const antena = (x, z, y1, w) => {
    caja(x - 0.035, x + 0.035, 12.6, y1 - 0.1, z + 0.08, z + 0.15, 'metal', 0x84888a);
    caja(x - w / 2, x + w / 2, 13.1, y1, z - 0.08, z + 0.1, 'liso', 0xb5b7b4);
  };
  antena(7.45, 1.1, 14.55, 0.26);
  antena(7.95, 1.1, 14.85, 0.28);
  antena(8.5, 1.4, 14.6, 0.16);
  caja(7.4, 8.55, 13.0, 13.06, 1.17, 1.24, 'metal', 0x84888a);
  caja(8.0, 8.03, 12.6, 15.2, 1.7, 1.73, 'metal', 0x6e7274);
  caja(7.8, 8.23, 15.02, 15.05, 1.7, 1.73, 'metal', 0x6e7274);
  antena(3.1, 1.2, 13.95, 0.18);
  caja(3.4, 3.75, 12.6, 13.55, 1.1, 1.4, 'metal', 0x9a9c9a);
  // satellite dish at the back right
  caja(W - 0.75, W - 0.69, 12.6, 13.9, 15.8, 15.86, 'metal', 0x6e7274);
  cuad([W - 1.05, 13.6, 15.8], [W - 0.4, 13.6, 15.8], [W - 0.4, 14.2, 15.95], [W - 1.05, 14.2, 15.95], 'metal', 0x8d9194);

  // floodlight on the front parapet
  caja(4.5, 4.7, 13.24, 13.42, 0.02, 0.18, 'metal', 0x3a3d40);
}
