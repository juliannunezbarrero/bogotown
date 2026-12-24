export const medidas = { ancho: 20.8, fondo: 22.8, alto: 18.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8624a, BR2 = 0x935340, CON = 0xc9c4ba, CAP = 0x77716c;
  const MAR = 0xe6e6e2, VID = 0x9fb0b8, VOS = 0x55646c, GRIS = 0x8b8983;
  const X0 = 0.2, XM = 12.4, X1 = 20.6;
  const ZL = 1.4, ZR = 0.2, ZB = 22.6;
  const H = 3.0, N = 5, YL = 15.0, YR = 15.4;
  const PL = 15.8, PR = 16.6;

  // Main volumes
  caja(X0, XM, 0, 2.8, ZL + 1.1, ZB, 'ladrillo', BR2);
  caja(X0, XM, 2.8, YL, ZL, ZB, 'ladrillo', BR);
  caja(XM, X1, 0, YR, ZR, ZB, 'ladrillo', BR);

  // Parapets with coping
  function murete(x0, x1, z0, z1, y0, y1){
    const t = 0.25;
    caja(x0, x1, y0, y1, z0, z0 + t, 'ladrillo', BR);
    caja(x0, x1, y0, y1, z1 - t, z1, 'ladrillo', BR);
    caja(x0, x0 + t, y0, y1, z0 + t, z1 - t, 'ladrillo', BR);
    caja(x1 - t, x1, y0, y1, z0 + t, z1 - t, 'ladrillo', BR);
    const c0 = y1, c1 = y1 + 0.12, s = 0.07;
    caja(x0 - s, x1 + s, c0, c1, z0 - s, z0 + t + s, 'concreto', CAP);
    caja(x0 - s, x1 + s, c0, c1, z1 - t - s, z1 + s, 'concreto', CAP);
    caja(x0 - s, x0 + t + s, c0, c1, z0 + t + s, z1 - t - s, 'concreto', CAP);
    caja(x1 - t - s, x1 + s, c0, c1, z0 + t + s, z1 - t - s, 'concreto', CAP);
  }
  murete(X0, XM, ZL, ZB, YL, PL);
  murete(XM, X1, ZR, ZB, YR, PR);
  techo(X0 + 0.25, XM - 0.25, ZL + 0.25, ZB - 0.25, YL + 0.03, 'concreto', GRIS);
  techo(XM + 0.25, X1 - 0.25, ZR + 0.25, ZB - 0.25, YR + 0.03, 'concreto', GRIS);

  // Stair and lift core, rooflights and equipment
  caja(8.6, 14.6, 15.0, 18.25, 9, 14.5, 'ladrillo', BR2);
  caja(8.5, 14.7, 18.25, 18.4, 8.9, 14.6, 'concreto', CAP);
  ventana('frente', 9.2, 11.4, 16.7, 17.6, 9, {vidrio: VID, marco: MAR, nx: 3});
  pano('izq', 11, 12, 15.1, 17.1, 8.58, 'metal', 0x6d6f70);
  caja(3, 5, 15, 15.7, 6, 8, 'vidrio', VID);
  caja(3, 5, 15, 15.7, 15, 17, 'vidrio', VID);
  caja(16.5, 18, 15.4, 16.5, 17, 18.5, 'metal', 0xa5a8a8);

  // Window with concrete sill and lintel
  function hueco(cara, a0, a1, y0, y1, p, nx){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MAR, nx: nx, grosor: 0.08});
    const d = 0.13, b0 = a0 - 0.08, b1 = a1 + 0.08;
    const bandas = [[y0 - 0.14, y0], [y1, y1 + 0.14]];
    for (const [q0, q1] of bandas){
      if (cara === 'frente') caja(b0, b1, q0, q1, p - d, p + 0.02, 'concreto', CON);
      else if (cara === 'fondo') caja(b0, b1, q0, q1, p - 0.02, p + d, 'concreto', CON);
      else if (cara === 'izq') caja(p - d, p + 0.02, q0, q1, b0, b1, 'concreto', CON);
      else caja(p - 0.02, p + d, q0, q1, b0, b1, 'concreto', CON);
    }
  }

  // Horizontal window bands on every storey
  for (let i = 0; i < N; i++){
    const y0 = i * H + 1.05, y1 = i * H + 2.6;
    if (i > 0){
      hueco('frente', 0.7, 6.0, y0, y1, ZL, 5);
      hueco('frente', 6.6, 11.9, y0, y1, ZL, 5);
    }
    hueco('frente', 13.0, 17.4, y0, y1, ZR, 4);
    hueco('frente', 18.1, 20.1, y0, y1, ZR, 2);

    const zi = i === 0 ? 3.2 : 2.2;
    hueco('izq', zi, 6.8, y0, y1, X0, 4);
    hueco('izq', 8.0, 12.6, y0, y1, X0, 4);
    hueco('izq', 14.0, 15.4, y0, y1, X0, 1);
    hueco('izq', 16.8, 21.6, y0, y1, X0, 4);

    hueco('der', 0.9, 5.7, y0, y1, X1, 4);
    hueco('der', 6.9, 11.5, y0, y1, X1, 4);
    hueco('der', 12.8, 14.2, y0, y1, X1, 1);
    hueco('der', 15.6, 21.4, y0, y1, X1, 5);

    hueco('fondo', 1.0, 5.6, y0, y1, ZB, 4);
    hueco('fondo', 6.8, 11.4, y0, y1, ZB, 4);
    hueco('fondo', 13.2, 14.8, y0, y1, ZB, 1);
    hueco('fondo', 16.0, 20.0, y0, y1, ZB, 3);

    // Thin slab lines between brick bands
    if (i > 0){
      const s = i * H;
      caja(X0, XM, s - 0.2, s - 0.06, ZL - 0.05, ZL + 0.02, 'concreto', CON);
      caja(XM, X1, s - 0.2, s - 0.06, ZR - 0.05, ZR + 0.02, 'concreto', CON);
      caja(X1 - 0.02, X1 + 0.05, s - 0.2, s - 0.06, ZR, ZB, 'concreto', CON);
      caja(X0 - 0.05, X0 + 0.02, s - 0.2, s - 0.06, ZL, ZB, 'concreto', CON);
    }
  }

  // Recessed ground floor, brick piers and entrance
  const zg = ZL + 1.1;
  for (const x of [0.2, 4.2, 8.0, 11.9]){
    caja(x, x + 0.5, 0, 2.8, ZL, zg, 'ladrillo', BR);
  }
  ventana('frente', 0.9, 4.0, 0.9, 2.5, zg, {vidrio: VID, marco: MAR, nx: 3});
  ventana('frente', 4.9, 7.8, 0.9, 2.5, zg, {vidrio: VID, marco: MAR, nx: 3});
  ventana('frente', 8.7, 11.7, 0.12, 2.55, zg, {vidrio: VOS, marco: 0x4b4d4e, nx: 4});
  caja(8.4, 12.0, 0, 0.12, 0.5, zg, 'concreto', CON);
  caja(8.0, 12.4, 2.62, 2.86, 0.2, ZL + 0.05, 'concreto', CON);

  // Low brick planters by the facade
  caja(0.2, 7.9, 0, 0.65, 0.5, ZL, 'ladrillo', BR2);
  caja(0.15, 7.95, 0.65, 0.75, 0.45, ZL, 'concreto', CON);

  // Plinth of the projecting block
  caja(XM, X1 + 0.06, 0, 0.35, ZR - 0.06, ZR + 0.02, 'concreto', GRIS);
  caja(X1 - 0.02, X1 + 0.06, 0, 0.35, ZR, ZB, 'concreto', GRIS);

  // Rear service door
  pano('fondo', 11.7, 12.7, 0, 2.2, ZB + 0.02, 'metal', 0x6d6f70);
}
