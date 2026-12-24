export const medidas = { ancho: 56.9, fondo: 32.7, alto: 4.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9eaec, FA = 0xf1f2f3, SOF = 0xd3d5d8, NEG = 0x17181a;
  const VID = 0xd0d5d5, LAM = 0xa4a9ab, GRIS = 0xa3a6aa, ORO = 0xc9a34e;
  const H = 3.0, TOP = 3.9, RY = 3.72, ZB = 8.2;
  const Y0 = 1.25, Y1 = 2.55;
  const mir = x => 57.1 - x;

  // ---------- front bar volumes ----------
  caja(11.04, 13.2, 0, H, 0, ZB, 'liso', BL);
  caja(13.2, 15.7, 0, H, 0.6, ZB, 'liso', BL);
  caja(15.7, 25.5, 0, H, 0, ZB, 'liso', BL);
  caja(25.5, 31.6, 0, H, 2.6, ZB, 'liso', GRIS);
  caja(31.6, 41.4, 0, H, 0, ZB, 'liso', BL);
  caja(41.4, 43.9, 0, H, 0.6, ZB, 'liso', BL);
  caja(43.9, 46.06, 0, H, 0, ZB, 'liso', BL);

  // ---------- roof slab, soffit and fascia ----------
  const losas = [
    [[10.52,-0.9],[46.58,-0.9],[47.1,0],[10,0]],
    [[10.69,-1.2],[17,-1.2],[17,-0.9],[10.52,-0.9]],
    [[40.1,-1.2],[46.41,-1.2],[46.58,-0.9],[40.1,-0.9]],
    [[10,0],[47.1,0],[42.2,ZB],[14.6,ZB]],
    [[10,0],[14.6,ZB],[8.5,31.3],[0,17.4]],
    [[25,ZB],[31.6,ZB],[31.5,30.4],[26.2,32.7]],
    [[47.1,0],[56.9,17.1],[47.3,17.4],[42.2,ZB]],
    [[47.3,17.4],[56.9,17.1],[48.9,31.2],[41.7,27.3]]
  ];
  for (const q of losas) {
    const f = y => q.map(p => [p[0], y, p[1]]);
    const a = f(RY), b = f(H);
    cuad(a[0], a[1], a[2], a[3], 'concreto', 0xa9aaa8);
    cuad(b[0], b[1], b[2], b[3], 'liso', SOF);
  }
  const borde = [
    [10.69,-1.2],[0,17.4],[8.5,31.3],[14.6,ZB],[25,ZB],[26.2,32.7],[31.5,30.4],[31.6,ZB],
    [42.2,ZB],[47.3,17.4],[41.7,27.3],[48.9,31.2],[56.9,17.1],[46.41,-1.2],
    [40.1,-1.2],[40.1,-0.9],[17,-0.9],[17,-1.2]
  ];
  for (let i = 0; i < borde.length; i++) {
    const p = borde[i], q = borde[(i + 1) % borde.length];
    cuad([p[0],H,p[1]], [q[0],H,q[1]], [q[0],TOP,q[1]], [p[0],TOP,p[1]], 'liso', FA);
  }

  // ---------- front windows ----------
  function vf(a0, a1, y0, y1, z, mont, tri) {
    ventana('frente', a0, a1, y0, y1, z, { vidrio: VID, marco: NEG, grosor: 0.07, saliente: 0.06 });
    const n = Math.round((y1 - y0) / 0.16);
    for (let k = 1; k < n; k++) {
      const y = y0 + (y1 - y0) * k / n;
      pano('frente', a0 + 0.07, a1 - 0.07, y - 0.012, y + 0.012, z - 0.035, 'liso', LAM);
    }
    for (const m of mont) caja(m - 0.045, m + 0.045, y0, y1, z - 0.07, z, 'liso', NEG);
    if (tri) {
      caja(tri[0], tri[1], y1 - 0.42, y1 - 0.34, z - 0.07, z, 'liso', NEG);
      caja(tri[0], tri[1], y0, y0 + 0.1, z - 0.07, z, 'liso', NEG);
    }
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, z - 0.1, z, 'liso', 0x4a4b4d);
  }
  // left half
  vf(11.9, 12.22, 0.8, 2.1, 0, []);
  vf(13.35, 15.55, Y0, Y1, 0.6, [14.12, 14.5, 14.88], [14.12, 14.88]);
  vf(15.85, 18.05, Y0, Y1, 0, [16.35, 17.6]);
  vf(19.4, 25.2, Y0, Y1, 0, [19.75, 24.05, 24.85]);
  // right half (mirrored)
  vf(31.9, 37.75, Y0, Y1, 0, [32.35, 34.5, 34.95, 35.4]);
  vf(mir(18.05), mir(15.85), Y0, Y1, 0, [mir(17.4)]);
  vf(mir(15.55), mir(13.35), Y0, Y1, 0.6, [mir(14.88), mir(14.5), mir(14.12)], [mir(14.88), mir(14.12)]);
  vf(mir(12.22), mir(11.9), 0.8, 2.1, 0, []);

  // small crossed emblems on the wall
  for (const x of [18.7, 38.4]) {
    cuad([x-0.14,2.62,-0.02],[x-0.07,2.62,-0.02],[x+0.14,2.22,-0.02],[x+0.07,2.22,-0.02],'liso',0x6b5038);
    cuad([x+0.14,2.62,-0.03],[x+0.07,2.62,-0.03],[x-0.14,2.22,-0.03],[x-0.07,2.22,-0.03],'liso',0x6b5038);
  }

  // ---------- recessed entrance ----------
  caja(25.5, 31.6, 0, 0.15, 0, 2.6, 'concreto', 0x8f8f8c);
  caja(25.56, 25.7, 0.15, H, 0.05, 0.19, 'liso', 0xf0f0f0);
  ventana('frente', 27.25, 28.4, 0.15, 2.3, 2.6, { vidrio: 0x2a2e31, marco: NEG, grosor: 0.09, nx: 2, ny: 1 });
  caja(27.0, 28.6, 2.5, 2.66, 2.52, 2.6, 'liso', NEG);
  ventana('frente', 30.55, 31.45, 0.15, 2.65, 2.6, { vidrio: 0x24282b, marco: NEG, grosor: 0.09, nx: 1, ny: 2 });
  function placa(a0, a1, y0, y1, n) {
    caja(a0, a1, y0, y1, 2.54, 2.6, 'liso', 0x1d1715);
    rejilla(a0 + 0.04, a1 - 0.04, y0 + 0.06, y1 - 0.06, n, 1, (b0, b1, c0, c1) => {
      pano('frente', b0, b1, c0, c1, 2.53, 'liso', 0x6a3b30);
    }, { margenX: 0.04, margenY: 0.03 });
  }
  placa(25.8, 26.35, 1.75, 2.2, 2);
  placa(26.45, 27.0, 1.75, 2.2, 2);
  placa(28.6, 30.4, 1.75, 2.2, 6);
  placa(29.0, 30.1, 1.2, 1.62, 4);

  // ---------- rooftop slab and sign ----------
  caja(25.0, 32.0, RY, 4.08, 1.2, 5.2, 'liso', 0xe4e6e8);
  for (const x of [26.6, 28.55, 30.5]) caja(x - 0.08, x + 0.08, RY, 4.2, 0.22, 0.38, 'metal', 0x1c1d1f);
  caja(25.3, 31.85, 4.18, 4.93, 0.2, 0.4, 'liso', 0x15171a);
  aviso('frente', 27.0, 30.2, 4.22, 4.89, 0.18, 'Caballería', { fondo: 0x15171a, tinta: ORO });
  for (const x of [26.25, 30.85]) {
    cuad([x-0.36,4.72,0.17],[x-0.34,4.78,0.17],[x+0.36,4.41,0.17],[x+0.33,4.34,0.17],'liso',ORO);
    cuad([x+0.36,4.72,0.16],[x+0.34,4.78,0.16],[x-0.36,4.41,0.16],[x-0.33,4.34,0.16],'liso',ORO);
  }
  // little roof-edge floodlights
  for (const x of [14.5, 21.3, 36.2, 43]) caja(x - 0.08, x + 0.08, TOP - 0.05, TOP + 0.14, -0.9, -0.72, 'metal', 0x3a3b3d);

  // ---------- oblique walls ----------
  function muro(p, q) {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = -uz, nz = ux;
    const P = (a, y, o) => [p[0] + ux * a + nx * o, y, p[1] + uz * a + nz * o];
    const R = (a0, a1, y0, y1, o, m, c) => cuad(P(a0,y0,o), P(a1,y0,o), P(a1,y1,o), P(a0,y1,o), m, c);
    const V = (a0, a1, y0, y1, o, mont, tri) => {
      R(a0, a1, y0, y1, o + 0.015, 'vidrio', VID);
      const n = Math.round((y1 - y0) / 0.16);
      for (let k = 1; k < n; k++) {
        const y = y0 + (y1 - y0) * k / n;
        R(a0, a1, y - 0.012, y + 0.012, o + 0.025, 'liso', LAM);
      }
      const f = o + 0.04;
      R(a0, a1, y0 - 0.03, y0 + 0.06, f, 'liso', NEG);
      R(a0, a1, y1 - 0.06, y1 + 0.02, f, 'liso', NEG);
      for (const m of [a0 + 0.035, a1 - 0.035].concat(mont)) R(m - 0.04, m + 0.04, y0, y1, f, 'liso', NEG);
      if (tri) R(tri[0], tri[1], y1 - 0.42, y1 - 0.34, f, 'liso', NEG);
    };
    return { L, P, R, V };
  }

  // the two visible oblique side facades, measured from the front corner
  function lateral(p, q, inv) {
    const w = muro(p, q), L = w.L;
    const t = a => inv ? L - a : a;
    const RR = (a, b, o) => w.R(Math.min(t(a), t(b)), Math.max(t(a), t(b)), 0, H, o, 'liso', BL);
    const VV = (a, b, y0, y1, o, mont, tri) => w.V(
      Math.min(t(a), t(b)), Math.max(t(a), t(b)), y0, y1, o, mont.map(t),
      tri ? [Math.min(t(tri[0]), t(tri[1])), Math.max(t(tri[0]), t(tri[1]))] : null);
    const D = -0.5;
    RR(0, 2.4, 0);
    RR(2.4, 5.0, D);
    RR(5.0, L, 0);
    for (const a of [2.4, 5.0]) {
      const s = t(a);
      cuad(w.P(s,0,0), w.P(s,0,D), w.P(s,H,D), w.P(s,H,0), 'liso', BL);
    }
    VV(1.2, 1.52, 0.8, 2.1, 0, []);
    VV(2.6, 4.8, Y0, Y1, D, [3.32, 3.7, 4.08], [3.32, 4.08]);
    VV(5.3, 7.5, Y0, Y1, 0, [6.9]);
    VV(8.4, 10.4, Y0, Y1, 0, [9.0]);
    VV(11.2, 14.4, Y0, Y1, 0, [12.4, 12.8, 13.2]);
    VV(15.1, 17.1, Y0, Y1, 0, [16.5]);
    VV(19.0, 19.32, 0.8, 2.1, 0, []);
  }
  lateral([11.04, 0], [0.54, 18.28], false);
  lateral([56.38, 18.01], [46.06, 0], true);

  // rear and courtyard walls (inferred with the same window rhythm)
  function trasero(p, q, n, m0, m1) {
    const w = muro(p, q);
    w.R(0, w.L, 0, H, 0, 'liso', BL);
    const paso = (w.L - m0 - m1) / Math.max(n, 1);
    for (let i = 0; i < n; i++) {
      const c = m0 + paso * (i + 0.5);
      w.V(c - 1.1, c + 1.1, Y0, Y1, 0, [c + 0.5]);
    }
  }
  trasero([0.54, 18.28], [8.5, 31.3], 4, 1, 1);
  trasero([8.5, 31.3], [14.6, ZB], 6, 1, 1);
  trasero([25, ZB], [26.2, 32.7], 6, 1, 1);
  trasero([26.2, 32.7], [31.5, 30.4], 1, 0.8, 0.8);
  trasero([31.5, 30.4], [31.6, ZB], 6, 1, 1);
  trasero([42.2, ZB], [47.3, 17.4], 3, 0.8, 0.8);
  trasero([47.3, 17.4], [41.7, 27.3], 3, 0.8, 0.8);
  trasero([41.7, 27.3], [48.9, 31.2], 2, 0.8, 0.8);
  trasero([48.9, 31.2], [56.38, 18.01], 4, 1, 1);

  // back of the front bar, facing the courtyards
  for (const [a, b] of [[15.2, 24.6], [32.2, 41.6]]) {
    rejilla(a, b, Y0, Y1, 3, 1, (x0, x1, y0, y1) => {
      ventana('fondo', x0, x1, y0, y1, ZB, { vidrio: VID, marco: NEG, nx: 3, ny: 1 });
    }, { margenX: 0.4, margenY: 0 });
  }
}
