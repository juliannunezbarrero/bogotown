export const medidas = { ancho: 12.7, fondo: 24.3, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x96604c, BAND = 0xb87363, PL = 0xa39a86, COP = 0x4a4540;
  const MARCO = 0xd5d2c8, VID = 0x7d8a90, BEIGE = 0xa89a72, MURO = 0xa3966c;
  const ROOF = 0x77746e;
  const TOP = 14.6, LOSA = 13.6, PB = 3.0, H = 2.65;

  // ---- main volumes, party walls in stained plaster ----
  caja(0.2, 3.6, 0, LOSA, 0.2, 11.9, 'concreto', PL);
  caja(3.6, 7.0, 0, LOSA, 1.8, 11.9, 'concreto', PL);
  caja(7.0, 12.7, 0, LOSA, 3.25, 11.35, 'concreto', PL);
  caja(5.2, 8.0, 0, LOSA - 0.05, 11.3, 16.1, 'concreto', PL);
  caja(0.5, 5.4, 0, LOSA, 16.9, 24.3, 'concreto', PL);
  caja(5.4, 12.6, 0, LOSA, 16.0, 24.3, 'concreto', PL);

  // ---- brick facade: three stepped planes joined by oblique walls ----
  caja(0.2, 3.6, 0, TOP, 0, 0.2, 'ladrillo', BR);
  caja(4.5, 7.0, 0, TOP, 1.6, 1.8, 'ladrillo', BR);
  caja(7.8, 12.7, 0, TOP, 3.05, 3.25, 'ladrillo', BR);
  const chaflanes = [[3.6, 0, 4.5, 1.6], [7.0, 1.6, 7.8, 3.05]];
  const obl = (c, y0, y1, d, mat, col) => {
    const dx = c[2] - c[0], dz = c[3] - c[1], l = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / l * d, nz = -dx / l * d;
    cuad([c[0] + nx, y0, c[1] + nz], [c[2] + nx, y0, c[3] + nz],
         [c[2] + nx, y1, c[3] + nz], [c[0] + nx, y1, c[1] + nz], mat, col);
  };
  for (const c of chaflanes) {
    obl(c, 0, TOP, 0, 'ladrillo', BR);
    cuad([c[0], LOSA, c[1]], [c[2], LOSA, c[3]], [c[2], LOSA, c[3] + 0.2], [c[0], LOSA, c[3] + 0.2], 'concreto', ROOF);
    cuad([c[0], TOP + 0.08, c[1] - 0.05], [c[2], TOP + 0.08, c[3] - 0.05],
         [c[2], TOP + 0.08, c[3] + 0.22], [c[0], TOP + 0.08, c[1] + 0.22], 'liso', COP);
    obl(c, TOP - 0.02, TOP + 0.08, 0.05, 'liso', COP);
  }

  // salmon bands above every row of windows
  for (let i = 0; i < 5; i++) {
    const y0 = i === 0 ? 2.55 : PB + (i - 1) * H + 2.3;
    const y1 = y0 + 0.45;
    caja(0.2, 3.62, y0, y1, -0.04, 0.02, 'liso', BAND);
    caja(4.5, 7.02, y0, y1, 1.56, 1.62, 'liso', BAND);
    caja(7.8, 12.7, y0, y1, 3.01, 3.07, 'liso', BAND);
    for (const c of chaflanes) obl(c, y0, y1, 0.04, 'liso', BAND);
  }

  // dark copings on the front
  caja(0.2, 3.62, TOP, TOP + 0.08, -0.05, 0.24, 'liso', COP);
  caja(4.5, 7.02, TOP, TOP + 0.08, 1.55, 1.84, 'liso', COP);
  caja(7.8, 12.7, TOP, TOP + 0.08, 3.0, 3.29, 'liso', COP);

  // ---- upper floor windows ----
  const cortina = [0xaeb0aa, 0x8d979a, 0xb4b5ae, 0x7f8c92];
  for (let f = 0; f < 4; f++) {
    const y = PB + f * H, a = y + 0.85, b = y + 2.25;
    // left bay: large fixed pane and narrow side lights
    ventana('frente', 0.5, 1.15, a, b, 0, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', 1.15, 2.7, a, b, 0, {vidrio: cortina[f], marco: MARCO, grosor: 0.05});
    ventana('frente', 2.7, 3.3, a, b, 0, {vidrio: VID, marco: MARCO, grosor: 0.05});
    caja(0.42, 3.38, a - 0.08, a, -0.08, 0.02, 'concreto', 0x9a8f80);
    // middle bay
    ventana('frente', 4.65, 5.15, a, b, 1.6, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', 5.15, 6.75, a, b, 1.6, {vidrio: cortina[(f + 2) % 4], marco: MARCO, grosor: 0.05, nx: 2});
    caja(4.6, 6.82, a - 0.08, a, 1.52, 1.62, 'concreto', 0x9a8f80);
    // right section: small bathroom window and wide window
    ventana('frente', 8.0, 8.85, y + 1.3, y + 2.1, 3.05, {vidrio: 0x5f6b70, marco: MARCO, grosor: 0.05, nx: 2});
    ventana('frente', 9.3, 12.2, a, b, 3.05, {vidrio: cortina[(f + 1) % 4], marco: MARCO, grosor: 0.06, nx: f === 2 ? 5 : 3});
    caja(9.22, 12.28, a - 0.08, a, 2.97, 3.07, 'concreto', 0x9a8f80);
  }

  // ---- ground floor ----
  ventana('frente', 0.6, 3.2, 0.95, 2.4, 0, {vidrio: 0xb9b9b0, marco: MARCO, nx: 4});
  for (let i = 0; i < 14; i++) {
    const x = 0.68 + i * 0.187;
    caja(x, x + 0.025, 0.95, 2.4, -0.09, 0.0, 'metal', 0xd8d5c8);
  }
  caja(4.75, 5.75, 0, 2.3, 1.54, 1.62, 'metal', 0x6d5a45);
  ventana('frente', 5.95, 6.8, 0.95, 2.35, 1.6, {vidrio: VID, marco: MARCO, nx: 2});
  caja(8.0, 10.6, 0, 2.4, 2.98, 3.07, 'metal', BEIGE);
  for (let i = 1; i < 8; i++) {
    const x = 8.0 + i * 0.325;
    caja(x - 0.02, x + 0.02, 0.05, 2.35, 2.95, 2.99, 'metal', 0x8d8060);
  }
  ventana('frente', 10.95, 12.3, 0.95, 2.35, 3.05, {vidrio: 0xa9aca6, marco: MARCO, nx: 3});

  // ---- front yard with its fence and gates ----
  const F = -1.3, SUELO = 0x8b5a4a;
  caja(0, 12.7, 0, 0.06, F, 0.02, 'concreto', SUELO);
  caja(3.6, 12.7, 0, 0.06, 0.02, 1.62, 'concreto', SUELO);
  caja(7.0, 12.7, 0, 0.06, 1.62, 3.06, 'concreto', SUELO);
  caja(0, 0.22, 0, 2.5, F, 0.1, 'ladrillo', BR);
  caja(12.52, 12.7, 0, 2.5, F, 3.1, 'ladrillo', BR);
  caja(0.22, 6.0, 0, 1.1, F, F + 0.16, 'ladrillo', MURO);
  caja(0.22, 6.0, 1.1, 1.16, F - 0.03, F + 0.19, 'concreto', 0xb0a47c);
  caja(0.22, 12.52, 2.38, 2.5, F, F + 0.12, 'metal', BEIGE);
  // solid brick pier
  caja(4.7, 5.6, 1.16, 2.38, F + 0.01, F + 0.15, 'ladrillo', BR);
  for (const x of [1.7, 3.2, 4.62, 5.6]) caja(x, x + 0.08, 1.1, 2.4, F + 0.02, F + 0.12, 'metal', BEIGE);
  for (let i = 0; i < 38; i++) {
    const x = 0.34 + i * 0.14;
    if (x > 4.6 && x < 5.65) continue;
    caja(x, x + 0.025, 1.14, 2.4, F + 0.05, F + 0.08, 'metal', BEIGE);
  }
  // gate leaves: panelled base, bars above
  const xs = [6.0, 7.6, 9.2, 10.8, 12.5];
  for (const x of xs) caja(x - 0.06, x + 0.06, 0, 2.5, F - 0.02, F + 0.12, 'metal', BEIGE);
  for (let k = 0; k < 4; k++) {
    const a = xs[k] + 0.06, b = xs[k + 1] - 0.06, m = (a + b) / 2;
    caja(a, b, 0.05, 0.95, F + 0.03, F + 0.08, 'metal', 0x9f926b);
    caja(a, b, 0.93, 1.02, F, F + 0.1, 'metal', BEIGE);
    caja(a, b, 0.05, 0.13, F, F + 0.1, 'metal', BEIGE);
    caja(m - 0.03, m + 0.03, 0.05, 2.4, F, F + 0.1, 'metal', BEIGE);
    for (const r of [[a, m - 0.03], [m + 0.03, b]]) {
      const z = F + 0.015;
      cuad([r[0], 0.13, z], [r[0] + 0.05, 0.13, z], [r[1], 0.93, z], [r[1] - 0.05, 0.93, z], 'metal', 0xb9ab82);
      cuad([r[1] - 0.05, 0.13, z], [r[1], 0.13, z], [r[0] + 0.05, 0.93, z], [r[0], 0.93, z], 'metal', 0xb9ab82);
    }
    for (let i = 1; i < 11; i++) {
      const x = a + (b - a) * i / 11;
      caja(x - 0.012, x + 0.012, 1.0, 2.4, F + 0.04, F + 0.07, 'metal', BEIGE);
    }
  }

  // ---- roof and parapets ----
  techo(0.4, 3.6, 0.2, 11.7, LOSA + 0.02, 'concreto', ROOF);
  techo(3.6, 7.0, 1.8, 11.7, LOSA + 0.02, 'concreto', ROOF);
  techo(7.0, 12.5, 3.25, 11.15, LOSA + 0.02, 'concreto', ROOF);
  techo(0.7, 5.4, 17.1, 24.1, LOSA + 0.02, 'concreto', ROOF);
  techo(5.4, 12.4, 16.2, 24.1, LOSA + 0.02, 'concreto', ROOF);
  const pret = (x0, x1, z0, z1, h) => {
    caja(x0, x1, LOSA, h, z0, z1, 'concreto', PL);
    caja(x0, x1, h, h + 0.06, z0, z1, 'concreto', COP);
  };
  pret(0.2, 0.4, 0.2, 11.9, 14.5);
  pret(12.5, 12.7, 3.25, 11.35, 14.5);
  pret(0.4, 7.0, 11.7, 11.9, 14.2);
  pret(7.0, 12.5, 11.15, 11.35, 14.2);
  pret(0.5, 0.7, 16.9, 24.3, 14.2);
  pret(12.4, 12.6, 16.0, 24.3, 14.2);
  pret(0.7, 12.4, 24.1, 24.3, 14.2);
  pret(0.7, 5.4, 16.9, 17.1, 14.2);
  pret(5.4, 12.4, 16.0, 16.2, 14.2);

  // damp stains along the top of the exposed right wall
  for (let i = 0; i < 9; i++) {
    const z = 3.3 + i * 0.88;
    pano('der', z, z + 0.86, 13.65 - ((i * 5) % 4) * 0.17, 14.5, 12.715 - 0.015 + 0.0, 'concreto', 0x706a5e);
  }

  // ---- TV antennas ----
  const antena = (x, z) => {
    caja(x - 0.025, x + 0.025, LOSA, 16.2, z - 0.025, z + 0.025, 'metal', 0x55565a);
    caja(x - 0.6, x + 0.6, 15.85, 15.89, z - 0.02, z + 0.02, 'metal', 0x55565a);
    for (let i = 0; i < 6; i++) {
      const a = x - 0.55 + i * 0.22, w = 0.38 - i * 0.04;
      caja(a - 0.012, a + 0.012, 15.86, 15.885, z - w, z + w, 'metal', 0x55565a);
    }
  };
  antena(3.0, 3.5);
  antena(11.6, 8.5);

  // ---- back facade and light wells ----
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 0.2 : PB + (f - 1) * H;
    const a = y + 0.9, b = y + 2.2;
    ventana('fondo', 1.2, 3.6, a, b, 24.3, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 5.0, 5.8, y + 1.3, y + 2.1, 24.3, {vidrio: VID, marco: MARCO});
    ventana('fondo', 7.0, 7.8, y + 1.3, y + 2.1, 24.3, {vidrio: VID, marco: MARCO});
    ventana('fondo', 9.2, 11.8, a, b, 24.3, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 1.4, 3.6, a, b, 11.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 9.2, 11.4, a, b, 11.35, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 1.6, 3.8, a, b, 16.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 9.2, 11.4, a, b, 16.0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 12.8, 14.6, a, b, 8.0, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 13.4, 15.2, a, b, 5.2, {vidrio: VID, marco: MARCO, nx: 2});
  }
}
