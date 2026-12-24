export const medidas = { ancho: 9.0, fondo: 20.8, alto: 8.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e5da, CREMA = 0xe6dfca, FASCIA = 0xf0ede4, GRIS = 0xaaa8a0;
  const TEJA = [0xb5654a, 0xa4553c, 0xc07656, 0x985040];
  const VERDE = 0x4f7050, LADR = 0xa9583f, HIERRO = 0x25231f, MADERA = 0x9a7d58;
  const VID = 0x5b6970, MARCO = 0xf2f0ea;

  // ---------- Main volumes ----------
  caja(0.1, 9.0, 0, 6.3, 4.1, 15.3, 'liso', CREMA);
  caja(0.1, 5.4, 0, 3.7, 0.35, 4.1, 'liso', BLANCO);
  caja(6.5, 9.0, 0, 3.2, 15.3, 20.8, 'liso', CREMA);
  caja(6.5, 9.0, 3.2, 3.4, 15.3, 20.8, 'concreto', GRIS);

  // ---------- Front wall with its arched opening ----------
  const A0 = 1.9, A1 = 3.8, SILL = 0.75, R = (A1 - A0) / 2, CX = (A0 + A1) / 2, SP = 2.1, TOP = 3.7;
  caja(0.1, A0, 0, TOP, 0, 0.35, 'liso', BLANCO);
  caja(A1, 5.4, 0, TOP, 0, 0.35, 'liso', BLANCO);
  caja(A0, A1, 0, SILL, 0, 0.35, 'liso', BLANCO);
  const N = 16;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const xa = CX + R * Math.cos(t0), ya = SP + R * Math.sin(t0);
    const xb = CX + R * Math.cos(t1), yb = SP + R * Math.sin(t1);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, TOP, 0], [xa, TOP, 0], 'liso', BLANCO);
    cuad([xa, ya, 0], [xb, yb, 0], [xb, yb, 0.35], [xa, ya, 0.35], 'liso', 0xd8d1c0);
  }
  // glazing and timber frame inside the arch
  pano('frente', A0, A1, SILL, SP + R, 0.31, 'vidrio', 0x8a7d66);
  for (const x of [A0 + 0.04, CX - 0.32, CX + 0.32, A1 - 0.04]) {
    const h = Math.sqrt(Math.max(0, R * R - (x - CX) * (x - CX)));
    caja(x - 0.04, x + 0.04, SILL, SP + h, 0.25, 0.35, 'liso', MADERA);
  }
  caja(A0, A1, SILL, SILL + 0.08, 0.25, 0.35, 'liso', MADERA);
  caja(A0, A1, SP - 0.04, SP + 0.04, 0.25, 0.35, 'liso', MADERA);
  caja(A0 - 0.06, A1 + 0.06, SILL - 0.08, SILL, -0.07, 0.05, 'liso', 0xcfc6b2);
  // wrought iron grille with curled tips
  caja(A0, A1, SP - 0.015, SP + 0.015, 0.1, 0.13, 'metal', HIERRO);
  caja(A0, A1, SILL + 0.25, SILL + 0.28, 0.1, 0.13, 'metal', HIERRO);
  for (let i = 0; i < 6; i++) {
    const x = A0 + 0.25 + i * (A1 - A0 - 0.5) / 5;
    const h = Math.sqrt(R * R - (x - CX) * (x - CX));
    const yt = SP + h * 0.62;
    caja(x - 0.012, x + 0.012, SILL, yt, 0.1, 0.124, 'metal', HIERRO);
    for (let k = 0; k < 5; k++) {
      const a = Math.PI * (1 - k / 4 * 0.8), b = Math.PI * (1 - (k + 1) / 4 * 0.8);
      const r0 = 0.05, r1 = 0.075, c = x + 0.062;
      cuad([c + r0 * Math.cos(a), yt + r0 * Math.sin(a), 0.11], [c + r1 * Math.cos(a), yt + r1 * Math.sin(a), 0.11],
           [c + r1 * Math.cos(b), yt + r1 * Math.sin(b), 0.11], [c + r0 * Math.cos(b), yt + r0 * Math.sin(b), 0.11], 'metal', HIERRO);
    }
  }

  // ---------- Low front roof: clay tile eave + grey corrugated sheets ----------
  function ondas(x0, x1, n, y0, z0, y1, z1, alto, seg, colores) {
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const col = colores[(i * 7 + (i >> 1)) % colores.length];
      for (let k = 0; k < seg; k++) {
        const xa = x0 + w * (i + k / seg), xb = x0 + w * (i + (k + 1) / seg);
        const ha = alto * Math.sin(Math.PI * k / seg), hb = alto * Math.sin(Math.PI * (k + 1) / seg);
        cuad([xa, y0 + ha, z0], [xb, y0 + hb, z0], [xb, y1 + hb, z1], [xa, y1 + ha, z1], 'liso', col);
        cuad([xa, y0 - 0.03, z0], [xb, y0 - 0.03, z0], [xb, y0 + hb, z0], [xa, y0 + ha, z0], 'liso', 0x7c4433);
      }
    }
  }
  cuad([0.1, 3.47, -0.5], [5.45, 3.47, -0.5], [5.45, 3.67, 0], [0.1, 3.67, 0], 'liso', 0xd9d2c3);
  ondas(0.1, 5.45, 20, 3.5, -0.5, 3.74, 0.08, 0.11, 4, TEJA);
  ondas(0.1, 5.42, 20, 3.79, 0.02, 4.0, 0.6, 0.11, 4, TEJA);
  inclinado(0.1, 5.4, 3.7, 0, 4.5, 4.1, 'liso', GRIS);
  ondas(0.1, 5.4, 18, 3.93, 0.55, 4.5, 4.1, 0.07, 2, [0xb9b6ac, 0xa5a39a, 0xc6c2b6]);
  for (const x of [0.1, 5.4])
    cuad([x, 3.7, 0], [x, 3.7, 4.1], [x, 4.5, 4.1], [x, 3.75, 0], 'liso', BLANCO);
  // white masonry chimney standing on the low roof
  caja(0.85, 1.95, 3.7, 5.15, 2.3, 3.1, 'liso', 0xf4f2ec);
  caja(0.98, 1.12, 4.8, 5.0, 2.28, 2.32, 'liso', 0x55514a);

  // ---------- Upper storey, front ----------
  caja(0.1, 5.75, 6.12, 6.5, 3.8, 5.2, 'liso', FASCIA);
  caja(6.3, 9.0, 6.0, 6.38, 3.8, 5.2, 'liso', FASCIA);
  caja(5.7, 6.35, 0, 6.52, 3.85, 5.2, 'liso', 0xdedacd);
  caja(0.1, 5.75, 6.08, 6.12, 3.9, 4.12, 'liso', 0xbcb5a4);
  caja(0.1, 0.22, 4.4, 6.1, 4.0, 4.12, 'liso', FASCIA);
  const op = { vidrio: VID, marco: MARCO, nx: 2 };
  ventana('frente', 2.2, 3.05, 4.85, 5.75, 4.1, op);
  ventana('frente', 4.2, 5.45, 4.85, 5.75, 4.1, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('frente', 6.7, 8.2, 4.75, 5.75, 4.1, op);
  caja(4.15, 5.5, 4.76, 4.84, 3.98, 4.12, 'liso', FASCIA);
  caja(6.65, 8.25, 4.66, 4.74, 3.98, 4.12, 'liso', FASCIA);
  // round water tank above the pier
  const tx = 6.02, tz = 4.5, tr = 0.38;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    const p = [tx + tr * Math.cos(a), tz + tr * Math.sin(a)], q = [tx + tr * Math.cos(b), tz + tr * Math.sin(b)];
    cuad([p[0], 6.4, p[1]], [q[0], 6.4, q[1]], [q[0], 6.9, q[1]], [p[0], 6.9, p[1]], 'concreto', 0xb5b2a6);
    if (i % 2 === 0) {
      const c = (i + 2) * Math.PI / 6;
      cuad([tx, 6.95, tz], [p[0], 6.9, p[1]], [q[0], 6.9, q[1]],
           [tx + tr * Math.cos(c), 6.9, tz + tr * Math.sin(c)], 'concreto', 0xc2bfb3);
    }
  }

  // ---------- Recessed ground floor on the right (entrance) ----------
  caja(6.55, 7.55, 0, 2.3, 4.03, 4.12, 'liso', 0xf0ede4);
  caja(6.63, 7.47, 0.05, 2.22, 3.99, 4.05, 'liso', 0x6d4a31);
  for (let j = 0; j < 3; j++)
    caja(6.75, 7.35, 0.2 + j * 0.67, 0.75 + j * 0.67, 3.97, 4.0, 'liso', 0x7d573b);
  ventana('frente', 7.85, 8.8, 0.95, 2.25, 4.1, op);
  caja(6.4, 8.95, 2.95, 3.08, 3.85, 4.12, 'liso', FASCIA);

  // ---------- Green gabled roof ----------
  const ZF = 5.1, ZR = 9.7, ZB = 15.1, YE = 6.32, YR = 8.4;
  inclinado(0.1, 9.0, YE, ZF, YR, ZR, 'liso', VERDE);
  inclinado(0.1, 9.0, YE, ZB, YR, ZR, 'liso', VERDE);
  const yf = z => YE + (YR - YE) * (z - ZF) / (ZR - ZF);
  // sheet seams
  for (let i = 1; i < 12; i++) {
    const x = 0.1 + i * 8.9 / 12;
    inclinado(x - 0.02, x + 0.02, YE + 0.015, ZF, YR + 0.015, ZR, 'liso', 0x446346);
  }
  for (let j = 1; j < 4; j++) {
    const z = ZF + j * (ZR - ZF) / 4;
    inclinado(0.1, 9.0, yf(z) + 0.012, z, yf(z + 0.05) + 0.012, z + 0.05, 'liso', 0x5d7f5c);
  }
  caja(0.1, 9.0, YR - 0.06, YR + 0.06, ZR - 0.1, ZR + 0.1, 'liso', 0x5d7f5c);
  // gable walls and reddish verge copings
  for (const x of [0.1, 9.0])
    cuad([x, YR, ZR], [x, YE - 0.03, ZB], [x, YE - 0.03, ZR], [x, YE - 0.03, ZF], 'liso', CREMA);
  for (const x of [0.1, 8.82]) {
    for (const ze of [ZF, ZB]) {
      inclinado(x, x + 0.18, YE + 0.14, ze, YR + 0.14, ZR, 'liso', 0x9b5b48);
      for (const xs of [x, x + 0.18])
        cuad([xs, YE - 0.02, ze], [xs, YR - 0.02, ZR], [xs, YR + 0.14, ZR], [xs, YE + 0.14, ze], 'liso', 0x9b5b48);
      pano(ze === ZF ? 'frente' : 'fondo', x, x + 0.18, YE - 0.02, YE + 0.14, ze, 'liso', 0x9b5b48);
    }
  }
  // brick chimneys
  for (const x of [4.0, 6.7]) {
    caja(x, x + 0.68, 6.9, 8.3, 6.7, 7.35, 'ladrillo', LADR);
    caja(x - 0.06, x + 0.74, 8.3, 8.4, 6.64, 7.41, 'ladrillo', 0xb56a4e);
    caja(x + 0.12, x + 0.56, 7.9, 8.16, 6.68, 6.72, 'liso', 0x3a2a24);
    caja(x + 0.14, x + 0.54, 8.4, 8.5, 6.85, 7.2, 'ladrillo', LADR);
  }

  // ---------- Back ----------
  caja(0.1, 9.0, 6.12, 6.34, 15.0, 15.3, 'liso', FASCIA);
  ventana('fondo', 0.9, 2.5, 4.5, 5.7, 15.3 - 0.0, op);
  ventana('fondo', 3.9, 5.5, 4.5, 5.7, 15.3, op);
  ventana('fondo', 7.0, 8.4, 4.5, 5.7, 15.3, op);
  ventana('fondo', 0.8, 3.0, 0.1, 2.3, 15.3, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 4.0, 5.5, 1.0, 2.3, 15.3, op);
  ventana('fondo', 7.1, 8.4, 1.0, 2.2, 20.72, op);
  ventana('izq', 17.0, 18.6, 1.0, 2.2, 6.5, op);
}
