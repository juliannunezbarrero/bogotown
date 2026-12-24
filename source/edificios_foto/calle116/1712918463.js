export const medidas = { ancho: 20, fondo: 37.8, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x85705f, BR2 = 0x78655a, BL = 0xd9d5c8, CR = 0xc9c4b4, MA = 0x3a332e;
  const OSC = 0x4a5458, CLA = 0xb4babb, GR = 0x8f8d88, TEJ = 0x77746e;
  const H = 16.5;

  // ---------- main volumes (H-shaped plan) ----------
  caja(0.1, 19.9, 0, H, 0.6, 12.1, 'ladrillo', BR);
  caja(6.2, 14.0, 0, H, 12.1, 26.1, 'ladrillo', BR);
  caja(14.0, 16.5, 0, H, 12.1, 14.9, 'ladrillo', BR);
  caja(0.1, 19.8, 0, H, 26.1, 37.5, 'ladrillo', BR);

  // front skin, leaving column B recessed
  caja(0.1, 3.7, 0, H, 0, 0.6, 'ladrillo', BR);
  caja(5.9, 19.9, 0, H, 0, 0.6, 'ladrillo', BR);
  caja(3.7, 5.9, 15.1, H, 0, 0.6, 'ladrillo', BR);
  caja(3.7, 5.9, 0, 15.1, 0.42, 0.6, 'liso', BL);

  // projecting end piers
  caja(0.1, 0.6, 0, H, -0.45, 0, 'ladrillo', BR);
  caja(19.35, 19.9, 0, H, -0.45, 0, 'ladrillo', BR2);
  // cream party wall, left side
  pano('izq', -0.45, 12.1, 0, H, 0.08, 'liso', CR);

  // window divided into panes of unequal width
  function vent(a0, a1, y0, y1, p, col, cortes) {
    let a = a0;
    for (let i = 0; i <= cortes.length; i++) {
      const b = i < cortes.length ? a0 + (a1 - a0) * cortes[i] : a1;
      ventana('frente', a, b, y0, y1, p, { vidrio: col, marco: MA, grosor: 0.05 });
      a = b;
    }
  }

  // ---------- column A ----------
  vent(0.75, 3.3, 14.05, 15.4, 0, OSC, [0.8]);
  const filasA = [[11.5, 12.85, 10.1], [8.8, 10.1, 7.2], [5.8, 7.2, 4.25]];
  const colA = [CLA, CLA, 0x9da4a5];
  filasA.forEach((f, i) => {
    vent(0.65, 2.75, f[0], f[1], 0, colA[i], [0.78]);
    caja(0.62, 2.78, f[2], f[0], -0.05, 0, 'liso', BL);
  });
  vent(0.65, 2.75, 1.9, 4.15, 0, 0x7d8588, [0.5]);

  // ---------- column B (recessed) ----------
  const filasB = [[13.85, 15.05], [11.3, 12.55], [8.65, 10.0], [5.75, 7.1]];
  const colB = [OSC, 0x687174, 0x9da4a5, 0x7d8588];
  filasB.forEach((f, i) => {
    vent(3.75, 5.85, f[0], f[1], 0.42, colB[i], i === 0 ? [0.33, 0.66] : [0.22]);
    caja(3.7, 5.9, f[0] - 0.08, f[0], 0.3, 0.42, 'liso', BL);
  });
  vent(4.0, 5.6, 1.35, 3.9, 0.42, OSC, [0.5]);

  // ---------- columns C and D: projecting bays with white bands ----------
  const Z = -0.45;
  const bandas = [[12.78, 13.65], [10.07, 11.0], [7.2, 8.25], [4.3, 5.2]];
  bandas.forEach(b => {
    caja(6.35, 16.1, b[0], b[1], Z, 0, 'liso', BL);
  });
  const filasC = [[13.65, 15.3], [11.0, 12.78], [8.25, 10.07], [5.2, 7.2]];
  const colC = [CLA, OSC, 0x596367, OSC];
  const colD1 = [CLA, 0x5b6468, OSC, OSC];
  const colD2 = [0x9da4a5, 0x687174, 0x7d8588, CLA];
  filasC.forEach((f, i) => {
    const y0 = f[0], y1 = f[1];
    caja(6.4, 9.15, y0, y1, Z + 0.05, 0, 'liso', MA);
    vent(6.42, 9.13, y0, y1, Z + 0.05, colC[i], [0.14, 0.85]);
    ventana('izq', Z + 0.05, 0, y0, y1, 6.4, { vidrio: colC[i], marco: MA, grosor: 0.05, saliente: 0.03 });
    ventana('der', Z + 0.05, 0, y0, y1, 9.15, { vidrio: colC[i], marco: MA, grosor: 0.05, saliente: 0.03 });
    caja(10.9, 16.0, y0, y1, Z + 0.05, 0, 'liso', MA);
    vent(10.92, 13.3, y0, y1, Z + 0.05, colD1[i], [0.2]);
    vent(13.4, 15.98, y0, y1, Z + 0.05, colD2[i], [0.8]);
    ventana('izq', Z + 0.05, 0, y0, y1, 10.9, { vidrio: colD1[i], marco: MA, grosor: 0.05, saliente: 0.03 });
    ventana('der', Z + 0.05, 0, y0, y1, 16.0, { vidrio: colD2[i], marco: MA, grosor: 0.05, saliente: 0.03 });
    // brick between the two bays
    caja(9.2, 10.85, y0, y1, -0.25, 0, 'ladrillo', BR);
  });
  // brick lintel above the top bays
  caja(6.35, 16.1, 15.3, 15.42, Z, 0, 'ladrillo', BR);
  // ground floor
  vent(6.5, 9.1, 1.6, 4.1, 0, 0x7d8588, [0.25, 0.5, 0.75]);
  vent(11.0, 13.3, 1.6, 4.1, 0, OSC, [0.5]);
  vent(13.5, 15.9, 1.9, 4.1, 0, 0x7d8588, [0.5]);

  // ---------- column E ----------
  caja(16.2, 19.1, 13.9, 15.35, -0.4, 0, 'liso', MA);
  vent(16.22, 19.08, 13.9, 15.35, -0.4, CLA, [0.12, 0.5, 0.88]);
  ventana('izq', -0.4, 0, 13.9, 15.35, 16.2, { vidrio: CLA, marco: MA, grosor: 0.05, saliente: 0.03 });
  ventana('der', -0.4, 0, 13.9, 15.35, 19.1, { vidrio: CLA, marco: MA, grosor: 0.05, saliente: 0.03 });
  const colE = [OSC, 0x7d8588, CLA];
  filasA.forEach((f, i) => {
    vent(17.2, 19.3, f[0], f[1], 0, colE[i], [0.2]);
    caja(17.18, 19.32, f[2], f[0], -0.05, 0, 'liso', BL);
  });
  vent(17.2, 19.3, 1.9, 4.15, 0, 0x7d8588, [0.5]);

  // ---------- plinth, low front wall and fence ----------
  caja(0.1, 19.9, 0, 1.25, -1.2, 0, 'concreto', 0xb5b1a6);
  caja(0.1, 19.9, 0, 1.4, -1.42, -1.2, 'liso', 0xc6c3ba);
  [2.3, 11.8, 18.3].forEach(x => pano('frente', x, x + 0.9, 0.55, 0.8, -1.43, 'liso', 0x2c2a28));
  baranda('frente', 0.1, 19.9, 1.4, -1.3, { alto: 2.0, color: 0x24262a, cada: 0.17 });
  for (let i = 0; i <= 6; i++) {
    const x = 0.12 + i * 3.28;
    caja(x, x + 0.08, 1.4, 3.5, -1.35, -1.27, 'metal', 0x24262a);
  }

  // ---------- roof ----------
  techo(0.4, 19.6, 0.4, 11.8, H + 0.02, 'concreto', TEJ);
  techo(6.5, 13.7, 12.1, 26.1, H + 0.02, 'concreto', TEJ);
  techo(0.4, 19.5, 26.4, 37.2, H + 0.02, 'concreto', TEJ);
  // copings
  const C = 0x68605a;
  caja(0.1, 19.9, H, H + 0.12, 0, 0.3, 'concreto', C);
  caja(0.1, 0.4, H, H + 0.12, 0.3, 12.1, 'concreto', C);
  caja(19.6, 19.9, H, H + 0.12, 0.3, 12.1, 'concreto', C);
  caja(0.1, 6.2, H, H + 0.12, 11.8, 12.1, 'concreto', C);
  caja(16.5, 19.6, H, H + 0.12, 11.8, 12.1, 'concreto', C);
  caja(6.2, 6.5, H, H + 0.12, 12.1, 26.1, 'concreto', C);
  caja(13.7, 14.0, H, H + 0.12, 14.9, 26.1, 'concreto', C);
  caja(0.1, 19.8, H, H + 0.12, 37.2, 37.5, 'concreto', C);
  caja(0.1, 0.4, H, H + 0.12, 26.1, 37.2, 'concreto', C);
  caja(19.5, 19.8, H, H + 0.12, 26.1, 37.2, 'concreto', C);

  // glazed rooftop room, with a sloping left flank
  caja(3.4, 8.8, H, 17.7, 0.45, 5.2, 'liso', 0xb9b7b0);
  caja(3.25, 8.85, 17.7, 17.82, 0.32, 5.35, 'metal', MA);
  ventana('frente', 3.4, 8.8, H + 0.1, 17.7, 0.45, { vidrio: 0x9fb0b4, marco: MA, nx: 8, ny: 1 });
  ventana('izq', 0.5, 5.1, H + 0.1, 17.7, 3.4, { vidrio: 0x9fb0b4, marco: MA, nx: 5, ny: 1 });
  cuad([2.1, H, 0.5], [3.4, 17.7, 0.5], [3.4, 17.7, 5.2], [2.1, H, 5.2], 'vidrio', 0x9fb0b4);
  cuad([2.1, H, 0.5], [3.4, H, 0.5], [3.4, 17.7, 0.5], [3.4, 17.7, 0.5], 'vidrio', 0x9fb0b4);

  // brick chimney, flush with the facade
  caja(8.85, 10.05, H, 18.85, 0, 1.7, 'ladrillo', BR);
  caja(8.95, 9.95, 18.85, 19.0, 0.1, 1.6, 'liso', 0x2c2a28);
  caja(8.75, 10.15, 19.0, 19.12, -0.08, 1.78, 'concreto', 0x4a4541);

  // low rooftop structures on the right
  caja(11.6, 15.2, H, 17.0, 2.2, 6.2, 'liso', 0xa9a7a1);
  inclinado(11.4, 15.4, 17.0, 2.0, 17.6, 6.2, 'metal', 0x5d656b);
  cuad([11.6, 17.0, 6.2], [15.2, 17.0, 6.2], [15.2, 17.6, 6.2], [11.6, 17.6, 6.2], 'liso', 0xa9a7a1);
  cuad([11.6, 17.0, 2.2], [11.6, 17.0, 6.2], [11.6, 17.6, 6.2], [11.6, 17.03, 2.2], 'liso', 0xa9a7a1);
  cuad([15.2, 17.0, 2.2], [15.2, 17.0, 6.2], [15.2, 17.6, 6.2], [15.2, 17.03, 2.2], 'liso', 0xa9a7a1);
  caja(15.6, 15.65, H, 19.35, 3.0, 3.05, 'metal', GR);
  caja(15.3, 15.95, 18.9, 18.94, 3.0, 3.05, 'metal', GR);
  // stair and lift core
  caja(8.2, 12.0, H, 18.5, 17.0, 22.0, 'ladrillo', BR2);
  caja(8.1, 12.1, 18.5, 18.62, 16.9, 22.1, 'concreto', C);
  // rear chimney
  caja(9.4, 10.6, H, 18.3, 35.6, 37.0, 'ladrillo', BR);
  caja(9.3, 10.7, 18.3, 18.42, 35.5, 37.1, 'concreto', 0x4a4541);

  // ---------- rear and courtyard faces (inferred) ----------
  const pisos = [1.9, 5.3, 8.2, 11.0, 13.75];
  pisos.forEach((y, i) => {
    const y1 = y + 1.55;
    const g = i % 2 ? CLA : 0x687174;
    // rear facade
    [[0.9, 3.3], [4.4, 6.4], [7.4, 9.6], [10.8, 13.0], [14.0, 16.0], [17.0, 19.1]].forEach((w, k) => {
      ventana('fondo', w[0], w[1], y, y1, 37.5, { vidrio: (k + i) % 2 ? CLA : OSC, marco: MA, nx: 2, ny: 1 });
      pano('fondo', w[0], w[1], y - 0.9, y - 0.03, 37.52, 'liso', BL);
    });
    // left courtyard
    ventana('fondo', 1.2, 4.6, y, y1, 12.1, { vidrio: g, marco: MA, nx: 3, ny: 1 });
    ventana('frente', 1.2, 4.6, y, y1, 26.1, { vidrio: g, marco: MA, nx: 3, ny: 1 });
    [14.0, 18.0, 22.0].forEach(z =>
      ventana('izq', z, z + 2.0, y, y1, 6.2, { vidrio: g, marco: MA, nx: 2, ny: 1 }));
    // right courtyard
    ventana('fondo', 17.1, 19.3, y, y1, 12.1, { vidrio: g, marco: MA, nx: 2, ny: 1 });
    ventana('frente', 15.4, 18.8, y, y1, 26.1, { vidrio: g, marco: MA, nx: 3, ny: 1 });
    [16.2, 19.4, 22.6].forEach(z =>
      ventana('der', z, z + 2.0, y, y1, 14.0, { vidrio: g, marco: MA, nx: 2, ny: 1 }));
  });
}
