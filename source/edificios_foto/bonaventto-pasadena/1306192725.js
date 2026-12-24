export const medidas = { ancho: 19, fondo: 17, alto: 12.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8c7560, BR2 = 0x735d4b, W = 0xe4e4df, SOF = 0xc9c9c4, RO = 0x73757a;
  const YE = 0xe3c283, GL = 0x8fa0a8, GD = 0x3c474e, DOOR = 0xe6e8ea;

  // ---------- main volumes ----------
  caja(1.3, 18.6, 0, 8.7, 6.2, 16.3, 'ladrillo', BR);
  // side-street bay
  caja(0.75, 1.3, 0, 8.7, 10.6, 14, 'ladrillo', BR);
  // projecting top-floor bay on the front, over a recessed porch
  caja(8.9, 13.2, 5.6, 8.6, 5.4, 6.2, 'ladrillo', BR);
  caja(8.92, 13.18, 5.54, 5.6, 5.42, 6.2, 'liso', SOF);
  pano('frente', 8.9, 13.2, 5.6, 5.95, 5.385, 'ladrillo', BR2);
  caja(12.45, 13.2, 0, 5.56, 5.4, 6.2, 'ladrillo', BR);
  caja(8.9, 9.5, 0, 5.56, 5.4, 6.2, 'ladrillo', BR);
  caja(9.5, 12.45, 2.75, 2.95, 5.45, 6.2, 'concreto', SOF);
  baranda('frente', 9.5, 12.45, 2.95, 5.5, {alto: 0.9, color: W, cada: 0.15});

  // ---------- windows ----------
  // casement with small panes on one side, large pane on the other
  const mixta = (c, a0, a1, y0, y1, p, izquierda, vid) => {
    const w = (a1 - a0) * 0.32;
    if (izquierda) {
      ventana(c, a0, a0 + w, y0, y1, p, {vidrio: vid, marco: W, nx: 2, ny: 4, grosor: 0.05});
      ventana(c, a0 + w, a1, y0, y1, p, {vidrio: vid, marco: W, grosor: 0.05});
    } else {
      ventana(c, a0, a1 - w, y0, y1, p, {vidrio: vid, marco: W, grosor: 0.05});
      ventana(c, a1 - w, a1, y0, y1, p, {vidrio: vid, marco: W, nx: 2, ny: 4, grosor: 0.05});
    }
  };
  const pisos = [[0.9, 2.3], [3.7, 5.2], [6.7, 8.2]];

  // bay window
  ventana('frente', 9.3, 10.0, 6.7, 8.35, 5.4, {vidrio: GL, marco: W, nx: 2, ny: 4, grosor: 0.06});
  ventana('frente', 10.0, 12.0, 7.15, 8.35, 5.4, {vidrio: GL, marco: W, grosor: 0.06});
  ventana('frente', 10.0, 12.0, 6.7, 7.15, 5.4, {vidrio: GD, marco: W, grosor: 0.05});
  ventana('frente', 12.0, 12.8, 6.7, 8.35, 5.4, {vidrio: GL, marco: W, nx: 2, ny: 4, grosor: 0.06});
  caja(8.85, 13.25, 6.6, 6.69, 5.3, 5.42, 'liso', W);

  pisos.forEach(([y0, y1], i) => {
    const v = i === 2 ? GL : GD;
    // front, left part
    ventana('frente', 1.65, 2.55, y0, y1, 6.2, {vidrio: v, marco: W, nx: 3, ny: 3, grosor: 0.05});
    ventana('frente', 6.1, 6.9, y1 - 0.7, y1, 6.2, {vidrio: GD, marco: 0x55524e, nx: 1, ny: 2, grosor: 0.05});
    if (i < 2) mixta('frente', 3.1, 4.9, y0, y1, 6.2, true, v);
    // front, right part
    mixta('frente', 14.0, 16.1, y0, y1, 6.2, true, v);
    caja(13.95, 16.15, y0 - 0.08, y0, 6.1, 6.2, 'ladrillo', BR2);
    // side street
    mixta('izq', 6.8, 9.3, y0, y1, 1.3, true, v);
    mixta('izq', 10.95, 13.65, y0, y1, 0.75, false, v);
    ventana('izq', 14.7, 15.6, y0, y1, 1.3, {vidrio: v, marco: W, nx: 2, ny: 3, grosor: 0.05});
    // back
    mixta('fondo', 2.4, 4.6, y0, y1, 16.3, true, v);
    ventana('fondo', 6.6, 7.5, y1 - 0.8, y1, 16.3, {vidrio: v, marco: W, nx: 2});
    mixta('fondo', 9.4, 11.8, y0, y1, 16.3, true, v);
    mixta('fondo', 14.4, 16.6, y0, y1, 16.3, false, v);
    // right side
    ventana('der', 10.4, 11.2, y1 - 0.8, y1, 18.6, {vidrio: v, marco: W, nx: 2, grosor: 0.05});
  });

  // porch: window and entrance door
  ventana('frente', 11.0, 12.3, 3.3, 5.2, 6.2, {vidrio: GD, marco: W, nx: 3, ny: 4, grosor: 0.05});
  ventana('frente', 9.7, 10.9, 3.0, 5.2, 6.2, {vidrio: GD, marco: W, nx: 2, grosor: 0.05});
  caja(10.0, 11.1, 0, 2.25, 6.12, 6.2, 'liso', 0x5b3d29);
  ventana('frente', 11.2, 12.2, 0.9, 2.25, 6.2, {vidrio: GD, marco: W, nx: 2, ny: 3, grosor: 0.05});

  // ---------- eaves ----------
  const alero = (x0, x1, z0, z1) => {
    caja(x0 + 0.06, x1 - 0.06, 8.48, 8.64, z0 + 0.06, z1 - 0.06, 'liso', SOF);
    caja(x0, x1, 8.64, 8.8, z0, z1, 'liso', W);
  };
  alero(0.72, 19, 5.5, 16.75);
  alero(8.45, 13.65, 4.93, 6.3);
  alero(0.34, 1.4, 10.25, 14.35);

  // ---------- roof ----------
  const A = [0.72, 8.8, 5.5], B = [19, 8.8, 5.5], C = [19, 8.8, 16.75], D = [0.72, 8.8, 16.75];
  const a = [4.2, 10.3, 9], b = [15.6, 10.3, 9], c = [15.6, 10.3, 13.3], d = [4.2, 10.3, 13.3];
  cuad(A, B, b, a, 'concreto', RO);
  cuad(B, C, c, b, 'concreto', RO);
  cuad(C, D, d, c, 'concreto', RO);
  cuad(D, A, a, d, 'concreto', RO);
  techo(4.2, 15.6, 9, 13.3, 10.3, 'concreto', RO);
  // small roof over the front bay
  inclinado(8.45, 13.65, 8.8, 4.93, 9.15, 6.4, 'concreto', RO);
  [8.45, 13.65].forEach(x =>
    cuad([x, 8.8, 4.93], [x, 8.8, 6.4], [x, 9.15, 6.4], [x, 8.81, 4.93], 'concreto', RO));
  // small roof over the side bay
  cuad([0.34, 8.8, 10.25], [0.34, 8.8, 14.35], [1.7, 9.15, 14.0], [1.7, 9.15, 10.6], 'concreto', RO);

  // set-back attic with white fascia and shingled right end
  caja(6.3, 12.4, 8.8, 10.65, 8.4, 13, 'liso', 0xb4b8ba);
  caja(6.15, 12.5, 10.65, 10.85, 8.25, 13.15, 'liso', W);
  cuad([12.4, 10.85, 8.4], [13.7, 9.6, 8.4], [13.7, 9.6, 13], [12.4, 10.85, 13], 'concreto', RO);
  cuad([12.4, 9.5, 8.4], [13.7, 9.5, 8.4], [13.7, 9.6, 8.4], [12.4, 10.85, 8.4], 'concreto', RO);
  cuad([12.4, 9.5, 13], [13.7, 9.5, 13], [13.7, 9.6, 13], [12.4, 10.85, 13], 'concreto', RO);

  // ---------- front chimney, corner turned to the street ----------
  const cx = 7.75, cz = 6.2, r = 0.82, ct = 11.4;
  const P = [[cx - r, cz], [cx, cz - r], [cx + r, cz], [cx, cz + r]];
  for (let i = 0; i < 4; i++) {
    const p = P[i], q = P[(i + 1) % 4];
    cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], ct, q[1]], [p[0], ct, p[1]], 'ladrillo', i === 1 ? BR : 0x806a57);
  }
  cuad([P[0][0], ct, P[0][1]], [P[1][0], ct, P[1][1]], [P[2][0], ct, P[2][1]], [P[3][0], ct, P[3][1]], 'concreto', 0x77716a);
  const tubo = (x, z, y) => {
    caja(x - 0.13, x + 0.13, y, y + 0.7, z - 0.13, z + 0.13, 'metal', 0xb9bab8);
    caja(x - 0.21, x + 0.21, y + 0.62, y + 0.74, z - 0.21, z + 0.21, 'metal', 0x9a9c9c);
    caja(x - 0.16, x + 0.16, y + 0.74, y + 0.88, z - 0.16, z + 0.16, 'metal', 0x808285);
    caja(x - 0.21, x + 0.21, y + 0.88, y + 1.0, z - 0.21, z + 0.21, 'metal', 0x6d6f73);
  };
  tubo(cx, cz, ct);

  // second chimney, two flues
  caja(2.0, 3.0, 8.7, 11.1, 11.6, 13.2, 'ladrillo', BR2);
  caja(1.94, 3.06, 11.1, 11.2, 11.54, 13.26, 'concreto', 0x77716a);
  tubo(2.5, 12.0, 11.2);
  tubo(2.5, 12.8, 11.2);

  // ---------- downpipes ----------
  [[5.4, 6.2, 8.5], [16.75, 6.2, 8.5], [13.32, 6.2, 8.5]].forEach(([x, z, h]) => {
    caja(x - 0.06, x + 0.06, 0, h, z - 0.13, z, 'liso', W);
    caja(x - 0.09, x + 0.09, 7.75, 7.85, z - 0.16, z, 'liso', W);
    caja(x - 0.09, x + 0.09, 8.3, 8.5, z - 0.4, z, 'liso', W);
  });

  // ---------- garage portal on the street ----------
  const z0 = 0.12, z1 = 0.75, m = 16.55;
  caja(14.12, 15.0, 0, 3, z0, z1, 'liso', YE);
  caja(18.1, 18.98, 0, 3, z0, z1, 'liso', YE);
  caja(15.0, 18.1, 2.6, 3, z0, z1, 'liso', YE);
  [z0, z1].forEach(z => {
    cuad([14.7, 3, z], [m, 3, z], [m, 4.1, z], [14.7, 3.02, z], 'liso', YE);
    cuad([m, 3, z], [18.4, 3, z], [18.4, 3.02, z], [m, 4.1, z], 'liso', YE);
  });
  // white coping: flat shoulders and gable slopes
  const f0 = 0.03, f1 = 0.84;
  caja(14.12, 14.72, 3, 3.14, f0, f1, 'concreto', W);
  caja(18.38, 18.98, 3, 3.14, f0, f1, 'concreto', W);
  [[14.7, m], [18.4, m]].forEach(([e, k]) => {
    [f0, f1].forEach(z =>
      cuad([e, 3, z], [k, 4.08, z], [k, 4.24, z], [e, 3.14, z], 'concreto', W));
    cuad([e, 3.14, f0], [k, 4.24, f0], [k, 4.24, f1], [e, 3.14, f1], 'concreto', W);
    cuad([e, 3, f0], [k, 4.08, f0], [k, 4.08, f1], [e, 3, f1], 'concreto', W);
  });
  // white gate, recessed, three leaves of two panels
  caja(15.0, 18.1, 0, 2.6, 0.5, 0.62, 'liso', DOOR);
  caja(15.0, 18.1, 2.08, 2.13, 0.46, 0.5, 'liso', 0xb9bdc1);
  const hojas = [[15.03, 16.0], [16.08, 17.05], [17.11, 18.07]];
  hojas.forEach(([h0, h1]) => {
    [[0.12, 1.0], [1.1, 2.02]].forEach(([y0, y1]) => {
      pano('frente', h0 + 0.05, h1 - 0.05, y0, y1, 0.49, 'liso', 0xb4b9be);
      caja(h0 + 0.09, h1 - 0.09, y0 + 0.04, y1 - 0.04, 0.46, 0.5, 'liso', 0xeff0f1);
    });
  });
  caja(16.02, 16.06, 0.02, 2.08, 0.48, 0.5, 'liso', 0x8c9196);
  caja(16.1, 16.15, 1.02, 1.08, 0.42, 0.5, 'metal', 0x4a4a4a);
  aviso('frente', 16.35, 16.8, 2.7, 2.86, 0.1, '105 - 36', {fondo: 0x24564f, tinta: 0xffffff});

  // forecourt walls linking the portal to the house
  caja(14.12, 14.32, 0, 2.4, z1, 6.25, 'liso', YE);
  caja(18.78, 18.98, 0, 2.4, z1, 6.4, 'liso', YE);
  caja(18.55, 18.98, 0, 2.4, 6.25, 6.4, 'liso', YE);
  caja(14.12, 14.34, 2.4, 2.48, z1, 6.2, 'concreto', W);
  caja(18.76, 18.98, 2.4, 2.48, z1, 6.4, 'concreto', W);
}
