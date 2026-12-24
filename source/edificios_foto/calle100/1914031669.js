export const medidas = { ancho: 19.6, fondo: 32.4, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d9d6, BLANCO2 = 0xe3e3e3, VERDE = 0x5f7573, TECHO = 0x4b5f59, TECHO2 = 0x3d4d49;
  const REMATE = 0x77776f, ALFEIZAR = 0xaaa79c, ZOCALO = 0xb3ae9c, GRIS = 0x8b9193;
  const OSCURO = 0x3b3d42, CORTINA = 0xa6a8bd, PLANTA = 0x4c5a2c;

  // ---------- GROUND FLOOR ----------
  // main body, with the entrance recess left open between x=4.0 and x=6.5
  caja(3.0, 4.0, 0, 3.4, 0.75, 2.6, 'concreto', VERDE);
  caja(6.5, 16.4, 0, 3.4, 0.75, 2.6, 'concreto', VERDE);
  caja(3.0, 16.4, 0, 3.4, 2.6, 9.5, 'concreto', VERDE);
  // low side wings: green below, white parapet wall above
  caja(0.15, 3.0, 0, 3.4, 0.75, 15.0, 'concreto', VERDE);
  caja(0.15, 3.05, 3.4, 4.55, 0.72, 15.0, 'concreto', BLANCO2);
  caja(0.12, 3.05, 4.55, 4.63, 0.68, 15.03, 'concreto', REMATE);
  caja(16.4, 19.5, 0, 3.4, 0.85, 15.25, 'concreto', VERDE);
  caja(16.35, 19.5, 3.4, 4.62, 0.82, 15.25, 'concreto', BLANCO2);
  caja(16.35, 19.53, 4.62, 4.7, 0.78, 15.28, 'concreto', REMATE);
  // light plinth
  caja(0.15, 4.0, 0, 0.35, 0.7, 0.8, 'concreto', ZOCALO);
  caja(6.5, 16.4, 0, 0.35, 0.7, 0.8, 'concreto', ZOCALO);
  caja(16.4, 19.5, 0, 0.35, 0.8, 0.9, 'concreto', ZOCALO);

  // ground floor windows with projecting sills
  const vb = (a0, a1, p, partes) => {
    for (const [s, e] of partes)
      ventana('frente', s, e, 1.95, 3.3, p, {vidrio: CORTINA, marco: 0xc3c6c8, grosor: 0.06, nx: e - s > 1.6 ? 2 : 1});
    caja(a0 - 0.12, a1 + 0.12, 1.77, 1.95, p - 0.2, p + 0.05, 'concreto', ALFEIZAR);
  };
  vb(0.4, 2.7, 0.75, [[0.4, 2.7]]);
  vb(3.2, 3.6, 0.75, [[3.2, 3.6]]);
  vb(7.0, 9.95, 0.75, [[7.0, 7.35], [7.4, 9.95]]);
  vb(10.4, 15.45, 0.75, [[10.4, 12.45], [12.7, 13.05], [13.1, 15.05], [15.1, 15.45]]);
  pano('frente', 12.45, 12.7, 1.95, 3.3, 0.72, 'metal', GRIS);
  vb(16.65, 19.25, 0.85, [[16.65, 16.9], [16.95, 18.9], [18.95, 19.25]]);

  // semi-basement louvres and small vent
  for (const [a, b] of [[7.2, 9.6], [10.7, 12.4]]) {
    pano('frente', a, b, 0.4, 0.95, 0.73, 'liso', 0x24282a);
    if (a < 8) {
      for (let k = 0; k < 4; k++) caja(a, b, 0.43 + k * 0.14, 0.48 + k * 0.14, 0.69, 0.75, 'metal', 0x9aa09f);
    } else {
      for (let k = 0; k < 10; k++) caja(a + 0.05 + k * 0.17, a + 0.1 + k * 0.17, 0.4, 0.95, 0.69, 0.75, 'metal', 0x9aa09f);
    }
  }
  pano('frente', 11.25, 11.5, 1.35, 1.58, 0.73, 'metal', 0x3f4848);

  // ---------- ENTRANCE ----------
  caja(4.0, 6.5, 0, 1.3, 0.7, 2.6, 'concreto', 0xb9b7b0);
  for (let k = 0; k < 6; k++) {
    const h = 1.3 * (k + 1) / 7, z = -1.4 + k * 0.35;
    caja(4.0, 6.5, 0, h - 0.05, z, 0.72, 'concreto', 0x8d8b86);
    caja(4.0, 6.5, h - 0.05, h, z - 0.03, z + 0.36, 'concreto', 0xc6c5c0);
  }
  ventana('frente', 4.35, 5.25, 1.3, 3.25, 2.6, {vidrio: 0x2d3438, marco: 0x50585b});
  ventana('frente', 5.25, 6.15, 1.3, 3.25, 2.6, {vidrio: 0x2d3438, marco: 0x50585b});
  // sloping stone cheek on the right side of the stairs
  cuad([6.55, 0, -1.4], [6.55, 0, 0.75], [6.55, 1.35, 0.75], [6.55, 0.2, -1.4], 'concreto', 0xb7a88b);
  cuad([6.75, 0, -1.4], [6.75, 0, 0.75], [6.75, 1.35, 0.75], [6.75, 0.2, -1.4], 'concreto', 0xb7a88b);
  cuad([6.5, 0.2, -1.4], [6.75, 0.2, -1.4], [6.75, 1.35, 0.75], [6.5, 1.35, 0.75], 'concreto', 0xc4bba6);
  cuad([6.5, 0, -1.4], [6.75, 0, -1.4], [6.75, 0.2, -1.4], [6.5, 0.2, -1.4], 'concreto', 0xb7a88b);
  // sloping handrails
  for (const x of [4.06, 6.4]) {
    for (let k = 0; k < 3; k++) {
      const z = -1.35 + k * 0.97, y = 0.15 + (z + 1.35) * 0.56;
      caja(x, x + 0.06, 0, y + 0.9, z, z + 0.06, 'metal', 0xa3a8aa);
    }
    for (const h of [0.45, 0.87]) {
      const a = 0.15 + h, b = a + 1.95 * 0.56;
      for (const dx of [0, 0.06])
        cuad([x + dx, a, -1.38], [x + dx, b, 0.65], [x + dx, b + 0.07, 0.65], [x + dx, a + 0.07, -1.38], 'metal', 0xa3a8aa);
      cuad([x, a + 0.07, -1.38], [x + 0.06, a + 0.07, -1.38], [x + 0.06, b + 0.07, 0.65], [x, b + 0.07, 0.65], 'metal', 0xb4b9ba);
    }
  }

  // ---------- UPPER FRONT BLOCK ----------
  caja(3.05, 16.4, 3.4, 12.4, 1.0, 9.5, 'concreto', BLANCO);
  // soffit of the overhang and ceiling of the entrance recess
  cuad([3.05, 3.4, 0.1], [16.4, 3.4, 0.1], [16.4, 3.4, 2.6], [3.05, 3.4, 2.6], 'concreto', 0xbdbdb9);

  // projecting white bands with dark copings
  for (let f = 0; f < 4; f++) {
    const y = 3.4 + f * 2.6;
    caja(3.05, 16.4, y, y + 1.17, 0.1, 1.05, 'concreto', BLANCO);
    caja(3.02, 16.44, y + 1.17, y + 1.25, 0.02, 1.05, 'concreto', f === 0 ? ALFEIZAR : REMATE);
    if (f > 0) cuad([3.05, y, 0.1], [16.4, y, 0.1], [16.4, y, 1.0], [3.05, y, 1.0], 'concreto', 0xa9a9a6);
  }

  // ribbon windows: four bays, narrow casements beside large panes
  const pisos = [
    {marco: 0x8b9295, fondo: 0x777e81, v: [0x4a4d50, 0x3f4144, 0x3f4144, 0x45423f, 0x94805f]},
    {marco: 0xdfe3e4, fondo: 0xc9cecf, v: [0xa3b0ae, 0xa3b0ae, 0x98a5a5, 0xa9b5b3, 0xa9b5b3]},
    {marco: 0x7f888d, fondo: 0x6d7579, v: [0x6b4a40, 0x40383b, OSCURO, OSCURO, OSCURO]}
  ];
  pisos.forEach((s, f) => {
    const y0 = 4.65 + f * 2.6, y1 = 6.0 + f * 2.6, p = 0.42;
    caja(3.12, 16.22, y0, y1, p, 1.02, 'metal', s.fondo);
    const o = (c, nx) => ({vidrio: c, marco: s.marco, grosor: 0.055, saliente: 0.05, nx: nx || 1});
    ventana('frente', 3.17, 5.75, y0, y1, p, o(s.v[0], 1));
    ventana('frente', 5.78, 6.2, y0, y1, p, o(s.v[0]));
    ventana('frente', 6.5, 6.9, y0, y1, p, o(s.v[1]));
    ventana('frente', 6.93, 10.22, y0, y1, p, o(s.v[1], 2));
    ventana('frente', 10.52, 10.94, y0, y1, p, o(s.v[2]));
    ventana('frente', 10.98, 13.3, y0, y1, p, o(s.v[2], f === 2 ? 1 : 2));
    ventana('frente', 13.45, 13.87, y0, y1, p, o(s.v[3]));
    if (f === 0) {
      ventana('frente', 13.93, 14.95, y0, y1, p, o(s.v[3]));
      ventana('frente', 14.95, 16.18, y0, y1, p, o(s.v[4]));
    } else {
      ventana('frente', 13.93, 16.18, y0, y1, p, o(s.v[4]));
    }
    // projecting piers between bays
    for (const [a, b] of [[6.24, 6.46], [10.27, 10.48], [13.33, 13.43]])
      caja(a, b, y0, y1, p - 0.1, p + 0.02, 'metal', s.marco);
    // glazed corner returns
    ventana('der', 0.47, 0.98, y0, y1, 16.22, o(s.v[4]));
    ventana('izq', 0.47, 0.98, y0, y1, 3.12, o(s.v[0]));
  });

  // planters at both ends of the top terrace
  for (const [a, b] of [[3.2, 4.0], [15.2, 16.2]]) {
    caja(a, b, 12.4, 12.8, 0.2, 0.7, 'concreto', PLANTA);
    caja(a + 0.15, b - 0.2, 12.8, 13.0, 0.28, 0.62, 'concreto', 0x5d6a35);
  }

  // ---------- SET-BACK ATTIC AND GREEN SHED ROOFS ----------
  const cobertizo = (x0, x1, z0, y0, z1, y1, t) => {
    inclinado(x0, x1, y0 + t, z0, y1 + t, z1, 'liso', TECHO);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', TECHO2);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0 + t, z0], [x0, y0 + t, z0], 'liso', TECHO);
    cuad([x0, y1, z1], [x1, y1, z1], [x1, y1 + t, z1], [x0, y1 + t, z1], 'liso', TECHO);
    for (const x of [x0, x1])
      cuad([x, y0, z0], [x, y1, z1], [x, y1 + t, z1], [x, y0 + t, z0], 'liso', TECHO2);
  };
  const atico = (x0, x1, z0, z1, yb, h0, h1) => {
    pano('frente', x0, x1, yb, h0, z0, 'concreto', BLANCO);
    pano('fondo', x0, x1, yb, h1, z1, 'concreto', BLANCO);
    for (const x of [x0, x1])
      cuad([x, yb, z0], [x, yb, z1], [x, h1, z1], [x, h0, z0], 'concreto', BLANCO);
  };
  // underside falls from 13.75 (z=0.75) to 12.8 (z=10.0)
  const bajo = z => 13.75 - (z - 0.75) * 0.95 / 9.25;
  atico(3.05, 16.4, 1.35, 9.5, 12.4, bajo(1.35), bajo(9.5));
  cobertizo(2.55, 16.95, 0.75, 13.75, 10.0, 12.8, 0.5);
  rejilla(3.6, 15.9, 12.5, 13.55, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.35, {vidrio: 0x4a5256, marco: 0x8b9295, nx: 2});
  }, {margenX: 0.15, margenY: 0});

  // ---------- REAR VOLUMES ----------
  // narrow link leaving a light court on the right
  caja(5.2, 13.4, 0, 11.6, 9.5, 14.0, 'concreto', BLANCO);
  techo(5.2, 13.4, 9.5, 14.0, 11.61, 'concreto', 0x85857f);
  // rear block with its own green roof
  caja(5.2, 15.9, 0, 12.2, 14.0, 20.8, 'concreto', BLANCO);
  const bajo2 = z => 13.35 - (z - 13.6) * 0.9 / 7.1;
  atico(5.2, 15.9, 14.0, 20.7, 12.2, bajo2(14.0), bajo2(20.7));
  cobertizo(4.85, 16.3, 13.6, 13.35, 20.7, 12.45, 0.45);
  // rearmost block
  caja(3.4, 15.9, 0, 12.0, 20.8, 32.2, 'concreto', BLANCO);
  techo(3.4, 15.9, 20.8, 32.2, 12.01, 'concreto', 0x85857f);
  caja(3.4, 15.9, 12.0, 12.4, 32.0, 32.2, 'concreto', BLANCO);
  caja(3.4, 3.6, 12.0, 12.4, 20.8, 32.0, 'concreto', BLANCO);
  caja(15.7, 15.9, 12.0, 12.4, 20.8, 32.0, 'concreto', BLANCO);
  caja(8.2, 10.6, 12.0, 13.6, 24.0, 27.0, 'concreto', 0xc9c9c5);

  // ---------- SIDE, COURT AND BACK WINDOWS ----------
  const oV = {vidrio: 0x4d5558, marco: 0x6d7477, grosor: 0.06};
  for (let f = 0; f < 3; f++) {
    const y0 = 5.0 + f * 2.6, y1 = y0 + 1.05;
    // small side windows with ledges near the back of the front block
    ventana('der', 7.2, 8.9, y0, y1, 16.4, oV);
    caja(16.38, 16.6, y0 - 0.12, y0, 7.1, 9.0, 'concreto', REMATE);
    caja(16.38, 16.6, y1, y1 + 0.1, 7.1, 9.0, 'concreto', REMATE);
    ventana('izq', 7.2, 8.9, y0, y1, 3.05, oV);
    caja(2.85, 3.07, y0 - 0.12, y0, 7.1, 9.0, 'concreto', REMATE);
    // front-facing windows of the rear block, seen across the court
    ventana('frente', 14.1, 15.2, y0, y0 + 0.75, 14.0, oV);
    caja(14.0, 15.3, y0 + 0.75, y0 + 0.87, 13.8, 14.02, 'concreto', REMATE);
    caja(14.0, 15.3, y0 - 0.1, y0, 13.85, 14.02, 'concreto', REMATE);
    ventana('der', 10.6, 12.8, y0, y1, 13.4, oV);
    ventana('izq', 10.6, 12.8, y0, y1, 5.2, oV);
    ventana('izq', 16.4, 18.4, y0, y1, 5.2, oV);
  }
  ventana('frente', 13.9, 15.6, 12.2, 13.15, 14.0, {vidrio: 0x9aa3a4, marco: 0x6d7477, nx: 3});
  for (let f = 0; f < 4; f++) {
    const y0 = 1.5 + f * 2.75, y1 = y0 + 1.35;
    rejilla(3.7, 15.6, y0, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 32.2, {vidrio: 0x5d686b, marco: 0xb4b9ba, nx: 2});
    }, {margenX: 0.35, margenY: 0});
    caja(3.7, 15.6, y0 - 0.12, y0, 32.15, 32.32, 'concreto', ALFEIZAR);
    for (const z of [17.0, 23.0, 28.0]) ventana('der', z, z + 1.8, y0, y1, 15.9, oV);
    for (const z of [23.0, 28.0]) ventana('izq', z, z + 1.8, y0, y1, 3.4, oV);
  }

  // downpipes on the right-hand side
  caja(16.38, 16.47, 4.7, 13.4, 1.6, 1.69, 'metal', 0xc4c6c5);
  caja(19.4, 19.48, 0, 4.6, 0.77, 0.86, 'metal', 0x8e9698);
}
