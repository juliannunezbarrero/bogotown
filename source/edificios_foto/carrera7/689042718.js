export const medidas = { ancho: 40.8, fondo: 20.8, alto: 20.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa07c62, LAD2 = 0x8f6d56, CON = 0xb9b2a3, CON2 = 0xa39d90;
  const OSC = 0x23282c, VID = 0x2f3a42, CLARO = 0x8fa3ad, MAR = 0x25272a;
  const X0 = 0.2, X1 = 40.4, W = 40.6;
  const ZF = 1.6, ZB = 20.6;
  const N = 5, H = 3.0, B0 = 2.5, YR = 17.5;
  const L = k => B0 + H * k;

  // ---------- main masses (with the two side light wells) ----------
  caja(X0, X1, 0, YR, ZF, 12.6, 'ladrillo', LAD);
  caja(1.75, 38.75, 0, YR, 12.6, 15.55, 'ladrillo', LAD2);
  caja(X0, X1, 0, YR, 15.55, ZB, 'ladrillo', LAD);

  // ---------- front: brick end piers ----------
  caja(X0, 1.1, 0, 18.9, 0.04, ZF, 'ladrillo', LAD2);
  caja(39.5, X1, 0, 18.9, 0.04, ZF, 'ladrillo', LAD2);

  // ---------- front: flush window volumes ----------
  const llenos = [[8.0, 11.9], [17.6, 23.0], [28.7, 32.6]];
  for (const [a, b] of llenos) {
    caja(a, b, B0, YR, 0.05, ZF, 'ladrillo', LAD);
    // ground floor supports
    caja(a, a + 0.6, 0, B0, 0.1, ZF, 'ladrillo', LAD2);
    caja(b - 0.6, b, 0, B0, 0.1, ZF, 'ladrillo', LAD2);
  }

  const balcones = [[1.1, 8.0], [11.9, 17.6], [23.0, 28.7], [32.6, 39.5]];

  for (let k = 0; k < N; k++) {
    const y = L(k);
    const zf = k === 0 ? -0.5 : 0;

    // floor slab and continuous brick band
    caja(1.1, 39.5, y, y + 0.6, zf + 0.02, ZF, 'concreto', CON2);
    caja(k === 0 ? 0.6 : 1.1, k === 0 ? 40.0 : 39.5, y, y + 1.2, zf, zf + 0.2, 'ladrillo', LAD);
    // thin sill line on the band
    caja(1.1, 39.5, y + 1.2, y + 1.26, zf - 0.03, zf + 0.23, 'concreto', 0xa38a74);

    // recessed balconies
    for (let i = 0; i < balcones.length; i++) {
      const [a, b] = balcones[i];
      const extremo = i === 0 || i === 3;
      ventana('frente', a + 0.1, b - 0.1, y + 0.65, y + 2.85, ZF,
        { vidrio: (k === 0 || (k + i) % 4 === 3) ? 0x55646b : VID, marco: MAR, nx: extremo ? 5 : 4, ny: 1 });
      baranda('frente', a, b, y + 1.26, zf + 0.1, { alto: 0.5, color: 0x1f2123, cada: 0.3 });
      if (extremo) {
        const c = (a + b) / 2;
        caja(c - 0.1, c + 0.1, y + 0.6, y + H, ZF - 0.25, ZF, 'metal', MAR);
      }
    }

    // flush bays: pale panel beside a large window
    const y0 = y + 1.28, y1 = y + 2.95;
    caja(8.0, 9.0, y0, y1 + 0.05, 0.01, 0.2, 'concreto', CON);
    ventana('frente', 9.05, 11.85, y0, y1, 0.05, { vidrio: CLARO, marco: MAR, nx: 2, ny: 1 });
    caja(31.6, 32.6, y0, y1 + 0.05, 0.01, 0.2, 'concreto', CON);
    ventana('frente', 28.75, 31.55, y0, y1, 0.05, { vidrio: CLARO, marco: MAR, nx: 2, ny: 1 });
    // centre
    ventana('frente', 17.7, 19.7, y0, y1, 0.05, { vidrio: CLARO, marco: MAR, nx: 2, ny: 1 });
    ventana('frente', 20.9, 22.9, y0, y1, 0.05, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  }

  // ---------- ground floor ----------
  // garage at the left
  pano('frente', 1.3, 7.8, 0, 2.3, ZF - 0.04, 'metal', OSC);
  for (let i = 0; i <= 10; i++) {
    const x = 1.3 + i * 0.64;
    caja(x, x + 0.07, 0, 2.3, ZF - 0.12, ZF, 'metal', 0x34393d);
  }
  caja(1.1, 8.0, 2.25, 2.5, ZF - 0.2, ZF, 'concreto', CON2);
  // garden-level windows
  ventana('frente', 8.9, 11.0, 0.8, 2.2, ZF, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  ventana('frente', 12.3, 17.2, 0.6, 2.3, ZF, { vidrio: VID, marco: MAR, nx: 4, ny: 1 });
  ventana('frente', 18.6, 22.0, 0.8, 2.2, ZF, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
  ventana('frente', 33.0, 39.1, 0.5, 2.3, ZF, { vidrio: VID, marco: MAR, nx: 5, ny: 1 });
  // pedestrian entrance: timber door and glazing
  caja(24.0, 25.6, 0, 2.35, ZF - 0.1, ZF, 'liso', 0x5a3020);
  ventana('frente', 25.7, 28.4, 0.05, 2.35, ZF, { vidrio: OSC, marco: MAR, nx: 3, ny: 1 });
  caja(23.5, 28.7, 0, 0.12, 0.3, ZF, 'concreto', CON2);
  // low planters
  caja(11.9, 17.6, 0, 0.45, 0.4, 0.7, 'ladrillo', LAD2);
  caja(32.6, 39.5, 0, 0.4, 0.4, 0.7, 'ladrillo', LAD2);

  // ---------- roof slab, fascias, parapets ----------
  caja(X0, X1, YR, 17.7, 0.06, 12.6, 'concreto', CON2);
  caja(1.75, 38.75, YR, 17.7, 12.6, 15.55, 'concreto', CON2);
  caja(X0, X1, YR, 17.7, 15.55, ZB, 'concreto', CON2);
  for (const [a, b] of [[1.1, 8.0], [32.6, 39.5]]) {
    caja(a, b, 17.45, 18.15, -0.1, 0.2, 'concreto', CON);
    baranda('frente', a, b, 18.15, 0.05, { alto: 0.7, color: 0x3a3d40, cada: 0.3 });
    // exposed joists under the terrace edge
    for (let i = 0; i < 9; i++) {
      const x = a + 0.4 + i * 0.74;
      caja(x, x + 0.14, 17.25, YR, 0.05, ZF, 'concreto', CON2);
    }
  }
  caja(8.0, 32.6, 17.45, 18.7, 0, 0.25, 'ladrillo', LAD);
  caja(8.0, 32.6, 18.7, 18.78, -0.04, 0.29, 'concreto', CON);
  baranda('frente', 8.0, 32.6, 18.78, 0.12, { alto: 0.4, color: 0x55595c, cada: 0.6 });
  // side and rear parapets
  for (const [a, b] of [[X0, X0 + 0.2], [X1 - 0.2, X1]]) {
    caja(a, b, 17.7, 18.5, ZF, 12.6, 'ladrillo', LAD2);
    caja(a, b, 17.7, 18.5, 15.55, ZB, 'ladrillo', LAD2);
  }
  caja(1.75, 1.95, 17.7, 18.5, 12.6, 15.55, 'ladrillo', LAD2);
  caja(38.55, 38.75, 17.7, 18.5, 12.6, 15.55, 'ladrillo', LAD2);
  for (const z of [12.4, 15.55]) {
    caja(X0, 1.95, 17.7, 18.5, z, z + 0.2, 'ladrillo', LAD2);
    caja(38.55, X1, 17.7, 18.5, z, z + 0.2, 'ladrillo', LAD2);
  }
  caja(X0, X1, 17.7, 18.5, ZB - 0.2, ZB, 'ladrillo', LAD2);

  // ---------- set-back rooftop volumes ----------
  caja(3.8, 7.4, 17.7, 20.6, 3.8, 8.5, 'concreto', CON);
  caja(9.5, 30.5, 17.7, 20.1, 6.5, 17.0, 'ladrillo', LAD);
  caja(9.2, 30.8, 20.1, 20.35, 6.0, 17.3, 'concreto', CON2);
  rejilla(10, 30, 17.95, 19.95, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 6.5, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    ventana('fondo', a0, a1, y0 + 0.5, y1, 17.0, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  }, { margenX: 0.3, margenY: 0 });
  caja(31.8, 38.2, 17.7, 20.0, 4.2, 11.5, 'concreto', CON);
  caja(31.5, 38.5, 20.0, 20.25, 3.7, 11.8, 'concreto', CON2);
  ventana('frente', 32.0, 38.0, 17.85, 19.9, 4.2, { vidrio: VID, marco: MAR, nx: 5, ny: 1 });
  // lift housing and vents
  caja(18.5, 22.0, 20.35, 20.7, 10.0, 13.5, 'concreto', CON2);
  caja(12.0, 12.7, 20.35, 20.65, 9.0, 9.7, 'metal', 0x8a8d8f);
  caja(27.0, 27.7, 20.35, 20.65, 12.0, 12.7, 'metal', 0x8a8d8f);

  // ---------- rear facade ----------
  for (let k = 0; k < N; k++) {
    const y = L(k);
    caja(X0, X1, y, y + 0.3, ZB - 0.1, ZB + 0.06, 'concreto', CON2);
    rejilla(1.0, 39.6, y + 1.15, y + 2.75, 10, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: i % 3 === 1 ? 0x55646b : VID, marco: MAR, nx: 2, ny: 1 });
    }, { margenX: 0.6, margenY: 0 });
  }
  rejilla(1.0, 39.6, 1.0, 2.1, 10, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  }, { margenX: 0.9, margenY: 0 });

  // ---------- sides: party walls with slab lines, windows in the light wells ----------
  for (let k = 0; k < N; k++) {
    const y = L(k);
    for (const [z0, z1] of [[ZF, 12.6], [15.55, ZB]]) {
      pano('izq', z0, z1, y, y + 0.3, X0 - 0.015, 'concreto', CON2);
      pano('der', z0, z1, y, y + 0.3, X1 + 0.015, 'concreto', CON2);
    }
    ventana('izq', 13.2, 14.9, y + 1.1, y + 2.6, 1.75, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    ventana('der', 13.2, 14.9, y + 1.1, y + 2.6, 38.75, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
  }
}
