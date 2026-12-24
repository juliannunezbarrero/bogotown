export const medidas = { ancho: 8.2, fondo: 7.5, alto: 3.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a4b38, LAD2 = 0x6f3a2c, PIEDRA = 0x8b7964, BLANCO = 0xe4e2dc;
  const OSC = 0x25282c, TEJA = 0x6d6a64, TEJA2 = 0x827e76, VERDE = 0x4c6634, PISO = 0x9a9186;
  const B = 0.75;           // raised garden / floor level
  const ZF = 1.3, ZB = 7.2; // house front and back planes
  const XL = 0.3, XR = 7.0, XP = 5.8, ZP = 5.2;
  const RX = 2.6;           // ridge position
  const R0 = 0, R1 = 7.9, RZ0 = 0.6, RZ1 = 7.45, G = 0.3;
  const top = x => x < RX ? 3.35 + 0.45 * x / RX : 3.8 - 0.7 * (x - RX) / (R1 - RX);
  const sof = x => top(x) - G;

  // ---------- raised plot and stone retaining wall ----------
  caja(0, 1.0, 0, B, 0.28, 7.5, 'concreto', VERDE);
  caja(1.0, 2.1, 0, B, 1.0, 7.5, 'concreto', PISO);
  caja(2.1, 7.92, 0, B, 0.28, 7.5, 'concreto', VERDE);
  caja(0, 1.0, 0, 1.05, 0, 0.28, 'concreto', PIEDRA);
  caja(2.1, 8.2, 0, 1.05, 0, 0.28, 'concreto', PIEDRA);
  caja(7.92, 8.2, 0, 1.05, 0.28, 7.5, 'concreto', PIEDRA);
  // entrance steps
  caja(1.0, 2.1, 0, 0.25, 0.1, 0.4, 'concreto', PISO);
  caja(1.0, 2.1, 0, 0.5, 0.4, 0.7, 'concreto', PISO);
  caja(1.0, 2.1, 0, B, 0.7, 1.0, 'concreto', PISO);

  // irregular stones on the retaining wall
  const tonos = [0x9c8a72, 0x75654f, 0xa3937c, 0x7f6e5a, 0x6b5c4a, 0x94806a];
  const piedras = (cara, a0, a1, p) => {
    const n = Math.max(2, Math.round((a1 - a0) / 0.42));
    const w = (a1 - a0) / n;
    for (let j = 0; j < 4; j++) for (let i = 0; i < n; i++) {
      const k = (i * 7 + j * 5 + i * j * 3) % 6;
      const s = (k - 2.5) * 0.016;
      const u0 = a0 + i * w + 0.05 + (j % 2) * 0.03, u1 = a0 + (i + 1) * w - 0.03;
      const v0 = 0.04 + j * 0.25, v1 = v0 + 0.2;
      const q = cara === 'frente'
        ? [[u0, v0 + 0.03, p], [u1 - 0.04, v0, p], [u1, v1 - 0.03 + s * 0.5, p], [u0 + 0.05, v1 + s * 0.5, p]]
        : [[p, v0 + 0.03, u0], [p, v0, u1 - 0.04], [p, v1 - 0.03 + s * 0.5, u1], [p, v1 + s * 0.5, u0 + 0.05]];
      cuad(q[0], q[1], q[2], q[3], 'concreto', tonos[k]);
    }
  };
  piedras('frente', 0, 1.0, -0.012);
  piedras('frente', 2.1, 8.2, -0.012);
  piedras('der', 0, 7.5, 8.2 - 0.001 + 0.001);

  // ---------- brick volumes ----------
  caja(XL, XR, B, 2.9, ZF, ZP, 'ladrillo', LAD);
  caja(XL, XP, B, 2.9, ZP, ZB, 'ladrillo', LAD);
  // brick up to the sloping soffit
  cuad([XL, 2.9, ZF], [RX, 2.9, ZF], [RX, sof(RX), ZF], [XL, sof(XL), ZF], 'ladrillo', LAD);
  cuad([RX, 2.9, ZF], [XR, 2.9, ZF], [XR, sof(XR), ZF], [RX, sof(RX), ZF], 'ladrillo', LAD);
  cuad([XL, 2.9, ZB], [RX, 2.9, ZB], [RX, sof(RX), ZB], [XL, sof(XL), ZB], 'ladrillo', LAD);
  cuad([RX, 2.9, ZB], [XP, 2.9, ZB], [XP, sof(XP), ZB], [RX, sof(RX), ZB], 'ladrillo', LAD);
  cuad([XP, 2.9, ZP], [XR, 2.9, ZP], [XR, sof(XR), ZP], [XP, sof(XP), ZP], 'ladrillo', LAD);
  pano('izq', ZF, ZB, 2.9, sof(XL), XL, 'ladrillo', LAD);
  pano('der', ZF, ZP, 2.9, sof(XR), XR, 'ladrillo', LAD);
  pano('der', ZP, ZB, 2.9, sof(XP), XP, 'ladrillo', LAD);
  // dark plinth
  caja(XL, XR + 0.03, B, B + 0.15, ZF - 0.03, ZF, 'ladrillo', LAD2);
  caja(XR, XR + 0.03, B, B + 0.15, ZF, ZP, 'ladrillo', LAD2);

  // ---------- low gable roof with deep white fascia ----------
  const faldon = (a, b) => {
    cuad([a, top(a), RZ0], [b, top(b), RZ0], [b, top(b), RZ1], [a, top(a), RZ1], 'concreto', TEJA);
    cuad([a, sof(a), RZ0], [b, sof(b), RZ0], [b, sof(b), RZ1], [a, sof(a), RZ1], 'liso', 0xcfccc4);
    for (const z of [RZ0, RZ1])
      cuad([a, sof(a), z], [b, sof(b), z], [b, top(b), z], [a, top(a), z], 'liso', BLANCO);
    // dark edge of the corrugated sheets above the fascia
    cuad([a, top(a) - 0.06, RZ0 - 0.02], [b, top(b) - 0.06, RZ0 - 0.02],
         [b, top(b) + 0.03, RZ0 - 0.02], [a, top(a) + 0.03, RZ0 - 0.02], 'concreto', 0x45423e);
    // corrugation
    const n = 30, w = (RZ1 - RZ0) / n;
    for (let i = 0; i < n; i++) {
      const z0 = RZ0 + i * w, zm = z0 + w * 0.5, z1 = z0 + w, h = 0.045;
      cuad([a, top(a) + 0.004, z0], [b, top(b) + 0.004, z0], [b, top(b) + h, zm], [a, top(a) + h, zm], 'concreto', TEJA2);
      cuad([a, top(a) + h, zm], [b, top(b) + h, zm], [b, top(b) + 0.004, z1], [a, top(a) + 0.004, z1], 'concreto', TEJA);
    }
  };
  faldon(R0, RX);
  faldon(RX, R1);
  pano('izq', RZ0, RZ1, sof(R0), top(R0), R0, 'liso', BLANCO);
  pano('der', RZ0, RZ1, sof(R1), top(R1), R1, 'liso', BLANCO);
  caja(RX - 0.13, RX + 0.13, 3.76, 3.88, RZ0, RZ1, 'concreto', TEJA);

  // ---------- front facade ----------
  // small barred window at the left
  ventana('frente', 0.5, 1.15, 1.45, 2.6, ZF, {vidrio: 0x59636a, marco: OSC, nx: 4, ny: 2});
  // mailbox beside the door
  caja(1.24, 1.43, 1.65, 1.95, ZF - 0.1, ZF, 'metal', 0xd4d2cb);
  // dark entrance door with vertical bars
  caja(1.5, 2.75, B, 2.8, ZF - 0.05, ZF, 'metal', OSC);
  pano('frente', 1.58, 2.22, B + 0.08, 2.72, ZF - 0.055, 'liso', 0x30363c);
  pano('frente', 2.3, 2.67, B + 0.08, 2.72, ZF - 0.055, 'vidrio', 0x3a444c);
  for (let i = 0; i < 9; i++) {
    const x = 1.6 + i * 0.128;
    caja(x, x + 0.025, B + 0.08, 2.72, ZF - 0.08, ZF - 0.05, 'metal', 0x15181b);
  }
  caja(2.16, 2.2, 1.65, 1.9, ZF - 0.12, ZF - 0.05, 'metal', 0xb5b2a8);
  // large window with cream blinds, grille and sign
  ventana('frente', 3.65, 5.75, 1.3, 2.65, ZF, {vidrio: 0xb9b48f, marco: OSC, grosor: 0.08, nx: 3, ny: 1});
  for (let i = 1; i < 14; i++) {
    const x = 3.65 + i * 0.15;
    caja(x - 0.008, x + 0.008, 1.36, 2.59, ZF - 0.04, ZF, 'metal', 0x77735f);
  }
  for (let j = 1; j < 4; j++)
    caja(3.72, 5.68, 1.3 + j * 0.34, 1.316 + j * 0.34, ZF - 0.04, ZF, 'metal', 0x77735f);
  aviso('frente', 4.43, 4.97, 1.95, 2.45, ZF - 0.075, 'J', {fondo: 0xc9c7a8, tinta: 0x1f3f91});
  caja(3.58, 5.82, 1.2, 1.3, ZF - 0.1, ZF, 'ladrillo', LAD2);
  // narrow window by the corner
  ventana('frente', 6.15, 6.8, 1.3, 2.65, ZF, {vidrio: 0x7d8580, marco: OSC, nx: 2, ny: 2});

  // ---------- right side ----------
  ventana('der', 1.55, 2.85, 1.3, 2.65, XR, {vidrio: 0x8b9189, marco: OSC, nx: 3, ny: 2});
  caja(XR, XR + 0.09, 1.2, 1.3, 1.48, 2.92, 'ladrillo', LAD2);
  // slim white posts under the eave
  const poste = (x, z) => caja(x, x + 0.13, B, sof(x) + 0.03, z, z + 0.13, 'liso', BLANCO);
  poste(7.5, 0.85);
  poste(7.5, 3.1);
  poste(7.5, 5.15);
  poste(7.5, 7.1);
  // recessed side porch with green door
  caja(XP, 7.75, B, B + 0.06, ZP, 7.35, 'concreto', PISO);
  caja(XP, XP + 0.05, B + 0.06, 2.75, 5.4, 6.25, 'metal', 0x1f5a41);
  pano('der', 5.5, 6.15, 1.7, 2.62, XP + 0.055, 'vidrio', 0x4d6259);
  ventana('der', 6.4, 7.05, 1.4, 2.65, XP, {vidrio: 0x6d7776, marco: BLANCO, nx: 2, ny: 1});

  // ---------- left side and back (inferred) ----------
  ventana('izq', 2.3, 3.5, 1.45, 2.6, XL, {vidrio: 0x66717a, marco: OSC, nx: 3, ny: 1});
  ventana('izq', 5.0, 6.0, 1.45, 2.6, XL, {vidrio: 0x66717a, marco: OSC, nx: 2, ny: 1});
  ventana('fondo', 0.9, 2.3, 1.45, 2.6, ZB, {vidrio: 0x66717a, marco: OSC, nx: 3, ny: 1});
  caja(2.9, 3.8, B, 2.75, ZB, ZB + 0.05, 'metal', OSC);
  ventana('fondo', 4.2, 5.4, 1.45, 2.6, ZB, {vidrio: 0x66717a, marco: OSC, nx: 2, ny: 1});
}
