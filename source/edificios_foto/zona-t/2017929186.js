export const medidas = { ancho: 10, fondo: 21.2, alto: 37.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 21.2;
  const BLANCO = 0xe2e1e0, BLANCO2 = 0xd3d3d4, MARCO = 0x24282d, VID = 0x8796a0, VID2 = 0x75848e;
  const MORADO = 0x43347a, VIOLETA = 0x5a35a0, FILM = 0xa9b5b9, OSCURO = 0x39444c;
  const F = 0.6, B = 20.8;          // recessed glass planes, front and back
  const Y1 = 4.9, H = 3.3, HV = 2.6, N = 9;
  const YR = Y1 + N * H;            // roof level 34.6
  const PASO = 1.35;

  // ---------- main volume ----------
  caja(0, W, 0, YR, F, B, 'liso', BLANCO);

  // ---------- upper storeys: staggered window pattern ----------
  // each window: [start, end, position from which mullions are counted leftwards]
  const par = [[0.1, 4.4, 4.4], [5.3, 6.65, 6.65], [7.65, 9.9, 11.7]];
  const impar = [[0.3, 1.65, 1.65], [2.65, 9.4, 9.4]];

  function fachada(cara, zVid, z0, z1) {
    const fr = cara === 'frente';
    const s = fr ? -1 : 1;
    const zA = fr ? zVid - 0.14 : zVid, zB = fr ? zVid : zVid + 0.14;
    // band above the ground floor
    caja(0, W, 4.2, Y1, z0, z1, 'liso', BLANCO);
    for (let i = 0; i < N; i++) {
      const y = Y1 + i * H, yt = y + HV, tr = y + 0.92;
      caja(0, W, yt, y + H, z0, z1, 'liso', BLANCO);
      const vs = i % 2 === 0 ? par : impar;
      let x = 0;
      for (const v of vs) {
        if (v[0] - x > 0.01) caja(x, v[0], y, yt, z0, z1, 'liso', BLANCO);
        x = v[1];
      }
      if (W - x > 0.01) caja(x, W, y, yt, z0, z1, 'liso', BLANCO);

      vs.forEach((v, k) => {
        const a = v[0], b = v[1];
        ventana(cara, a, b, y, tr, zVid, { vidrio: VID2, marco: MARCO, grosor: 0.08 });
        ventana(cara, a, b, tr, yt, zVid, { vidrio: VID, marco: MARCO, grosor: 0.08 });
        const cortes = [];
        for (let m = v[2] - PASO; m > a + 0.15; m -= PASO) {
          if (m < b - 0.15) cortes.push(m);
        }
        for (const m of cortes) caja(m - 0.045, m + 0.045, y, yt, zA, zB, 'metal', MARCO);
        // projecting awning sashes under the transom
        if (fr && b - a > 2) {
          const bordes = [b].concat(cortes, [a]);
          for (let q = 0; q < bordes.length - 1; q++) {
            const der = bordes[q] - 0.06, izq = bordes[q + 1] + 0.06;
            if (der - izq < 1) continue;
            if ((q + k + Math.floor(i / 2)) % 3 !== 1) continue;
            const zs = zVid - 0.07, zo = zVid - 0.4;
            cuad([izq, tr, zs], [der, tr, zs], [der, tr - 0.62, zo], [izq, tr - 0.62, zo], 'metal', 0xb9bec1);
            cuad([izq + 0.07, tr - 0.05, zs - 0.045], [der - 0.07, tr - 0.05, zs - 0.045],
                 [der - 0.07, tr - 0.56, zo - 0.02], [izq + 0.07, tr - 0.56, zo - 0.02], 'vidrio', VID);
          }
        }
      });
    }
  }
  fachada('frente', F, 0, F);
  fachada('fondo', B, B, D);

  // fine shadow joints on the bottom edge of the front band
  pano('frente', 0, W, 4.2, 4.25, -0.005, 'liso', BLANCO2);
  // soffit downlights
  for (const x of [0.9, 4.9, 8.3]) caja(x - 0.17, x + 0.17, 4.15, 4.2, 0.18, 0.36, 'metal', 0x2b2b2d);

  // ---------- ground floor, front ----------
  const zp = F - 0.02;
  caja(0, W, 0, 0.1, F - 0.12, F, 'metal', 0x3a3d40);
  caja(0, W, 4.1, 4.2, F - 0.12, F, 'metal', MARCO);
  // dark louvre strip at the left
  caja(0, 0.4, 0.1, 4.1, F - 0.1, F, 'metal', 0x222428);
  for (let k = 0; k < 32; k++) {
    const y = 0.16 + k * 0.123;
    caja(0.03, 0.37, y, y + 0.045, F - 0.14, F - 0.1, 'metal', 0x4a4d52);
  }
  // Siesua shopfront: purple band over pale film
  pano('frente', 0.4, 5.8, 2.7, 4.1, zp, 'liso', MORADO);
  pano('frente', 0.4, 5.8, 0.1, 2.7, zp, 'liso', FILM);
  // dark glazing to the right
  ventana('frente', 5.8, 7.9, 0.1, 4.1, F, { vidrio: OSCURO, marco: MARCO, grosor: 0.06 });
  ventana('frente', 7.9, 10, 0.1, 4.1, F, { vidrio: OSCURO, marco: MARCO, grosor: 0.06 });
  for (const x of [0.43, 2.0, 3.9, 5.8, 7.9, 9.96]) {
    caja(x - 0.035, x + 0.035, 0.1, 4.1, F - 0.1, F, 'metal', MARCO);
  }
  caja(8.08, 8.12, 0.9, 1.9, F - 0.13, F, 'metal', 0xb8bcbf);

  // main sign
  caja(1.4, 4.3, 3.08, 3.98, F - 0.16, F, 'liso', MORADO);
  aviso('frente', 1.4, 4.3, 3.33, 3.98, F - 0.17, 'siesua', { fondo: MORADO, tinta: 0xffffff });
  aviso('frente', 1.45, 4.25, 3.09, 3.32, F - 0.17, 'DEPILACIÓN LÁSER', { fondo: MORADO, tinta: 0xffffff });

  // window lettering
  const zt = zp - 0.015;
  const GT = 0x55636b;
  aviso('frente', 2.1, 3.1, 2.0, 2.3, zt, 'Aquí', { fondo: FILM, tinta: GT });
  aviso('frente', 2.45, 3.45, 1.72, 2.0, zt, 'está', { fondo: FILM, tinta: GT });
  aviso('frente', 2.1, 3.8, 1.43, 1.72, zt, 'pasando', { fondo: FILM, tinta: GT });
  aviso('frente', 2.3, 3.6, 1.15, 1.43, zt, 'algo...', { fondo: FILM, tinta: GT });
  aviso('frente', 2.8, 3.8, 0.96, 1.12, zt, '@siesua', { fondo: FILM, tinta: GT });

  // discs and half discs
  function disco(cx, cy, rx, ry, z, a0, a1, n, color) {
    for (let k = 0; k < n; k++) {
      const t0 = a0 + (a1 - a0) * k / n, t2 = a0 + (a1 - a0) * (k + 1) / n, t1 = (t0 + t2) / 2;
      const P = t => [cx + rx * Math.cos(t), cy + ry * Math.sin(t), z];
      cuad([cx, cy, z], P(t0), P(t1), P(t2), 'liso', color);
    }
  }
  const PI = Math.PI;
  disco(1.22, 0.1, 0.74, 0.8, zt, 0, PI, 8, VIOLETA);
  disco(2.95, 0.1, 0.88, 0.8, zt, 0, PI, 8, VIOLETA);
  disco(4.85, 0.1, 0.9, 0.75, zt, 0, PI, 8, VIOLETA);
  aviso('frente', 0.7, 1.74, 0.36, 0.58, zt - 0.012, 'hydrafacial', { fondo: VIOLETA, tinta: 0xffffff });
  aviso('frente', 2.28, 3.62, 0.2, 0.38, zt - 0.012, 'NANOPORE stylus 02', { fondo: VIOLETA, tinta: 0xffffff });
  for (let k = 0; k < 3; k++) {
    const x = 2.83 + k * 0.11, h = 0.07 + k * 0.035;
    cuad([x, 0.6 - h, zt - 0.012], [x + 0.045, 0.6 - h, zt - 0.012],
         [x + 0.085, 0.6 + h, zt - 0.012], [x + 0.04, 0.6 + h, zt - 0.012], 'liso', 0xd9cdf0);
  }

  // figure with sun hat on the third pane
  const zf = zt - 0.004, PIEL = 0xd2a288;
  cuad([4.95, 0.7, zf], [5.5, 0.7, zf], [5.38, 1.3, zf], [5.02, 1.3, zf], 'liso', PIEL);
  cuad([5.02, 1.3, zf], [5.38, 1.3, zf], [5.48, 1.75, zf], [4.96, 1.75, zf], 'liso', PIEL);
  cuad([4.97, 1.42, zf - 0.004], [5.42, 1.42, zf - 0.004], [5.46, 1.62, zf - 0.004], [4.95, 1.62, zf - 0.004], 'liso', 0xb9d8e6);
  cuad([4.96, 1.75, zf], [4.98, 1.62, zf], [4.66, 1.38, zf], [4.6, 1.48, zf], 'liso', PIEL);
  cuad([4.6, 1.48, zf], [4.68, 1.38, zf], [5.04, 1.12, zf], [5.02, 1.24, zf], 'liso', PIEL);
  cuad([5.08, 1.7, zf - 0.002], [5.42, 1.6, zf - 0.002], [5.4, 2.1, zf - 0.002], [5.04, 2.1, zf - 0.002], 'liso', 0x4e3429);
  disco(5.17, 1.96, 0.13, 0.17, zf - 0.006, 0, 2 * PI, 6, PIEL);
  disco(5.2, 2.13, 0.36, 0.11, zf - 0.01, 0, 2 * PI, 6, 0xeef3f5);
  disco(5.2, 2.16, 0.19, 0.18, zf - 0.013, 0, PI, 4, 0xeef3f5);

  // GEL / GAS / ANESTESIA bubbles
  const burb = [[4.86, 0.78, 'GEL'], [4.47, 0.4, 'GAS'], [5.36, 0.4, 'ANESTESIA']];
  burb.forEach((b, k) => {
    const z = zt - 0.02 - k * 0.004;
    disco(b[0], b[1], 0.32, 0.29, z, 0, 2 * PI, 8, VIOLETA);
    disco(b[0], b[1], 0.27, 0.24, z - 0.004, 0, 2 * PI, 8, 0xe9e4f3);
    aviso('frente', b[0] - 0.2, b[0] + 0.2, b[1] - 0.09, b[1] + 0.09, z - 0.008, b[2], { fondo: 0xe9e4f3, tinta: VIOLETA });
  });

  // poster behind/next to the entrance glass
  caja(6.15, 7.65, 0.55, 2.3, F - 0.09, F, 'metal', 0x9aa0a4);
  const zq = F - 0.1;
  pano('frente', 6.2, 7.6, 0.6, 2.25, zq, 'liso', 0xd5dadd);
  aviso('frente', 6.25, 7.2, 1.98, 2.2, zq - 0.008, 'Y tú ya te', { fondo: 0xd5dadd, tinta: MORADO });
  aviso('frente', 6.25, 7.35, 1.77, 1.98, zq - 0.008, 'depilaste', { fondo: 0xd5dadd, tinta: MORADO });
  aviso('frente', 6.25, 7.4, 1.56, 1.77, zq - 0.008, 'con LÁSER', { fondo: 0xd5dadd, tinta: MORADO });
  disco(7.15, 1.32, 0.2, 0.18, zq - 0.008, 0, 2 * PI, 6, VIOLETA);
  disco(6.85, 1.18, 0.15, 0.14, zq - 0.012, 0, 2 * PI, 6, 0xd9895f);
  pano('frente', 6.3, 6.6, 1.02, 1.32, zq - 0.008, 'liso', 0x7c8388);
  pano('frente', 6.2, 7.6, 0.92, 0.98, zq - 0.008, 'liso', 0x5f9a4c);
  aviso('frente', 6.2, 7.6, 0.6, 0.92, zq - 0.008, 'siesua', { fondo: MORADO, tinta: 0xffffff });

  // ---------- ground floor, back ----------
  caja(0, 0.4, 0, 4.2, B, D, 'liso', BLANCO);
  caja(9.6, W, 0, 4.2, B, D, 'liso', BLANCO);
  caja(3.6, 4.2, 0, 4.2, B, D, 'liso', BLANCO);
  ventana('fondo', 0.4, 3.6, 0.9, 3.9, B, { vidrio: VID2, marco: MARCO, nx: 3, ny: 2 });
  ventana('fondo', 5.9, 9.6, 0.9, 3.9, B, { vidrio: VID2, marco: MARCO, nx: 3, ny: 2 });
  caja(4.5, 5.6, 0, 2.4, B, B + 0.06, 'metal', 0x4c5257);

  // ---------- party walls: plain, with storey joints ----------
  for (let i = 0; i <= N; i++) {
    const y = Y1 + i * H - 0.7;
    pano('izq', F, B, y, y + 0.05, -0.005 + 0.005, 'liso', BLANCO2);
    pano('der', F, B, y, y + 0.05, W, 'liso', BLANCO2);
  }

  // ---------- roof ----------
  techo(0.2, W - 0.2, 0.2, D - 0.2, YR + 0.02, 'concreto', 0x94948f);
  const YP = YR + 0.3;
  caja(0, W, YR, YP, 0, 0.2, 'liso', BLANCO);
  caja(0, W, YR, YP, D - 0.2, D, 'liso', BLANCO);
  caja(0, 0.2, YR, YP, 0.2, D - 0.2, 'liso', BLANCO);
  caja(W - 0.2, W, YR, YP, 0.2, D - 0.2, 'liso', BLANCO);
  baranda('frente', 0.05, W - 0.05, YP, 0.1, { alto: 0.8, color: 0x7f888e, vidrio: 0xa9bac3 });
  baranda('fondo', 0.05, W - 0.05, YP, D - 0.1, { alto: 0.8, color: 0x7f888e, vidrio: 0xa9bac3 });
  baranda('izq', 0.2, D - 0.2, YP, 0.1, { alto: 0.8, color: 0x7f888e, cada: 1.2 });
  baranda('der', 0.2, D - 0.2, YP, W - 0.1, { alto: 0.8, color: 0x7f888e, cada: 1.2 });

  // stair and lift housing, set back from the street
  caja(3, 7.2, YR, 37.25, 10, 15.5, 'liso', BLANCO2);
  caja(2.9, 7.3, 37.25, 37.4, 9.9, 15.6, 'concreto', 0xa5a5a2);
  caja(3.5, 4.5, YR, YR + 2.1, 9.95, 10, 'metal', 0x4c5257);
  ventana('frente', 5.2, 6.7, YR + 1.2, YR + 2.0, 10, { vidrio: VID2, marco: MARCO, nx: 2 });
  // air-conditioning units
  for (let k = 0; k < 3; k++) {
    const x = 2.2 + k * 2.1;
    caja(x, x + 1.2, YR, YR + 1.0, 17.2, 18.2, 'metal', 0xb4b8ba);
    techo(x + 0.2, x + 1.0, 17.3, 18.1, YR + 1.01, 'metal', 0x4a4e52);
  }
}
