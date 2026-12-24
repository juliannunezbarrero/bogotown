export const medidas = { ancho: 20.1, fondo: 32.9, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8c4c3e, BR2 = 0x7d4236, CO = 0x9a958a, CO2 = 0x858075, JUN = 0x6f6b62;
  const OSC = 0x1d1f22, VID = 0x2b343b, MET = 0x2a2b2d, REJA = 0x4a4038, AZUL = 0x27308c, BLA = 0xf4f4f4;
  const X0 = 4.15, X1 = 16.05, ZF = 0.12, ZG = 1.0, ZB = 21, H = 13;

  // ---------- Main block: overhanging upper body ----------
  caja(X0, X1, 3.95, H, ZF, ZB, 'ladrillo', BR);
  // ground floor, set back, with the entrance recess
  caja(X0, 11.2, 0, 3.95, ZG, 3.2, 'ladrillo', BR);
  caja(13.2, X1, 0, 3.95, ZG, 3.2, 'ladrillo', BR);
  caja(X0, X1, 0, 3.95, 3.2, ZB, 'ladrillo', BR2);

  // ---------- Low side wings with terraces ----------
  const alas = [[0.15, X0], [X1, 20.0]];
  for (const [a, b] of alas) {
    caja(a, b, 0, 5.6, 1.05, 32.6, 'ladrillo', BR);
    caja(a, b, 4.0, 4.45, 1.0, 1.1, 'concreto', CO);
    caja(a, b, 5.6, 5.68, 1.03, 1.3, 'concreto', CO2);
    techo(a, b, 1.3, 32.6, 5.62, 'concreto', 0x77736b);
    baranda('frente', a + 0.05, b - 0.05, 5.66, 1.15, {alto: 1.9, color: REJA, cada: 0.16});
  }
  baranda('izq', 1.15, 11.5, 5.62, 0.25, {alto: 1.9, color: REJA, cada: 0.2});
  baranda('der', 1.15, 11.5, 5.62, 19.9, {alto: 1.9, color: REJA, cada: 0.2});

  // ---------- Rear volumes ----------
  caja(X0, X1, 0, 9.4, ZB, 32.6, 'ladrillo', BR2);
  caja(X0, X1, 9.4, 9.5, ZB, 32.6, 'concreto', CO2);
  caja(2.4, X0, 5.6, 11.2, 13, 20, 'ladrillo', BR2);
  caja(2.35, X0, 11.2, 11.35, 12.95, 20.05, 'concreto', CO2);
  // brick chimney on the right wall
  caja(15.6, 16.6, 5.6, 14.9, 16.2, 17.2, 'ladrillo', BR);
  caja(15.5, 16.7, 14.9, 15.1, 16.1, 17.3, 'ladrillo', BR2);

  // ---------- Concrete bands ----------
  caja(X0 - 0.03, X1 + 0.03, 3.9, 4.45, 0.03, 1.2, 'concreto', CO);
  const bandas = [[8.4, 8.75], [12.0, 12.35]];
  for (const [y0, y1] of bandas) {
    caja(X0 - 0.04, X1 + 0.04, y0, y1, 0.07, 0.3, 'concreto', CO);
    caja(X1 - 0.1, X1 + 0.04, y0, y1, 0.3, ZB, 'concreto', CO);
    caja(X0 - 0.04, X0 + 0.1, y0, y1, 0.3, ZB, 'concreto', CO);
  }
  // roof coping and roof slab
  caja(X0 - 0.03, X1 + 0.03, H, H + 0.08, 0.08, ZB, 'ladrillo', 0x5e342c);
  techo(X0 + 0.2, X1 - 0.2, 0.3, ZB - 0.2, H + 0.1, 'concreto', 0x7b776f);

  // ---------- Vertical concrete strip and its window ----------
  const S0 = 5.6, S1 = 7.7;
  caja(S0, S1, 4.45, H, 0.05, 0.2, 'concreto', CO);
  for (let y = 7.7; y < 12.9; y += 1.05) pano('frente', S0, S1, y, y + 0.025, 0.04, 'liso', JUN);
  pano('frente', 6.64, 6.665, 6.75, H, 0.04, 'liso', JUN);
  // weather stains
  pano('frente', 5.75, 6.5, 11.1, 11.75, 0.043, 'concreto', 0x78746a);
  pano('frente', 6.75, 7.55, 12.45, 12.9, 0.043, 'concreto', 0x7c776d);
  ventana('frente', S0 + 0.02, S1 - 0.02, 4.5, 6.75, 0.04, {vidrio: 0x24282a, marco: 0x3a332d, grosor: 0.07, saliente: 0.03, nx: 2, ny: 1});

  // ---------- Tigo sign ----------
  caja(8.35, 11.25, 9.62, 11.72, -0.12, 0.15, 'liso', AZUL);
  caja(8.27, 11.33, 9.72, 11.62, -0.1, 0.13, 'liso', AZUL);
  aviso('frente', 8.5, 11.1, 10.15, 11.6, -0.14, 'tigo', {fondo: AZUL, tinta: BLA});
  // smile stroke
  const sm = (t, r) => [10.35 + r * Math.cos(t), 10.4 + r * 0.75 * Math.sin(t), -0.15];
  for (let i = 0; i < 8; i++) {
    const t0 = Math.PI * (1.15 + 0.7 * i / 8), t1 = Math.PI * (1.15 + 0.7 * (i + 1) / 8);
    cuad(sm(t0, 0.44), sm(t1, 0.44), sm(t1, 0.56), sm(t0, 0.56), 'liso', BLA);
  }

  // ---------- Vaulted top floor ----------
  const A0 = 4.4, A1 = 15.8, AZ0 = 0.3, AZG = 1.1, AZ1 = 12.5;
  const YS = 14.15, YA = 16.05, C = (A0 + A1) / 2, W = (A1 - A0) / 2;
  const R = (W * W + (YA - YS) * (YA - YS)) / (2 * (YA - YS));
  const arco = x => YA - R + Math.sqrt(R * R - (x - C) * (x - C));
  const E = 0.42;
  caja(A0, A1, H, YS - 0.1, AZG + 0.05, AZ1, 'concreto', CO2);
  caja(A0, A0 + 0.3, H, YS, AZ0, AZ1, 'concreto', CO2);
  caja(A1 - 0.3, A1, H, YS, AZ0, AZ1, 'concreto', CO2);
  const N = 24;
  for (let i = 0; i < N; i++) {
    const a = A0 + (A1 - A0) * i / N, b = A0 + (A1 - A0) * (i + 1) / N;
    const ya = arco(a), yb = arco(b);
    // vault skin, front beam, soffit
    cuad([a, ya, AZ0], [b, yb, AZ0], [b, yb, AZ1], [a, ya, AZ1], 'concreto', 0x8f8b80);
    cuad([a, ya - E, AZ0], [b, yb - E, AZ0], [b, yb, AZ0], [a, ya, AZ0], 'concreto', CO);
    cuad([a, ya - E, AZ0], [b, yb - E, AZ0], [b, yb - E, AZG + 0.05], [a, ya - E, AZG + 0.05], 'concreto', 0x5d5a54);
    // dark glazed tympanum and blind rear end
    cuad([a, YS - 0.45, AZG], [b, YS - 0.45, AZG], [b, yb - 0.1, AZG], [a, ya - 0.1, AZG], 'vidrio', 0x24282c);
    cuad([a, YS - 0.15, AZ1], [b, YS - 0.15, AZ1], [b, yb, AZ1], [a, ya, AZ1], 'concreto', CO2);
  }
  // central concrete post
  caja(C - 0.15, C + 0.15, H, YA - 0.3, 0.65, AZG + 0.1, 'concreto', CO);
  // ribbon of windows, four panes either side of the post
  const tramos = [[A0 + 0.3, C - 0.15], [C + 0.15, A1 - 0.3]];
  tramos.forEach(([a, b], k) => {
    rejilla(a, b, H + 0.1, YS - 0.02, 4, 1, (p, q, y0, y1, i) => {
      const claro = k === 0 ? i > 0 : i < 2;
      ventana('frente', p, q, y0, y1, AZG - 0.04, {vidrio: claro ? 0x9fb0b8 : 0x4a5866, marco: MET, grosor: 0.05, saliente: 0.05});
    }, {margenX: 0.02, margenY: 0});
  });
  // tympanum mullions
  for (const f of [0.25, 0.5, 0.75]) {
    for (const [a, b] of tramos) {
      const x = a + (b - a) * f;
      const top = arco(x) - E;
      if (top > YS + 0.1) caja(x - 0.025, x + 0.025, YS - 0.02, top, AZG - 0.05, AZG + 0.02, 'metal', MET);
    }
  }
  // panel joints on the vault side walls
  for (let z = 1.9; z < AZ1 - 0.5; z += 1.5) {
    pano('der', z, z + 0.04, H + 0.1, YS, A1 + 0.012, 'liso', JUN);
    pano('izq', z, z + 0.04, H + 0.1, YS, A0 - 0.012, 'liso', JUN);
  }
  pano('der', AZ0, AZ1, 13.6, 13.63, A1 + 0.012, 'liso', JUN);
  pano('izq', AZ0, AZ1, 13.6, 13.63, A0 - 0.012, 'liso', JUN);

  // ---------- Ground floor ----------
  // dark metal gates / shopfronts
  const puerta = (a, b, z, y1) => {
    caja(a, b, 0, y1, z - 0.05, z + 0.05, 'metal', OSC);
    const n = Math.max(2, Math.round((b - a) / 0.7));
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.015, x + 0.015, 0.05, y1 - 0.05, z - 0.06, 'metal', 0x3c3f43);
    }
  };
  puerta(0.45, 1.95, 1.05, 2.6);
  puerta(2.15, 3.65, 1.05, 2.6);
  puerta(5.3, 6.7, ZG, 2.6);
  puerta(6.95, 8.4, ZG, 2.6);
  puerta(16.35, 17.9, 1.05, 2.6);
  puerta(18.1, 19.7, 1.05, 2.6);
  // brick pier and downpipe at the left end
  caja(4.55, 5.15, 0, 3.9, 0.85, ZG + 0.05, 'ladrillo', BR2);
  caja(4.3, 4.38, 0, 3.9, 0.9, ZG + 0.02, 'metal', 0xb0aca2);

  // concrete entrance panel with address and display window
  caja(8.6, 11.2, 0, 3.92, 0.85, ZG + 0.1, 'concreto', 0x85827a);
  aviso('frente', 9.1, 10.8, 2.8, 3.1, 0.835, 'AV 15', {fondo: 0x85827a, tinta: 0x2a2a2a});
  ventana('frente', 8.95, 10.85, 0.55, 2.25, 0.84, {vidrio: 0x4b3a38, marco: MET, nx: 3, ny: 1});
  // brick planters
  caja(8.8, 11.0, 0, 0.4, 0.45, 0.87, 'ladrillo', BR2);
  caja(8.88, 10.92, 0.4, 0.68, 0.5, 0.82, 'liso', 0x3d5230);
  caja(13.4, 15.2, 0, 0.4, 0.55, ZG + 0.02, 'ladrillo', BR2);
  caja(13.48, 15.12, 0.4, 0.75, 0.6, 0.96, 'liso', 0x3d5230);

  // recessed entrance
  caja(11.2, 13.2, 0, 0.12, ZG, 3.25, 'concreto', CO2);
  ventana('frente', 11.3, 13.1, 0.12, 2.6, 3.18, {vidrio: VID, marco: MET, nx: 2, ny: 1});
  pano('frente', 11.2, 13.2, 2.65, 3.9, 3.18, 'liso', 0x3a2b27);

  // louvred vent on the right wing
  caja(17.4, 18.15, 3.0, 3.65, 1.0, 1.08, 'metal', 0xc9c8c2);
  for (let i = 0; i < 5; i++) pano('frente', 17.46, 18.09, 3.07 + i * 0.115, 3.11 + i * 0.115, 0.99, 'metal', 0x6a6a68);
  // floodlights below the overhang
  for (const x of [4.75, 15.6]) {
    caja(x, x + 0.25, 3.72, 3.92, 0.3, 0.5, 'liso', 0xf3f3ea);
  }

  // ---------- Side walls ----------
  ventana('der', 4.6, 5.9, 5.9, 7.5, X1 + 0.01, {vidrio: VID, marco: MET, nx: 4, ny: 1});
  ventana('izq', 4.6, 5.9, 5.9, 7.5, X0 - 0.01, {vidrio: VID, marco: MET, nx: 4, ny: 1});

  // ---------- Back (inferred) ----------
  rejilla(X0 + 0.6, X1 - 0.6, 5.7, 8.2, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0 + 0.4, y1 - 0.3, 32.61, {vidrio: VID, marco: MET, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  caja(X0, X1, 4.0, 4.45, 32.55, 32.64, 'concreto', CO);
  ventana('fondo', 8.6, 11.4, 0.1, 2.7, 32.61, {vidrio: VID, marco: MET, nx: 3});
  rejilla(X0 + 0.6, X1 - 0.6, 9.9, 11.8, 4, 1, (a, b, y0, y1) => {
    ventana('fondo', a, b, y0 + 0.2, y1 - 0.2, ZB + 0.01, {vidrio: VID, marco: MET, nx: 2});
  }, {margenX: 0.45, margenY: 0});

  // ---------- Rooftop equipment behind the vault ----------
  caja(6.0, 8.2, H, 14.3, 15, 17, 'metal', 0x8f9290);
  caja(9.5, 11.0, H, 14.0, 15.3, 16.8, 'metal', 0x9a9c98);
}
