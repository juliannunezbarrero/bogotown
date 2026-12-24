export const medidas = { ancho: 5.9, fondo: 13.0, alto: 10.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xa89f80, BEIGE2 = 0xa0977a, SUCIO = 0x6a6556, OSCURO = 0x5b574b;
  const AZUL = 0x59636f, AZUL2 = 0x47505c, MARCO = 0xa8937e, CORTINA = 0x9aa3a8;
  const ZB = 12.8;

  // One storey: straight front, oblique left corner, body to the back
  function nivel(y0, y1, d, color){
    caja(1.5, 5.9, y0, y1, d, ZB, 'concreto', color);
    caja(0, 1.5, y0, y1, 1.7 + d, ZB, 'concreto', color);
    cuad([0, y0, 1.7 + d], [1.5, y0, d], [1.5, y1, d], [0, y1, 1.7 + d], 'concreto', color);
    cuad([0, y1, 1.7 + d], [1.5, y1, d], [1.5, y1, 1.7 + d], [0.75, y1, 1.7 + d], 'concreto', color);
    cuad([0, y0, 1.7 + d], [1.5, y0, d], [1.5, y0, 1.7 + d], [0.75, y0, 1.7 + d], 'concreto', OSCURO);
  }
  const P1 = 0.55, P2 = 0.25, P3 = 0.17, P4 = 0.1;
  nivel(0, 2.5, P1, BEIGE2);
  nivel(2.5, 5.05, P2, BEIGE);
  nivel(5.05, 7.75, P3, BEIGE);
  nivel(7.75, 8.5, P4, BEIGE);

  // Parapet
  caja(1.5, 5.9, 8.5, 8.9, P4, P4 + 0.15, 'concreto', SUCIO);
  cuad([0, 8.5, 1.8], [1.5, 8.5, P4], [1.5, 8.9, P4], [0, 8.9, 1.8], 'concreto', SUCIO);
  cuad([0.15, 8.5, 1.83], [1.5, 8.5, 0.25], [1.5, 8.9, 0.25], [0.15, 8.9, 1.83], 'concreto', SUCIO);
  cuad([0, 8.9, 1.8], [1.5, 8.9, P4], [1.5, 8.9, 0.25], [0.15, 8.9, 1.83], 'concreto', OSCURO);
  caja(0, 0.15, 8.5, 8.9, 1.8, ZB, 'concreto', SUCIO);
  caja(5.75, 5.9, 8.5, 8.9, 0.25, ZB, 'concreto', SUCIO);
  caja(0.15, 5.75, 8.5, 8.9, ZB - 0.15, ZB, 'concreto', SUCIO);
  techo(1.5, 5.75, 0.25, ZB - 0.15, 8.515, 'concreto', 0x77736a);
  techo(0.15, 1.5, 1.85, ZB - 0.15, 8.515, 'concreto', 0x77736a);

  // Damp stains below the parapet and under the ledges
  const manchas = [[1.6, 0.5, 0.22], [2.3, 0.7, 0.14], [3.2, 0.4, 0.3], [3.9, 0.8, 0.16], [4.9, 0.35, 0.26], [5.35, 0.5, 0.18]];
  for (const [x, w, h] of manchas) pano('frente', x, x + w, 8.5 - h, 8.5, P4 - 0.008, 'concreto', 0x837c67);
  pano('frente', 1.5, 5.9, 7.75, 7.81, P4 - 0.01, 'concreto', 0x857d66);
  pano('frente', 1.5, 5.9, 5.05, 5.1, P3 - 0.01, 'concreto', 0x857d66);
  pano('frente', 1.5, 5.9, 2.5, 2.55, P2 - 0.01, 'concreto', 0x857d66);

  // Upper windows: narrow, wide, narrow
  function triple(a0, a1, y0, y1, p){
    const w = a1 - a0, c1 = a0 + w * 0.22, c2 = a0 + w * 0.76;
    const o = { marco: MARCO, grosor: 0.05, saliente: 0.05 };
    ventana('frente', a0, c1, y0, y1, p, { ...o, vidrio: CORTINA });
    ventana('frente', c1, c2, y0, y1, p, { ...o, vidrio: 0xa9b0b4 });
    ventana('frente', c2, a1, y0, y1, p, { ...o, vidrio: 0x59616b });
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.06, y0, p - 0.08, p + 0.02, 'concreto', 0x8f8269);
  }
  for (const [a0, a1] of [[1.62, 3.08], [3.86, 5.28]]) {
    triple(a0, a1, 3.5, 4.96, P2);
    triple(a0, a1, 6.2, 7.66, P3);
  }

  // House number plate
  caja(3.92, 4.16, 2.62, 2.75, P2 - 0.02, P2 + 0.01, 'liso', 0x1f5a45);

  // Ground floor: four-leaf metal gate
  const G0 = 1.55, G1 = 3.1;
  caja(G0, G1, 0.03, 2.42, P1 - 0.05, P1 + 0.02, 'metal', AZUL);
  rejilla(G0, G1, 0.03, 2.42, 4, 1, (a0, a1) => {
    pano('frente', a0 + 0.05, a1 - 0.05, 1.1, 2.3, P1 - 0.056, 'vidrio', 0x2c343b);
    for (let k = 0; k < 4; k++) {
      const x = a0 + 0.08 + k * (a1 - a0 - 0.16) / 3;
      caja(x - 0.009, x + 0.009, 1.1, 2.3, P1 - 0.08, P1 - 0.05, 'metal', 0x7a848e);
    }
    for (const y of [1.4, 1.7, 2.0]) caja(a0 + 0.05, a1 - 0.05, y, y + 0.02, P1 - 0.075, P1 - 0.05, 'metal', 0x7a848e);
    pano('frente', a0 + 0.05, a1 - 0.05, 0.15, 1.0, P1 - 0.056, 'metal', AZUL2);
    caja(a0 - 0.0, a0 + 0.025, 0.03, 2.42, P1 - 0.075, P1 - 0.05, 'metal', AZUL2);
  });

  // Entrance door
  const D0 = 3.45, D1 = 4.15;
  caja(D0, D1, 0.03, 2.42, P1 - 0.05, P1 + 0.02, 'metal', 0x647080);
  pano('frente', D0 + 0.08, D1 - 0.08, 1.15, 2.3, P1 - 0.056, 'vidrio', 0x2c343b);
  for (let k = 0; k < 6; k++) {
    const x = D0 + 0.1 + k * 0.1;
    caja(x - 0.009, x + 0.009, 1.15, 2.3, P1 - 0.08, P1 - 0.05, 'metal', 0x8a949e);
  }
  for (const y of [1.45, 1.72, 2.0]) caja(D0 + 0.08, D1 - 0.08, y, y + 0.02, P1 - 0.075, P1 - 0.05, 'metal', 0x8a949e);
  for (let k = 0; k < 3; k++) pano('frente', D0 + 0.09 + k * 0.18, D0 + 0.25 + k * 0.18, 0.18, 1.02, P1 - 0.056, 'metal', AZUL2);
  caja(D1 - 0.09, D1 - 0.04, 1.03, 1.11, P1 - 0.09, P1 - 0.05, 'metal', 0xb5b5b0);

  // Barred window beside the door
  ventana('frente', 4.17, 4.93, 1.1, 2.42, P1, { vidrio: 0x7d868a, marco: AZUL, grosor: 0.05, nx: 2 });
  for (let k = 0; k < 7; k++) {
    const x = 4.23 + k * 0.107;
    caja(x - 0.009, x + 0.009, 1.1, 2.42, P1 - 0.1, P1 - 0.075, 'metal', 0xbab8a8);
  }
  for (const y of [1.12, 1.55, 1.97, 2.37]) caja(4.17, 4.93, y, y + 0.025, P1 - 0.1, P1, 'metal', 0xbab8a8);

  // Meter cabinet
  caja(4.97, 5.52, 1.05, 2.4, P1 - 0.09, P1 + 0.02, 'metal', 0x9a9d99);
  rejilla(5.0, 5.49, 1.09, 2.36, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, P1 - 0.096, 'metal', 0xb3b5b0);
    pano('frente', a0 + 0.06, a1 - 0.06, y0 + 0.14, y1 - 0.1, P1 - 0.102, 'vidrio', 0x2b2e30);
  });

  // Low louvred metal cabinet
  caja(4.62, 5.42, 0.1, 0.62, P1 - 0.07, P1 + 0.02, 'metal', AZUL);
  for (let j = 0; j < 5; j++) caja(4.67, 5.37, 0.16 + j * 0.085, 0.2 + j * 0.085, P1 - 0.09, P1 - 0.07, 'metal', AZUL2);

  // Pale pier at the right end, downpipe and grimy plinth
  caja(5.62, 5.9, 0, 2.5, P1 - 0.12, P1 + 0.02, 'concreto', 0xb5b0a2);
  caja(5.55, 5.6, 0, 2.5, P1 - 0.06, P1 + 0.01, 'liso', 0xc6c3b8);
  pano('frente', 3.1, 3.45, 0, 0.3, P1 - 0.008, 'concreto', 0x7d7766);
  pano('frente', 4.15, 4.62, 0, 0.25, P1 - 0.008, 'concreto', 0x7d7766);
  caja(3.2, 3.34, 1.55, 1.75, P1 - 0.04, P1 + 0.01, 'liso', 0xd0cec4);

  // Cable junction boxes and conduits on the facade
  caja(3.36, 3.5, 5.2, 5.4, P3 - 0.1, P3 + 0.01, 'metal', 0x2f2f2f);
  caja(3.42, 3.44, 2.6, 5.05, P2 - 0.02, P2 + 0.01, 'liso', 0x3a3935);
  caja(5.6, 5.62, 5.1, 7.7, P3 - 0.02, P3 + 0.01, 'liso', 0x3a3935);
  caja(1.5, 5.9, 5.12, 5.14, P3 - 0.03, P3 + 0.01, 'liso', 0x2c2c2a);

  // Set-back rooftop room with a corrugated roof
  const R0 = 0.3, R1 = 3.9, S0 = 5.5, S1 = 11.5;
  caja(R0, R1, 8.5, 10.0, S0, S1, 'concreto', 0x8d8671);
  caja(R0, R1, 9.88, 10.02, S0 - 0.03, S0 + 0.1, 'ladrillo', 0x9a6248);
  ventana('frente', 0.8, 1.9, 9.0, 9.8, S0, { vidrio: 0x59616b, marco: MARCO, nx: 2 });
  caja(2.6, 3.35, 8.5, 9.85, S0 - 0.04, S0 + 0.02, 'metal', AZUL);
  cuad([R0, 10.0, S0], [R0, 10.0, S1], [R0, 10.4, S1], [R0, 10.05, S0], 'concreto', 0x8d8671);
  cuad([R1, 10.0, S0], [R1, 10.0, S1], [R1, 10.4, S1], [R1, 10.05, S0], 'concreto', 0x8d8671);
  pano('fondo', R0, R1, 10.0, 10.4, S1, 'concreto', 0x8d8671);
  const n = 18, x0 = R0 - 0.1, paso = (R1 - R0 + 0.2) / n;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * paso, m = a + paso / 2, b = a + paso;
    cuad([a, 10.03, S0 - 0.25], [m, 10.08, S0 - 0.25], [m, 10.46, S1 + 0.15], [a, 10.41, S1 + 0.15], 'metal', 0x77756f);
    cuad([m, 10.08, S0 - 0.25], [b, 10.03, S0 - 0.25], [b, 10.41, S1 + 0.15], [m, 10.46, S1 + 0.15], 'metal', 0x65635e);
  }

  // Rear facade (inferred)
  for (const y of [3.5, 6.2]) {
    ventana('fondo', 0.8, 2.4, y, y + 1.35, ZB, { vidrio: 0x6d767c, marco: MARCO, nx: 3 });
    ventana('fondo', 3.6, 5.1, y, y + 1.35, ZB, { vidrio: 0x6d767c, marco: MARCO, nx: 3 });
  }
  ventana('fondo', 3.4, 5.1, 1.0, 2.2, ZB, { vidrio: 0x6d767c, marco: AZUL, nx: 3 });
  caja(1.2, 2.1, 0.03, 2.2, ZB - 0.02, ZB + 0.04, 'metal', AZUL);
}
