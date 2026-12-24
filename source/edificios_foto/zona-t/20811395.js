export const medidas = { ancho: 26.8, fondo: 27.6, alto: 38.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd8d4ca, BLANCO2 = 0xcbc7bc, SOMBRA = 0x8d8a83, JUNTA = 0xaaa69c;
  const OSCURO = 0x34373d, VID = 0x3d4a55, VIDC = 0x6f8a90, MARCO = 0x25282c, NEGRO = 0x1b1c1e;
  const PB = 3.4, H = 2.95, N = 11;
  const T = PB + H * N;      // roof slab level
  const P = T + 1.0;         // parapet top
  const XL = 2.8, XR = 26.6, ZC = 3.0, ZB = 15.2;
  const WL = 3.4, WR = 17.4, WB = 27.2;

  // ---------- main volumes ----------
  caja(XL, XR, 0, T, ZC, ZB, 'liso', BLANCO);
  caja(WL, WR, 0, T, ZB, WB, 'liso', BLANCO2);
  // blank side wall reaching the front corner
  caja(26.0, XR, 0, P, 0.3, ZC, 'liso', BLANCO);

  // box without a hidden underside: the soffits are seen from the street
  const losa = (x0, x1, y0, y1, z0, z1, c) => {
    caja(x0, x1, y0, y1, z0, z1, 'liso', c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 'liso', SOMBRA);
  };

  // ---------- main facade, upper floors ----------
  for (let f = 0; f < N; f++) {
    const y = PB + H * f;
    const alt = (N - 1 - f) % 2 === 0 && f !== N - 1;
    const xi = alt ? 2.8 : 3.5;
    const zi = alt ? 0.3 : 0.65;
    const y0 = y - 0.45, y1 = y + 0.6;
    const yt = y + H - 0.45;

    // thick white bands, slightly staggered at the left end
    losa(xi, 13.8, y0, y1, zi, ZC, BLANCO);
    losa(13.8, 26.0, y0, y1, 0.3, ZC, BLANCO);

    // left bay: deep balcony with glass balustrade
    baranda('frente', xi + 0.1, 13.7, y1, zi + 0.1, { alto: 0.5, color: 0x9aa3a3, vidrio: VIDC });
    baranda('izq', zi + 0.1, ZC, y1, xi + 0.1, { alto: 0.5, color: 0x9aa3a3, vidrio: VIDC });
    ventana('frente', 3.6, 8.3, y1, yt - 0.05, ZC, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    ventana('frente', 8.6, 13.4, y1, yt - 0.05, ZC, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });

    // dividing fin
    caja(13.6, 14.0, y1, yt, 0.9, ZC, 'liso', BLANCO2);

    // right bay: alternates near-flush glazing and recessed terrace
    const zv = alt ? 1.9 : 0.75;
    caja(14.0, 26.0, y1, yt, zv, ZC, 'liso', OSCURO);
    ventana('frente', 14.05, 19.95, y1 + 0.02, yt - 0.02, zv, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
    ventana('frente', 20.05, 25.95, y1 + 0.02, yt - 0.02, zv, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
    if (alt) {
      baranda('frente', 14.0, 26.0, y1, 0.42, { alto: 0.5, color: 0x9aa3a3, vidrio: VIDC });
    }
  }
  // crowning band over the top balconies
  losa(2.8, 26.0, T - 0.45, T + 0.05, 0.3, ZC, BLANCO);

  // ---------- ground floor ----------
  caja(2.8, 3.3, 0, PB - 0.45, 0.8, 1.3, 'concreto', 0xa9a59b);
  caja(8.6, 9.1, 0, PB - 0.45, 0.8, 1.3, 'concreto', 0xa9a59b);
  caja(16.2, 16.7, 0, PB - 0.45, 0.8, 1.3, 'concreto', 0xa9a59b);
  // first band is staggered: tie the left column to it
  caja(2.8, 4.0, PB - 0.45, PB - 0.05, 0.8, ZC, 'liso', BLANCO2);
  pano('frente', XL, 26.0, 0, PB - 0.45, ZC - 0.02, 'liso', 0x55534f);
  // black garage gate
  caja(9.3, 16.0, 0, 2.8, ZC - 0.12, ZC, 'metal', NEGRO);
  for (let i = 1; i < 12; i++) {
    const x = 9.3 + i * 6.7 / 12;
    pano('frente', x - 0.02, x + 0.02, 0.05, 2.75, ZC - 0.14, 'metal', 0x3a3c3f);
  }
  // service windows and lobby
  ventana('frente', 3.6, 8.3, 1.0, 2.7, ZC - 0.02, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  ventana('frente', 17.0, 20.4, 0.1, 2.8, ZC - 0.02, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('frente', 20.6, 22.6, 0.05, 2.8, ZC - 0.02, { vidrio: 0x46545c, marco: NEGRO, nx: 2, ny: 1, grosor: 0.1 });
  ventana('frente', 22.8, 25.8, 0.1, 2.8, ZC - 0.02, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });

  // ---------- right side: white panels with dark vertical strips ----------
  const D = XR + 0.03;
  caja(XR - 0.5, XR + 0.12, 0, P + 1.2, 10.0, 12.2, 'liso', BLANCO);
  pano('der', 7.6, 10.0, PB, P, D, 'liso', OSCURO);
  pano('der', 12.2, ZB, PB, P, D, 'liso', OSCURO);
  for (let f = 0; f < N; f++) {
    const y = PB + H * f;
    ventana('der', 7.75, 9.9, y + 0.35, y + H - 0.1, D, { vidrio: 0x333d47, marco: 0x2b2e33, nx: 2, ny: 1, saliente: 0.04 });
    ventana('der', 12.35, 15.05, y + 0.35, y + H - 0.1, D, { vidrio: 0x333d47, marco: 0x2b2e33, nx: 3, ny: 1, saliente: 0.04 });
  }
  // stone panel joints
  for (let k = 1; k < 25; k++) {
    const y = k * H / 2;
    if (y < P - 0.2) {
      pano('der', 0.3, 7.6, y - 0.02, y + 0.02, XR + 0.015, 'liso', JUNTA);
      pano('der', 10.0, 12.2, y - 0.02, y + 0.02, XR + 0.135, 'liso', JUNTA);
    }
  }
  for (let k = 1; k < 6; k++) {
    const z = 0.3 + k * 7.3 / 6;
    pano('der', z - 0.02, z + 0.02, 0, P, XR + 0.015, 'liso', JUNTA);
  }

  // ---------- left side, rear wing and back ----------
  for (let f = 0; f < N; f++) {
    const y = PB + H * f, a = y + 0.85, b = y + H - 0.5;
    const op = { vidrio: VID, marco: MARCO, nx: 2, ny: 1 };
    ventana('izq', 4.6, 7.4, a, b, XL, op);
    ventana('izq', 9.4, 12.2, a, b, XL, op);
    ventana('izq', 17.0, 19.8, a, b, WL, op);
    ventana('izq', 22.2, 25.0, a, b, WL, op);
    ventana('der', 17.4, 20.2, a, b, WR, op);
    ventana('der', 22.4, 25.2, a, b, WR, op);
    ventana('fondo', 4.4, 9.6, a, b, WB, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
    ventana('fondo', 11.2, 16.4, a, b, WB, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
    ventana('fondo', 18.8, 21.6, a, b, ZB, op);
    ventana('fondo', 22.8, 25.4, a, b, ZB, op);
    // slab lines
    pano('izq', ZC, ZB, y - 0.04, y + 0.04, XL - 0.015, 'liso', JUNTA);
    pano('izq', ZB, WB, y - 0.04, y + 0.04, WL - 0.015, 'liso', JUNTA);
    pano('der', ZB, WB, y - 0.04, y + 0.04, WR + 0.015, 'liso', JUNTA);
    pano('fondo', WL, WR, y - 0.04, y + 0.04, WB + 0.015, 'liso', JUNTA);
    pano('fondo', WR, XR, y - 0.04, y + 0.04, ZB + 0.015, 'liso', JUNTA);
  }
  pano('fondo', 8.8, 10.0, 0, 2.3, WB + 0.02, 'metal', 0x4a4d50);

  // ---------- roof ----------
  techo(XL, XR, ZC, ZB, T + 0.03, 'concreto', 0x8f8c85);
  techo(WL, WR, ZB, WB, T + 0.03, 'concreto', 0x8f8c85);
  const e = 0.25;
  caja(XL, 26.0, T, P, 0.3, 0.3 + e, 'liso', BLANCO);
  caja(XL, XL + e, T, P, 0.3 + e, ZB, 'liso', BLANCO);
  caja(XR - e, XR, T, P, ZC, ZB, 'liso', BLANCO);
  caja(WR, XR - e, T, P, ZB - e, ZB, 'liso', BLANCO);
  caja(XL + e, WL + e, T, P, ZB - e, ZB, 'liso', BLANCO);
  caja(WL, WL + e, T, P, ZB, WB, 'liso', BLANCO2);
  caja(WR - e, WR, T, P, ZB, WB, 'liso', BLANCO2);
  caja(WL + e, WR - e, T, P, WB - e, WB, 'liso', BLANCO2);
  // stair / lift core and machine room
  caja(20.5, XR - 0.5, T, P + 1.2, 10.0, 12.2, 'liso', BLANCO);
  caja(13.0, 20.5, T, P + 1.35, 9.0, 13.5, 'liso', BLANCO2);
  ventana('frente', 14.0, 16.0, T + 0.9, T + 1.9, 9.0, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  pano('frente', 17.6, 18.6, T + 0.05, T + 2.1, 8.98, 'metal', 0x55585b);
  // small rooftop equipment
  caja(6.5, 8.3, T, T + 1.1, 17.5, 19.0, 'metal', 0x9b9d9d);
  caja(9.2, 11.0, T, T + 1.1, 17.5, 19.0, 'metal', 0x9b9d9d);
}
