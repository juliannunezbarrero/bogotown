export const medidas = { ancho: 12.6, fondo: 23.3, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const C = 0xcfc1a5, C2 = 0xc2b397, CB = 0xb5a88f, MAR = 0x8a713f, VID = 0x5d6a72, CLARO = 0xaab0ad;
  const OSC = 0x25231f, LAD = 0x8c4a38, GRIS = 0x8b8579, BLANCO = 0xd8d6cc;
  const m = 'liso';

  // ---------- Semi-basement + ground floor, set back under the upper floors ----------
  caja(2.4, 12, 0, 4.2, 1.9, 23.3, m, C);
  caja(0.7, 2.4, 0, 4.2, 1.9, 10.7, m, C);
  caja(0.7, 2.4, 0, 4.2, 12.7, 17.6, m, C);
  // front strip with recessed garage openings
  caja(0.7, 12, 2.1, 4.2, 1.3, 1.9, m, C);
  caja(0.7, 1.2, 0, 2.1, 1.3, 1.9, m, C);
  caja(6.2, 7.2, 0, 2.1, 1.3, 1.9, m, C);
  caja(9.4, 10.2, 0, 2.1, 1.3, 1.9, m, C);
  caja(11.2, 12, 0, 2.1, 1.3, 1.9, m, C);
  pano('frente', 1.2, 6.2, 0, 2.1, 1.88, 'metal', OSC);
  pano('frente', 7.2, 9.4, 0, 2.1, 1.88, 'metal', OSC);
  pano('frente', 10.2, 11.2, 0, 2.1, 1.88, 'metal', 0x33302b);
  for (let x = 1.6; x < 6.1; x += 0.4) caja(x, x + 0.04, 0, 2.1, 1.83, 1.88, 'metal', 0x3b3731);
  for (let x = 7.5; x < 9.3; x += 0.4) caja(x, x + 0.04, 0, 2.1, 1.83, 1.88, 'metal', 0x3b3731);
  // front ground-floor windows
  ventana('frente', 1.0, 3.3, 2.45, 4.0, 1.3, {vidrio: CLARO, marco: MAR, nx: 2});
  ventana('frente', 4.8, 7.6, 2.45, 4.0, 1.3, {vidrio: VID, marco: MAR, nx: 2});
  ventana('frente', 8.3, 11.3, 2.45, 4.0, 1.3, {vidrio: CLARO, marco: MAR, nx: 2});

  // side street ground floor, with security bars
  const reja = (z0, z1, y0, y1) => {
    const n = Math.round((z1 - z0) / 0.24);
    for (let i = 1; i < n; i++) {
      const z = z0 + (z1 - z0) * i / n;
      caja(0.62, 0.7, y0, y1, z - 0.012, z + 0.012, 'metal', BLANCO);
    }
  };
  ventana('izq', 1.9, 4.8, 2.3, 4.0, 0.7, {vidrio: VID, marco: MAR, nx: 2});
  reja(1.9, 4.8, 2.3, 4.0);
  ventana('izq', 6.8, 8.6, 2.3, 4.0, 0.7, {vidrio: VID, marco: MAR, nx: 2});
  reja(6.8, 8.6, 2.3, 4.0);
  ventana('izq', 13.2, 14.1, 3.2, 3.95, 0.7, {vidrio: VID, marco: MAR});
  // basement openings
  const bajos = [[1.9, 3.7], [4.3, 5.0], [6.3, 8.5], [14.6, 16.4]];
  for (const b of bajos) ventana('izq', b[0], b[1], 0.7, 1.35, 0.7, {vidrio: 0x2d3031, marco: 0x4b4030, nx: 3});

  // entrance recess and brick stairs
  for (let i = 0; i < 7; i++) {
    caja(0.15 + i * 0.26, 2.4, i * 0.19, (i + 1) * 0.19, 10.9, 12.5, 'ladrillo', LAD);
  }
  caja(0.15, 0.9, 0, 1.0, 10.68, 10.9, m, C);
  caja(0.9, 2.4, 0, 1.9, 10.7, 10.9, m, C);
  caja(0.15, 0.9, 0, 1.0, 12.5, 12.72, m, C);
  caja(0.9, 2.4, 0, 1.9, 12.5, 12.7, m, C);
  ventana('izq', 11.0, 12.4, 1.33, 3.7, 2.4, {vidrio: 0x3a3c3a, marco: 0x5c4426, nx: 2});

  // ---------- Upper floors 2 and 3 ----------
  caja(0.35, 2, 4.2, 9.9, 0.5, 17.6, m, C);
  caja(2, 12, 4.2, 9.9, 0.5, 23.3, m, C);
  // oblique right boundary
  caja(12, 12.2, 0, 10.9, 8, 23.3, m, CB);
  caja(12.2, 12.4, 0, 10.9, 15.8, 23.3, m, CB);

  // projecting spandrel bands on the main facade
  caja(3.4, 12, 4.2, 5.2, 0.25, 0.5, m, C);
  caja(3.4, 12, 7.0, 7.9, 0.4, 0.5, m, C);
  // corner bay wrapping both streets
  caja(0.12, 3.4, 4.2, 9.9, 0.25, 2.1, m, C);
  caja(0, 3.5, 4.2, 5.2, 0.1, 2.2, m, C);
  caja(0, 3.5, 7.1, 7.95, 0.1, 2.2, m, C);

  for (let f = 0; f < 2; f++) {
    const y0 = f === 0 ? 5.25 : 8.0;
    const y1 = f === 0 ? 6.95 : 9.65;
    // main facade
    ventana('frente', 0.25, 3.2, y0, y1, 0.25, {vidrio: f ? VID : CLARO, marco: MAR, nx: 2, grosor: 0.09});
    ventana('frente', 4.8, 8.0, y0, y1, 0.5, {vidrio: CLARO, marco: MAR, nx: 2, grosor: 0.09});
    ventana('frente', 8.1, 11.4, y0, y1, 0.5, {vidrio: f ? VID : CLARO, marco: MAR, nx: 2, grosor: 0.09});
    // side street: corner, small, large, large, small
    ventana('izq', 0.4, 1.95, y0, y1, 0.12, {vidrio: VID, marco: MAR, grosor: 0.09});
    ventana('izq', 5.3, 6.4, y0 + 0.75, y1 - 0.05, 0.35, {vidrio: VID, marco: MAR, grosor: 0.09});
    ventana('izq', 7.6, 10.9, y0 - 0.1, y1 - 0.05, 0.35, {vidrio: f ? VID : BLANCO, marco: MAR, grosor: 0.12, saliente: 0.1});
    ventana('izq', 12.2, 15.1, y0 - 0.1, y1 - 0.05, 0.35, {vidrio: f ? VID : 0x353c40, marco: MAR, grosor: 0.1, nx: f ? 1 : 3});
    ventana('izq', 15.8, 16.7, y0 + 0.75, y1 - 0.05, 0.35, {vidrio: VID, marco: MAR, grosor: 0.08});
    // balconies at the rear left notch
    const yb = f === 0 ? 4.2 : 7.0;
    caja(0.35, 2, yb, yb + 0.2, 17.6, 19, m, C2);
    caja(0.35, 0.5, yb + 0.2, yb + 1.1, 17.6, 19, m, C);
    caja(0.5, 2, yb + 0.2, yb + 1.1, 18.85, 19, m, C);
    ventana('fondo', 0.6, 1.8, yb + 0.25, yb + 2.4, 17.6, {vidrio: VID, marco: MAR});
  }
  // thin stone joints on the side facade
  for (const y of [4.75, 7.35]) pano('izq', 2.25, 17.6, y, y + 0.025, 0.34, m, CB);

  // ---------- Terrace and parapet band ----------
  caja(0, 12, 9.75, 9.95, 0.1, 19, m, C2);
  caja(2, 12, 9.75, 9.95, 19, 23.3, m, C2);
  techo(0.2, 11.8, 0.3, 18.8, 9.97, 'concreto', GRIS);
  techo(2.2, 11.8, 18.8, 23.1, 9.97, 'concreto', GRIS);
  caja(0, 12, 9.95, 10.9, 0.1, 0.3, m, C);
  caja(0, 0.2, 9.95, 10.9, 0.3, 19, m, C);
  caja(0.2, 2.2, 9.95, 10.9, 18.8, 19, m, C);
  caja(2, 2.2, 9.95, 10.9, 19, 23.3, m, C);
  caja(2.2, 12, 9.95, 10.9, 23.1, 23.3, m, C);
  caja(11.8, 12, 9.95, 10.9, 0.3, 23.1, m, C);
  // weathered coping
  caja(0, 12, 10.9, 10.95, 0.1, 0.32, m, GRIS);
  caja(0, 0.22, 10.9, 10.95, 0.32, 19, m, GRIS);

  // ---------- Attic: broken gable facing the side street ----------
  const P = [[1.2, 10.35], [4.8, 13.1], [9.5, 14.4], [14.2, 13.1], [18.0, 10.35]];
  const xg = 2.2, xr = 1.75, xd = 12;
  for (let i = 0; i < 4; i++) {
    const [za, ya] = P[i], [zb, yb] = P[i + 1];
    cuad([xg, 9.95, za], [xg, 9.95, zb], [xg, yb, zb], [xg, ya, za], m, C);
    cuad([xd, 9.95, za], [xd, 9.95, zb], [xd, yb, zb], [xd, ya, za], m, CB);
    // roof slope, soffit and fascia
    inclinado(xr, xd, ya + 0.04, za, yb + 0.04, zb, 'concreto', 0x7d7265);
    cuad([xr, ya - 0.26, za], [xr, yb - 0.26, zb], [xg, yb - 0.26, zb], [xg, ya - 0.26, za], m, C2);
    cuad([xr, ya - 0.26, za], [xr, yb - 0.26, zb], [xr, yb + 0.04, zb], [xr, ya + 0.04, za], m, C);
  }
  pano('frente', xr, xd, 9.95, 10.39, 1.2, m, C);
  pano('fondo', xr, xd, 9.95, 10.39, 18.0, m, C);
  ventana('izq', 5.6, 8.9, 11.3, 12.9, xg, {vidrio: VID, marco: MAR, nx: 2, grosor: 0.1});
  ventana('izq', 10.1, 13.4, 11.3, 12.9, xg, {vidrio: VID, marco: MAR, nx: 2, grosor: 0.1});

  // three round dark roof elements on the ridge
  const bola = (cx, cy, cz, r) => {
    const N = 10, K = 6;
    caja(cx - 0.15, cx + 0.15, 13.7, cy - r * 0.8, cz - 0.15, cz + 0.15, 'metal', 0x5b5750);
    const pt = (i, k) => {
      const a = i * 2 * Math.PI / N, b = -1.45 + 2.9 * k / K;
      return [cx + r * Math.cos(b) * Math.cos(a), cy + r * Math.sin(b), cz + r * Math.cos(b) * Math.sin(a)];
    };
    for (let i = 0; i < N; i++) for (let k = 0; k < K; k++)
      cuad(pt(i, k), pt(i + 1, k), pt(i + 1, k + 1), pt(i, k + 1), m, 0x5e5850);
  };
  bola(4.0, 15.4, 9.5, 0.75);
  bola(5.2, 15.0, 11.2, 0.65);
  bola(5.2, 15.0, 7.8, 0.65);

  // ---------- Rear facade ----------
  for (const y of [2.3, 5.2, 7.95]) {
    ventana('fondo', 2.8, 5.2, y, y + 1.6, 23.3, {vidrio: VID, marco: MAR, nx: 2, saliente: 0});
    ventana('fondo', 6.0, 7.0, y + 0.7, y + 1.6, 23.3, {vidrio: VID, marco: MAR, saliente: 0});
    ventana('fondo', 8.0, 11.0, y, y + 1.6, 23.3, {vidrio: VID, marco: MAR, nx: 2, saliente: 0});
  }
  // rear part of the left side, past the notch
  for (const y of [5.2, 7.95]) ventana('izq', 20.0, 22.2, y, y + 1.6, 2.0, {vidrio: VID, marco: MAR, nx: 2, saliente: 0.02});
}
