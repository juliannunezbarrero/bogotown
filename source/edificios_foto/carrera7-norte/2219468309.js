export const medidas = { ancho: 18.2, fondo: 24.4, alto: 21.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const K = 4.4 / 18.1;            // the street facade is oblique to the lot
  const W = 18.1, F = 0.1, T = 1.6;
  const R = 18.9, H = 19.7, R2 = 17.0;
  const BR = 0xa8624a, BR2 = 0x94523d, CO = 0xb8ad90, GR = 0xa6a29c, LO = 0xc4bba6;
  const ME = 0xaeb2b3, OS = 0x25211f, MA = 0x9a6238, VI = 0x50606c, TE = 0x77736d;
  const P = (x, y, d) => [x, y, K * x + d];
  // quad parallel to the oblique facade, at depth d
  const fr = (x0, x1, y0, y1, d, m, c) =>
    cuad(P(x0, y0, d), P(x1, y0, d), P(x1, y1, d), P(x0, y1, d), m, c);
  // box that follows the oblique facade
  const sb = (x0, x1, y0, y1, d0, d1, m, c) => {
    fr(x0, x1, y0, y1, d0, m, c);
    cuad(P(x0, y0, d1), P(x0, y0, d0), P(x0, y1, d0), P(x0, y1, d1), m, c);
    cuad(P(x1, y0, d0), P(x1, y0, d1), P(x1, y1, d1), P(x1, y1, d0), m, c);
    cuad(P(x0, y1, d0), P(x1, y1, d0), P(x1, y1, d1), P(x0, y1, d1), m, c);
    cuad(P(x0, y0, d1), P(x1, y0, d1), P(x1, y0, d0), P(x0, y0, d0), m, c);
  };
  const sill = i => 3.35 + i * 2.6;

  // ---------- main volumes behind the facade ----------
  caja(0, W, 0, R, 6.2, 7.8, 'concreto', GR);
  caja(3.1, W, 0, R, 7.8, 9.8, 'concreto', GR);
  caja(0, W, 0, R2, 9.8, 14.3, 'concreto', GR);
  caja(0, 13.1, 0, R2, 14.3, 16.8, 'concreto', GR);
  caja(9.2, 13.1, 0, R2, 16.8, 17.4, 'concreto', GR);
  caja(9.2, W, 0, R2, 17.4, 24.3, 'concreto', GR);

  // side walls of the front part
  pano('izq', 0.1, 2.0, 2.8, R, 0, 'ladrillo', BR);
  pano('izq', 2.0, 6.2, 2.8, R, 0, 'concreto', GR);
  pano('izq', 1.6, 6.2, 0, 2.8, 0, 'concreto', GR);
  pano('der', K * W + F, 6.2, 2.8, R, W, 'concreto', GR);
  pano('der', K * W + T, 6.2, 0, 2.8, W, 'concreto', GR);

  // roofs
  cuad([0, R + 0.01, 0.1], [W, R + 0.01, K * W + F], [W, R + 0.01, 6.2], [0, R + 0.01, 6.2], 'concreto', TE);
  techo(0, W, 6.2, 7.8, R + 0.01, 'concreto', TE);
  techo(3.1, W, 7.8, 9.8, R + 0.01, 'concreto', TE);
  techo(0.2, W - 0.2, 9.8, 14.1, R2 + 0.01, 'concreto', TE);
  techo(0.2, 12.9, 14.1, 16.6, R2 + 0.01, 'concreto', TE);
  techo(9.4, W - 0.2, 17.6, 24.1, R2 + 0.01, 'concreto', TE);

  // ---------- front facade: x layout ----------
  sb(0, W, 2.8, 3.35, F, T, 'ladrillo', BR);
  fr(0, W, 2.8, 3.04, F - 0.015, 'ladrillo', BR2);
  // corner pier: brick below, stone above
  sb(0, 0.6, 3.35, 11.15, F, T, 'ladrillo', BR);
  sb(0.02, 0.6, 11.15, R, F, T, 'concreto', CO);
  // brick bays and piers
  sb(0.6, 2.35, 3.35, 18.45, F, T, 'ladrillo', BR);
  sb(2.35, 3.2, 3.35, 18.45, F, T, 'ladrillo', BR);
  sb(0.6, 5.05, 18.45, R, F, T, 'concreto', CO);
  sb(5.05, 6.75, 3.35, R, F, T, 'ladrillo', BR);
  sb(6.75, 11.4, 3.35, 18.45, F, T, 'concreto', CO);
  sb(6.75, 11.4, 18.45, R, F, T, 'ladrillo', BR);
  sb(11.4, 12.65, 3.35, R, F, T, 'ladrillo', BR);
  sb(12.65, 14.4, 18.45, R, F, T, 'ladrillo', BR);
  sb(14.4, 17.4, 3.35, R, F, T, 'ladrillo', BR);
  sb(17.4, W, 3.35, R, F, T, 'concreto', CO);

  // parapet
  sb(0, 5.05, R, H, F, F + 0.2, 'concreto', CO);
  sb(5.05, 17.4, R, H, F, F + 0.2, 'ladrillo', BR);
  sb(17.4, W, R, H, F, F + 0.2, 'concreto', CO);
  sb(0, W, H, H + 0.06, F - 0.04, F + 0.24, 'metal', 0x5b4c48);
  caja(0, 0.2, R, H, 0.35, 3.2, 'concreto', GR);
  pano('izq', 0.12, 2.0, R, H, 0, 'ladrillo', BR);
  caja(W - 0.2, W, R, H, 4.75, 9.8, 'concreto', GR);
  caja(4.5, W - 0.2, R, H, 9.6, 9.8, 'concreto', GR);

  // ---------- windows ----------
  const win = (x0, x1, y0, y1, blind, tint) => {
    const a = F - 0.055, b = F, g = 0.055;
    fr(x0, x1, y0, y1, F - 0.012, 'vidrio', tint);
    if (blind) {
      const n = 11, h = (y1 - y0) / n;
      for (let k = 0; k < n; k++)
        fr(x0 + g, x1 - g, y0 + k * h + 0.03, y0 + k * h + 0.03 + h * 0.5, F - 0.022, 'liso', 0xb9bdb6);
    }
    sb(x0, x1, y0, y0 + g, a, b, 'metal', ME);
    sb(x0, x1, y1 - g, y1, a, b, 'metal', ME);
    sb(x0, x0 + g, y0, y1, a, b, 'metal', ME);
    sb(x1 - g, x1, y0, y1, a, b, 'metal', ME);
    const xm = x0 + (x1 - x0) * 0.73, ym = y0 + (y1 - y0) * 0.25;
    sb(xm - 0.025, xm + 0.025, y0, y1, a, b, 'metal', ME);
    sb(x0, x1, ym - 0.022, ym + 0.022, a, b, 'metal', ME);
    const yt = y0 + (y1 - y0) * 0.74;
    fr(xm, x1, yt - 0.02, yt + 0.02, a, 'metal', ME);
  };
  const cols = [[0.6, 2.35], [6.75, 8.4], [9.65, 11.4], [15.75, 17.4]];
  const tints = [VI, 0x475765, 0x5d6b74, 0x43515e];
  for (let i = 0; i < 6; i++) {
    const y = sill(i);
    for (let c = 0; c < 4; c++) {
      const blind = (i === 0 && c > 0) || (i === 2 && (c === 1 || c === 2));
      const tint = (c === 0 && i < 3) ? 0x87928c : tints[(i * 3 + c) % 4];
      win(cols[c][0], cols[c][1], y, y + 2.1, blind, tint);
      // soldier-course lintels in the brick bays
      if (c === 3 || (c === 0 && i < 5))
        fr(cols[c][0], cols[c][1], y + 2.12, y + 2.36, F - 0.01, 'ladrillo', BR2);
    }
    // small ventilation grilles in the stone strips
    for (const vx of [8.52, 17.55]) {
      sb(vx, vx + 0.17, y + 0.08, y + 0.25, F - 0.03, F, 'metal', 0x5d584c);
      sb(vx, vx + 0.17, y + 1.88, y + 2.05, F - 0.03, F, 'metal', 0x5d584c);
    }
  }

  // ---------- recessed balconies ----------
  for (const [x0, x1] of [[3.2, 5.05], [12.65, 14.4]]) {
    fr(x0, x1, 3.35, 18.45, T - 0.05, 'ladrillo', BR);
    for (let i = 0; i < 6; i++) {
      const y = sill(i);
      if (i > 0) sb(x0, x1, y - 0.8, y, F - 0.01, T, 'concreto', LO);
      // balcony door
      const g0 = x0 + 0.55, g1 = x1 - 0.05, yt = y + (i === 5 ? 2.05 : 1.78);
      fr(g0, g1, y, yt, T - 0.08, 'vidrio', i % 2 ? 0x4b5862 : 0x687379);
      const gm = (g0 + g1) / 2;
      for (const gx of [g0, gm, g1 - 0.05])
        fr(gx, gx + 0.05, y, yt, T - 0.1, 'metal', ME);
      fr(g0, g1, yt - 0.05, yt, T - 0.1, 'metal', ME);
      // steel railing with horizontal bars
      for (let r = 0; r < 5; r++) {
        const yr = y + 0.14 + r * 0.19, t = r === 4 ? 0.05 : 0.026;
        sb(x0, x1, yr, yr + t, F + 0.03, F + 0.03 + t, 'metal', ME);
      }
      for (const px of [x0 + 0.03, (x0 + x1) / 2, x1 - 0.07])
        sb(px, px + 0.04, y, y + 0.92, F + 0.03, F + 0.07, 'metal', ME);
    }
  }

  // ---------- recessed ground floor ----------
  // stone wall with the building name
  fr(0, 5.6, 0, 2.8, 1.5, 'concreto', CO);
  pano('izq', 1.5, 1.6, 0, 2.8, 0, 'concreto', CO);
  const nombre = 'ALTOS DE GINEBRA';
  for (let n = 0; n < nombre.length; n++) {
    if (nombre[n] === ' ') continue;
    const a = 1.1 + n * 0.23;
    aviso('frente', a, a + 0.23, 2.05, 2.37, K * a + 1.5 - 0.02, nombre[n], { fondo: CO, tinta: 0x5f5a4e });
  }
  // slatted garage doors
  const garaje = (x0, x1, hojas) => {
    fr(x0, x1, 0, 2.8, 1.56, 'liso', OS);
    for (let k = 0; k < 10; k++)
      sb(x0 + 0.06, x1 - 0.06, 0.16 + k * 0.198, 0.16 + k * 0.198 + 0.115, 1.48, 1.56, 'liso', MA);
    for (let k = 0; k < 3; k++)
      sb(x0 + 0.06, x1 - 0.06, 2.27 + k * 0.18, 2.27 + k * 0.18 + 0.11, 1.48, 1.56, 'liso', MA);
    sb(x0, x1, 2.12, 2.22, 1.43, 1.56, 'metal', ME);
    sb(x0, x1, 0.04, 0.12, 1.43, 1.56, 'metal', ME);
    for (let h = 0; h <= hojas; h++) {
      const x = x0 + (x1 - x0 - 0.09) * h / hojas;
      sb(x, x + 0.09, 0, 2.2, 1.43, 1.56, 'metal', ME);
    }
    const xc = x0 + (x1 - x0) * (hojas === 2 ? 0.33 : 0.55);
    fr(xc - 0.3, xc + 0.3, 1.2, 1.62, 1.44, 'liso', 0xc4512f);
    fr(xc - 0.26, xc + 0.26, 1.24, 1.38, 1.43, 'liso', 0x35507f);
  };
  garaje(5.6, 9.4, 1);
  garaje(13.6, 17.8, 2);
  // brick piers
  sb(9.4, 10.1, 0, 2.8, 1.4, 2.65, 'ladrillo', BR);
  sb(13.2, 13.6, 0, 2.8, 1.2, 2.65, 'ladrillo', BR);
  sb(17.8, W, 0, 2.8, 1.4, 1.65, 'ladrillo', BR);
  fr(9.72, 9.98, 2.3, 2.42, 1.385, 'liso', 0xe4e2da);
  // entrance lobby, set further back
  cuad(P(10.1, 2.8, 1.55), P(13.2, 2.8, 1.55), P(13.2, 2.8, 2.65), P(10.1, 2.8, 2.65), 'liso', 0xd0c9ba);
  fr(10.1, 13.2, 0, 2.8, 2.6, 'ladrillo', BR);
  sb(10.1, 13.2, 0, 0.12, 1.5, 2.6, 'concreto', LO);
  fr(10.75, 13.15, 0.12, 2.55, 2.55, 'vidrio', 0x44525a);
  fr(11.85, 13.15, 0.12, 0.85, 2.53, 'liso', 0xc9c6bd);
  fr(11.85, 13.15, 1.15, 1.45, 2.53, 'liso', 0x9ba9aa);
  for (const x of [10.75, 11.8, 13.09])
    sb(x, x + 0.06, 0.12, 2.55, 2.48, 2.56, 'metal', 0x4a4b4b);
  sb(10.75, 13.15, 2.49, 2.55, 2.48, 2.56, 'metal', 0x4a4b4b);
  sb(11.66, 11.7, 0.9, 1.6, 2.47, 2.55, 'metal', ME);

  // ---------- top: chimneys and roof volumes ----------
  for (const [x0, x1, yt] of [[5.25, 6.6, 21.6], [14.65, 15.6, 21.5]]) {
    sb(x0, x1, R, yt, F - 0.02, 1.05, 'ladrillo', BR);
    sb(x0 - 0.05, x1 + 0.05, yt - 0.02, yt + 0.09, F - 0.06, 1.1, 'ladrillo', BR2);
    cuad([x0 - 0.01, yt - 0.45, K * x0 + 0.35], [x0 - 0.01, yt - 0.45, K * x0 + 0.8],
      [x0 - 0.01, yt - 0.2, K * x0 + 0.8], [x0 - 0.01, yt - 0.2, K * x0 + 0.35], 'liso', OS);
  }
  // raised roof block on the left party wall, brick towards the street
  caja(0, 4.5, R, 20.8, 3.2, 7.8, 'concreto', GR);
  pano('frente', 0, 4.5, R, 20.8, 3.19, 'ladrillo', BR);
  techo(0.15, 4.35, 3.35, 7.65, 20.81, 'concreto', TE);
  // metal extractor beside the first chimney
  caja(4.72, 4.98, R, 20.15, 1.7, 1.96, 'metal', ME);
  caja(4.6, 5.1, 20.15, 20.5, 1.58, 2.08, 'metal', ME);
  // lift / machine room
  caja(8, 11.5, R, 20.7, 6.8, 9.5, 'ladrillo', BR);
  techo(8.1, 11.4, 6.9, 9.4, 20.71, 'concreto', TE);
  // antenna
  caja(13, 13.05, R, 21.3, 5.6, 5.65, 'metal', 0x777777);

  // ---------- back and light wells (inferred) ----------
  const op = { vidrio: 0x55636d, marco: ME, nx: 2 };
  for (let i = -1; i < 5; i++) {
    const y0 = i < 0 ? 0.95 : sill(i) + 0.45, y1 = i < 0 ? 2.3 : sill(i) + 1.95;
    for (const x of [10.0, 12.9, 15.7]) ventana('fondo', x, x + 1.7, y0, y1, 24.3, op);
    for (const x of [1.2, 3.9, 6.6]) ventana('fondo', x, x + 1.6, y0, y1, 16.8, op);
    ventana('izq', 18.6, 20.0, y0, y1, 9.2, op);
    ventana('izq', 21.6, 23.0, y0, y1, 9.2, op);
    ventana('izq', 8.3, 9.3, y0, y1, 3.1, op);
    ventana('fondo', 14.6, 16.4, y0, y1, 14.3, op);
    ventana('der', 15.1, 16.5, y0, y1, 13.1, op);
  }
  // rear upper storey looking over the lower roof
  for (const x of [5, 9, 13.5]) ventana('fondo', x, x + 1.6, 17.3, 18.5, 9.8, op);
}
