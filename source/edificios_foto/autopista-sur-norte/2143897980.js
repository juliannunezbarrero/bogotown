export const medidas = { ancho: 20.1, fondo: 12, alto: 5.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c1f, MARCO = 0x111214, BLANCO = 0xe9eaea, ROJO = 0xd5333a;
  const VID = 0x52615f, VIDCLARO = 0xc3cccb, ROSA = 0x9d8b8c, MURO = 0xd3d3cf;
  const GRIS = 0x8c8a85, VERDE = 0x7fae3c;

  // ---------- main volumes ----------
  const XL = 6.2, XG = 16.6, XR = 19.8;      // glass from XL to XG, blind black wall up to XR
  const CX0 = 5.0, CX1 = 18.6, CZ = -1.0, CZ1 = 5.8; // projecting sign canopy
  const PISO = 0.45, YT = 3.5, YR = 4.9, YP = 5.2;

  caja(XL, XR, 0, YR, 0, 12, 'liso', NEGRO);
  caja(17.2, XR, YR, 5.5, 0, 12, 'liso', NEGRO);
  techo(XL, 17.2, 0, 12, YR + 0.02, 'concreto', 0x77787a);

  // canopy: front arm and left arm
  caja(CX0, CX1, YT, YR, CZ, 0, 'liso', NEGRO);
  caja(CX0, XL, YT, YR, 0, CZ1, 'liso', NEGRO);
  const ys = YT - 0.005;
  cuad([CX0, ys, CZ], [CX1, ys, CZ], [CX1, ys, 0], [CX0, ys, 0], 'liso', 0x26272a);
  cuad([CX0, ys, 0], [XL, ys, 0], [XL, ys, CZ1], [CX0, ys, CZ1], 'liso', 0x26272a);

  // parapets
  caja(CX0, CX1, YR, YP, CZ, CZ + 0.18, 'liso', NEGRO);
  caja(CX1 - 0.18, CX1, YR, YP, CZ + 0.18, 0, 'liso', NEGRO);
  caja(CX0, CX0 + 0.18, YR, YP, CZ + 0.18, CZ1, 'liso', NEGRO);
  caja(CX0 + 0.18, XL + 0.18, YR, YP, CZ1 - 0.18, CZ1, 'liso', NEGRO);
  caja(XL, XL + 0.18, YR, YP, CZ1, 12, 'liso', NEGRO);
  caja(XL + 0.18, 17.2, YR, YP, 11.82, 12, 'liso', NEGRO);

  // roof equipment
  caja(9.0, 10.1, YR, 5.4, 8.2, 9.1, 'metal', 0xa9abab);
  caja(11.0, 12.1, YR, 5.4, 8.2, 9.1, 'metal', 0xa9abab);

  // ---------- plinth and steps ----------
  caja(5.85, XG, 0, PISO, -0.35, 0, 'concreto', GRIS);
  caja(5.85, XL, 0, PISO, 0, 6.6, 'concreto', GRIS);
  caja(9.6, 13.0, 0, PISO, -0.8, -0.35, 'concreto', 0x9b9892);
  caja(9.6, 13.0, 0, 0.3, -1.1, -0.8, 'concreto', 0x9b9892);
  caja(9.6, 13.0, 0, 0.15, -1.4, -1.1, 'concreto', 0x9b9892);

  // ---------- front glazing: 8 bays, door height plus transom ----------
  const n = 8, w = (XG - XL) / n, YD = 2.78;
  const altoClaro = [0, 1, 1, 1, 0, 0, 1, 1];
  const bajoClaro = [0, 1, 1, 0, 0, 0, 0, 0];
  for (let i = 0; i < n; i++) {
    const a = XL + i * w, b = a + w;
    ventana('frente', a + 0.04, b - 0.04, YD + 0.04, YT - 0.02, 0,
      {vidrio: altoClaro[i] ? VIDCLARO : VID, marco: MARCO, grosor: 0.06});
    if (bajoClaro[i]) {
      ventana('frente', a + 0.04, b - 0.04, 1.35, YD, 0, {vidrio: VIDCLARO, marco: MARCO, grosor: 0.06});
      ventana('frente', a + 0.04, b - 0.04, PISO, 1.35, 0, {vidrio: VID, marco: MARCO, grosor: 0.06});
    } else {
      ventana('frente', a + 0.04, b - 0.04, PISO, YD, 0, {vidrio: VID, marco: MARCO, grosor: 0.08});
    }
  }
  for (let i = 0; i <= n; i++) {
    const c = XL + i * w, g = (i === 0 || i === n) ? 0.09 : 0.05;
    caja(c - g, c + g, PISO, YT, -0.12, 0, 'metal', MARCO);
  }
  // door handles
  for (const k of [4, 7]) {
    const c = XL + k * w;
    caja(c - 0.17, c - 0.13, 1.2, 1.95, -0.13, 0, 'metal', 0xb9bcbd);
    caja(c + 0.13, c + 0.17, 1.2, 1.95, -0.13, 0, 'metal', 0xb9bcbd);
  }

  // ---------- left glazing: 5 bays ----------
  const m = 5, wz = 1.3;
  for (let i = 0; i < m; i++) {
    const a = i * wz, b = a + wz;
    ventana('izq', a + 0.04, b - 0.04, YD + 0.04, YT - 0.02, XL, {vidrio: VID, marco: MARCO, grosor: 0.06});
    ventana('izq', a + 0.04, b - 0.04, PISO, YD, XL,
      {vidrio: i === 3 ? VIDCLARO : VID, marco: MARCO, grosor: 0.07});
  }
  for (let i = 0; i <= m; i++) {
    const c = i * wz;
    caja(XL - 0.12, XL, PISO, YT, Math.max(0, c - 0.05), c + 0.05, 'metal', MARCO);
  }
  // slim corner posts supporting the canopy
  caja(5.9, 6.0, PISO, YT, -0.3, -0.2, 'metal', MARCO);
  caja(5.9, 6.0, PISO, YT, 3.2, 3.3, 'metal', MARCO);

  // ---------- main sign ----------
  const S0 = 3.8, S1 = 5.0;
  caja(CX0, 18.5, S0, S1, CZ - 0.06, CZ, 'liso', BLANCO);
  const f1 = CZ - 0.07, f2 = CZ - 0.085;
  // logo with small green birds
  aviso('frente', 5.95, 7.3, 4.4, 4.8, f2, 'VIUPARK', {fondo: BLANCO, tinta: 0x8a9490});
  aviso('frente', 6.15, 7.2, 3.95, 4.38, f2, 'Home', {fondo: BLANCO, tinta: VERDE});
  const ave = (x, y, s) => {
    cuad([x, y, f2], [x + s, y + s * 0.25, f2], [x + s * 1.3, y + s, f2], [x + s * 0.6, y + s * 0.45, f2], 'liso', VERDE);
    cuad([x, y, f2], [x + s * 0.6, y + s * 0.45, f2], [x + s * 0.3, y + s * 0.9, f2], [x + s * 0.1, y + s * 0.5, f2], 'liso', 0x5e8f35);
  };
  ave(5.2, 4.5, 0.22); ave(5.55, 4.2, 0.2); ave(5.25, 4.02, 0.15);
  // red field with curved ends
  cuad([7.65, S0, f1], [12.3, S0, f1], [12.75, S1, f1], [7.3, S1, f1], 'liso', ROJO);
  cuad([7.3, S1, f1], [7.65, S0, f1], [7.6, 4.15, f1], [7.5, 4.6, f1], 'liso', ROJO);
  cuad([12.3, S0, f1], [12.6, 4.1, f1], [12.72, 4.5, f1], [12.75, S1, f1], 'liso', ROJO);
  aviso('frente', 7.9, 12.1, 4.32, 4.92, f2, 'Apartamentos', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 8.2, 11.9, 3.92, 4.28, f2, 'con Licencia Turística', {fondo: ROJO, tinta: 0xffffff});
  // booking platforms
  cuad([12.85, 4.74, f1], [14.8, 4.74, f1], [14.8, 4.96, f1], [12.95, 4.96, f1], 'liso', 0x3f86cf);
  aviso('frente', 13.0, 14.7, 4.32, 4.7, f2, 'airbnb', {fondo: BLANCO, tinta: 0xe8575c});
  aviso('frente', 13.0, 14.7, 3.9, 4.24, f2, 'Booking.com', {fondo: BLANCO, tinta: 0x1f3f7d});
  // telephones
  aviso('frente', 15.4, 18.4, 4.6, 4.95, f2, '318 827 0137', {fondo: BLANCO, tinta: 0x2a2a2c});
  aviso('frente', 15.4, 18.4, 4.2, 4.55, f2, '302 334 0898', {fondo: BLANCO, tinta: 0x2a2a2c});
  aviso('frente', 15.4, 18.4, 3.87, 4.13, f2, 'www.viuparkhome.com', {fondo: BLANCO, tinta: 0x2a2a2c});

  // flat 12-sided disc on a front plane
  const disco = (cx, cy, r, z, color) => {
    for (let k = 0; k < 6; k++) {
      const p = [0, 1, 2].map(q => {
        const t = (k * 2 + q) * Math.PI / 6;
        return [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
      });
      cuad([cx, cy, z], p[0], p[1], p[2], 'liso', color);
    }
  };
  disco(15.2, 4.77, 0.13, f2, ROJO);
  disco(15.2, 4.37, 0.13, f2, ROJO);
  disco(15.2, 4.0, 0.1, f2, ROJO);

  // ---------- left sign ----------
  caja(CX0 - 0.06, CX0, S0, S1, CZ, 5.6, 'liso', BLANCO);
  const l1 = CX0 - 0.07, l2 = CX0 - 0.085;
  cuad([l1, S0, 3.75], [l1, S0, -0.95], [l1, S1, -0.95], [l1, S1, 4.1], 'liso', ROJO);
  aviso('izq', 4.2, 5.45, 4.4, 4.75, l2, 'VIUPARK', {fondo: BLANCO, tinta: 0x8a9490});
  aviso('izq', 4.3, 5.3, 3.97, 4.36, l2, 'Home', {fondo: BLANCO, tinta: VERDE});
  aviso('izq', 0.75, 3.6, 4.5, 4.93, l2, 'Apartaestudios', {fondo: ROJO, tinta: 0xffffff});
  aviso('izq', 0.8, 3.5, 4.17, 4.45, l2, 'con Licencia Turística', {fondo: ROJO, tinta: 0xffffff});
  aviso('izq', -0.8, 3.5, 3.85, 4.06, l2, '318 827 0137  302 334 0898  www.viuparkhome.com', {fondo: ROJO, tinta: 0xffffff});
  aviso('izq', -0.85, 0.6, 4.52, 4.93, l2, 'airbnb', {fondo: BLANCO, tinta: 0xe8575c});
  aviso('izq', -0.85, 0.6, 4.14, 4.52, l2, 'Booking.com', {fondo: 0x3f86cf, tinta: 0xffffff});

  // ---------- blind black wall: panel joints and round signs ----------
  pano('frente', XG + 0.1, XR, 3.48, 3.51, -0.012, 'liso', 0x0d0e10);
  pano('frente', 18.18, 18.21, 0, 3.48, -0.012, 'liso', 0x0d0e10);
  for (const cy of [2.75, 1.5]) {
    disco(18.35, cy, 0.54, -0.025, 0xb9b9b7);
    disco(18.35, cy, 0.51, -0.035, 0xeeeeec);
    aviso('frente', 18.02, 18.68, cy + 0.06, cy + 0.26, -0.045, 'VIUPARK', {fondo: 0xeeeeec, tinta: ROJO});
    pano('frente', 18.05, 18.65, cy - 0.08, cy - 0.02, -0.045, 'liso', ROJO);
    pano('frente', 18.12, 18.58, cy - 0.22, cy - 0.16, -0.045, 'liso', ROJO);
  }
  // stickers on the entrance glass
  disco(XL + 4.5 * w, 1.45, 0.2, -0.03, 0x4fa65a);
  pano('frente', XL + 4.32 * w, XL + 4.68 * w, 2.05, 2.3, -0.03, 'liso', 0xe8e8e6);

  // ---------- white party wall on the right ----------
  caja(XR, 20.1, 0, 2.6, -1.2, 12, 'concreto', MURO);
  caja(XR, 20.1, 2.6, 4.35, 0.5, 12, 'liso', 0xdededa);
  caja(XR - 0.03, 20.1, 4.35, 4.43, 0.5, 12, 'concreto', 0xa7a6a1);
  caja(XR - 0.03, 20.1, 2.6, 2.67, -1.2, 0.5, 'concreto', 0xa7a6a1);
  pano('frente', XR, 20.1, 0, 2.6, -1.215, 'liso', 0x4a4d55);
  pano('frente', XR, 20.1, 1.15, 1.35, -1.225, 'liso', 0xd2a62c);
  // wall joints, pipe and vent grille
  for (let k = 1; k < 5; k++) {
    pano('der', 0.5 + k * 2.3, 0.53 + k * 2.3, 2.6, 4.35, 20.095 + 0.004, 'liso', 0xb4b4b0);
  }
  pano('der', -0.9, 11.8, 2.3, 2.36, 20.1, 'metal', 0xa58a4c);
  pano('der', -0.6, -0.54, 0.8, 2.3, 20.1, 'metal', 0xa58a4c);
  pano('der', -0.2, -0.14, 0.8, 2.3, 20.1, 'metal', 0xa58a4c);
  pano('der', -0.8, 0.5, 0.2, 0.8, 20.1, 'metal', 0x96958f);

  // ---------- low pink annex at the rear left ----------
  caja(0.1, XL, 0, 2.65, 8, 11.9, 'concreto', ROSA);
  caja(0, XL, 2.65, 2.78, 7.9, 12, 'concreto', 0x87797a);
  ventana('frente', 0.5, 2.0, 0.95, 2.3, 8, {vidrio: 0x46504f, marco: 0x2a2523, nx: 3});
  caja(2.4, 3.3, 0, 2.2, 7.96, 8, 'liso', 0x4d3b33);
  pano('frente', 2.48, 3.22, 0, 2.12, 7.95, 'liso', 0x6d574b);

  // ---------- plain rear facade ----------
  for (let i = 0; i < 4; i++) {
    const a = 7.4 + i * 2.3;
    ventana('fondo', a, a + 1.3, 1.9, 2.8, 12 - 0.07, {vidrio: VID, marco: MARCO, nx: 2});
  }
  pano('fondo', 17.4, 18.4, 0, 2.2, 12, 'metal', 0x55585b);
}
