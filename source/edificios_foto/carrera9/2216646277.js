export const medidas = { ancho: 20.5, fondo: 19.1, alto: 16.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9d1be, CREMA2 = 0xbfb7a5, LAD = 0xa5603f, LAD2 = 0x8a4b31;
  const MARCO = 0x4a4136, REMATE = 0x4c5266, OSC = 0x2b2a29, LOSA = 0x8f8b84;
  const VID = [0xaeb8ba, 0x8e9a9e, 0xc2c8c6, 0x9aa3b4, 0xa9b5ab, 0x7b878c];
  const H = 2.6, N = 5;
  const YC = 15.3, YCP = 15.7, YO = 14.6, YOP = 15.0;
  const ZW = 1.3, ZO = 1.8, ZB = 7.2, SUMA = 18.95;
  const XL = 0.1, XR = 20.3;

  for (const atras of [false, true]) {
    const F = atras ? 'fondo' : 'frente';
    const G = atras ? 'frente' : 'fondo';
    const s = atras ? 1 : -1; // outward direction of this facade
    const Z = z => atras ? SUMA - z : z;
    const box = (x0, x1, y0, y1, z0, z1, m, c) => {
      const a = Z(z0), b = Z(z1);
      caja(x0, x1, y0, y1, Math.min(a, b), Math.max(a, b), m, c);
    };
    const muro = (x0, x1, y0, y1, z0, z1) => {
      box(x0, x1, y0, y1, z0, z1, 'concreto', CREMA);
      box(x0, x1, y1, y1 + 0.05, z0, z1, 'metal', REMATE);
    };
    // vertical strip: windows alternating with brick, set in a recess
    const franja = (x0, x1, alf, alto, zf, zr, yb, yt, nx, k) => {
      const top = alf + H * (N - 1) + alto;
      box(x0, x1, yb, yt, zr, ZB, 'concreto', CREMA);
      box(x0, x1, yb, alf, zf, zr, 'concreto', CREMA);
      box(x0, x1, top, yt, zf, zr, 'concreto', CREMA);
      for (let i = 0; i < N; i++) {
        const y = alf + H * i;
        ventana(F, x0 + 0.02, x1 - 0.02, y, y + alto, Z(zr) + s * 0.02,
          { vidrio: VID[(i * 2 + k) % 6], marco: MARCO, nx, ny: i === 0 ? 3 : 1, grosor: 0.06 });
        if (i < N - 1) {
          pano(F, x0, x1, y + alto, y + H, Z(zr) + s * 0.03, 'ladrillo', LAD);
          pano(F, x0, x1, y + H - 0.2, y + H, Z(zr) + s * 0.04, 'ladrillo', LAD2);
        }
      }
    };

    // outer lower bodies
    box(XL, 1.1, 0, YO, ZO, ZB, 'concreto', CREMA);
    box(18.4, XR, 0, YO, ZO, ZB, 'concreto', CREMA);
    franja(1.1, 2.3, 2.1, 1.35, ZO, 2.2, 0, YO, 2, 1);
    franja(17.0, 18.4, 2.1, 1.35, ZO, 2.2, 0, YO, 3, 3);

    // taller central body, overhanging the semi-basement
    box(2.3, 17.0, 0, 0.75, 2.0, ZB, 'concreto', OSC);
    box(2.3, 7.9, 0.75, YC, ZW, ZB, 'concreto', CREMA);
    box(9.9, 17.0, 0.75, YC, ZW, ZB, 'concreto', CREMA);
    franja(7.9, 9.9, 2.3, 1.15, ZW, 1.5, 0.75, YC, 3, 5);
    box(8.9, 10.0, 0, 0.75, 1.6, 2.0, 'metal', 0x55565a);
    box(14.4, 14.7, 0, 0.75, 1.5, 2.0, 'concreto', CREMA2);
    box(3.0, 3.3, 0, 0.75, 1.5, 2.0, 'concreto', CREMA2);

    // parapets
    muro(2.3, 17.0, YC, YCP, ZW, ZW + 0.15);
    muro(2.3, 2.45, YO, YCP, ZW + 0.15, ZB);
    muro(16.85, 17.0, YO, YCP, ZW + 0.15, ZB);
    muro(2.45, 5.0, YC, YCP, ZB - 0.15, ZB);
    muro(15.4, 16.85, YC, YCP, ZB - 0.15, ZB);
    muro(XL, 2.3, YO, YOP, ZO, ZO + 0.15);
    muro(17.0, XR, YO, YOP, ZO, ZO + 0.15);
    muro(XL, XL + 0.15, YO, YOP, ZO + 0.15, ZB);
    muro(XR - 0.15, XR, YO, YOP, ZO + 0.15, ZB);
    muro(XL + 0.15, 2.3, YO, YOP, ZB - 0.15, ZB);
    muro(17.0, XR - 0.15, YO, YOP, ZB - 0.15, ZB);

    // projecting glazed bays with brick bands
    const bays = [[3.6, 6.9, 4], [10.2, 14.0, 5]];
    for (let b = 0; b < 2; b++) {
      const [b0, b1, nx] = bays[b];
      const zf = 0.6, zg = 0.72;
      for (let i = 0; i < N; i++) {
        const y = 0.75 + H * i, yv = y + 0.75, yt = y + H;
        const vidrio = VID[(i * 3 + b * 2 + (atras ? 1 : 0)) % 6];
        box(b0, b1, y, yv, zf, ZW, 'ladrillo', LAD);
        pano(F, b0, b1, y, y + 0.2, Z(zf) + s * 0.01, 'ladrillo', LAD2);
        pano(F, b0, b1, yv - 0.06, yv, Z(zf) + s * 0.01, 'metal', MARCO);
        box(b0 + 0.12, b1 - 0.12, yv, yt, zg, ZW, 'liso', MARCO);
        ventana(F, b0 + 0.12, b1 - 0.12, yv, yt, Z(zg) + s * 0.01,
          { vidrio, marco: MARCO, nx: i === 0 ? nx * 2 : nx, ny: i === 0 ? 4 : 1, grosor: 0.06, saliente: 0.05 });
        if (i > 0) box(b0 + 0.12, b1 - 0.12, yv + 0.5, yv + 0.56, zg - 0.06, zg, 'metal', MARCO);
        const za = Math.min(Z(zg), Z(ZW)), zb = Math.max(Z(zg), Z(ZW));
        ventana('izq', za, zb, yv, yt, b0 + 0.11, { vidrio, marco: MARCO, ny: 2, grosor: 0.05, saliente: 0.04 });
        ventana('der', za, zb, yv, yt, b1 - 0.11, { vidrio, marco: MARCO, ny: 2, grosor: 0.05, saliente: 0.04 });
      }
      const yt = 0.75 + H * N;
      box(b0, b1, yt, YCP, zf, ZW, 'ladrillo', LAD);
      box(b0, b1, YCP, YCP + 0.05, zf, ZW, 'metal', REMATE);
      pano(F, b0, b1, yt, yt + 0.2, Z(zf) + s * 0.01, 'ladrillo', LAD2);
    }
    if (!atras) {
      baranda('frente', 10.35, 13.85, 11.9, 0.65, { alto: 0.5, color: 0xd8d8d4, cada: 0.2 });
      aviso('frente', 4.7, 5.6, 13.0, 13.62, 0.65, 'ARRIENDA', { fondo: 0xe9e3c4, tinta: 0x24509a });
    }

    // side facades: brick strip with windows up to the parapet
    const z0 = Math.min(Z(5.2), Z(6.5)), z1 = Math.max(Z(5.2), Z(6.5));
    for (const [c, p, d] of [['izq', XL, -1], ['der', XR, 1]]) {
      for (let i = 0; i < N; i++) {
        const y = 2.1 + H * i;
        ventana(c, z0, z1, y, y + 1.35, p + d * 0.01,
          { vidrio: VID[(i + 2) % 6], marco: MARCO, nx: 2, ny: i === 0 ? 3 : 1, grosor: 0.06, saliente: 0.05 });
        const yn = i < N - 1 ? y + H : YOP;
        pano(c, z0, z1, y + 1.35, yn, p + d * 0.02, 'ladrillo', LAD);
      }
    }

    // walls facing the side courtyards
    for (const [a, b] of [[2.0, 3.5], [17.0, 18.5]]) {
      for (let i = 0; i < N; i++) {
        const y = 2.1 + H * i;
        ventana(G, a, b, y, y + 1.35, Z(ZB) - s * 0.01, { vidrio: VID[(i + 4) % 6], marco: MARCO, nx: 2 });
        if (i < N - 1) pano(G, a, b, y + 1.35, y + H, Z(ZB) - s * 0.02, 'ladrillo', LAD);
      }
    }

    // fine horizontal joints in the render at each floor
    for (let i = 1; i <= N; i++) {
      const y = 0.75 + H * i + 0.1;
      const zz = Z(ZW) + s * 0.01, zo = Z(ZO) + s * 0.01;
      for (const [a, b] of [[2.3, 3.6], [6.9, 7.9], [9.9, 10.2], [14.0, 17.0]])
        pano(F, a, b, y, y + 0.025, zz, 'liso', CREMA2);
      pano(F, XL, 1.1, y, y + 0.025, zo, 'liso', CREMA2);
      pano(F, 18.4, XR, y, y + 0.025, zo, 'liso', CREMA2);
      const m0 = Math.min(Z(ZO), Z(5.2)), m1 = Math.max(Z(ZO), Z(5.2));
      pano('izq', m0, m1, y, y + 0.025, XL - 0.01, 'liso', CREMA2);
      pano('der', m0, m1, y, y + 0.025, XR + 0.01, 'liso', CREMA2);
    }

    // roof finish
    const r0 = Math.min(Z(ZW + 0.15), Z(ZB - 0.15)), r1 = Math.max(Z(ZW + 0.15), Z(ZB - 0.15));
    const q0 = Math.min(Z(ZO + 0.15), Z(ZB - 0.15)), q1 = Math.max(Z(ZO + 0.15), Z(ZB - 0.15));
    techo(2.45, 16.85, r0, r1, YC + 0.02, 'concreto', LOSA);
    techo(XL + 0.15, 2.3, q0, q1, YO + 0.02, 'concreto', LOSA);
    techo(17.0, XR - 0.15, q0, q1, YO + 0.02, 'concreto', LOSA);
  }

  // central core between both wings
  const zc0 = ZB, zc1 = SUMA - ZB;
  caja(5.0, 15.4, 0, YC, zc0, zc1, 'concreto', CREMA);
  techo(5.15, 15.25, zc0, zc1, YC + 0.02, 'concreto', LOSA);
  for (const x of [5.0, 15.25]) {
    caja(x, x + 0.15, YC, YCP, zc0, zc1, 'concreto', CREMA);
    caja(x, x + 0.15, YCP, YCP + 0.05, zc0, zc1, 'metal', REMATE);
  }
  for (let i = 0; i < N; i++) {
    const y = 2.1 + H * i;
    if (i > 0) ventana('der', 8.8, 10.2, y, y + 1.35, 15.41, { vidrio: VID[i % 6], marco: MARCO, nx: 2 });
    ventana('izq', 8.8, 10.2, y, y + 1.35, 4.99, { vidrio: VID[(i + 1) % 6], marco: MARCO, nx: 2 });
    if (i < N - 1) {
      pano('der', 8.8, 10.2, y + 1.35, y + H, 15.42, 'ladrillo', LAD);
      pano('izq', 8.8, 10.2, y + 1.35, y + H, 4.98, 'ladrillo', LAD);
    }
  }
  // entrance from the side courtyard, with a small canopy
  ventana('der', 8.7, 10.3, 0.05, 2.4, 15.41, { vidrio: 0x59666a, marco: 0x2e2c2a, nx: 2, ny: 2 });
  caja(15.4, 16.0, 2.5, 2.62, 8.4, 10.6, 'metal', 0x3a3936);

  // stair head / water tank
  caja(8.3, 12.0, YC, 16.6, 8.0, 11.0, 'concreto', CREMA);
  caja(8.2, 12.1, 16.6, 16.7, 7.9, 11.1, 'concreto', LOSA);
}
