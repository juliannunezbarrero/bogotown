export const medidas = { ancho: 18, fondo: 32, alto: 24.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xc3c6ca, GRIS2 = 0xb4b8bd, BASE = 0xa3a8af, JUNTA = 0x8d9197;
  const NEGRO = 0x3b3e44, NEGRO2 = 0x2c2f34, MARCO = 0xd3d6d9, VID = 0x46525e, OSC = 0x20262c;
  const X0 = 2.9, X1 = 14.6, ZB = 30, PISO = 3.4, Y0 = 4.9, H = 2.5;
  const SX0 = 2.6, SX1 = 14.9;

  // ---------- Main volumes ----------
  caja(0, 18, 0, 4.3, 1.3, ZB, 'concreto', BASE);
  caja(X0, X1, 4.0, 21.5, 1.0, ZB, 'concreto', GRIS);
  caja(SX0, SX1, 4.0, 22.0, 0, 1.1, 'concreto', GRIS);
  // shadow gap below the overhanging tower
  caja(SX0 + 0.15, SX1 - 0.15, 3.85, 4.0, 0.25, 1.35, 'liso', 0x7d8288);

  // ---------- Joints of the cladding panels on the front ----------
  for (let y = 5.1; y < 21.9; y += 1.13) {
    pano('frente', SX0, 3.6, y, y + 0.025, -0.015, 'liso', JUNTA);
    pano('frente', 13.9, SX1, y, y + 0.025, -0.015, 'liso', JUNTA);
    pano('der', 0, 1.1, y, y + 0.025, SX1 + 0.015, 'liso', JUNTA);
    pano('izq', 0, 1.1, y, y + 0.025, SX0 - 0.015, 'liso', JUNTA);
  }
  for (let k = 0; k < 5; k++) {
    const y = Y0 + k * PISO - 0.45;
    pano('der', 1.1, ZB, y, y + 0.025, X1 + 0.015, 'liso', JUNTA);
    pano('izq', 1.1, ZB, y, y + 0.025, X0 - 0.015, 'liso', JUNTA);
    for (let x = 4.75; x < 13.8; x += 1.15) {
      if (k > 1 && x > 8.1 && x < 11.4) continue;
      pano('frente', x, x + 0.025, y - 0.4, y + 0.4, -0.015, 'liso', JUNTA);
    }
  }

  // ---------- Projecting glazed bays ----------
  const PB = -0.6;
  function mirador(a, b, y0, y1, nx, ladoI, ladoD) {
    caja(a + 0.03, b - 0.03, y0 + 0.02, y1 - 0.02, PB + 0.03, 0.02, 'liso', OSC);
    ventana('frente', a, b, y0, y1, PB, {vidrio: VID, marco: MARCO, nx: nx, ny: 4, grosor: 0.08});
    if (ladoD) ventana('der', PB, 0, y0, y1, b, {vidrio: VID, marco: MARCO, nx: 1, ny: 4, grosor: 0.06});
    if (ladoI) ventana('izq', PB, 0, y0, y1, a, {vidrio: VID, marco: MARCO, nx: 1, ny: 4, grosor: 0.06});
    caja(a, b, y1 - 0.02, y1 + 0.06, PB, 0.02, 'metal', 0xaeb2b6);
    caja(a, b, y0 - 0.06, y0 + 0.02, PB, 0.02, 'metal', 0xaeb2b6);
  }
  // open awning sash, hinged at its top edge
  function abierta(a, b, y) {
    const zt = PB - 0.07, zb = PB - 0.42;
    cuad([a, y + 0.55, zt], [b, y + 0.55, zt], [b, y + 0.2, zb], [a, y + 0.2, zb], 'vidrio', 0x8b99a5);
    cuad([a, y + 0.26, zb + 0.05], [b, y + 0.26, zb + 0.05], [b, y + 0.2, zb], [a, y + 0.2, zb], 'metal', MARCO);
  }

  // continuous band on the first upper floor
  mirador(3.6, 13.9, Y0, Y0 + 2.65, 5, true, true);
  abierta(5.75, 7.6, Y0 + 0.1);
  abierta(9.9, 11.7, Y0 + 0.1);

  for (let k = 1; k < 5; k++) {
    const y = Y0 + k * PISO;
    mirador(3.6, 8.2, y, y + H, 2, true, false);
    mirador(11.3, 13.9, y, y + H, 1, false, true);
  }
  abierta(4.0, 5.7, Y0 + PISO + 0.1);
  abierta(11.5, 13.6, Y0 + 2 * PISO + 0.1);

  // ---------- Dark vertical panel, windows recessed inside it ----------
  const DZ = -0.75, DA = 8.2, DB = 11.3, WA = 8.75, WB = 10.75;
  caja(DA, WA, 7.95, 21.5, DZ, 0.02, 'concreto', NEGRO);
  caja(WB, DB, 7.95, 21.5, DZ, 0.02, 'concreto', NEGRO);
  let previo = 7.95;
  for (let k = 1; k < 5; k++) {
    const y = Y0 + k * PISO;
    caja(WA, WB, previo, y, DZ, 0.02, 'concreto', NEGRO);
    caja(WA, WB, y, y + H, DZ + 0.3, 0.02, 'liso', NEGRO2);
    ventana('frente', WA + 0.02, WB - 0.02, y + 0.02, y + 1.88, DZ + 0.28, {vidrio: 0x5a6772, marco: MARCO});
    caja(WA + 0.05, WB - 0.05, y + 0.42, y + 0.48, DZ + 0.2, DZ + 0.3, 'metal', MARCO);
    caja(9.72, 9.78, y + 0.05, y + 0.45, DZ + 0.2, DZ + 0.3, 'metal', MARCO);
    ventana('frente', WA + 0.02, WB - 0.02, y + 1.98, y + H - 0.03, DZ + 0.28, {vidrio: VID, marco: 0x55595f});
    previo = y + H;
  }
  caja(WA, WB, previo, 21.5, DZ, 0.02, 'concreto', NEGRO);
  for (let y = 9.1; y < 21.4; y += 1.13) {
    pano('frente', DA, WA, y, y + 0.02, DZ - 0.012, 'liso', 0x202226);
    pano('frente', WB, DB, y, y + 0.02, DZ - 0.012, 'liso', 0x202226);
  }

  // Rooftop logo (lettering hardly legible in the photos)
  aviso('frente', 3.0, 5.7, 21.12, 21.9, -0.04, 'ZIMA', {fondo: GRIS, tinta: 0xf4eeee});

  // ---------- Side facades ----------
  function lateral(cara, p) {
    const s = cara === 'der' ? 1 : -1;
    for (let k = 0; k < 5; k++) {
      const y = Y0 + k * PISO;
      // front pair: large pane, low sash and dark transom
      const pares = [[1.8, 4.2], [4.7, 7.0]];
      for (let i = 0; i < 2; i++) {
        const a = pares[i][0], b = pares[i][1];
        ventana(cara, a, b, y, y + 1.85, p, {vidrio: VID, marco: MARCO});
        ventana(cara, a, b, y + 1.92, y + H + 0.05, p, {vidrio: 0x38424c, marco: 0x8f949a});
        const q0 = Math.min(p, p + s * 0.07), q1 = Math.max(p, p + s * 0.07);
        caja(q0, q1, y + 0.42, y + 0.48, a, b, 'metal', MARCO);
        const m = (a + b) / 2;
        caja(q0, q1, y, y + 0.45, m - 0.03, m + 0.03, 'metal', MARCO);
      }
      ventana(cara, 9.0, 12.0, y, y + H, p, {vidrio: VID, marco: 0xb4b9be, nx: 2, ny: 4, grosor: 0.06});
      ventana(cara, 13.0, 15.5, y + 1.0, y + 1.75, p, {vidrio: VID, marco: MARCO, nx: 2});
      ventana(cara, 16.8, 19.3, y, y + H, p, {vidrio: VID, marco: 0xb4b9be, nx: 2, ny: 4, grosor: 0.06});
      ventana(cara, 22.3, 24.4, y + 0.3, y + H, p, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
      ventana(cara, 25.0, 27.5, y + 0.3, y + H, p, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    }
    const zs = [1.45, 4.45, 8.0, 12.5, 16.1, 20.8, 28.6];
    for (let i = 0; i < zs.length; i++) {
      pano(cara, zs[i], zs[i] + 0.025, 5.3, 21.5, p + s * 0.015, 'liso', JUNTA);
    }
  }
  lateral('der', X1);
  lateral('izq', X0);

  // ---------- Back facade ----------
  rejilla(3.5, 14.0, Y0 - 0.45, Y0 - 0.45 + 5 * PISO, 4, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.35, margenY: 0.5});
  ventana('fondo', 4, 7, 1.0, 3.0, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  caja(9, 10.2, 0, 2.3, ZB, ZB + 0.06, 'metal', 0x6c7278);

  // ---------- Low side wings and terraces ----------
  function ala(a, b, ext0, ext1) {
    caja(a, b, 4.05, 5.2, 0.9, 1.2, 'concreto', BASE);
    caja(a, b, 3.9, 4.1, 0.7, 1.35, 'liso', 0x868b91);
    caja(a, b, 4.2, 4.3, 1.1, 1.4, 'concreto', BASE);
    techo(a, b, 1.2, ZB, 4.33, 'concreto', 0x8f8f8b);
    baranda('frente', a, b, 5.2, 1.05, {alto: 0.75, color: 0xb9bec2, cada: 0.9});
    caja(a, b, 5.52, 5.56, 1.03, 1.07, 'metal', 0xb9bec2);
    // tall party wall at the edge of the lot
    caja(ext0, ext1, 4.0, 7.3, 0.9, 8.0, 'concreto', BASE);
    caja(ext0, ext1, 4.0, 5.3, 8.0, ZB, 'concreto', BASE);
    caja(a, b, 4.3, 5.3, ZB - 0.2, ZB, 'concreto', BASE);
  }
  ala(SX1, 17.55, 17.55, 18);
  ala(0.45, SX0, 0, 0.45);
  caja(17.55, 18, 3.9, 4.05, 0.7, 1.35, 'liso', 0x868b91);
  caja(0, 0.45, 3.9, 4.05, 0.7, 1.35, 'liso', 0x868b91);
  // concrete planters on the terraces
  caja(16.1, 17.2, 4.3, 5.4, 1.35, 1.9, 'concreto', 0xb3b0a6);
  caja(0.8, 1.8, 4.3, 5.4, 1.35, 1.9, 'concreto', 0xb3b0a6);

  // ---------- Ground floor ----------
  const PF = 1.3;
  // left wing: vent and small double window
  ventana('frente', 0.6, 2.3, 1.2, 2.6, PF, {vidrio: 0x86aaa9, marco: 0xe0e3e3, nx: 2});
  pano('frente', 0.6, 2.4, 3.15, 3.65, PF - 0.02, 'metal', 0x565b61);
  for (let i = 0; i < 5; i++) {
    caja(0.6, 2.4, 3.17 + i * 0.1, 3.21 + i * 0.1, PF - 0.06, PF, 'metal', 0x858a90);
  }
  // louvred garage door
  pano('frente', 3.0, 7.8, 0, 3.6, PF - 0.02, 'metal', 0x767b83);
  for (let i = 0; i < 20; i++) {
    const y = 0.06 + i * 0.176;
    caja(3.05, 7.75, y, y + 0.115, PF - 0.09, PF, 'metal', 0xa6abb3);
  }
  caja(2.9, 3.05, 0, 3.7, PF - 0.13, PF, 'metal', 0x8c9198);
  caja(7.75, 7.9, 0, 3.7, PF - 0.13, PF, 'metal', 0x8c9198);
  caja(2.9, 7.9, 3.58, 3.72, PF - 0.13, PF, 'metal', 0x8c9198);
  // pier with small blue plate
  pano('frente', 7.93, 8.13, 1.7, 2.0, PF - 0.02, 'liso', 0x2f5fae);
  // dark glazed lobby
  ventana('frente', 8.2, 11.2, 0.05, 3.65, PF, {vidrio: OSC, marco: 0x33373c, nx: 3, ny: 1});
  caja(8.25, 11.15, 2.5, 2.56, PF - 0.07, PF, 'metal', 0x33373c);
  caja(9.98, 10.02, 0.9, 1.7, PF - 0.13, PF, 'metal', 0xc5c9cc);
  // address on the wall
  aviso('frente', 11.3, 12.5, 2.75, 3.15, PF - 0.02, 'Carrera 13', {fondo: BASE, tinta: 0x6f747b});
  // second dark entrance
  ventana('frente', 12.6, 14.6, 0.05, 3.65, PF, {vidrio: OSC, marco: 0x2b2e33, nx: 2});
  caja(12.65, 14.55, 2.5, 2.56, PF - 0.07, PF, 'metal', 0x2b2e33);
  // right wing: small window and lamp
  ventana('frente', 15.7, 16.45, 2.5, 3.3, PF, {vidrio: 0x2c343b, marco: 0xe2e4e6, grosor: 0.09});
  caja(16.7, 17.0, 3.5, 3.62, PF - 0.25, PF, 'metal', 0x2a2c2f);
  // wall joints and plinth
  for (let i = 0; i < 3; i++) {
    const y = 1.0 + i * 1.0;
    pano('frente', 14.75, 18, y, y + 0.02, PF - 0.012, 'liso', 0x8b9097);
  }
  caja(14.7, 18, 0, 0.25, PF - 0.05, PF, 'concreto', 0x858a90);
  caja(0, 2.9, 0, 0.25, PF - 0.05, PF, 'concreto', 0x858a90);
  // entrance step
  caja(8.0, 14.7, 0, 0.12, 0.3, PF, 'concreto', 0x9b9a95);

  // ---------- Roof ----------
  techo(X0, X1, 1.1, ZB, 21.52, 'concreto', 0x8d8e8c);
  caja(X0, X0 + 0.2, 21.5, 21.85, 1.1, ZB, 'concreto', GRIS2);
  caja(X1 - 0.2, X1, 21.5, 21.85, 1.1, ZB, 'concreto', GRIS2);
  caja(X0 + 0.2, X1 - 0.2, 21.5, 21.85, ZB - 0.2, ZB, 'concreto', GRIS2);
  caja(SX0, SX1, 22.0, 22.05, 0, 1.1, 'metal', 0xd0d3d6);

  // glazed rooftop rooms with dark projecting canopies
  function atico(xa, xb, za, zb, alto) {
    const yt = 21.5 + alto;
    caja(xa, xb, 21.5, yt, za, zb, 'liso', 0x7f878e);
    ventana('der', za, zb, 21.85, yt - 0.05, xb, {vidrio: 0x7fa0b4, marco: 0x4a4f55, nx: 4});
    ventana('izq', za, zb, 21.85, yt - 0.05, xa, {vidrio: 0x7fa0b4, marco: 0x4a4f55, nx: 4});
    ventana('frente', xa, xb, 21.6, yt - 0.05, za, {vidrio: 0x7fa0b4, marco: 0x4a4f55, nx: 4});
    caja(xa - 0.3, xb + 0.4, yt, yt + 0.16, za - 0.7, zb + 0.4, 'metal', 0x3d4247);
    for (let z = za - 0.5; z < zb + 0.3; z += 0.9) {
      caja(xb + 0.05, xb + 0.4, yt - 0.1, yt, z, z + 0.08, 'metal', 0x3d4247);
    }
  }
  atico(7.5, 14.3, 8.2, 12.8, 2.4);
  atico(8.5, 14.3, 19.0, 22.0, 2.2);
  // stair / lift core and equipment
  caja(4.6, 7.5, 21.5, 24.3, 12.0, 17.0, 'concreto', GRIS2);
  caja(4.5, 7.6, 24.3, 24.42, 11.9, 17.1, 'concreto', 0x9a9d9f);
  caja(4.4, 6.0, 21.5, 22.6, 23.0, 24.8, 'metal', 0x9ba0a4);
  caja(6.6, 8.0, 21.5, 22.5, 25.4, 26.8, 'metal', 0x9ba0a4);
}
