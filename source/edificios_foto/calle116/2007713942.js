export const medidas = { ancho: 10.1, fondo: 31.2, alto: 6.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 31.2;
  const NEGRO = 0x222325, NEGRO2 = 0x2b2c2f, RIB = 0x34353a, OSC = 0x151618;
  const GRIS = 0x9a978f, CREMA = 0xb9b09a, TEJA = 0xa9a7a0, TEJA2 = 0x96948d, LETRA = 0xcfcfcb;

  // ---------- Main volume ----------
  caja(0, W, 0, 5.0, 0.2, D, 'concreto', GRIS);

  // ---------- Black street front ----------
  // pilasters
  caja(0, 0.45, 0, 3.75, 0, 0.2, 'liso', NEGRO);
  caja(W - 0.3, W, 0, 3.75, 0, 0.2, 'liso', NEGRO);
  // tall sign fascia / parapet, projecting slightly
  caja(0, W, 3.75, 5.4, -0.1, 0.4, 'liso', NEGRO2);
  caja(0, W, 5.4, 5.46, -0.13, 0.43, 'metal', 0x3a3b3e);
  caja(0, W, 3.7, 3.78, -0.13, 0.2, 'metal', OSC);
  // fascia panel joints
  for (let i = 1; i < 4; i++) {
    const x = i * W / 4;
    pano('frente', x - 0.012, x + 0.012, 3.8, 4.1, -0.105, 'liso', OSC);
    pano('frente', x - 0.012, x + 0.012, 5.1, 5.38, -0.105, 'liso', OSC);
  }

  // ribbed metal closure, recessed under the fascia
  const sx0 = 0.45, sx1 = W - 0.3;
  pano('frente', sx0, sx1, 0, 3.7, 0.18, 'metal', NEGRO);
  const n = 44, paso = (sx1 - sx0) / n;
  for (let i = 0; i < n; i++) {
    const x = sx0 + i * paso;
    caja(x + paso * 0.25, x + paso * 0.75, 0.1, 3.42, 0.12, 0.2, 'metal', RIB);
  }
  // rails and door leaf joints
  caja(sx0, sx1, 0, 0.1, 0.08, 0.2, 'metal', OSC);
  caja(sx0, sx1, 3.42, 3.5, 0.08, 0.2, 'metal', RIB);
  for (const x of [2.8, 5.15, 7.5]) {
    caja(x - 0.03, x + 0.03, 0.1, 3.42, 0.09, 0.2, 'metal', OSC);
  }
  caja(5.24, 5.3, 1.0, 1.35, 0.05, 0.2, 'metal', 0x55565a);
  // dark transom slit in the shadow of the fascia
  rejilla(sx0, sx1, 3.5, 3.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.17, {vidrio: 0x17191c, marco: OSC, grosor: 0.03, saliente: 0.03});
  }, {margenX: 0.02, margenY: 0.01});

  // ---------- Sign: round logo + lettering ----------
  aviso('frente', 3.2, 7.95, 4.22, 4.98, -0.12, 'GLOBAL FAMILY', {fondo: NEGRO2, tinta: LETRA});
  const cx = 2.62, cy = 4.62, zl = -0.125, N = 24;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const r0 = 0.41, r1 = 0.49;
    cuad(
      [cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), zl],
      [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), zl],
      [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), zl],
      [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), zl],
      'liso', LETRA);
  }
  // two stylised figures inside the ring
  for (const s of [-1, 1]) {
    const fx = cx + s * 0.11;
    cuad([fx - 0.1, cy - 0.27, zl], [fx + 0.1, cy - 0.27, zl],
         [fx + 0.075, cy + 0.08, zl], [fx - 0.075, cy + 0.08, zl], 'liso', LETRA);
    cuad([fx, cy + 0.1, zl], [fx + 0.075, cy + 0.18, zl],
         [fx, cy + 0.27, zl], [fx - 0.075, cy + 0.18, zl], 'liso', LETRA);
  }

  // side returns of the parapet, tying it to the shed behind
  caja(0, 0.18, 5.0, 5.3, 0.4, 3, 'concreto', GRIS);
  caja(W - 0.18, W, 5.0, 5.3, 0.4, 3, 'concreto', GRIS);
  techo(0.18, W - 0.18, 0.4, 3, 5.02, 'concreto', 0x85827b);

  // ---------- Raised shed roofs behind the parapet ----------
  const xm = 4.6, zf = 3, yL = 5.72, yR = 6.12, yB = 5.25;
  // front walls
  caja(0, xm, 5.0, yL, zf, zf + 0.2, 'liso', CREMA);
  caja(xm, W, 5.0, yR, zf, zf + 0.2, 'liso', 0x8d8f8e);
  // clerestory glazing on the higher right half
  rejilla(xm, W, 5.38, 6.04, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, zf, {vidrio: 0x8b979b, marco: 0x6b6d6c, grosor: 0.05, saliente: 0.05, nx: 2});
  }, {margenX: 0.05, margenY: 0.02});
  // back wall top
  caja(0, W, 5.0, yB, D - 0.2, D, 'concreto', GRIS);
  // sloping side gables and the step between both roofs
  cuad([0, 5, zf], [0, 5, D], [0, yB, D], [0, yL, zf], 'concreto', GRIS);
  cuad([W, 5, zf], [W, 5, D], [W, yB, D], [W, yR, zf], 'concreto', GRIS);
  cuad([xm, 5, zf], [xm, 5, D], [xm, yB, D], [xm, yR, zf], 'liso', CREMA);

  // corrugated sheets, in alternating strips with a few translucent ones
  function cubierta(x0, x1, y0, num, claros) {
    const w = (x1 - x0) / num;
    const pend = (yB - y0) / (D - zf);
    const ze = zf - 0.22, ye = y0 + 0.02 - pend * 0.22;
    for (let i = 0; i < num; i++) {
      const a = x0 + i * w, b = a + w;
      inclinado(a, b, ye, ze, yB + 0.02, D, 'metal', i % 2 ? TEJA : TEJA2);
      if (claros.indexOf(i) >= 0) {
        for (const z of [8, 16, 24]) {
          const h0 = y0 + 0.035 + pend * (z - zf);
          inclinado(a, b, h0, z, h0 + pend * 3, z + 3, 'liso', 0xc9cec6);
        }
      }
      // wavy eave edge
      caja(a + w * 0.2, a + w * 0.8, y0 - 0.05, y0 + 0.05, ze, zf + 0.05, 'concreto', i % 2 ? 0xb8b5ab : 0x8b8880);
    }
  }
  cubierta(0, xm, yL, 16, [4, 11]);
  cubierta(xm, W, yR, 20, [5, 14]);

  // ---------- Party walls: plain, with faint structural bays ----------
  for (let i = 1; i < 6; i++) {
    const z = i * D / 6;
    pano('izq', z - 0.12, z + 0.12, 0, 5, 0, 'concreto', 0x8a877f);
    pano('der', z - 0.12, z + 0.12, 0, 5, W, 'concreto', 0x8a877f);
  }

  // ---------- Back wall ----------
  pano('fondo', 4.2, 5.3, 0, 2.2, D, 'metal', 0x4a4c4e);
  ventana('fondo', 1.2, 3.0, 2.4, 3.5, D - 0.07, {vidrio: 0x5f6c70, marco: 0x55575a, nx: 3});
  ventana('fondo', 6.9, 8.7, 2.4, 3.5, D - 0.07, {vidrio: 0x5f6c70, marco: 0x55575a, nx: 3});
}
