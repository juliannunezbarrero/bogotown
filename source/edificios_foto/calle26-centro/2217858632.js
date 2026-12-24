export const medidas = { ancho: 20.9, fondo: 31.4, alto: 47.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9674a, BR2 = 0x9a5b41, AZ = 0x5a64dc, GR = 0x9b9d9f, OSC = 0x2c2e31;
  const MARCO = 0xd6d6d2, LOSA = 0x8d8a84;
  const vidrios = [0x59656e, 0x6d7a83, 0x4a545c, 0x7d8890];
  const B = 5.0;            // underside of the tower over the arcade
  const P1 = 7.8;           // first residential floor
  const H = 2.6;            // storey height
  const N = 14;
  const R = P1 + N * H;     // main roof 44.2
  const R13 = P1 + 13 * H;  // front step roof 41.6
  const T = R + 0.8;        // parapet top
  const T13 = R13 + 0.8;
  const zF = 0.6;           // general facade plane
  const zA = 3.0;           // arcade back wall
  const vid = (i, j) => vidrios[(i * 7 + j * 3 + ((i * j) % 3)) % 4];

  // ---------- Massing ----------
  caja(1.6, 19.3, 0, B, zA, 31.4, 'ladrillo', BR);
  caja(1.6, 14.5, B, R13, zF, 2.2, 'ladrillo', BR);
  caja(1.6, 14.5, B, R, 2.2, 31.4, 'ladrillo', BR);
  caja(14.5, 19.3, B, R, zF, 31.4, 'ladrillo', BR);
  // projecting bay with the wide windows, one storey lower
  caja(11.1, 14.5, B, T13, 0.05, zF, 'ladrillo', BR);
  // wider central body
  caja(0, 1.6, 0, R, 8.7, 22.6, 'ladrillo', BR);
  caja(19.3, 20.8, 0, R, 8.7, 22.6, 'ladrillo', BR);

  // oblique walls following the lot outline
  const muro = (xa, za, xb, zb) =>
    cuad([xa, 0, za], [xb, 0, zb], [xb, T, zb], [xa, T, za], 'ladrillo', BR);
  muro(1.6, 5.6, 0, 8.7);
  muro(19.3, 5.6, 20.4, 5.6);
  muro(20.4, 5.6, 20.8, 8.7);
  muro(0, 22.6, 0.4, 25.7);
  muro(0.4, 25.7, 1.6, 25.7);
  muro(20.8, 22.6, 19.3, 25.7);
  const yr = R + 0.03;
  cuad([1.6, yr, 5.6], [0, yr, 8.7], [1.6, yr, 8.7], [1.6, yr, 7], 'concreto', LOSA);
  cuad([19.3, yr, 5.6], [19.3, yr, 8.7], [20.8, yr, 8.7], [20.4, yr, 5.6], 'concreto', LOSA);
  cuad([0, yr, 22.6], [0.4, yr, 25.7], [1.6, yr, 25.7], [1.6, yr, 22.6], 'concreto', LOSA);
  cuad([19.3, yr, 22.6], [19.3, yr, 25.7], [20, yr, 24.253], [20.8, yr, 22.6], 'concreto', LOSA);

  // ---------- Roof surfaces and parapets ----------
  techo(1.6, 14.5, 2.2, 31.4, yr, 'concreto', LOSA);
  techo(14.5, 19.3, zF, 31.4, yr, 'concreto', LOSA);
  techo(0, 1.6, 8.7, 22.6, yr, 'concreto', LOSA);
  techo(19.3, 20.8, 8.7, 22.6, yr, 'concreto', LOSA);
  techo(1.6, 14.5, zF, 2.2, R13 + 0.03, 'concreto', LOSA);

  const g = 0.25;
  const pret = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', BR);
    caja(x0, x1, y1, y1 + 0.07, z0, z1, 'concreto', 0xb0a79c);
  };
  pret(14.5, 19.3, zF, zF + g, R, T);
  pret(14.5, 14.5 + g, zF + g, 2.2, R, T);
  pret(1.6, 14.5 + g, 2.2, 2.2 + g, R, T);
  pret(1.6, 11.1, zF, zF + g, R13, T13);
  pret(1.6, 1.6 + g, zF + g, 2.2, R13, T13);
  caja(11.1, 14.5, T13, T13 + 0.07, 0.05, zF + g, 'concreto', 0xb0a79c);
  caja(11.1, 14.5, R13, T13, zF, zF + g, 'ladrillo', BR);
  pret(19.3 - g, 19.3, zF + g, 5.6, R, T);
  pret(1.6, 1.6 + g, 2.2 + g, 5.6, R, T);
  pret(20.8 - g, 20.8, 8.7, 22.6, R, T);
  pret(0, g, 8.7, 22.6, R, T);
  pret(1.6, 19.3, 31.4 - g, 31.4, R, T);
  pret(1.6, 1.6 + g, 25.7, 31.4 - g, R, T);
  pret(19.3 - g, 19.3, 25.7, 31.4 - g, R, T);

  // roof railings
  const rb = { alto: 0.9, color: 0x6f7478, cada: 1.5 };
  baranda('frente', 14.6, 19.2, T + 0.07, zF + 0.12, rb);
  baranda('frente', 1.7, 14.5, T + 0.07, 2.32, rb);
  baranda('frente', 1.7, 14.4, T13 + 0.07, zF + 0.12, rb);
  baranda('der', 0.8, 5.5, T + 0.07, 19.18, rb);
  baranda('der', 8.8, 22.5, T + 0.07, 20.68, rb);
  baranda('izq', 8.8, 22.5, T + 0.07, 0.12, rb);

  // lift and stair penthouse
  caja(7, 13, R, 46.9, 13, 19, 'ladrillo', BR2);
  caja(6.9, 13.1, 46.9, 47.1, 12.9, 19.1, 'concreto', 0xa8a49c);
  ventana('frente', 8, 9.4, R + 0.9, R + 1.9, 13, { vidrio: 0x59656e, marco: MARCO });
  pano('frente', 10.8, 11.8, R + 0.04, R + 2.1, 12.98, 'metal', 0x74787b);

  // curved translucent roof beside the front right corner
  {
    const x0 = 15.4, x1 = 18.8, zc = 5.5, r = 2, yb = T, h = 1.7, n = 8;
    caja(x0, x1, R, yb, zc - r, zc + r, 'concreto', 0xb5b5b0);
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const za = zc - r * Math.cos(a), zb = zc - r * Math.cos(b);
      const ya = yb + h * Math.sin(a), yc = yb + h * Math.sin(b);
      cuad([x0, ya, za], [x1, ya, za], [x1, yc, zb], [x0, yc, zb], 'metal', i % 2 ? 0xb9c0c2 : 0xa7afb2);
      cuad([x0, yb, za], [x0, yb, zb], [x0, yc, zb], [x0, ya, za], 'liso', 0xaab1b3);
      cuad([x1, yb, za], [x1, yb, zb], [x1, yc, zb], [x1, ya, za], 'liso', 0xaab1b3);
    }
  }

  // ---------- Main facade: residential floors ----------
  const y0 = f => P1 + f * H + 0.8;
  const y1 = f => P1 + f * H + 2.2;
  for (let f = 0; f < N; f++) {
    const a = y0(f), b = y1(f);
    // right bay: two window columns
    ventana('frente', 15.2, 16.45, a, b, zF, { vidrio: vid(f, 0), marco: MARCO, nx: 2 });
    ventana('frente', 17.65, 18.85, a, b, zF, { vidrio: vid(f, 1), marco: MARCO, nx: 2 });
    if (f < 13) {
      // projecting bay
      ventana('frente', 11.75, 13.85, a, b, 0.05, { vidrio: vid(f, 2), marco: MARCO, nx: 2 });
      caja(11.7, 13.9, a - 0.1, a, 0, 0.05, 'concreto', 0xb39a88);
      // small windows flanking the living rooms
      ventana('frente', 9.55, 10.45, a, b, zF, { vidrio: vid(f, 3), marco: MARCO });
      ventana('frente', 2.1, 3.0, a, b, zF, { vidrio: vid(f, 4), marco: MARCO });
      // large paired windows
      ventana('frente', 4.1, 6.1, a - 0.15, b, zF, { vidrio: vid(f, 5), marco: MARCO, nx: 2 });
      ventana('frente', 6.4, 8.4, a - 0.15, b, zF, { vidrio: vid(f, 6), marco: MARCO, nx: 2 });
      caja(4.0, 8.5, a - 0.25, a - 0.15, zF - 0.08, zF, 'concreto', 0xb39a88);
    } else {
      ventana('frente', 4.1, 5.6, a, b, 2.2, { vidrio: vid(f, 5), marco: MARCO, nx: 2 });
      ventana('frente', 6.9, 8.4, a, b, 2.2, { vidrio: vid(f, 6), marco: MARCO, nx: 2 });
      ventana('frente', 11.4, 12.9, a, b, 2.2, { vidrio: vid(f, 2), marco: MARCO, nx: 2 });
    }
  }
  // interlocking blue panels of the right bay: six groups of two storeys
  const pz = zF - 0.03;
  for (let k = 0; k < 6; k++) {
    const f = 1 + k * 2;
    pano('frente', 16.45, 17.65, y0(f), y1(f + 1), pz, 'liso', AZ);
    pano('frente', 15.2, 16.45, y1(f), y0(f + 1), pz, 'liso', AZ);
    pano('frente', 17.65, 18.85, y1(f + 1), y0(f + 2), pz, 'liso', AZ);
    pano('frente', 17.05, 17.65, y1(f + 1), y0(f + 2), pz, 'liso', AZ);
  }

  // ---------- Mezzanine band ----------
  ventana('frente', 3.7, 10.5, 6.75, 7.3, zF, { vidrio: 0x3f474d, marco: 0xc4c1b8, nx: 12 });
  ventana('frente', 15.4, 18.7, 6.7, 7.1, zF, { vidrio: 0x30363b, marco: 0x55585c, nx: 3 });
  caja(15.3, 18.8, 6.42, 6.7, zF - 0.12, zF, 'liso', AZ);

  // blue edge of the slab above the arcade
  caja(1.6, 11.1, B - 0.05, B + 0.22, 0.3, zF, 'liso', AZ);
  caja(11.1, 14.5, B - 0.05, B + 0.22, 0, 0.05, 'liso', AZ);
  caja(14.5, 19.3, B - 0.05, B + 0.22, 0.3, zF, 'liso', AZ);

  // ---------- Ground floor arcade ----------
  const cols = [1.7, 4.8, 7.9, 11.1, 14.2];
  for (const c of cols) {
    caja(c, c + 0.6, 0, B, zF, zF + 0.8, 'concreto', GR);
    caja(c + 0.1, c + 0.5, B - 0.45, B, zF + 0.8, zA, 'concreto', GR);
  }
  // brick end wall and corner pier
  caja(18.95, 19.3, 0, B, zF, zA, 'ladrillo', BR);
  caja(18.3, 18.95, 0, B, zF, zF + 0.4, 'ladrillo', BR);
  // brick lintel of the right-hand opening
  caja(14.8, 18.3, 3.3, B, zF, zF + 0.35, 'ladrillo', BR);
  ventana('frente', 15.3, 18.0, 4.05, 4.6, zF, { vidrio: 0x30363b, marco: 0x55585c, nx: 3 });

  // arcade back wall: high windows, entrance and service doors
  const vanos = [[2.5, 4.6], [5.6, 7.7], [8.7, 10.9], [11.9, 14.0]];
  vanos.forEach((v, i) => {
    ventana('frente', v[0], v[1], 3.5, 4.35, zA, { vidrio: 0x3b444b, marco: 0x85898c, nx: 3 });
    if (i === 1) {
      ventana('frente', v[0], v[1], 0.05, 2.7, zA, { vidrio: 0x4c5a62, marco: 0x4a4d50, nx: 2 });
      caja(v[0] - 0.2, v[1] + 0.2, 2.8, 2.98, 2.0, zA, 'concreto', GR);
    } else if (i === 3) {
      pano('frente', v[0] + 0.3, v[1] - 0.3, 0, 2.5, zA - 0.03, 'metal', 0x6b6e70);
    } else {
      ventana('frente', v[0], v[1], 1.0, 2.6, zA, { vidrio: 0x4c5a62, marco: 0x85898c, nx: 2 });
    }
  });
  // garage opening
  pano('frente', 15.0, 18.7, 0, 3.2, zA - 0.03, 'liso', OSC);
  for (let i = 0; i < 8; i++) {
    const x = 15.1 + i * 0.5;
    caja(x, x + 0.05, 0, 3.2, zA - 0.12, zA - 0.03, 'metal', 0x5b5e60);
  }

  // white notice panel on the blank side wall (lettering not legible)
  caja(19.3, 19.34, 2.3, 3.8, 1.3, 3.9, 'liso', 0x8b8d8c);
  pano('der', 1.38, 3.82, 2.38, 3.72, 19.35, 'liso', 0xd9dbd8);

  // ---------- Rear facade (inferred) ----------
  for (let f = 0; f < N; f++) {
    const a = y0(f), b = y1(f);
    ventana('fondo', 2.5, 3.9, a, b, 31.4 - 0.08, { vidrio: vid(f, 1), marco: MARCO });
    ventana('fondo', 5.4, 8.4, a, b, 31.4 - 0.08, { vidrio: vid(f, 2), marco: MARCO, nx: 2 });
    ventana('fondo', 9.9, 11.0, a, b, 31.4 - 0.08, { vidrio: vid(f, 3), marco: MARCO });
    ventana('fondo', 12.5, 15.5, a, b, 31.4 - 0.08, { vidrio: vid(f, 4), marco: MARCO, nx: 2 });
    ventana('fondo', 17.0, 18.4, a, b, 31.4 - 0.08, { vidrio: vid(f, 5), marco: MARCO });
    // rear side returns; the forward side walls are blank brick
    ventana('der', 27.4, 28.8, a, b, 19.3, { vidrio: vid(f, 2), marco: MARCO });
    ventana('izq', 27.4, 28.8, a, b, 1.6, { vidrio: vid(f, 6), marco: MARCO });
  }
  pano('fondo', 9.8, 11.1, 0, 2.3, 31.4, 'metal', 0x6b6e70);
  for (const x of [3, 6, 13, 16]) {
    ventana('fondo', x, x + 1.8, 1.1, 2.5, 31.32, { vidrio: 0x4c5a62, marco: MARCO, nx: 2 });
  }
}
