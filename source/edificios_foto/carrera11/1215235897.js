export const medidas = { ancho: 18.6, fondo: 29.0, alto: 37.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa3684e, BR2 = 0x98604a, BRL = 0xb07a62, CAP = 0x6f625a;
  const GL = 0x5c6d78, FR = 0x4b4139, NEG = 0x1e2023;
  const X0 = 2.6, X1 = 18.6, ZB = 28.8;      // tower footprint
  const SK = 0.35;                           // skin thickness (window reveals)
  const CX0 = X0 + SK, CX1 = X1 - SK, CZ0 = 1.4, CZ1 = ZB - SK;
  const R = 31.0, TOP = 34.0, BEAM = 32.5;   // roof deck, parapet top, opening lintel
  const sill = n => 4.2 + 3.1 * (n - 2);
  const H = 2.0;

  // ---------- core ----------
  caja(CX0, CX1, 0, R, CZ0, CZ1, 'ladrillo', BR);
  techo(X0 + 1, X1 - 1, CZ0, ZB - 1, R + 0.03, 'concreto', 0x8b8780);

  // ---------- main facade: three piers, two recessed bays ----------
  const bays = [[4.2, 9.8], [11.4, 17.0]];
  for (const q of [[X0, 4.2], [9.8, 11.4], [17.0, X1]]) {
    caja(q[0], q[1], 0, TOP, 0, CZ0, 'ladrillo', BR);
  }
  const triple = (a, b, y0, y1, p) => {
    ventana('frente', a, a + 0.42, y0, y1, p, {vidrio: GL, marco: FR, grosor: 0.06});
    ventana('frente', a + 0.42, b - 0.62, y0, y1, p, {vidrio: GL, marco: FR, grosor: 0.07, nx: 2});
    ventana('frente', b - 0.62, b, y0, y1, p, {vidrio: GL, marco: FR, grosor: 0.06});
  };
  for (const [a, b] of bays) {
    // backing of the upper windows, overhanging the deeper second level
    caja(a, b, 6.2, R, 0.8, CZ0, 'ladrillo', BR2);
    // second level, deeply recessed
    triple(a + 0.2, b - 0.2, 4.2, 6.0, CZ0);
    for (let n = 3; n <= 10; n++) {
      const s = sill(n), y0 = s - 1.1;
      // projecting spandrel with chamfered ends
      caja(a + 0.3, b - 0.3, y0, s, 0.35, 0.8, 'ladrillo', BR);
      cuad([a, y0, 0.8], [a + 0.3, y0, 0.35], [a + 0.3, s, 0.35], [a, s, 0.8], 'ladrillo', BRL);
      cuad([b - 0.3, y0, 0.35], [b, y0, 0.8], [b, s, 0.8], [b - 0.3, s, 0.35], 'ladrillo', BRL);
      triple(a + 0.08, b - 0.08, s, s + H, 0.8);
    }
    // lintel closing the open frame at the top
    caja(a, b, BEAM, TOP, 0, CZ0, 'ladrillo', BR);
  }

  // ---------- side facades ----------
  const cols = [
    {a: 3.7, b: 8.5, first: 2, tipo: 0},
    {a: 13.3, b: 15.3, first: 3, tipo: 1},
    {a: 20.2, b: 25.0, first: 3, tipo: 2}
  ];
  for (const lado of ['izq', 'der']) {
    const izq = lado === 'izq';
    const xa = izq ? X0 : CX1, xb = izq ? CX0 : X1;
    const p = izq ? CX0 : CX1;
    let z = CZ0;
    for (const c of cols) {
      caja(xa, xb, 0, R, z, c.a, 'ladrillo', BR);
      caja(xa, xb, 0, sill(c.first), c.a, c.b, 'ladrillo', BR);
      for (let n = c.first; n <= 10; n++) {
        const s = sill(n);
        if (n < 10) caja(xa, xb, s + H, sill(n + 1), c.a, c.b, 'ladrillo', BR);
        // light sill at the bottom of the reveal
        techo(xa, xb, c.a, c.b, s + 0.015, 'ladrillo', BRL);
        if (c.tipo === 0) {
          ventana(lado, c.a, c.a + 0.55, s, s + H, p, {vidrio: GL, marco: FR, grosor: 0.06});
          ventana(lado, c.a + 0.55, c.b, s, s + H, p, {vidrio: GL, marco: FR, nx: 2});
        } else if (c.tipo === 1) {
          ventana(lado, c.a, c.b, s, s + H, p, {vidrio: GL, marco: FR});
        } else {
          ventana(lado, c.a, c.b, s, s + H, p, {vidrio: GL, marco: FR, nx: 3});
        }
      }
      z = c.b;
    }
    caja(xa, xb, 0, R, z, ZB, 'ladrillo', BR);

    // thick crown wall with open frames over the wide window columns
    const wa = izq ? X0 : X1 - 1, wb = izq ? X0 + 1 : X1;
    caja(wa, wb, R, TOP, CZ0, 3.7, 'ladrillo', BR);
    caja(wa, wb, BEAM, TOP, 3.7, 8.5, 'ladrillo', BR);
    caja(wa, wb, R, TOP, 8.5, 20.2, 'ladrillo', BR);
    caja(wa, wb, BEAM, TOP, 20.2, 25.0, 'ladrillo', BR);
    caja(wa, wb, R, TOP, 25.0, ZB, 'ladrillo', BR);
    baranda(lado, 20.2, 25.0, R, izq ? X0 + 0.4 : X1 - 0.4, {alto: 0.8, color: 0xc9c9c4, cada: 0.6});
  }

  // ---------- back facade (inferred, same rhythm) ----------
  {
    const bc = [[4.6, 8.8], [12.4, 16.6]];
    let x = CX0;
    for (const [a, b] of bc) {
      caja(x, a, 0, R, CZ1, ZB, 'ladrillo', BR);
      caja(a, b, 0, sill(2), CZ1, ZB, 'ladrillo', BR);
      for (let n = 2; n <= 10; n++) {
        const s = sill(n);
        if (n < 10) caja(a, b, s + H, sill(n + 1), CZ1, ZB, 'ladrillo', BR);
        ventana('fondo', a, b, s, s + H, CZ1, {vidrio: GL, marco: FR, nx: 3});
      }
      x = b;
    }
    caja(x, CX1, 0, R, CZ1, ZB, 'ladrillo', BR);
    caja(X0 + 1, X1 - 1, R, TOP, ZB - 1, ZB, 'ladrillo', BR);
    pano('fondo', 9.9, 11.3, 0, 2.3, ZB + 0.02, 'metal', 0x4a4a48);
  }

  // ---------- roof: machine room and lattice mast ----------
  caja(8.2, 13.0, R, 33.7, 13, 18.5, 'ladrillo', BR2);
  techo(8.2, 13.0, 13, 18.5, 33.72, 'concreto', 0x8b8780);
  pano('frente', 9.0, 9.9, R, 33.0, 12.98, 'metal', 0x55585a);
  {
    const a0 = 3.9, a1 = 5.1, z0 = 10, z1 = 11.2, t = 0.07, M = 0x6b5a55;
    for (const x of [a0, a1 - t]) for (const z of [z0, z1 - t])
      caja(x, x + t, R, 36.8, z, z + t, 'metal', M);
    const ys = [32.4, 33.8, 35.2, 36.7];
    for (let k = 0; k < ys.length; k++) {
      const y = ys[k];
      caja(a0, a1, y, y + t, z0, z0 + t, 'metal', M);
      caja(a0, a1, y, y + t, z1 - t, z1, 'metal', M);
      caja(a0, a0 + t, y, y + t, z0, z1, 'metal', M);
      caja(a1 - t, a1, y, y + t, z0, z1, 'metal', M);
      if (k > 0) {
        const b = ys[k - 1];
        for (const z of [z0 + 0.03, z1 - 0.03]) {
          cuad([a0, b, z], [a0 + 0.08, b, z], [a1, y, z], [a1 - 0.08, y, z], 'metal', M);
          cuad([a1 - 0.08, b, z], [a1, b, z], [a0 + 0.08, y, z], [a0, y, z], 'metal', M);
        }
        for (const x of [a0 + 0.03, a1 - 0.03]) {
          cuad([x, b, z0], [x, b, z0 + 0.08], [x, y, z1], [x, y, z1 - 0.08], 'metal', M);
        }
      }
    }
    caja(a0, a0 + 0.05, 36.7, 37.6, z0, z0 + 0.05, 'metal', M);
  }

  // ---------- ground floor: glazed cafe enclosure with black awning ----------
  {
    const a = 3.45, b = X1, f = -1.4;
    caja(a, b, 0, 0.42, f, 0, 'metal', NEG);
    caja(a + 0.04, b - 0.04, 0.42, 2.5, f + 0.04, 0, 'vidrio', 0x36413f);
    const N = 8, w = (b - a) / N;
    for (let i = 0; i <= N; i++) {
      const c = Math.min(Math.max(a + i * w, a + 0.06), b - 0.06);
      caja(c - 0.06, c + 0.06, 0, 2.5, f - 0.06, f + 0.06, 'metal', NEG);
    }
    caja(a, b, 2.48, 2.58, f - 0.06, f + 0.06, 'metal', 0xb9bab8);
    for (const x of [a, b - 0.08]) {
      caja(x, x + 0.08, 0.42, 2.5, -0.75, -0.65, 'metal', NEG);
      caja(x, x + 0.08, 2.42, 2.52, f, 0, 'metal', NEG);
    }
    cuad([a, 2.58, f], [b, 2.58, f], [b, 3.7, 0], [a, 3.7, 0], 'liso', 0x26282c);
    for (const x of [a + 0.01, b - 0.01])
      cuad([x, 2.5, f], [x, 2.58, f], [x, 3.7, 0], [x, 2.5, 0], 'liso', NEG);
    // awning continues into the recessed bays
    for (const [p, q] of bays) {
      caja(p, q, 3.55, 3.7, 0, CZ0, 'liso', 0x26282c);
      caja(p, q, 3.7, 4.2, CZ0 - 0.15, CZ0, 'ladrillo', BRL);
    }
    aviso('frente', a + 3 * w + 0.35, a + 4 * w - 0.35, 1.5, 1.75, f - 0.02, 'TOSTADORES', {fondo: 0x2b3433, tinta: 0xe8e8e4});
    aviso('frente', a + 5 * w + 0.35, a + 6 * w - 0.35, 1.5, 1.75, f - 0.02, 'TOSTADORES', {fondo: 0x2b3433, tinta: 0xe8e8e4});
  }
  aviso('frente', 2.68, 3.4, 3.35, 3.85, -0.02, 'PARQUEADERO PRIVADO', {fondo: 0xe6eaee, tinta: 0x27405f});

  // ---------- parking driveway at the left: brick walls and gate ----------
  caja(0, 0.3, 0, 2.6, 1.0, 12, 'ladrillo', BR2);
  caja(0, 0.34, 2.6, 2.7, 1.0, 12, 'concreto', CAP);
  caja(0, 0.3, 0, 5.1, 12, ZB, 'ladrillo', BR2);
  caja(0, 0.34, 5.1, 5.2, 12, ZB, 'concreto', CAP);
  caja(0.3, X0, 0, 0.35, 10, 10.25, 'ladrillo', BR);
  baranda('frente', 0.3, X0, 0.35, 10.12, {alto: 1.6, color: 0x4d4238, cada: 0.16});
}
