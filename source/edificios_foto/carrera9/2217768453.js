export const medidas = { ancho: 11.7, fondo: 46.3, alto: 27.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc6957a, BR2 = 0xb98468, CON = 0x9c9b8e, CON2 = 0x85847b, DARK = 0x48474b;
  const FR = 0x2f2c2b, RAIL = 0x232326, GL = 0x93a4ad, GL2 = 0xb4bcbd;
  const L = 0.08, R = 11.6, B = 46.2;      // brick planes (frames project a little)
  const CX = 10.3, CZ = 1.2;               // recessed planes of the balconies
  const Y0 = 3.35, H = 2.65, N = 8, TOP = Y0 + H * N, PAR = 25.3;
  const bx0 = 4.2, bx1 = 6.9;              // front balcony bay
  const b1a = 2.2, b1b = 12.5, b2a = 20.5, b2b = 31;
  const wa = 24, wb = 31, wx = 2.4;        // light well on the left side
  const o = { marco: FR, vidrio: GL, grosor: 0.06 };
  const op = (nx, ny, vidrio) => ({ marco: FR, vidrio: vidrio || GL, grosor: 0.06, nx: nx, ny: ny || 1 });

  // ---------- ground floor, set back under the slab ----------
  caja(0.9, 10.7, 0, 2.95, 1.0, 46.0, 'liso', DARK);
  caja(10.3, 11.0, 0, 2.95, 0.7, 1.5, 'liso', 0x3d3c40);
  caja(L, R, 2.95, Y0, 0, B, 'concreto', CON);

  // ---------- upper volumes ----------
  caja(L, CX, Y0, TOP, CZ, wa, 'ladrillo', BR);
  caja(wx, CX, Y0, TOP, wa, wb, 'ladrillo', BR);
  caja(L, CX, Y0, TOP, wb, B, 'ladrillo', BR);
  caja(L, bx0, Y0, TOP, 0, CZ, 'ladrillo', BR);
  caja(bx1, R, Y0, TOP, 0, CZ, 'ladrillo', BR);
  caja(CX, R, Y0, TOP, CZ, b1a, 'ladrillo', BR2);
  caja(CX, R, Y0, TOP, b1b, b2a, 'ladrillo', BR2);
  caja(CX, R, Y0, TOP, b2b, B, 'ladrillo', BR2);

  // slabs closing the balcony bays at the top
  caja(bx0, bx1, TOP - 0.35, TOP, 0, CZ, 'concreto', CON);
  caja(CX, R, TOP - 0.35, TOP, b1a, b1b, 'concreto', CON);
  caja(CX, R, TOP - 0.35, TOP, b2a, b2b, 'concreto', CON);

  // ---------- roof and parapets ----------
  const t = 0.2;
  techo(L, R, 0, wa, TOP + 0.02, 'concreto', 0x8f8d86);
  techo(wx, R, wa, wb, TOP + 0.02, 'concreto', 0x8f8d86);
  techo(L, R, wb, B, TOP + 0.02, 'concreto', 0x8f8d86);
  caja(L, bx0, TOP, PAR, 0, t, 'ladrillo', BR);
  caja(bx0, bx1, TOP, PAR, 0, t, 'concreto', CON);
  caja(bx1, R, TOP, PAR, 0, t, 'ladrillo', BR);
  caja(R - t, R, TOP, PAR, t, b1a, 'ladrillo', BR2);
  caja(R - t, R, TOP, PAR, b1a, b1b, 'concreto', CON);
  caja(R - t, R, TOP, PAR, b1b, b2a, 'ladrillo', BR2);
  caja(R - t, R, TOP, PAR, b2a, b2b, 'concreto', CON);
  caja(R - t, R, TOP, PAR, b2b, B, 'ladrillo', BR2);
  caja(L, R - t, TOP, PAR, B - t, B, 'ladrillo', BR);
  caja(L, L + t, TOP, PAR, t, wa, 'ladrillo', BR);
  caja(L, L + t, TOP, PAR, wb, B - t, 'ladrillo', BR);
  caja(L + t, wx, TOP, PAR, wa - t, wa, 'ladrillo', BR);
  caja(L + t, wx, TOP, PAR, wb, wb + t, 'ladrillo', BR);
  caja(wx, wx + t, TOP, PAR, wa, wb, 'ladrillo', BR);
  // lift and stair house
  caja(3.6, 8.2, TOP, 27.1, 14, 20.5, 'ladrillo', BR2);
  caja(3.5, 8.3, 27.1, 27.3, 13.9, 20.6, 'concreto', CON);
  pano('frente', 5.2, 6.1, TOP + 0.02, TOP + 2.1, 13.97, 'metal', 0x55565a);
  caja(4.2, 6.6, TOP, TOP + 1.3, 35, 37.6, 'concreto', CON2);

  // ---------- horizontal-bar railings ----------
  function rails(cara, a0, a1, y, p) {
    const q = (u0, u1, v0, v1) => {
      if (cara === 'frente') cuad([u0, v0, p], [u1, v0, p], [u1, v1, p], [u0, v1, p], 'metal', RAIL);
      else cuad([p, v0, u0], [p, v0, u1], [p, v1, u1], [p, v1, u0], 'metal', RAIL);
    };
    for (let i = 0; i < 6; i++) q(a0, a1, y + 0.14 + i * 0.13, y + 0.175 + i * 0.13);
    if (cara === 'frente') caja(a0, a1, y + 0.95, y + 1.01, p - 0.03, p + 0.03, 'metal', RAIL);
    else caja(p - 0.03, p + 0.03, y + 0.95, y + 1.01, a0, a1, 'metal', RAIL);
    const n = Math.max(2, Math.round((a1 - a0) / 1.3));
    for (let i = 0; i <= n; i++) {
      const c = a0 + 0.03 + (a1 - a0 - 0.06) * i / n;
      q(c - 0.03, c + 0.03, y - 0.08, y + 0.96);
    }
  }

  function balconFrente(b, k) {
    if (k > 0) caja(bx0, bx1, b - 0.35, b - 0.05, 0.12, CZ, 'concreto', CON2);
    caja(bx0, bx1, k > 0 ? b - 0.05 : b, b + 0.15, -0.18, CZ, 'concreto', CON);
    pano('frente', bx0, bx1, b + 0.15, b + 2.3, CZ - 0.01, 'liso', 0x8b897f);
    ventana('frente', bx0 + 0.08, bx1 - 0.08, b + 0.17, b + 2.25, CZ - 0.02, op(3, 1, GL2));
    rails('frente', bx0 + 0.02, bx1 - 0.02, b + 0.15, -0.12);
    // side returns of the projecting railing
    for (const x of [bx0 + 0.03, bx1 - 0.03])
      cuad([x, b + 0.25, -0.12], [x, b + 0.25, 0.01], [x, b + 1.14, 0.01], [x, b + 1.14, -0.12], 'metal', RAIL);
  }

  function balconDer(z0, z1, b, k, cerrado) {
    const fin = z0 + 3.2;
    if (k > 0) caja(CX, 11.48, b - 0.35, b - 0.05, z0, z1, 'concreto', CON2);
    caja(CX, 11.68, k > 0 ? b - 0.05 : b, b + 0.15, z0, z1, 'concreto', CON);
    pano('der', z0, z1, b + 0.15, b + 2.3, CX + 0.01, 'liso', 0x8b897f);
    caja(CX, 11.2, b + 0.15, b + 2.3, fin, fin + 0.22, 'concreto', CON2);
    const fz = cerrado ? z1 - 2.9 : z1;
    ventana('der', z0 + 0.1, fin - 0.05, b + 0.17, b + 2.25, CX + 0.02, op(2, 1, GL2));
    ventana('der', fin + 0.3, fz - 0.1, b + 0.17, b + 2.25, CX + 0.02, op(cerrado ? 2 : 4, 1, k % 3 === 1 ? GL : GL2));
    if (cerrado) {
      caja(CX, 11.58, b + 0.15, b + 2.3, fz, z1, 'concreto', CON);
      ventana('der', fz + 0.2, z1 - 0.15, b + 0.6, b + 2.15, 11.58, op(2));
    }
    rails('der', z0 + 0.02, fz - 0.02, b + 0.15, 11.63);
  }

  // ---------- typical floors ----------
  for (let k = 0; k < N; k++) {
    const b = Y0 + H * k;
    const s = b + 0.95, h = b + 2.45;

    // main facade: two small windows, window, balcony, window, large window, small window
    ventana('frente', 1.05, 1.47, h - 0.65, h, 0, o);
    ventana('frente', 1.65, 2.07, h - 0.65, h, 0, o);
    ventana('frente', 2.75, 3.75, s, h, 0, op(2, 1, k % 2 ? GL : GL2));
    balconFrente(b, k);
    ventana('frente', 7.3, 8.1, s, h, 0, op(2));
    ventana('frente', 8.75, 9.8, s - 0.05, h, 0, op(2, 1, GL2));
    ventana('frente', 10.55, 11.05, h - 0.9, h, 0, o);

    // right side: balconies / brick / balconies / brick
    balconDer(b1a, b1b, b, k, k === 5);
    balconDer(b2a, b2b, b, k, false);
    if (k === 2 || k === 5 || k === 7) {
      ventana('der', 13.5, 15.4, s, h, R, op(2));
      ventana('der', 17.0, 19.5, s, h, R, op(2));
    } else {
      ventana('der', 13.5, 19.5, s, h, R, op(4));
    }
    ventana('der', 32.4, 34.6, s, h, R, op(2));
    ventana('der', 36.6, 38.8, s, h, R, op(2, 1, GL2));
    ventana('der', 41.6, 43.8, s, h, R, op(2));

    // left side
    ventana('izq', 5.5, 6.9, s, h, L, op(2));
    ventana('izq', 14.5, 15.2, h - 0.7, h, L, o);
    ventana('izq', 26.3, 28.7, s, h, wx, op(2));
    ventana('izq', 37.5, 38.9, s, h, L, op(2));

    // back
    ventana('fondo', 1.4, 3.2, s, h, B, op(2));
    ventana('fondo', 5.5, 6.2, h - 0.7, h, B, o);
    ventana('fondo', 8.4, 10.2, s, h, B, op(2));
  }

  // open awning sash of the small corner window
  {
    const h = Y0 + H + 2.45;
    cuad([10.55, h, -0.05], [11.05, h, -0.05], [11.05, h - 0.7, -0.42], [10.55, h - 0.7, -0.42], 'vidrio', 0x6f7472);
  }

  // conduit along the base of the brick
  caja(3.9, R, Y0 + 0.38, Y0 + 0.42, -0.04, 0, 'metal', 0x6b5548);
  caja(L, 3.9, Y0 + 0.38, Y0 + 0.42, -0.04, 0, 'metal', 0x6b5548);

  // ---------- ground floor details: gas meters and yellow pipes ----------
  pano('frente', 1.35, 5.0, 0.15, 1.95, 0.98, 'liso', 0x85878a);
  caja(1.3, 5.05, 1.93, 1.99, 0.84, 1.0, 'metal', FR);
  for (let i = 0; i < 7; i++) {
    const x = 1.55 + i * 0.5;
    for (let j = 0; j < 4; j++)
      caja(x + j * 0.06, x + j * 0.06 + 0.04, 1.3, 2.95, 0.9, 1.0, 'metal', 0xc58d2c);
    caja(x - 0.05, x + 0.28, 2.62, 2.66, 0.87, 1.0, 'metal', 0x77716a);
    caja(x - 0.02, x + 0.1, 1.1, 1.32, 0.82, 1.0, 'liso', 0xd4d4cf);
    caja(x + 0.14, x + 0.26, 1.1, 1.32, 0.82, 1.0, 'liso', 0xd4d4cf);
  }
  for (let i = 0; i <= 7; i++) {
    const x = 1.3 + i * 0.53;
    caja(x, x + 0.04, 0, 1.95, 0.84, 1.0, 'metal', FR);
  }
  ventana('frente', 8.2, 8.7, 1.05, 2.1, 1.0, o);

  // right side ground floor: louvred garage gate, entrance, service windows
  pano('der', 5.5, 11.5, 0, 2.6, 10.72, 'metal', 0x2b2b2e);
  for (let i = 0; i < 12; i++)
    caja(10.7, 10.78, 0.12 + i * 0.2, 0.2 + i * 0.2, 5.5, 11.5, 'metal', 0x3b3a3d);
  ventana('der', 14.5, 18.5, 0.05, 2.6, 10.7, op(4));
  caja(10.7, 11.5, 2.65, 2.95, 14.2, 18.8, 'concreto', CON2);
  pano('der', 22, 28, 0, 2.6, 10.72, 'metal', 0x2b2b2e);
  for (let i = 0; i < 12; i++)
    caja(10.7, 10.78, 0.12 + i * 0.2, 0.2 + i * 0.2, 22, 28, 'metal', 0x3b3a3d);
  ventana('der', 33, 35.2, 1.2, 2.4, 10.7, op(2));
  ventana('der', 39, 41.2, 1.2, 2.4, 10.7, op(2));

  // corner camera and solar panels fixed to the slab edge
  caja(11.0, 11.4, 3.42, 3.5, -0.3, 0, 'metal', 0x55565a);
  inclinado(10.75, 11.55, 3.12, -0.55, 3.45, -0.02, 'vidrio', 0x26324a);
  caja(0.15, 0.5, 3.42, 3.5, -0.3, 0, 'metal', 0x55565a);
  inclinado(0.12, 0.95, 3.12, -0.55, 3.45, -0.02, 'vidrio', 0x26324a);
}
