export const medidas = { ancho: 6.5, fondo: 9.0, alto: 4.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9795c, BR2 = 0x94664c, CON = 0xa39a85, CON2 = 0x8d8574;
  const WOOD = 0xa8713f, WOOD2 = 0x6e4524, DARK = 0x2e2825, GL = 0x2c3538, PIPE = 0x8b9390;
  const X0 = 0.08, X1 = 6.42, ZB = 8.92;
  const HR = 3.3, HP = 3.6, HB = 2.35, ZR = 1.6;

  // --- Main volumes ---
  caja(X0, X1, 0, HR, ZR, ZB, 'ladrillo', BR);
  caja(3.5, X1, 0, HR, 0, ZR, 'ladrillo', BR);
  caja(X0, 3.5, HB, HR, 0, ZR, 'concreto', CON2);
  caja(X0, 0.36, 0, HB, 0, ZR, 'ladrillo', BR);
  // oblique brick return leading into the entrance
  cuad([3.5, 0, 0], [2.95, 0, ZR], [2.95, HB, ZR], [3.5, HB, 0], 'ladrillo', BR2);

  // --- Parapets and roof ---
  techo(X0 + 0.22, X1 - 0.22, 0.22, ZB - 0.22, HR + 0.01, 'concreto', 0x77736a);
  caja(X0, X1, HR, HP, 0, 0.22, 'ladrillo', BR);
  caja(X0, X1, HR, HP, ZB - 0.22, ZB, 'ladrillo', BR);
  caja(X0, X0 + 0.22, HR, HP, 0.22, ZB - 0.22, 'ladrillo', BR);
  caja(X1 - 0.22, X1, HR, HP, 0.22, ZB - 0.22, 'ladrillo', BR);
  // brick-on-edge coping
  caja(X0, X1, HP, HP + 0.05, -0.02, 0.24, 'ladrillo', BR2);
  caja(X0, X1, HP, HP + 0.05, ZB - 0.24, ZB, 'ladrillo', BR2);
  caja(X0, X0 + 0.24, HP, HP + 0.05, 0.24, ZB - 0.24, 'ladrillo', BR2);
  caja(X1 - 0.24, X1, HP, HP + 0.05, 0.24, ZB - 0.24, 'ladrillo', BR2);

  // --- Large projecting concrete beam ---
  caja(X0, 6.15, HB, 3.4, -0.4, 0, 'concreto', CON);
  for (const x of [1.65, 3.3, 4.85]) {
    pano('frente', x, x + 0.02, HB, 3.4, -0.405, 'concreto', 0x7c7463);
  }
  pano('frente', X0, 6.15, 3.33, 3.4, -0.406, 'concreto', 0x857d6c);
  // small dark fixture on the beam
  caja(2.7, 2.88, 2.82, 3.12, -0.46, -0.4, 'metal', DARK);

  // --- Recessed entrance: side window, timber door, dark glazed gap ---
  caja(0.36, 1.2, 0, 0.75, ZR - 0.15, ZR, 'concreto', CON);
  ventana('frente', 0.38, 1.18, 0.75, HB - 0.03, ZR, {vidrio: GL, marco: DARK, grosor: 0.05, ny: 2});

  const dx0 = 1.24, dx1 = 2.5, dm = (dx0 + dx1) / 2, dh = 2.3, dz = ZR - 0.07;
  caja(dx0, dx1, 0, dh, dz, ZR, 'liso', WOOD);
  const lw = dm - dx0, zl = dz - 0.006, t = 0.022;
  // diagonal boards, mirrored on both leaves (V pattern)
  for (let k = 0; k < 17; k++) {
    const yc = -0.05 - lw + 0.17 * (k + 1);
    let s0 = 0, s1 = lw;
    if (yc < 0.01) s0 = 0.01 - yc;
    if (yc + s1 > dh - t - 0.01) s1 = dh - t - 0.01 - yc;
    if (s1 - s0 < 0.04) continue;
    for (const d of [-1, 1]) {
      cuad([dm + d * s0, yc + s0, zl], [dm + d * s1, yc + s1, zl],
           [dm + d * s1, yc + s1 + t, zl], [dm + d * s0, yc + s0 + t, zl], 'liso', WOOD2);
    }
  }
  caja(dm - 0.015, dm + 0.015, 0, dh, dz - 0.015, dz, 'liso', WOOD2);
  caja(dx0 - 0.04, dx0 + 0.02, 0, HB, dz - 0.03, ZR, 'liso', WOOD2);
  caja(dx1 - 0.02, dx1 + 0.04, 0, HB, dz - 0.03, ZR, 'liso', WOOD2);
  caja(dm + 0.06, dm + 0.1, 0.95, 1.25, dz - 0.05, dz, 'metal', DARK);
  ventana('frente', 2.55, 2.94, 0.03, HB - 0.03, ZR, {vidrio: 0x1d2325, marco: DARK, grosor: 0.05});

  // --- Lettering on the brick wall ---
  aviso('frente', 4.0, 5.75, 1.92, 2.16, -0.012, 'BUGANVILIA', {fondo: BR, tinta: 0x2a211d});
  aviso('frente', 3.62, 6.2, 1.62, 1.86, -0.012, 'AV.CRA 45 147-12', {fondo: BR, tinta: 0x2a211d});
  caja(4.75, 4.98, 2.22, 2.32, -0.07, 0, 'metal', 0x39443d);
  // darker brick base course
  caja(3.5, X1, 0, 0.12, -0.025, 0, 'ladrillo', BR2);

  // --- Pipe rail along the roof edge ---
  caja(X0, X1, 3.8, 3.84, 0.09, 0.13, 'metal', PIPE);
  for (let i = 0; i < 6; i++) {
    const x = 0.12 + i * 1.244;
    caja(x, x + 0.035, HP, 3.8, 0.09, 0.13, 'metal', PIPE);
  }
  caja(X1 - 0.13, X1 - 0.09, 3.8, 3.84, 0.13, ZB - 0.1, 'metal', PIPE);
  for (let i = 1; i < 7; i++) {
    const z = 0.1 + i * 1.44;
    caja(X1 - 0.13, X1 - 0.09, HP, 3.8, z, z + 0.035, 'metal', PIPE);
  }

  // --- Dark pergola set back on the roof ---
  for (const z of [1.8, 4.2]) {
    caja(1.5, 5.9, 3.95, 4.15, z, z + 0.14, 'metal', 0x43332d);
    for (const x of [1.5, 3.63, 5.76]) {
      caja(x, x + 0.14, HR, 3.95, z, z + 0.14, 'metal', 0x43332d);
    }
  }
  for (let i = 0; i < 8; i++) {
    const x = 1.5 + i * 0.617;
    caja(x, x + 0.08, 4.0, 4.12, 1.94, 4.2, 'metal', 0x4c3a33);
  }

  // --- Right side: wide dark window under a concrete lintel ---
  ventana('der', 1.7, 4.3, 0.75, 2.2, X1, {vidrio: GL, marco: DARK, grosor: 0.06, nx: 3});
  caja(X1, X1 + 0.06, 2.2, 2.45, 1.5, 4.5, 'concreto', CON);
  caja(X1, X1 + 0.06, 0.65, 0.75, 1.5, 4.5, 'concreto', CON);
  ventana('der', 6.0, 7.4, 1.0, 2.2, X1, {vidrio: GL, marco: DARK, nx: 2});

  // --- Left side: mostly blank brick with a high window ---
  ventana('izq', 5.4, 7.0, 1.5, 2.2, X0, {vidrio: GL, marco: DARK, nx: 2});
  pano('izq', 0, ZB, HB, HB + 0.12, X0 - 0.01, 'concreto', CON2);

  // --- Back ---
  ventana('fondo', 0.8, 2.6, 0.95, 2.2, ZB, {vidrio: GL, marco: DARK, nx: 2});
  ventana('fondo', 4.5, 5.8, 0.95, 2.2, ZB, {vidrio: GL, marco: DARK, nx: 2});
  caja(3.1, 4.0, 0, 2.2, ZB, ZB + 0.05, 'liso', WOOD2);
  pano('fondo', X0, X1, HB, HB + 0.12, ZB + 0.01, 'concreto', CON2);
}
