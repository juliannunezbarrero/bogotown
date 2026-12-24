export const medidas = { ancho: 13.1, fondo: 15.1, alto: 20.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TERRA = 0xa65f3e, TERRA2 = 0x9a5638, JUNTA = 0x4a2a1e, NEGRO = 0x25272b;
  const VID = 0x59636a, VIDOSC = 0x2c3136, GRIS = 0x8f8b85, POT = 0x3b3d40;
  const L = 0.04, R = 13.05, B = 15.0, TX = 9.3, TZ = -0.95, TB = 4.6, TT = 20.38;

  // cladding joints
  const signo = { frente: -1, izq: -1, der: 1, fondo: 1 };
  const jh = (c, a0, a1, y, p) => pano(c, a0, a1, y - 0.014, y + 0.014, p + signo[c] * 0.012, 'liso', JUNTA);
  const jv = (c, a, y0, y1, p) => pano(c, a - 0.012, a + 0.012, y0, y1, p + signo[c] * 0.012, 'liso', JUNTA);
  const juntas = (c, a0, a1, y0, y1, p, n, verts) => {
    for (let i = 1; i < n; i++) jh(c, a0, a1, y0 + (y1 - y0) * i / n, p);
    for (const v of verts) jv(c, v, y0, y1, p);
  };

  // ---------- main volume ----------
  caja(L, R, 0, 16.1, 0.22, B, 'liso', TERRA2);

  // ---------- ground floor ----------
  const G0 = 0.35, G1 = 2.1, H0 = 2.95, H1 = 7.75, GT = 3.9;
  caja(L, G0, 0, GT, 0, 0.22, 'liso', TERRA);
  caja(G1, H0, 0, GT, 0, 0.22, 'liso', TERRA);
  caja(H1, R, 0, GT, 0, 0.22, 'liso', TERRA);
  caja(L, R, GT, 4.85, 0, 0.22, 'liso', TERRA);
  for (let i = 1; i < 7; i++) {
    const y = i * GT / 7;
    jh('frente', L, G0, y, 0);
    jh('frente', G1, H0, y, 0);
    jh('frente', H1, R, y, 0);
  }
  jh('frente', L, R, GT, 0);
  for (const v of [2.5, 4.4, 6.2, 7.75]) jv('frente', v, GT, 4.45, 0);
  for (const v of [9.25, 10.4, 11.5]) jv('frente', v, 0, GT, 0);
  caja(L, R, 0, 0.08, -0.02, 0.1, 'liso', NEGRO);

  // gates: dark glass behind steel bars
  const reja = (a0, a1) => {
    const n = Math.round((a1 - a0) / 0.13);
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.03 + (a1 - a0 - 0.06) * i / n;
      caja(x - 0.022, x + 0.022, 0.05, GT, 0.03, 0.1, 'metal', NEGRO);
    }
    for (const y of [0.05, 2.75, GT - 0.08]) caja(a0, a1, y, y + 0.08, 0.05, 0.22, 'metal', NEGRO);
  };
  ventana('frente', G0, G1, 0.05, GT, 0.2, { vidrio: VIDOSC, marco: NEGRO, nx: 2, ny: 1 });
  reja(G0, G1);
  ventana('frente', H0, H1, 0.05, GT, 0.2, { vidrio: VIDOSC, marco: NEGRO, nx: 6, ny: 2 });
  reja(H0, 4.05);
  reja(5.7, H1);
  // central entrance with horizontal slats
  for (const x of [4.05, 4.85, 5.62]) caja(x, x + 0.08, 0, GT, 0.02, 0.22, 'metal', NEGRO);
  for (let i = 0; i < 22; i++) {
    const y = 0.12 + i * 0.172;
    caja(4.1, 5.65, y, y + (i > 15 ? 0.09 : 0.045), 0.06, 0.2, 'metal', NEGRO);
  }
  caja(4.72, 4.8, 1.0, 1.35, -0.02, 0.1, 'metal', 0xb9bcbe);
  caja(4.98, 5.06, 1.0, 1.35, -0.02, 0.1, 'metal', 0xb9bcbe);

  // flush service doors, clad like the wall
  for (const [a, b] of [[8.3, 9.2], [11.6, 12.6]]) {
    caja(a, a + 0.05, 0, 2.5, -0.025, 0.05, 'metal', NEGRO);
    caja(b - 0.05, b, 0, 2.5, -0.025, 0.05, 'metal', NEGRO);
    caja(a, b, 2.45, 2.5, -0.025, 0.05, 'metal', NEGRO);
  }
  caja(11.68, 11.73, 1.05, 1.17, -0.06, 0.05, 'metal', NEGRO);

  // ---------- upper floors: recessed full-height glass between clad panels ----------
  const pisos = [
    { y0: 4.85, y1: 8.15, v: [[0.05, 2.15, 2], [4.6, 6.95, 2], [8.2, 9.3, 1]] },
    { y0: 8.55, y1: 11.9, v: [[0.05, 0.95, 1], [3.3, 4.5, 1], [5.8, 9.3, 4]] },
    { y0: 12.3, y1: 15.65, v: [[0.9, 2.05, 1], [3.1, 5.55, 2], [6.9, 9.3, 2]] }
  ];
  for (const f of pisos) {
    let x = L;
    const panel = (a, b) => {
      if (b - a < 0.05) return;
      caja(a, b, f.y0, f.y1, 0, 0.22, 'liso', TERRA);
      juntas('frente', a, b, f.y0, f.y1, 0, 6, b - a > 1.4 ? [(a + b) / 2] : []);
    };
    for (const [a, b, n] of f.v) {
      panel(x, a);
      ventana('frente', a, b, f.y0, f.y1, 0.2, { vidrio: VID, marco: NEGRO, grosor: 0.08, nx: n, ny: 1 });
      x = b;
    }
    panel(x, TX);
  }

  // projecting black slabs
  for (const [y0, y1] of [[4.45, 4.85], [8.15, 8.55], [11.9, 12.3], [15.65, 16.1]]) {
    caja(L, TX, y0, y1, -0.8, 0.22, 'metal', NEGRO);
    caja(L, TX, y1 - 0.1, y1, -0.86, -0.8, 'metal', 0x34373b);
  }
  // recessed downlights under the first slab
  for (const x of [1.2, 4.9, 8.6]) caja(x, x + 0.16, 4.42, 4.46, -0.5, -0.34, 'liso', 0xe8e4d8);

  // ---------- projecting stair tower ----------
  caja(TX, R, 3.15, TT, TZ, TB, 'liso', TERRA);
  caja(TX - 0.03, 13.1, TT, 20.5, TZ - 0.04, TB + 0.04, 'metal', 0x3a302c);
  juntas('frente', TX, R, 3.15, TT, TZ, 30, [11.25]);
  juntas('izq', TZ, 0, 3.15, 16.1, TX, 22, []);
  juntas('izq', TZ, TB, 16.1, TT, TX, 7, [0.9, 2.75]);
  juntas('der', TZ, TB, 3.15, TT, R, 30, [0.9, 2.75]);
  juntas('fondo', TX, R, 16.1, TT, TB, 7, [11.25]);
  const vt = { vidrio: 0x3d464e, marco: NEGRO, grosor: 0.06, saliente: 0.05 };
  for (const [a, b] of [[6.7, 7.9], [10.5, 11.7], [14.6, 15.8]]) ventana('frente', 10.05, 10.68, a, b, TZ, vt);
  for (const [a, b] of [[5.22, 6.42], [9.1, 10.3], [12.85, 14.05], [16.78, 17.98]]) ventana('frente', 11.9, 12.53, a, b, TZ, vt);

  // ---------- roof ----------
  techo(L, R, 0.22, B, 16.12, 'concreto', GRIS);
  // front glass balustrade with a coppery tint
  baranda('frente', L, TX, 16.1, -0.3, { alto: 1.0, color: 0x8d7468, vidrio: 0xb79a8c });
  // side and back parapets
  caja(L, L + 0.18, 16.1, 17.0, 0, B, 'liso', TERRA2);
  caja(R - 0.18, R, 16.1, 17.0, TB, B, 'liso', TERRA2);
  caja(L, R, 16.1, 17.0, B - 0.18, B, 'liso', TERRA2);
  // slatted terrace pergola next to the tower
  for (const [x, z] of [[7.3, 0.7], [7.3, 4.2], [9.2, 0.7], [9.2, 4.2]])
    caja(x, x + 0.1, 16.1, 19.0, z, z + 0.1, 'metal', NEGRO);
  caja(7.3, TX, 18.9, 19.05, 0.7, 0.8, 'metal', NEGRO);
  caja(7.3, TX, 18.9, 19.05, 4.2, 4.3, 'metal', NEGRO);
  for (let i = 0; i < 13; i++)
    caja(7.25, TX, 19.05, 19.13, 0.6 + i * 0.3, 0.72 + i * 0.3, 'liso', 0x6d4434);
  for (let i = 0; i < 9; i++)
    caja(7.3, TX, 16.45 + i * 0.28, 16.57 + i * 0.28, 0.72, 0.78, 'liso', 0x6d4434);
  // rooftop equipment room towards the back
  caja(8.6, 12.4, 16.1, 18.3, 9.5, 13, 'concreto', GRIS);
  caja(8.5, 12.5, 18.3, 18.42, 9.4, 13.1, 'concreto', 0x77736e);
  ventana('izq', 10.6, 11.5, 16.15, 18.1, 8.6, { vidrio: VIDOSC, marco: NEGRO });

  // ---------- side party walls ----------
  juntas('izq', 0.22, B, 0, 16.1, L, 14, [3.8, 7.5, 11.2]);
  juntas('der', TB, B, 0, 16.1, R, 14, [8.1, 11.6]);

  // ---------- back ----------
  for (const y of [4.45, 8.15, 11.9, 15.65]) caja(L, R, y, y + 0.35, B - 0.02, B + 0.06, 'metal', NEGRO);
  for (const f of pisos) {
    rejilla(0.6, 12.5, f.y0 + 0.7, f.y1 - 0.2, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
    }, { margenX: 0.45, margenY: 0 });
  }
  ventana('fondo', 1.2, 4.2, 0.9, 3.4, B, { vidrio: VID, marco: NEGRO, nx: 3, ny: 1 });
  ventana('fondo', 8.6, 11.6, 0.9, 3.4, B, { vidrio: VID, marco: NEGRO, nx: 3, ny: 1 });
  ventana('fondo', 5.9, 7.0, 0.05, 2.5, B, { vidrio: VIDOSC, marco: NEGRO });

  // ---------- planters standing on the slabs ----------
  const maceta = (x, y, h, r) => {
    const z = -0.52, t = y + 0.62;
    caja(x - 0.17, x + 0.17, y, t, z - 0.17, z + 0.17, 'concreto', POT);
    caja(x - 0.025, x + 0.025, t, t + h * 0.6, z - 0.025, z + 0.025, 'liso', 0x4d3d2c);
    const verdes = [0x46602f, 0x3a5228, 0x54703a];
    for (let k = 0; k < 3; k++) {
      const an = k * Math.PI / 3 + 0.3;
      const dx = Math.cos(an) * r, dz = Math.sin(an) * r;
      cuad([x, t, z], [x + dx, t + h * 0.55, z + dz], [x, t + h, z], [x - dx, t + h * 0.55, z - dz], 'liso', verdes[k]);
    }
  };
  for (const [x, y, h, r] of [
    [2.4, 4.85, 0.7, 0.3], [5.7, 4.85, 0.7, 0.22], [8.5, 4.85, 0.75, 0.22],
    [0.95, 8.55, 0.7, 0.32], [4.6, 8.55, 0.65, 0.2], [8.45, 8.55, 0.85, 0.38],
    [0.4, 12.3, 0.6, 0.2], [2.5, 12.3, 0.55, 0.2], [6.25, 12.3, 0.9, 0.36], [8.4, 12.3, 0.8, 0.34],
    [0.5, 16.1, 0.6, 0.28], [3.0, 16.1, 0.9, 0.35], [7.1, 16.1, 0.95, 0.3]
  ]) maceta(x, y, h, r);
}
