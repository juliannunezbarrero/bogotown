export const medidas = { ancho: 26.1, fondo: 18.0, alto: 15.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x85847f, BASE = 0x73736c, LADR = 0xa8957c, BLANCO = 0xdcdcda;
  const NEGRO = 0x25272b, JUNTA = 0x686862, VID = 0x8b99a3, VIDOSC = 0x4d5a60;
  const X0 = 0.1, X1 = 26.0, ZG = 0.12, ZB = 0.8, ZR = 1.75;
  const S = 5.6, H = 2.75, TOP = S + 3 * H; // 13.85
  const PG = 15.1, PL = 15.8;
  const pisos = [S, S + H, S + 2 * H];

  // ---------- Base (two lower storeys, set back under the overhang) ----------
  caja(3.9, X1, 0, 5.45, ZB, 9.35, 'concreto', BASE);
  caja(X0, 0.4, 0, 5.45, ZB, 9.35, 'concreto', BASE);
  caja(0.4, 3.9, 2.5, 5.45, 5.0, 9.35, 'concreto', BASE);
  caja(0.4, 3.9, 0, 2.5, 5.4, 9.35, 'liso', 0x303236);

  // ---------- Upper main body ----------
  caja(X0, X1, 5.45, TOP, ZR, 9.35, 'concreto', GRIS);
  // light wells on both sides, then rear body
  caja(1.6, 24.5, 0, TOP, 9.35, 10.2, 'concreto', GRIS);
  caja(X0, X1, 0, TOP, 10.2, 17.8, 'concreto', GRIS);

  // ---------- Projecting front volumes ----------
  caja(X0, 4.0, S, TOP, ZG, ZR, 'concreto', GRIS);
  caja(22.1, X1, S, TOP, ZG, ZR, 'concreto', GRIS);
  caja(7.0, 19.1, 5.45, S + H, 0, ZR, 'ladrillo', LADR);
  caja(10.0, 16.1, S + H, TOP, 0, ZR, 'ladrillo', LADR);
  // white soffit slab under the overhang
  caja(X0, 7.0, 5.45, S, 0.08, ZR, 'liso', BLANCO);
  caja(19.1, X1, 5.45, S, 0.08, ZR, 'liso', BLANCO);

  // ---------- Roof and parapets ----------
  caja(X0, 10.0, TOP, PG, ZG, 0.37, 'concreto', GRIS);
  caja(16.1, X1, TOP, PG, ZG, 0.37, 'concreto', GRIS);
  caja(X0, 10.0, TOP - 0.12, TOP + 0.05, ZG + 0.02, ZR, 'liso', BLANCO);
  caja(16.1, X1, TOP - 0.12, TOP + 0.05, ZG + 0.02, ZR, 'liso', BLANCO);
  caja(X0, X0 + 0.25, TOP, PG, 0.37, 9.35, 'concreto', GRIS);
  caja(X1 - 0.25, X1, TOP, PG, 0.37, 9.35, 'concreto', GRIS);
  caja(X0, X0 + 0.25, TOP, PG, 10.2, 17.8, 'concreto', GRIS);
  caja(X1 - 0.25, X1, TOP, PG, 10.2, 17.8, 'concreto', GRIS);
  caja(X0, X1, TOP, PG, 17.55, 17.8, 'concreto', GRIS);
  for (const [za, zb] of [[9.1, 9.35], [10.2, 10.45]]) {
    caja(X0 + 0.25, 1.6, TOP, PG, za, zb, 'concreto', GRIS);
    caja(24.5, X1 - 0.25, TOP, PG, za, zb, 'concreto', GRIS);
  }
  caja(1.35, 1.6, TOP, PG, 9.35, 10.2, 'concreto', GRIS);
  caja(24.5, 24.75, TOP, PG, 9.35, 10.2, 'concreto', GRIS);
  // taller brick crown with its returns
  caja(10.0, 16.1, TOP, PL, 0, 0.25, 'ladrillo', LADR);
  caja(10.0, 10.25, TOP, PL, 0.25, 4.0, 'ladrillo', LADR);
  caja(15.85, 16.1, TOP, PL, 0.25, 4.0, 'ladrillo', LADR);
  caja(10.25, 15.85, TOP, PL, 3.75, 4.0, 'ladrillo', LADR);
  // copings
  caja(X0, 10.0, PG, PG + 0.04, ZG, 0.4, 'metal', 0x6f7072);
  caja(16.1, X1, PG, PG + 0.04, ZG, 0.4, 'metal', 0x6f7072);
  // roof finish and stair / lift core
  techo(X0 + 0.25, X1 - 0.25, 4.0, 9.1, TOP + 0.03, 'concreto', 0x8f8d88);
  techo(X0 + 0.25, X1 - 0.25, 10.45, 17.55, TOP + 0.03, 'concreto', 0x8f8d88);
  caja(10.8, 15.2, TOP, 15.7, 8.0, 12.2, 'concreto', 0x7d7c77);
  pano('frente', 11.4, 12.3, TOP + 0.05, 15.4, 7.98, 'metal', 0x4a4c50);
  caja(18.0, 19.4, TOP, 14.8, 12.5, 13.7, 'metal', 0x9a9c9e);

  // ---------- Window helper: fixed pane, lower band and narrow casement ----------
  const vent = (a0, a1, y0, y1, p, lado, vid) => {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: vid, marco: NEGRO, grosor: 0.07, saliente: 0.06 });
    const yb = y0 + (y1 - y0) * 0.28, w = a1 - a0;
    caja(a0 + 0.05, a1 - 0.05, yb - 0.03, yb + 0.03, p - 0.06, p, 'metal', NEGRO);
    const xm = lado > 0 ? a1 - w * 0.2 : a0 + w * 0.2;
    caja(xm - 0.025, xm + 0.025, yb, y1 - 0.05, p - 0.06, p, 'metal', NEGRO);
  };
  // open casement leaf
  const hoja = (xh, dir, y0, y1, p) => {
    const xe = xh + dir * 0.14, z0 = p - 0.02, z1 = p - 0.5;
    const yb = y0 + (y1 - y0) * 0.28;
    cuad([xh, yb, z0], [xe, yb, z1], [xe, y1, z1], [xh, y1, z0], 'metal', NEGRO);
    const f = (t) => [xh + (xe - xh) * t, z0 + (z1 - z0) * t];
    const a = f(0.14), b = f(0.86);
    for (const d of [-0.012, 0.012])
      cuad([a[0] + d, yb + 0.08, a[1]], [b[0] + d, yb + 0.08, b[1]],
           [b[0] + d, y1 - 0.08, b[1]], [a[0] + d, y1 - 0.08, a[1]], 'vidrio', VIDOSC);
  };

  // ---------- Upper windows ----------
  for (let i = 0; i < 3; i++) {
    const y0 = pisos[i] + 0.7, y1 = pisos[i] + 2.65;
    vent(0.9, 3.25, y0, y1, ZG, 1, VID);
    vent(23.15, 25.45, y0, y1, ZG, -1, VID);
    if (i === 0) {
      vent(8.0, 10.0, y0, y1, 0, -1, VID);
      vent(10.5, 12.5, y0, y1, 0, -1, VID);
      vent(13.6, 15.6, y0, y1, 0, 1, VID);
      vent(16.1, 18.1, y0, y1, 0, 1, VID);
    } else {
      vent(10.85, 12.6, y0, y1, 0, -1, VID);
      vent(13.6, 15.35, y0, y1, 0, 1, VID);
      hoja(10.9, 1, y0, y1, 0);
    }
    if (i === 2) {
      hoja(15.3, -1, y0, y1, 0);
      hoja(23.2, 1, y0, y1, ZG);
    }
    if (i === 1) hoja(3.2, -1, y0, y1, ZG);
  }

  // ---------- Recessed balconies ----------
  const balcon = (a0, a1, f, puertas) => {
    if (f > S) {
      caja(a0, a1, f - 0.14, f, ZG + 0.03, ZR, 'liso', BLANCO);
    }
    caja(a0, a1, f - 0.04, f + 0.5, ZG - 0.04, ZG + 0.12, 'metal', NEGRO);
    baranda('frente', a0, a1, f + 0.5, ZG + 0.03, { alto: 0.62, color: 0x34373b, cada: 1.5 });
    for (const [b0, b1] of puertas) {
      ventana('frente', b0, b1, f + 0.05, f + 2.35, ZR, { vidrio: 0x76848c, marco: NEGRO, nx: 3, ny: 1, grosor: 0.06 });
    }
  };
  balcon(4.0, 7.0, pisos[0], [[4.2, 6.2]]);
  balcon(19.1, 22.1, pisos[0], [[19.9, 21.9]]);
  for (const i of [1, 2]) {
    balcon(4.0, 10.0, pisos[i], [[4.2, 6.1], [7.5, 9.5]]);
    balcon(16.1, 22.1, pisos[i], [[16.6, 18.5], [20.0, 21.9]]);
  }
  // ceiling spotlights of the top balconies
  for (const x of [5.2, 6.7, 7.1, 8.8, 17.4, 19.0, 19.4, 21.0])
    caja(x - 0.07, x + 0.07, TOP - 0.16, TOP - 0.1, 0.85, 0.99, 'metal', 0x333333);

  // sales banner hanging on the right middle balcony
  const yb = pisos[1] + 0.48, TEAL = 0x4f9dab;
  caja(17.5, 21.3, yb, yb + 1.75, ZG + 0.06, ZG + 0.11, 'liso', TEAL);
  const pz = ZG + 0.045;
  aviso('frente', 17.55, 18.6, yb + 1.18, yb + 1.7, pz, 'OL', { fondo: TEAL, tinta: 0xffffff });
  aviso('frente', 17.55, 18.6, yb + 0.62, yb + 1.16, pz, 'PA', { fondo: TEAL, tinta: 0xffffff });
  aviso('frente', 17.55, 18.6, yb + 0.06, yb + 0.6, pz, 'NIA', { fondo: TEAL, tinta: 0xffffff });
  pano('frente', 18.66, 18.7, yb + 0.1, yb + 1.65, pz, 'liso', 0xffffff);
  aviso('frente', 18.75, 21.25, yb + 0.82, yb + 1.7, pz, 'VENTAS', { fondo: TEAL, tinta: 0xffffff });
  aviso('frente', 18.75, 21.25, yb + 0.08, yb + 0.8, pz, '310 282 7202', { fondo: TEAL, tinta: 0xffffff });

  // ---------- Second storey windows ----------
  const seg = [[4.4, 6.5, 1], [8.0, 10.1, 1], [10.5, 12.6, 1], [13.7, 15.7, 1], [16.1, 18.2, 1], [19.8, 21.9, -1], [23.0, 25.0, -1]];
  for (const [a, b, l] of seg) vent(a, b, 3.0, 5.15, ZB, l, 0x66757b);

  // ---------- Ground floor ----------
  // boarded openings with a low glazed strip
  for (const [a, b] of [[4.7, 6.9], [8.4, 10.6]]) {
    ventana('frente', a, b, 0.4, 2.0, ZB, { vidrio: VIDOSC, marco: NEGRO, grosor: 0.08 });
    caja(a + 0.08, b - 0.08, 0.76, 1.92, ZB - 0.04, ZB, 'liso', 0xb99d78);
    caja(a + 0.05, b - 0.05, 0.68, 0.76, ZB - 0.07, ZB, 'metal', NEGRO);
    caja((a + b) / 2 - 0.03, (a + b) / 2 + 0.03, 0.44, 0.7, ZB - 0.07, ZB, 'metal', NEGRO);
  }
  // wide opening: plasterboard panels and glazed part
  ventana('frente', 11.1, 15.4, 0.05, 2.15, ZB, { vidrio: VIDOSC, marco: NEGRO, grosor: 0.08 });
  caja(11.18, 13.9, 0.13, 2.07, ZB - 0.04, ZB, 'liso', 0xa3a5a6);
  for (const x of [12.1, 13.0]) pano('frente', x - 0.04, x + 0.04, 0.13, 2.07, ZB - 0.05, 'liso', 0xcfd0ce);
  for (const x of [11.6, 12.55, 13.45])
    for (const y of [0.6, 1.1, 1.6]) pano('frente', x - 0.05, x + 0.05, y - 0.05, y + 0.05, ZB - 0.05, 'liso', 0xd8d8d5);
  caja(13.9, 13.97, 0.1, 2.1, ZB - 0.07, ZB, 'metal', NEGRO);
  caja(13.97, 15.35, 1.0, 1.06, ZB - 0.06, ZB, 'metal', NEGRO);
  // louvred technical door on the right
  pano('frente', 18.5, 21.8, 0.1, 2.2, ZB - 0.015, 'metal', 0x17191c);
  for (let i = 0; i < 13; i++) {
    const y = 0.14 + i * 0.16;
    caja(18.5, 21.8, y, y + 0.07, ZB - 0.06, ZB, 'metal', 0x33363a);
  }
  for (const x of [18.5, 19.6, 20.7, 21.74]) caja(x, x + 0.06, 0.05, 2.25, ZB - 0.07, ZB, 'metal', NEGRO);
  aviso('frente', 20.0, 21.1, 1.45, 2.1, ZB - 0.08, 'AVISO', { fondo: 0xd8b72e, tinta: 0x3a3420 });

  // ---------- Garage entry under the left overhang ----------
  vent(0.75, 2.75, 3.0, 5.0, 5.0, 1, 0x59666b);
  for (let i = 0; i < 14; i++) {
    const y = 0.08 + i * 0.17;
    caja(0.4, 3.9, y, y + 0.06, 5.34, 5.4, 'metal', 0x3e4146);
  }
  caja(2.12, 2.18, 0, 2.5, 5.32, 5.4, 'metal', NEGRO);

  // ---------- Fine construction joints ----------
  for (const y of [S + H - 0.1, S + 2 * H - 0.1, TOP - 0.1]) {
    pano('frente', X0, 4.0, y, y + 0.03, ZG - 0.008, 'liso', JUNTA);
    pano('frente', 22.1, X1, y, y + 0.03, ZG - 0.008, 'liso', JUNTA);
  }
  pano('frente', 3.9, X1, 2.6, 2.63, ZB - 0.008, 'liso', 0x5c5c56);
  for (const x of [7.2, 7.6, 13.0, 13.3, 18.8, 19.2, 22.5])
    pano('frente', x, x + 0.025, 2.63, 5.45, ZB - 0.008, 'liso', 0x5c5c56);
  for (const y of [2.7, S - 0.05, S + H - 0.1, S + 2 * H - 0.1, TOP - 0.1]) {
    const z0 = y < 5.45 ? ZB : ZR;
    pano('der', z0, 9.35, y, y + 0.03, X1 + 0.008, 'liso', JUNTA);
    pano('der', 10.2, 17.8, y, y + 0.03, X1 + 0.008, 'liso', JUNTA);
    pano('izq', z0, 9.35, y, y + 0.03, X0 - 0.008, 'liso', JUNTA);
    pano('izq', 10.2, 17.8, y, y + 0.03, X0 - 0.008, 'liso', JUNTA);
  }

  // ---------- Light-well windows and rear facade ----------
  for (const f of [0.1, 2.8, pisos[0], pisos[1], pisos[2]]) {
    ventana('izq', 9.45, 10.1, f + 0.9, f + 2.3, 1.6, { vidrio: VID, marco: NEGRO, saliente: 0.04 });
    ventana('der', 9.45, 10.1, f + 0.9, f + 2.3, 24.5, { vidrio: VID, marco: NEGRO, saliente: 0.04 });
    rejilla(0.6, 25.5, f + 0.7, f + 2.5, 8, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 17.8, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
    }, { margenX: 0.5, margenY: 0 });
    if (f > 3) pano('fondo', X0, X1, f - 0.1, f - 0.07, 17.808, 'liso', JUNTA);
  }
}
