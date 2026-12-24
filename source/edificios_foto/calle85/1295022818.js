export const medidas = { ancho: 15.9, fondo: 22.6, alto: 13.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xc4b18a, LOSA = 0xa6946f, JUNTA = 0xa89670, OSCURO = 0x2b2a28;
  const VID = 0x46525a, MARCO = 0x35332f, GRIS = 0x8b8983, PERSIANA = 0x85878a;
  const X0 = 0.4, X1 = 15.8, Z0 = 0.15, ZM = 19.2, ZB = 22.2;
  const PB = 3.2, H = 2.8, TOP = PB + 3 * H; // 11.6

  // ---------- Massing ----------
  caja(1.7, X1, 0, PB, 1.35, ZB, 'liso', 0x5a544a);        // recessed ground floor
  caja(X0, 1.75, 0, PB, 17.4, ZM, 'concreto', MURO);       // solid end of the side street face
  caja(X0, X1, PB, TOP, Z0, ZM, 'concreto', MURO);         // three upper storeys
  caja(1.7, X1, PB, TOP, ZM, ZB, 'concreto', MURO);        // rear part

  // ---------- Slab bands ----------
  for (let j = 0; j < 3; j++) {
    const y = PB + j * H;
    const lo = j === 0 ? y - 0.22 : y - 0.1;
    caja(0.3, X1, lo, y + 0.12, -0.03, ZM, 'concreto', LOSA);
  }

  // ---------- Roof: eave, parapet, stair head ----------
  caja(0.3, X1, TOP, TOP + 0.2, -0.5, ZM, 'concreto', LOSA);
  caja(1.7, X1, TOP, TOP + 0.2, ZM, ZB, 'concreto', LOSA);
  const YR = TOP + 0.2;
  techo(X0, X1, 0, ZM, YR + 0.02, 'concreto', GRIS);
  techo(1.75, X1, ZM, ZB, YR + 0.02, 'concreto', GRIS);
  caja(X0, X1, YR, YR + 0.3, 0.0, 0.2, 'concreto', MURO);
  caja(X0, X0 + 0.2, YR, YR + 0.3, 0.2, ZM, 'concreto', MURO);
  caja(X1 - 0.2, X1, YR, YR + 0.45, 0.2, ZB, 'concreto', MURO);
  caja(1.7, X1 - 0.2, YR, YR + 0.3, ZB - 0.2, ZB, 'concreto', MURO);
  caja(X0 + 0.2, 1.9, YR, YR + 0.3, ZM - 0.2, ZM, 'concreto', MURO);
  caja(1.7, 1.9, YR, YR + 0.3, ZM, ZB - 0.2, 'concreto', MURO);
  caja(5, 9, YR, 13.55, 8, 12.2, 'concreto', 0xb3a27f);
  caja(4.85, 9.15, 13.55, 13.7, 7.85, 12.35, 'concreto', GRIS);
  ventana('izq', 9, 11, 12.5, 13.3, 5, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- Upper storeys ----------
  for (let j = 0; j < 3; j++) {
    const f = PB + j * H;
    const a = f + 0.42, b = f + 2.45;

    // main facade: wide projecting corner bay
    caja(0.45, 5.45, f - 0.1, f + 0.55, -0.4, Z0, 'concreto', MURO);
    caja(0.45, 5.45, f + 0.55, f + 2.5, -0.34, Z0, 'liso', MARCO);
    caja(0.38, 5.52, f + 2.5, f + 2.7, -0.42, Z0, 'concreto', LOSA);
    ventana('frente', 0.5, 5.4, f + 0.56, f + 2.48, -0.34,
      {vidrio: VID, marco: MARCO, nx: 5, ny: 2, saliente: 0.05});
    // pale blinds behind some panes
    if (j > 0) {
      pano('frente', 0.65 + (j - 1) * 1.95, 1.4 + (j - 1) * 1.95, f + 1.62, f + 2.38, -0.36, 'liso', 0xc9c7bd);
    }

    // main facade: narrow window
    ventana('frente', 7.6, 8.45, f + 0.95, b, Z0, {vidrio: VID, marco: MARCO, ny: 2});
    // main facade: wide window with sill
    ventana('frente', 11.75, 14.5, f + 0.95, b, Z0,
      {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
    caja(11.65, 14.6, f + 0.83, f + 0.94, 0.02, Z0, 'concreto', LOSA);
    caja(7.5, 8.55, f + 0.83, f + 0.94, 0.02, Z0, 'concreto', LOSA);

    // vertical joints, main facade
    for (const x of [6.5, 7.4, 8.65, 9.65, 10.65, 11.55, 14.7]) {
      caja(x - 0.03, x + 0.03, f + 0.12, f + H - 0.1, Z0 - 0.04, Z0, 'concreto', JUNTA);
    }

    // side street: two columns of large windows with dark lower panels
    for (const [z0, z1] of [[5.8, 9.8], [13, 16.8]]) {
      pano('izq', z0, z1, a, a + 0.55, X0 - 0.02, 'metal', 0x48463f);
      ventana('izq', z0, z1, a + 0.55, b, X0, {vidrio: VID, marco: MARCO, nx: 4, ny: 2});
      caja(X0 - 0.07, X0, a - 0.1, a, z0 - 0.08, z1 + 0.08, 'concreto', LOSA);
      const k = z0 + 0.12 + j * 0.95;
      pano('izq', k, k + 0.75, f + 1.8, b - 0.1, X0 - 0.03, 'liso', 0xcac8be);
    }
    // vertical panel joints, side street
    for (const z of [1.3, 2.4, 3.5, 4.6, 5.65, 9.95, 11, 12, 12.85, 16.95, 18.1]) {
      caja(X0 - 0.04, X0, f + 0.12, f + H - 0.1, z - 0.03, z + 0.03, 'concreto', JUNTA);
    }

    // back facade
    rejilla(2.2, 15.3, f + 0.95, f + 2.35, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 3});
    }, {margenX: 0.65, margenY: 0});
    caja(1.7, X1, f - 0.1, f + 0.1, ZB, ZB + 0.06, 'concreto', LOSA);
  }
  // security bars on the first upper storey of the corner bay
  caja(0.4, 5.5, PB - 0.15, PB + 0.1, -0.55, Z0, 'concreto', LOSA);
  baranda('frente', 0.5, 5.4, PB + 0.1, -0.5, {alto: 2.25, color: 0x252725, cada: 0.22});

  // ---------- Ground floor: columns ----------
  for (const x of [0.45, 5.4, 10.4, 15.35]) {
    caja(x, x + 0.4, 0, PB - 0.2, 0.2, 0.6, 'concreto', 0xb09e7a);
  }
  for (const z of [4.4, 8.7, 13]) {
    caja(0.45, 0.85, 0, PB - 0.2, z, z + 0.4, 'concreto', 0xb09e7a);
  }

  // ---------- Ground floor: main street shopfronts ----------
  const P = 1.35;
  pano('frente', 1.7, X1, 2.55, 3.0, P - 0.02, 'liso', OSCURO);
  ventana('frente', 1.85, 4.3, 0.35, 2.5, P, {vidrio: 0x2f383c, marco: 0x222222, nx: 3});
  // grey roller shutter
  pano('frente', 4.55, 6.5, 0, 2.5, P - 0.02, 'metal', PERSIANA);
  for (let i = 1; i < 10; i++) {
    caja(4.55, 6.5, i * 0.25 - 0.015, i * 0.25 + 0.015, P - 0.05, P, 'metal', 0x6b6d70);
  }
  // glazed entrance
  ventana('frente', 6.8, 7.9, 0.05, 2.5, P, {vidrio: 0x2f383c, marco: 0x222222, nx: 2});
  // barred shopfront
  ventana('frente', 8.2, 10.3, 0.1, 2.5, P, {vidrio: 0x2f383c, marco: 0x9a9a94, nx: 4, ny: 4});
  // cafe under the awning
  ventana('frente', 10.8, 13.2, 0.3, 2.5, P, {vidrio: 0x39423f, marco: 0x1f1f1f, nx: 3});
  ventana('frente', 13.4, 14.5, 0.05, 2.5, P, {vidrio: 0x39423f, marco: 0x1f1f1f, nx: 2});
  pano('frente', 14.6, X1, 0, 2.5, P - 0.02, 'liso', 0x6d3a2b);
  // black awning
  inclinado(10.9, 15.75, 2.45, -1.2, 3.1, -0.03, 'liso', 0x1f1f21);
  cuad([10.9, 2.2, -1.2], [15.75, 2.2, -1.2], [15.75, 2.45, -1.2], [10.9, 2.45, -1.2], 'liso', 0x29292b);
  cuad([10.9, 2.45, -1.2], [10.9, 3.1, -0.03], [10.9, 2.45, -0.03], [10.9, 2.45, -1.2], 'liso', 0x1f1f21);
  cuad([15.75, 2.45, -1.2], [15.75, 3.1, -0.03], [15.75, 2.45, -0.03], [15.75, 2.45, -1.2], 'liso', 0x1f1f21);

  // ---------- Ground floor: side street shopfronts ----------
  pano('izq', 1.35, 17.4, 2.55, 3.0, 1.68, 'liso', OSCURO);
  const locales = [[1.6, 4.3], [4.8, 8.6], [9.1, 12.9], [13.4, 17.2]];
  locales.forEach(([z0, z1], i) => {
    if (i === 2) {
      pano('izq', z0, z0 + 1.8, 0, 2.5, 1.68, 'metal', PERSIANA);
      for (let k = 1; k < 10; k++) {
        caja(1.65, 1.7, k * 0.25 - 0.015, k * 0.25 + 0.015, z0, z0 + 1.8, 'metal', 0x6b6d70);
      }
      ventana('izq', z0 + 2, z1, 0.1, 2.5, 1.7, {vidrio: 0x2f383c, marco: 0x222222, nx: 2});
    } else {
      ventana('izq', z0, z1, 0.1, 2.5, 1.7, {vidrio: 0x2f383c, marco: 0x222222, nx: 4});
    }
  });

  // ---------- Ground floor: back ----------
  pano('fondo', 7.4, 8.5, 0, 2.2, ZB + 0.02, 'metal', 0x4a4b4a);
  ventana('fondo', 3, 5.2, 1.1, 2.4, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 10.8, 13, 1.1, 2.4, ZB, {vidrio: VID, marco: MARCO, nx: 3});
}
