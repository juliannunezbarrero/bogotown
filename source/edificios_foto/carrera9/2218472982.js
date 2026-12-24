// Dark brown service kiosk: flat roof with parapet, two louvred double doors on the front,
// small louvre on the right side, terracotta plinth. Left end and back are inferred.
export const medidas = { ancho: 9.9, fondo: 2.8, alto: 3.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x40352f, JUNTA = 0x2a221e, REMATE = 0x4a3e37;
  const NEGRO = 0x111214, HOJA = 0x18191b, LAMA = 0x8b8e90, ZOCALO = 0x91482f;
  const X0 = 0.06, X1 = 9.84, ZB = 2.74, H = 3.3, YT = 3.08;
  const DT = 2.3, R = 0.14;
  const puertas = [[3.3, 6.2], [6.6, 9.5]];

  // Main volume, set back behind the door reveals
  caja(X0, X1, 0, YT, R, ZB, 'liso', MURO);

  // Front skin: piers and lintel leave the doors recessed
  caja(X0, puertas[0][0], 0, DT, 0, R, 'liso', MURO);
  caja(puertas[0][1], puertas[1][0], 0, DT, 0, R, 'liso', MURO);
  caja(puertas[1][1], X1, 0, DT, 0, R, 'liso', MURO);
  caja(X0, X1, DT, YT, 0, R, 'liso', MURO);

  // Parapet and roof
  const t = 0.16;
  caja(X0, X1, YT, H, 0, t, 'liso', MURO);
  caja(X0, X1, YT, H, ZB - t, ZB, 'liso', MURO);
  caja(X0, X0 + t, YT, H, t, ZB - t, 'liso', MURO);
  caja(X1 - t, X1, YT, H, t, ZB - t, 'liso', MURO);
  techo(X0 + t, X1 - t, t, ZB - t, YT + 0.01, 'concreto', 0x6d6964);
  techo(X0, X1, 0, t, H + 0.0, 'liso', REMATE);

  // Terracotta plinth
  const hz = 0.2, e = 0.025;
  caja(X0, puertas[0][0], 0, hz, -e, 0, 'ladrillo', ZOCALO);
  caja(puertas[0][1], puertas[1][0], 0, hz, -e, 0, 'ladrillo', ZOCALO);
  caja(puertas[1][1], X1 + e, 0, hz, -e, 0, 'ladrillo', ZOCALO);
  caja(X1, X1 + e, 0, hz, 0, ZB, 'ladrillo', ZOCALO);
  caja(X0 - e, X0, 0, hz, 0, ZB, 'ladrillo', ZOCALO);
  caja(X0, X1, 0, hz, ZB, ZB + e, 'ladrillo', ZOCALO);

  // Louvred double doors, dark glossy panes behind the metal slats
  for (const [a, b] of puertas) {
    caja(a, b, 0, 0.08, 0.0, R, 'concreto', 0x77736c);
    caja(a, a + 0.08, 0.08, DT, 0.02, R, 'metal', NEGRO);
    caja(b - 0.08, b, 0.08, DT, 0.02, R, 'metal', NEGRO);
    caja(a + 0.08, b - 0.08, DT - 0.08, DT, 0.02, R, 'metal', NEGRO);
    const m = (a + b) / 2;
    const hojas = [[a + 0.08, m - 0.01], [m + 0.01, b - 0.08]];
    for (const [h0, h1] of hojas) {
      caja(h0, h1, 0.1, DT - 0.08, 0.08, R, 'metal', HOJA);
      const l0 = h0 + 0.17, l1 = h1 - 0.17, y0 = 0.3, y1 = 2.08;
      ventana('frente', l0, l1, y0, y1, 0.08, {vidrio: 0x15181b, marco: NEGRO, grosor: 0.05, saliente: 0.04});
      const n = 24, paso = (y1 - y0 - 0.1) / n;
      for (let i = 0; i < n; i++) {
        const y = y0 + 0.05 + i * paso;
        caja(l0 + 0.04, l1 - 0.04, y + 0.018, y + 0.056, 0.045, 0.08, 'metal', LAMA);
      }
      // hinges on the outer edge
      const hx = h0 < m - 0.5 ? h0 + 0.01 : h1 - 0.05;
      for (const hy of [0.4, 1.2, 1.95]) caja(hx, hx + 0.04, hy, hy + 0.12, 0.05, 0.08, 'metal', 0x2b2d30);
    }
    // meeting strip, lock and handle
    caja(m - 0.03, m + 0.03, 0.1, DT - 0.08, 0.055, 0.08, 'metal', NEGRO);
    caja(m - 0.12, m + 0.05, 1.12, 1.19, 0.02, 0.08, 'metal', 0x9a9c9e);
    caja(m - 0.07, m + 0.0, 1.2, 1.27, 0.03, 0.08, 'liso', 0xa8231d);
    caja(m + 0.05, m + 0.11, 0.98, 1.07, 0.02, 0.08, 'metal', 0xb4b5b5);
    // small white tags on the top rail
    for (const dx of [-1.05, -0.9, -0.72, -0.57])
      pano('frente', m + dx, m + dx + 0.05, 2.12, 2.18, 0.075, 'liso', 0xe4e2dc);
    // spotlight above each double door
    caja(m - 0.08, m + 0.08, 2.46, 2.58, -0.05, 0, 'metal', 0x1c1a19);
    caja(m - 0.03, m + 0.03, 2.49, 2.54, -0.14, -0.05, 'metal', 0x1c1a19);
    caja(m - 0.1, m + 0.1, 2.43, 2.55, -0.24, -0.14, 'metal', 0x26211f);
    pano('frente', m - 0.07, m + 0.07, 2.45, 2.53, -0.245, 'liso', 0xb9b6ac);
  }

  // Panel joints, front
  const g = 0.012;
  const vf = (x, y0, y1) => pano('frente', x - g, x + g, y0, y1, -0.006, 'liso', JUNTA);
  vf(1.68, hz, H);
  vf(3.28, DT, H);
  vf(4.95, 2.66, H);
  vf(6.4, hz, H);
  vf(8.15, 2.66, H);
  pano('frente', X0, 3.28, DT + 0.04, DT + 0.064, -0.006, 'liso', JUNTA);
  pano('frente', X0, X1, H - 0.07, H - 0.05, -0.006, 'liso', JUNTA);

  // Right side: joints, louvre, white meter box, floor lamp
  const vd = (z, y0, y1) => pano('der', z - g, z + g, y0, y1, X1 + 0.006, 'liso', JUNTA);
  vd(0.14, hz, H);
  vd(1.4, 2.62, H);
  pano('der', 0.14, ZB, 2.61, 2.634, X1 + 0.006, 'liso', JUNTA);
  pano('der', 0, ZB, H - 0.07, H - 0.05, X1 + 0.006, 'liso', JUNTA);
  ventana('der', 1.35, 2.0, 1.85, 2.42, X1, {vidrio: 0x15181b, marco: NEGRO, grosor: 0.05, saliente: 0.03});
  for (let i = 0; i < 7; i++) {
    const y = 1.91 + i * 0.066;
    caja(X1, X1 + 0.035, y, y + 0.035, 1.4, 1.95, 'metal', LAMA);
  }
  caja(X1, X1 + 0.05, 1.0, 1.28, 1.72, 1.9, 'liso', 0xdedcd5);
  caja(X1, X1 + 0.055, 0.06, 0.16, 1.7, 1.95, 'metal', 0x171717);

  // Left side: plain panelled wall (inferred)
  pano('izq', 0, ZB, 2.61, 2.634, X0 - 0.006, 'liso', JUNTA);
  pano('izq', 1.4 - g, 1.4 + g, hz, H, X0 - 0.006, 'liso', JUNTA);

  // Back: plain panelled wall with two ventilation louvres (inferred)
  pano('fondo', X0, X1, 2.61, 2.634, ZB + 0.006, 'liso', JUNTA);
  for (const x of [1.68, 3.28, 4.95, 6.4, 8.15])
    pano('fondo', x - g, x + g, hz, H, ZB + 0.006, 'liso', JUNTA);
  for (const x of [3.8, 7.0]) {
    ventana('fondo', x, x + 0.65, 1.85, 2.42, ZB, {vidrio: 0x15181b, marco: NEGRO, grosor: 0.05, saliente: 0.03});
    for (let i = 0; i < 7; i++) {
      const y = 1.91 + i * 0.066;
      caja(x + 0.05, x + 0.6, y, y + 0.035, ZB, ZB + 0.035, 'metal', LAMA);
    }
  }
}
