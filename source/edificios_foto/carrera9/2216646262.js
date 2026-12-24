export const medidas = { ancho: 24.2, fondo: 16.3, alto: 15.36 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb87a56, WHITE = 0xe6e6e2, FRAME = 0xc9cac6, METAL = 0xb4b6b5;
  const DARK = 0x23262a, ROOF = 0x8b8780, COPING = 0x6e5a4e;
  const H = 2.5, N = 5;
  const XL = 1.6, XR = 22.6, ZB = 16.1;
  const TOP = 15.05, PAR = 15.3;
  const sill = i => 3.0 + H * i;   // small windows
  const head = i => 4.55 + H * i;  // all window heads
  const slab = i => 2.4 + H * i;   // top of the balcony slabs

  // ---------- main volume ----------
  caja(XL, XR, 0, TOP, 0, ZB, 'ladrillo', BRICK);
  techo(XL, XR, 0, ZB, TOP + 0.02, 'concreto', ROOF);
  caja(XL, XR, TOP, PAR, 0, 0.2, 'ladrillo', BRICK);
  caja(XL, XR, TOP, PAR, ZB - 0.2, ZB, 'ladrillo', BRICK);
  caja(XL, XL + 0.2, TOP, PAR, 0.2, ZB - 0.2, 'ladrillo', BRICK);
  caja(XR - 0.2, XR, TOP, PAR, 0.2, ZB - 0.2, 'ladrillo', BRICK);
  // thin metal coping
  caja(XL, XR, PAR, PAR + 0.06, -0.05, 0.22, 'metal', COPING);
  caja(XL, XR, PAR, PAR + 0.06, ZB - 0.22, ZB + 0.05, 'metal', COPING);
  caja(XL, XL + 0.22, PAR, PAR + 0.06, 0.22, ZB - 0.22, 'metal', COPING);
  caja(XR - 0.22, XR, PAR, PAR + 0.06, 0.22, ZB - 0.22, 'metal', COPING);
  // plinth
  caja(XL, XR, 0, 0.35, -0.04, 0, 'concreto', 0x9a948a);

  // ---------- recessed side strips ----------
  const ST = 14.9, Z0 = 3.6, Z1 = 12.7;
  const strips = [
    { x0: 0, x1: XL, a0: 0.4, a1: 1.52 },
    { x0: XR, x1: 24.2, a0: 22.68, a1: 23.8 }
  ];
  for (const s of strips) {
    caja(s.x0, s.x1, 0, ST, Z0, Z1, 'ladrillo', BRICK);
    techo(s.x0, s.x1, Z0, Z1, ST + 0.02, 'concreto', ROOF);
    // continuous white column with stacked glazing
    caja(s.a0, s.a1, 2.1, ST - 0.02, Z0 - 0.03, Z0, 'liso', WHITE);
    caja(s.a0, s.a1, 2.1, ST - 0.02, Z1, Z1 + 0.03, 'liso', WHITE);
    for (let i = 0; i < N; i++) {
      ventana('frente', s.a0 + 0.03, s.a1 - 0.03, 2.55 + H * i, head(i), Z0 - 0.03,
        { vidrio: 0x666d73, marco: FRAME, grosor: 0.05, saliente: 0.05, nx: 1, ny: 2 });
      ventana('fondo', s.a0 + 0.03, s.a1 - 0.03, 2.55 + H * i, head(i), Z1 + 0.03,
        { vidrio: 0x666d73, marco: FRAME, grosor: 0.05, saliente: 0.05, nx: 1, ny: 2 });
    }
    // rear access door
    ventana('fondo', s.a0 + 0.05, s.a1 - 0.05, 0.02, 2.05, Z1,
      { vidrio: 0x4a5258, marco: 0x55585a, grosor: 0.07, saliente: 0.05 });
  }

  // ---------- small windows, left side (white panel BETWEEN the pair) ----------
  const small = (cara, a0, a1, i, p, g) =>
    ventana(cara, a0, a1, sill(i), head(i), p,
      { vidrio: g, marco: FRAME, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1 });
  const g1 = [0x7d8488, 0x6d757b, 0x70787e, 0x858b8c, 0x8f9698];
  const g2 = [0xb5b7b1, 0x747b82, 0x6b727a, 0x6f767d, 0x929a9e];
  const g3 = [0x7a8287, 0x8d9596, 0x9aa3a6, 0x8a949c, 0xb3b9b4];
  const g4 = [0x979e9f, 0xa9aea9, 0xa1a8a8, 0x838c93, 0xb0b6b1];
  for (let i = 0; i < N; i++) {
    small('frente', 2.64, 3.76, i, 0, g1[i]);
    small('frente', 4.76, 5.88, i, 0, g2[i]);
    if (i < 4) caja(3.76, 4.76, sill(i), head(i), -0.04, 0, 'liso', WHITE);
    // open, dark leaves
    if (i < 2) pano('frente', 3.6, 3.71, sill(i) + 0.06, head(i) - 0.06, -0.07, 'liso', DARK);
    // right side: white panels stacked under/over the first column
    small('frente', 17.75, 19.0, i, 0, g3[i]);
    small('frente', 20.2, 21.4, i, 0, g4[i]);
    if (i < 3) caja(17.75, 19.0, head(i), sill(i + 1), -0.04, 0, 'liso', WHITE);
  }

  // ---------- balcony glazing ----------
  const glazing = (cara, a0, a1, i, p, g) => {
    const y0 = slab(i), y1 = head(i), w = a1 - a0;
    ventana(cara, a0, a1, y0, y1, p,
      { vidrio: g, marco: FRAME, grosor: 0.06, saliente: 0.06 });
    const cuts = [0.16, 0.5, 0.84];
    for (const c of cuts) {
      const m = a0 + w * c;
      if (cara === 'frente') caja(m - 0.025, m + 0.025, y0, y1, p - 0.07, p, 'metal', FRAME);
      else caja(m - 0.025, m + 0.025, y0, y1, p, p + 0.07, 'metal', FRAME);
    }
  };
  // horizontal-bar railing with posts, resting on the slab
  const PZ = -0.55;
  const rail = (a0, a1, y, retL, retR) => {
    for (const h of [0.22, 0.5, 0.78])
      caja(a0, a1, y + h, y + h + 0.035, PZ, PZ + 0.035, 'metal', METAL);
    const n = 4;
    for (let k = 0; k <= n; k++) {
      const x = a0 + 0.12 + (a1 - a0 - 0.28) * k / n;
      caja(x, x + 0.04, y, y + 0.8, PZ + 0.03, PZ + 0.07, 'metal', METAL);
    }
    for (const h of [0.22, 0.5, 0.78]) {
      if (retL) caja(a0, a0 + 0.035, y + h, y + h + 0.035, PZ, 0, 'metal', METAL);
      if (retR) caja(a1 - 0.035, a1, y + h, y + h + 0.035, PZ, 0, 'metal', METAL);
    }
  };

  const D = -0.65; // projection of the white frames
  const gl = [0x5d6369, 0x6d7274, 0x777d80, 0x686d74, 0x7c7f84];
  const gr = [0x8f9b9d, 0xa3a598, 0x9da19a, 0x8c9495, 0xaeb3ad];

  // left balcony stack: x 7.1 - 10.57, white fin on its right
  for (let i = 0; i < N; i++) {
    glazing('frente', 7.26, 10.12, i, 0, gl[i]);
    caja(7.08, 10.27, slab(i) - 0.28, slab(i), D, 0, 'liso', WHITE);
    rail(7.14, 10.27, slab(i), true, false);
    if (i >= 1 && i <= 3)
      pano('frente', 9.74, 10.05, slab(i) + 0.07, head(i) - 0.07, -0.075, 'liso', DARK);
  }
  caja(10.27, 10.57, 0, 14.87, D, 0, 'liso', WHITE);
  caja(7.08, 10.27, 14.6, 14.87, D, 0, 'liso', WHITE);

  // for-sale banner on the third floor
  aviso('frente', 8.76, 9.72, slab(2) + 0.92, head(2) - 0.1, -0.09, 'SE VENDE',
    { fondo: 0xc9c8c2, tinta: 0xb5423c });

  // right balcony stack: tall outer fin + canopy, inner fin from floor 2 to 5
  for (let i = 0; i < N; i++) {
    glazing('frente', 13.24, 16.2, i, 0, gr[i]);
    if (i === 0) {
      caja(12.4, 16.95, slab(i) - 0.28, slab(i), D, 0, 'liso', WHITE);
      rail(12.45, 16.9, slab(i), true, true);
    } else {
      caja(12.95, 16.75, slab(i) - 0.28, slab(i), D, 0, 'liso', WHITE);
      rail(i === 4 ? 13.0 : 13.22, 16.7, slab(i), i === 4, true);
    }
  }
  pano('frente', 15.8, 16.13, slab(3) + 0.07, head(3) - 0.07, -0.075, 'liso', DARK);
  pano('frente', 13.31, 13.42, slab(2) + 0.07, head(2) - 0.07, -0.075, 'liso', DARK);
  caja(12.95, 13.22, slab(1), slab(4) - 0.28, D, 0, 'liso', WHITE);
  caja(11.6, 11.9, 0, 14.87, D, 0, 'liso', WHITE);
  caja(11.9, 16.6, 14.6, 14.87, D, 0, 'liso', WHITE);

  // ---------- back facade (inferred: same rhythm, flush) ----------
  for (let i = 0; i < N; i++) {
    small('fondo', 2.64, 3.76, i, ZB, 0x7b8387);
    small('fondo', 4.76, 5.88, i, ZB, 0x8b9294);
    small('fondo', 18.32, 19.44, i, ZB, 0x8b9294);
    small('fondo', 20.44, 21.56, i, ZB, 0x7b8387);
    if (i < 4) {
      caja(3.76, 4.76, sill(i), head(i), ZB, ZB + 0.04, 'liso', WHITE);
      caja(19.44, 20.44, sill(i), head(i), ZB, ZB + 0.04, 'liso', WHITE);
    }
    glazing('fondo', 7.4, 10.3, i, ZB, 0x757c80);
    glazing('fondo', 13.9, 16.8, i, ZB, 0x8d9596);
    caja(7.25, 10.45, slab(i) - 0.28, slab(i), ZB, ZB + 0.15, 'liso', WHITE);
    caja(13.75, 16.95, slab(i) - 0.28, slab(i), ZB, ZB + 0.15, 'liso', WHITE);
    // stairwell windows in the centre
    ventana('fondo', 11.6, 12.6, sill(i) + 0.3, head(i), ZB,
      { vidrio: 0x6c757b, marco: FRAME, grosor: 0.05, saliente: 0.05 });
  }
  // rear entrance
  ventana('fondo', 11.2, 13.0, 0.02, 2.1, ZB,
    { vidrio: 0x4d565c, marco: 0x5a5d5f, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1 });
}
