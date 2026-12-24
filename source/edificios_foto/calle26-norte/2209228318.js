export const medidas = { ancho: 6, fondo: 10, alto: 5.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NAR = 0xe8702c, NAR2 = 0xf08a3c, AMA = 0xe0a02c, BLA = 0xe9e7e2, GRIS = 0x9a9a98,
        OSC = 0x2b2d30, AZUL = 0x233f8f, ROJO = 0xa8322a, VID = 0x3d5360;

  // ---------- Forecourt slab ----------
  caja(0, 6, 0, 0.06, 0, 10, 'concreto', 0x8b8b89);

  // ---------- Canopy ----------
  const yb = 4.5, ym = 4.8, yt = 5.6, t = 0.14, s = 0.5;
  caja(0, 6, ym, 5.2, 0, 10, 'liso', NAR);
  techo(t, 6 - t, t, 10 - t, 5.21, 'metal', 0xb9bab8);
  // orange fascia, rising above the roof deck
  caja(0, 6, 5.2, yt, 0, t, 'liso', NAR);
  caja(0, 6, 5.2, yt, 10 - t, 10, 'liso', NAR);
  caja(0, t, 5.2, yt, t, 10 - t, 'liso', NAR);
  caja(6 - t, 6, 5.2, yt, t, 10 - t, 'liso', NAR);
  // metal coping
  caja(0, 6, yt, yt + 0.04, 0, t, 'metal', 0xc9652f);
  caja(0, 6, yt, yt + 0.04, 10 - t, 10, 'metal', 0xc9652f);
  caja(0, t, yt, yt + 0.04, t, 10 - t, 'metal', 0xc9652f);
  caja(6 - t, 6, yt, yt + 0.04, t, 10 - t, 'metal', 0xc9652f);
  // roof deck ribs
  for (let i = 1; i < 10; i++) caja(t, 6 - t, 5.2, 5.26, i - 0.03, i + 0.03, 'metal', 0xa5a7a6);
  // white soffit with bevelled edges
  caja(s, 6 - s, yb, ym, s, 10 - s, 'liso', BLA);
  cuad([0, ym, 0], [6, ym, 0], [6 - s, yb, s], [s, yb, s], 'liso', BLA);
  cuad([0, ym, 10], [6, ym, 10], [6 - s, yb, 10 - s], [s, yb, 10 - s], 'liso', BLA);
  cuad([0, ym, 0], [0, ym, 10], [s, yb, 10 - s], [s, yb, s], 'liso', BLA);
  cuad([6, ym, 0], [6, ym, 10], [6 - s, yb, 10 - s], [6 - s, yb, s], 'liso', BLA);
  // white line below the orange fascia
  pano('frente', 0, 6, ym, ym + 0.13, -0.012, 'liso', BLA);
  pano('der', 0, 10, ym, ym + 0.13, 5.999, 'liso', BLA);
  caja(5.35, 6, ym, yt, -0.03, 0, 'liso', BLA);
  aviso('frente', 5.4, 5.97, 5.06, 5.3, -0.04, 'PRIMAX', { fondo: BLA, tinta: NAR });
  // colourful graphic on the bevel
  const bev = (x0, x1, f0, f1, c) => cuad(
    [x0, ym - 0.3 * f0 - 0.015, s * f0 - 0.015], [x1, ym - 0.3 * f0 - 0.015, s * f0 - 0.015],
    [x1 - 0.12, ym - 0.3 * f1 - 0.015, s * f1 - 0.015], [x0 + 0.12, ym - 0.3 * f1 - 0.015, s * f1 - 0.015], 'liso', c);
  bev(2.7, 3.7, 0.1, 0.9, NAR2);
  bev(3.7, 4.2, 0.1, 0.9, 0x5b86b8);
  bev(4.2, 4.8, 0.1, 0.9, 0xc9482c);
  // soffit lights
  for (const x of [1.3, 4.6]) for (const z of [1.6, 3.6, 5.6])
    caja(x - 0.25, x + 0.25, yb - 0.05, yb, z - 0.25, z + 0.25, 'liso', 0xfbfaf2);

  // ---------- Pump island and yellow columns ----------
  caja(2.15, 3.75, 0, 0.22, 0.9, 5.7, 'concreto', 0xb5b2aa);
  caja(2.12, 3.78, 0.06, 0.2, 0.87, 1.0, 'liso', AMA);
  caja(3.72, 3.78, 0.06, 0.2, 0.87, 5.7, 'liso', AMA);
  caja(2.12, 2.18, 0.06, 0.2, 0.87, 5.7, 'liso', AMA);
  for (const z of [2.0, 5.1]) for (const x of [2.25, 3.25]) {
    caja(x, x + 0.36, 0.2, yb, z, z + 0.36, 'liso', AMA);
    caja(x - 0.04, x + 0.4, 0.2, 0.5, z - 0.04, z + 0.4, 'liso', 0xc98a22);
  }
  // dispensers
  const surtidor = (x0, z0, c) => {
    const x1 = x0 + 0.85, z1 = z0 + 0.6;
    caja(x0, x1, 0.2, 1.25, z0, z1, 'metal', c);
    caja(x0, x1, 1.25, 1.95, z0 + 0.05, z1 - 0.05, 'liso', BLA);
    caja(x0 - 0.04, x1 + 0.04, 1.95, 2.2, z0, z1, 'liso', NAR);
    for (const [cara, p] of [['frente', z0 + 0.03], ['fondo', z1 - 0.03]]) {
      pano(cara, x0 + 0.12, x1 - 0.12, 1.42, 1.85, p, 'vidrio', OSC);
    }
    pano('frente', x0 + 0.1, x1 - 0.1, 0.4, 1.1, z0 - 0.01, 'liso', BLA);
    for (let i = 0; i < 3; i++) {
      const hx = x0 + 0.14 + i * 0.23;
      caja(hx, hx + 0.09, 0.75, 1.2, z0 - 0.1, z0, 'liso', [OSC, ROJO, 0x2f7a45][i]);
    }
    // hoses at both sides
    for (const [a, b] of [[x0 - 0.06, x0], [x1, x1 + 0.06]]) {
      caja(a, b, 0.45, 1.8, z0 + 0.12, z0 + 0.17, 'liso', OSC);
      caja(a, b, 0.45, 0.5, z0 + 0.12, z0 + 0.45, 'liso', OSC);
      caja(a, b, 0.45, 1.3, z0 + 0.4, z0 + 0.45, 'liso', OSC);
    }
  };
  surtidor(2.52, 1.25, 0xc9cbca);
  surtidor(2.52, 2.8, ROJO);
  surtidor(2.52, 4.1, 0xc9cbca);
  // blue flared topper between the front columns
  caja(2.61, 3.25, 2.75, 3.3, 2.1, 2.25, 'liso', AZUL);
  cuad([2.3, 3.45, 1.97], [3.65, 3.45, 1.97], [3.4, 2.7, 1.97], [2.55, 2.7, 1.97], 'liso', AZUL);
  caja(2.3, 3.6, 3.38, 3.45, 1.97, 2.05, 'liso', AMA);
  aviso('frente', 2.7, 3.25, 2.95, 3.25, 1.95, 'Diesel', { fondo: AZUL, tinta: 0xffffff });
  // orange poster board at the island's right side
  caja(3.8, 4.7, 0.06, 2.35, 1.3, 1.38, 'liso', NAR2);
  aviso('frente', 3.88, 4.62, 1.75, 2.2, 1.285, 'PRIMAX', { fondo: NAR2, tinta: 0xffffff });
  pano('frente', 3.9, 4.6, 0.95, 1.65, 1.285, 'liso', 0xf3d9bd);
  pano('frente', 4.05, 4.45, 0.35, 0.9, 1.285, 'liso', 0xb9452c);
  // red service cabinet
  caja(3.0, 3.6, 0.2, 1.5, 3.55, 3.95, 'metal', ROJO);

  // ---------- Shop / office below the rear of the canopy ----------
  const zs = 6.9, zb = 9.8, xa = 0.25, xb = 5.75;
  caja(xa, xb, 0, 3.5, zs, zb, 'liso', 0xe4e0d6);
  caja(xa - 0.08, xb + 0.08, 2.85, 3.5, zs - 0.12, zb + 0.08, 'liso', AMA);
  caja(xa - 0.1, xb + 0.1, 3.5, 3.6, zs - 0.14, zb + 0.1, 'liso', 0xf0e6cf);
  caja(xa, xb, 0.06, 0.4, zs - 0.04, zs, 'liso', GRIS);
  aviso('frente', 1.9, 4.1, 2.95, 3.4, zs - 0.135, 'PRIMAX', { fondo: NAR, tinta: 0xffffff });
  ventana('frente', 0.5, 2.3, 0.6, 2.65, zs, { vidrio: VID, marco: BLA, nx: 2, ny: 1 });
  ventana('frente', 2.5, 3.5, 0.08, 2.65, zs, { vidrio: VID, marco: 0xc4c6c6, nx: 2, ny: 1 });
  ventana('frente', 3.7, 5.5, 0.6, 2.65, zs, { vidrio: VID, marco: BLA, nx: 2, ny: 1 });
  ventana('der', 7.4, 8.7, 1.1, 2.5, xb, { vidrio: VID, marco: BLA, nx: 2, ny: 1 });
  ventana('izq', 7.4, 8.7, 1.1, 2.5, xa, { vidrio: VID, marco: BLA, nx: 2, ny: 1 });
  // back wall: service door and high windows
  caja(0.8, 1.75, 0.06, 2.2, zb, zb + 0.05, 'metal', GRIS);
  ventana('fondo', 2.5, 3.5, 1.8, 2.5, zb, { vidrio: VID, marco: BLA });
  ventana('fondo', 4.2, 5.2, 1.8, 2.5, zb, { vidrio: VID, marco: BLA });
  // rear columns carrying the canopy above the shop
  for (const x of [0.8, 4.84]) for (const z of [7.3, 9.1])
    caja(x, x + 0.36, 3.5, yb, z, z + 0.36, 'liso', AMA);

  // ---------- Price totem at the front left ----------
  const p0 = -0.55, p1 = -0.25, a0 = 0.03, a1 = 1.85;
  caja(a0 + 0.1, a1 - 0.1, 0, 0.2, p0 - 0.1, p1 + 0.1, 'concreto', 0xa7a49d);
  caja(0.35, 0.55, 0.2, 0.7, p0 + 0.05, p1 - 0.05, 'metal', GRIS);
  caja(1.33, 1.53, 0.2, 0.7, p0 + 0.05, p1 - 0.05, 'metal', GRIS);
  caja(a0, a1, 0.7, 4.75, p0, p1, 'liso', NAR);
  caja(a1, a1 + 0.05, 0.7, 4.75, p0 + 0.03, p1 - 0.03, 'metal', 0xd9d6d0);
  // lighter diagonal graphics on the lower panel
  cuad([a0, 0.7, p0 - 0.01], [a1, 0.7, p0 - 0.01], [a1, 1.25, p0 - 0.01], [a0, 2.05, p0 - 0.01], 'liso', NAR2);
  const precios = ['15.760', '19.844', '9.700', '10.504'];
  const nombres = ['Corriente', 'Extra', 'Diesel', 'Marine'];
  for (let i = 0; i < 4; i++) {
    const y = 3.86 - i * 0.56;
    caja(0.74, 1.79, y, y + 0.44, p0 - 0.04, p0, 'liso', 0x17191c);
    aviso('frente', 0.77, 1.76, y + 0.03, y + 0.41, p0 - 0.05, precios[i], { fondo: 0x101214, tinta: 0xf4f8ff });
    aviso('frente', 0.08, 0.7, y + 0.12, y + 0.32, p0 - 0.012, nombres[i], { fondo: NAR, tinta: 0xffffff });
    aviso('fondo', 0.2, 1.2, y + 0.03, y + 0.41, p1 + 0.012, precios[i], { fondo: 0x101214, tinta: 0xf4f8ff });
  }
  aviso('frente', 0.2, 0.95, 0.9, 1.12, p0 - 0.02, 'PRIMAX', { fondo: NAR2, tinta: 0xffffff });
}
