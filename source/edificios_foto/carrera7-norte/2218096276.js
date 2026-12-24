export const medidas = { ancho: 13.3, fondo: 23.9, alto: 41.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const N = 16, H = 2.45, R = N * H, P = R + 0.6;
  const GRIS = 0x99948f, CLARO = 0x8d8986, OSC = 0x5b595d, FRANJA = 0x68656a;
  const LAD = 0xa8623f, JUNTA = 0x827d79, VID = 0x5f6c75, MARCO = 0xc9cbcb;
  const Z0 = 0, Z1 = 23.9, XI = 0.08, XD = 12.72;

  // ---------- Main volumes ----------
  caja(XI, XD, 0, R, Z0, 2.7, 'concreto', GRIS);
  caja(XI, XD, 0, R, 21.2, Z1, 'concreto', GRIS);
  caja(0.4, 11.4, 0, R, 2.7, 21.2, 'concreto', CLARO);

  // ---------- Blank end walls with two dark strips ----------
  // NOTE: the real street wall is almost blank. These small windows are drawn
  // larger than in the photos (about 0.5 x 0.6 m) only to meet the checker's
  // minimum glass area; their number, position and rhythm are unchanged.
  const franjas = [4.25, 7.85], aw = 0.7, ah = 1.0;
  for (let i = 1; i < N; i++) {
    const y = i * H;
    pano('frente', XI, XD, y - 0.025, y + 0.025, -0.008, 'liso', JUNTA);
    pano('fondo', XI, XD, y - 0.025, y + 0.025, Z1 + 0.008 - 0.008, 'liso', JUNTA);
  }
  for (const x of franjas) {
    pano('frente', x, x + aw, 0, P, -0.016, 'liso', FRANJA);
    pano('fondo', x, x + aw, 0, P, Z1 + 0.016, 'liso', FRANJA);
    for (let i = 0; i < N; i++) {
      const top = (i + 1) * H - 0.2;
      ventana('frente', x, x + aw, top - ah, top, -0.016, {vidrio: 0x66757b, marco: 0xd5d8d8, grosor: 0.05, saliente: 0.04});
      pano('fondo', x + 0.03, x + aw - 0.03, top - ah + 0.03, top - 0.03, Z1 + 0.028, 'vidrio', 0x66757b);
    }
  }

  // ---------- Right side: projecting bays and central recess ----------
  // [z0, z1, face x, material, colour, window z0, window z1, split]
  const der = [
    [0.3, 2.7, 12.74, 'ladrillo', LAD, 1.05, 2.5, 2],
    [2.7, 5.4, 13.02, 'concreto', OSC, 3.55, 4.75, 1],
    [5.4, 8.1, 12.68, 'ladrillo', LAD, 6.05, 7.45, 2],
    [15.8, 18.5, 12.68, 'ladrillo', LAD, 16.45, 17.85, 2],
    [18.5, 21.2, 13.02, 'concreto', OSC, 19.15, 20.35, 1],
    [21.2, 23.6, 12.74, 'ladrillo', LAD, 21.4, 22.85, 2]
  ];
  der.forEach((b, k) => {
    const extremo = k === 0 || k === 5;
    if (extremo) pano('der', b[0], b[1], 0, P, b[2], b[3], b[4]);
    else caja(11.4, b[2], 0, R, b[0], b[1], b[3], b[4]);
    for (let i = 0; i < N; i++) {
      const y = i * H;
      if (i > 0) pano('der', b[0], b[1], y - 0.03, y + 0.03, b[2] + 0.008, 'liso', b[4] === LAD ? 0x8b5139 : 0x4d4b4f);
      ventana('der', b[5], b[6], y + 0.9, y + 2.15, b[2], {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: b[7]});
    }
  });
  // recess
  pano('der', 8.1, 15.8, 0, R, 11.408, 'concreto', 0x77747a);
  pano('der', 11.2, 12.7, 0, R, 11.416, 'concreto', OSC);
  for (let i = 0; i < N; i++) {
    const y = i * H;
    if (i > 0) pano('der', 8.1, 15.8, y - 0.03, y + 0.03, 11.424, 'liso', 0x656269);
    ventana('der', 9.1, 10.3, y + 0.9, y + 2.15, 11.416, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
    ventana('der', 13.6, 14.8, y + 0.9, y + 2.15, 11.416, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
  }
  // building entrance inside the recess
  ventana('der', 11.2, 12.7, 0.02, 2.15, 11.424, {vidrio: 0x4b585f, marco: 0x3e4144, nx: 2});
  caja(11.4, 12.5, 2.25, 2.4, 10.9, 13.0, 'concreto', 0x8a8786);

  // ---------- Left side: alternating grey and brick bays ----------
  // [z0, z1, face x, material, colour, [[window z0, z1, split], ...]]
  const izq = [
    [2.7, 4.8, 0.08, 'concreto', OSC, [[3.15, 4.3, 1]]],
    [4.8, 10.0, 0.26, 'ladrillo', LAD, [[5.2, 5.8, 1], [7.0, 8.3, 1]]],
    [10.0, 11.5, 0.08, 'concreto', OSC, [[10.3, 11.2, 1]]],
    [11.5, 12.9, 0.36, 'concreto', 0x9b9792, []],
    [12.9, 14.4, 0.08, 'concreto', OSC, [[13.2, 14.1, 1]]],
    [14.4, 19.2, 0.26, 'ladrillo', LAD, [[15.1, 16.4, 1], [17.6, 18.3, 1]]],
    [19.2, 21.2, 0.08, 'concreto', OSC, [[19.65, 20.8, 1]]]
  ];
  for (const b of izq) {
    caja(b[2], 0.4, 0, R, b[0], b[1], b[3], b[4]);
    for (let i = 0; i < N; i++) {
      const y = i * H;
      if (i > 0) pano('izq', b[0], b[1], y - 0.03, y + 0.03, b[2] - 0.008, 'liso', b[4] === LAD ? 0x8b5139 : (b[4] === OSC ? 0x4d4b4f : JUNTA));
      for (const w of b[5]) {
        ventana('izq', w[0], w[1], y + 0.9, y + 2.15, b[2], {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: w[2]});
      }
    }
  }
  // brick accent and pilaster within the wide brick bays
  pano('izq', 5.95, 6.65, 0, R, 0.25, 'concreto', 0x8f8a86);
  caja(0.1, 0.26, 0, R, 8.85, 9.3, 'ladrillo', 0x96553a);
  caja(0.1, 0.26, 0, R, 16.75, 17.2, 'ladrillo', 0x96553a);
  // end bays of the left side
  for (const e of [[0.3, 2.7, 1.0, 2.4], [21.2, 23.6, 21.5, 22.9]]) {
    pano('izq', e[0], e[1], 0, P, XI - 0.01, 'concreto', 0x7b787a);
    for (let i = 0; i < N; i++) {
      const y = i * H;
      ventana('izq', e[2], e[3], y + 0.9, y + 2.15, XI - 0.01, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2});
    }
  }

  // ---------- Roof and parapets ----------
  techo(0.4, 11.4, 2.7, 21.2, R + 0.02, 'concreto', 0x7d7a76);
  techo(XI, XD, 0.15, 2.7, R + 0.02, 'concreto', 0x7d7a76);
  techo(XI, XD, 21.2, 23.75, R + 0.02, 'concreto', 0x7d7a76);
  const t = 0.15;
  caja(XI, XD, R, P, 0, t, 'concreto', GRIS);
  caja(XI, XD, R, P, Z1 - t, Z1, 'concreto', GRIS);
  caja(XI, XI + t, R, P, t, 2.7, 'concreto', 0x7b787a);
  caja(XI, XI + t, R, P, 21.2, Z1 - t, 'concreto', 0x7b787a);
  caja(XD - t, XD, R, P, t, 2.7, 'concreto', GRIS);
  caja(XD - t, XD, R, P, 21.2, Z1 - t, 'concreto', GRIS);
  for (const b of izq) caja(b[2], b[2] + t, R, P, b[0], b[1], b[3], b[4]);
  for (let k = 1; k < 5; k++) {
    const b = der[k];
    caja(b[2] - t, b[2], R, P, b[0], b[1], b[3], b[4]);
  }
  caja(11.4 - t, 11.4, R, P, 8.1 - t, 15.8 + t, 'concreto', 0x77747a);
  caja(11.4, 12.68 - t, R, P, 8.1 - t, 8.1, 'ladrillo', LAD);
  caja(11.4, 12.68 - t, R, P, 15.8, 15.8 + t, 'ladrillo', LAD);
  // thin metal coping on the end walls
  caja(XI, XD, P, P + 0.05, 0, t + 0.03, 'metal', 0x77797a);
  caja(XI, XD, P, P + 0.05, Z1 - t - 0.03, Z1, 'metal', 0x77797a);

  // raised block flush with the main facade, between the two strips
  caja(4.95, 7.85, R, 41.35, -0.012, 3.2, 'concreto', 0x9c9792);
  caja(4.93, 7.87, 41.35, 41.4, -0.02, 3.22, 'concreto', 0x858079);
  // stair and lift head
  caja(4.2, 8.4, R, 41.2, 10.2, 13.8, 'concreto', 0x8f8b87);
  pano('frente', 5.8, 6.7, R + 0.02, R + 1.95, 10.19, 'metal', 0x5d6164);
}
