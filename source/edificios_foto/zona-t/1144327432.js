export const medidas = { ancho: 17.7, fondo: 17.3, alto: 26.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d1c5, BLANCO2 = 0xc9c4b7, LAD = 0xb27a5a, LADOSC = 0x6a4a3c;
  const VID = 0x2b3136, MARCO = 0x2a2724, GRIS = 0x8f8b83, CONC = 0xa39c8f;
  const Y0 = 1.3, H = 2.8, N = 8, ZC = 2.0, YR = 24.0, YP = 24.3;
  const piso = k => Y0 + H * k;

  // ---------- main massing ----------
  caja(1.3, 16.5, 0, YR, ZC, 17.15, 'ladrillo', LAD);
  techo(1.3, 16.5, ZC, 17.15, YR + 0.02, 'concreto', GRIS);
  // brick side walls next to the front bays
  caja(16.3, 16.6, 0, YP, 0.45, 4.1, 'ladrillo', LAD);
  caja(0.95, 1.3, 0, YP, ZC, 5.6, 'ladrillo', LAD);
  // downpipes
  caja(16.2, 16.32, Y0, YP, 0.3, 0.47, 'metal', 0x35373a);
  caja(0.82, 0.96, 0, YP, 2.2, 2.34, 'metal', 0x6d7478);

  // ---------- front bays ----------
  // horizontal band with an oblique front and splayed ends
  function banda(xa, xb, za, zb, xa2, xb2, y0, y1) {
    const zf = ZC + 0.02;
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', BLANCO);
    cuad([xa2, y0, zf], [xa, y0, za], [xa, y1, za], [xa2, y1, zf], 'liso', BLANCO2);
    cuad([xb, y0, zb], [xb2, y0, zf], [xb2, y1, zf], [xb, y1, zb], 'liso', BLANCO2);
    cuad([xa2, y0, zf], [xb2, y0, zf], [xb2, y1, zf], [xa2, y1, zf], 'liso', BLANCO2);
    cuad([xa, y1, za], [xb, y1, zb], [xb2, y1, zf], [xa2, y1, zf], 'liso', BLANCO2);
    cuad([xa, y0, za], [xb, y0, zb], [xb2, y0, zf], [xa2, y0, zf], 'liso', 0x9d978b);
  }
  // recessed ribbon window, with returns at both ends
  function cinta(xa, xb, za, zb, y0, y1, n) {
    const zf = ZC + 0.02;
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'vidrio', VID);
    cuad([xa, y0, zf], [xa, y0, za], [xa, y1, za], [xa, y1, zf], 'vidrio', VID);
    cuad([xb, y0, zb], [xb, y0, zf], [xb, y1, zf], [xb, y1, zb], 'vidrio', VID);
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = xa + (xb - xa) * t, z = za + (zb - za) * t;
      caja(x - 0.04, x + 0.04, y0, y1, z - 0.05, z + 0.05, 'metal', MARCO);
    }
    const e = 0.04;
    cuad([xa, y0, za - e], [xb, y0, zb - e], [xb, y0 + 0.08, zb - e], [xa, y0 + 0.08, za - e], 'metal', MARCO);
    cuad([xa, y1 - 0.08, za - e], [xb, y1 - 0.08, zb - e], [xb, y1, zb - e], [xa, y1, za - e], 'metal', MARCO);
  }
  const zR = x => 1.15 - 0.1028 * (x - 6);

  for (let k = 0; k < N; k++) {
    const f = piso(k);
    const b0 = k === 0 ? Y0 - 0.05 : f - 0.35, b1 = f + 1.05, v1 = f + 2.45;
    // left bay
    banda(0.62, 5.8, 0.65, 0.65, 0.62, 6.1, b0, b1);
    cinta(1.0, 5.45, 1.3, 1.3, b1, v1, 6);
    // right bay (starts at the first floor, above the entrance)
    if (k > 0) {
      banda(7.0, 16.2, zR(7.0), zR(16.2), 7.0, 16.3, b0, b1);
      cinta(7.5, 16.2, zR(7.5) + 0.75, zR(16.2) + 0.75, b1, v1, 9);
    }
  }
  // roof fascias
  banda(0.62, 5.8, 0.65, 0.65, 0.62, 6.1, piso(7) + 2.45, YP);
  banda(7.0, 16.2, zR(7.0), zR(16.2), 7.0, 16.3, piso(7) + 2.45, YP);
  caja(6.0, 7.05, YR - 0.2, YP, ZC - 0.05, ZC + 0.2, 'liso', BLANCO2);

  // ---------- ground floor: raised terrace and entrance ----------
  caja(0.95, 16.4, 0, Y0, 0.7, ZC + 0.05, 'ladrillo', LADOSC);
  caja(2.8, 8.6, 0, Y0, 0.05, 0.75, 'ladrillo', LADOSC);
  // small window and green address plate on the brick core
  ventana('frente', 6.25, 6.95, 2.3, 3.4, ZC, { vidrio: VID, marco: MARCO });
  pano('frente', 6.3, 6.85, 3.62, 3.85, ZC - 0.03, 'liso', 0x2f6b55);
  // wide dark entrance
  ventana('frente', 7.5, 11.3, Y0, 3.8, ZC, { vidrio: 0x1b2026, marco: 0x1c1b1b, nx: 4, ny: 1, grosor: 0.09 });
  pano('frente', 9.3, 9.65, 2.6, 2.75, ZC - 0.08, 'metal', 0xb0aea6);
  // ground floor window with light curtains
  ventana('frente', 12.0, 16.1, 1.9, 3.8, ZC, { vidrio: 0x77705e, marco: MARCO, nx: 4, ny: 1 });
  // low white wall in front of it
  caja(10.9, 16.35, 1.0, 2.3, 0.72, 0.95, 'liso', BLANCO);

  // steps
  const NS = 8, zS = -1.35, dz = 1.45 / NS;
  for (let i = 0; i < NS; i++) {
    const y = Y0 * (i + 1) / NS;
    caja(2.8, 8.6, 0, y, zS + dz * i, 0.1, 'ladrillo', i % 2 ? 0x725446 : 0x674a3e);
  }
  // sloping concrete side walls with handrail
  function zanca(x0, x1) {
    const za = -1.42, zb = 0.72, zm = 0.1;
    for (const x of [x0, x1]) {
      cuad([x, 0, za], [x, 0, zm], [x, 2.1, zm], [x, 0.75, za], 'concreto', CONC);
      cuad([x, 0, zm], [x, 0, zb], [x, 2.1, zb], [x, 2.1, zm], 'concreto', CONC);
    }
    pano('frente', x0, x1, 0, 0.75, za, 'concreto', CONC);
    pano('fondo', x0, x1, 0, 2.1, zb, 'concreto', CONC);
    inclinado(x0, x1, 0.75, za, 2.1, zm, 'concreto', 0xb5aea0);
    techo(x0, x1, zm, zb, 2.1, 'concreto', 0xb5aea0);
    const m = (x0 + x1) / 2;
    cuad([m, 0.74, za], [m, 2.09, zm], [m, 2.2, zm], [m, 0.85, za], 'metal', MARCO);
  }
  zanca(2.5, 2.82);
  zanca(8.58, 8.9);
  // brown brick planters
  caja(0.65, 2.5, 0, 1.0, -1.0, 0.75, 'ladrillo', LADOSC);
  caja(8.9, 16.6, 0, 1.0, -1.0, 0.75, 'ladrillo', LADOSC);
  caja(0.75, 2.4, 0.95, 1.2, -0.85, 0.6, 'liso', 0x4c6235);
  caja(9.0, 16.5, 0.95, 1.2, -0.85, 0.6, 'liso', 0x4c6235);

  // ---------- left side: projecting volume with corner windows ----------
  caja(0.58, 1.35, Y0, YR, 5.75, 9.95, 'vidrio', VID);
  caja(0.35, 1.35, 0, Y0 + 1.05, 5.5, 10.1, 'liso', BLANCO);
  for (let k = 0; k < N; k++) {
    const f = piso(k), v0 = f + 1.05, v1 = f + 2.45;
    if (k > 0) caja(0.35, 1.35, f - 0.35, v0, 5.5, 10.1, 'liso', BLANCO);
    for (let i = 0; i <= 4; i++) {
      const z = 5.79 + i * 1.03;
      caja(0.53, 0.62, v0, v1, z - 0.04, z + 0.04, 'metal', MARCO);
    }
    // rear stretch of the left side
    caja(1.23, 1.35, k === 0 ? 0 : f - 0.35, v0, 10.1, 17.1, 'liso', BLANCO2);
    ventana('izq', 10.4, 13.3, v0, v1, 1.3, { vidrio: VID, marco: MARCO, nx: 3 });
    ventana('izq', 13.9, 16.8, v0, v1, 1.3, { vidrio: VID, marco: MARCO, nx: 3 });
  }
  caja(0.35, 1.35, piso(7) + 2.45, YP, 5.5, 10.1, 'liso', BLANCO);

  // ---------- right side: volume stepping out behind the brick wall ----------
  caja(16.45, 17.35, Y0, YR, 4.25, 10.0, 'vidrio', VID);
  caja(16.45, 17.6, 0, Y0 + 1.05, 4.0, 10.2, 'ladrillo', LAD);
  caja(16.45, 17.4, 0, YP, 10.0, 17.15, 'ladrillo', LAD);
  for (let k = 0; k < N; k++) {
    const f = piso(k), v0 = f + 1.05, v1 = f + 2.45;
    if (k > 0) caja(16.45, 17.6, f - 0.35, v0, 4.0, 10.2, 'liso', BLANCO);
    for (let i = 0; i <= 5; i++) {
      const z = 4.29 + i * 1.13;
      caja(17.31, 17.4, v0, v1, z - 0.04, z + 0.04, 'metal', MARCO);
    }
    ventana('der', 11.3, 12.7, v0, v1, 17.4, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('der', 14.3, 15.7, v0, v1, 17.4, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  caja(16.45, 17.6, piso(7) + 2.45, YP, 4.0, 10.2, 'liso', BLANCO);

  // ---------- back ----------
  for (let k = 0; k < N; k++) {
    const f = piso(k), v0 = f + 1.05, v1 = f + 2.45;
    caja(1.5, 7.9, k === 0 ? 0 : f - 0.35, v0, 17.1, 17.22, 'liso', BLANCO2);
    caja(9.9, 16.3, k === 0 ? 0 : f - 0.35, v0, 17.1, 17.22, 'liso', BLANCO2);
    ventana('fondo', 1.9, 7.5, v0, v1, 17.15, { vidrio: VID, marco: MARCO, nx: 5 });
    ventana('fondo', 10.3, 15.9, v0, v1, 17.15, { vidrio: VID, marco: MARCO, nx: 5 });
    ventana('fondo', 8.5, 9.3, f + 1.3, f + 2.2, 17.15, { vidrio: VID, marco: MARCO });
  }

  // ---------- roof ----------
  caja(1.3, 17.4, YR - 0.05, YP, 16.95, 17.15, 'liso', BLANCO2);
  caja(1.3, 1.5, YR - 0.05, YP, 10.1, 16.95, 'liso', BLANCO2);
  // set-back lift and tank room
  caja(6.4, 11.0, YR, 26.1, 9.0, 13.6, 'ladrillo', LAD);
  caja(6.25, 11.15, 26.1, 26.3, 8.85, 13.75, 'concreto', BLANCO2);
  ventana('frente', 7.2, 8.4, 24.9, 25.6, 9.0, { vidrio: VID, marco: MARCO, nx: 2 });
  pano('der', 10.4, 11.3, YR, 25.9, 11.02, 'metal', 0x5a5d5f);
}
