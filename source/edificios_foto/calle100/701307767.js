export const medidas = { ancho: 27.6, fondo: 50.5, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GR = 0xb6b9c2, GR2 = 0xa6a9b2, NE = 0x25262c, MET = 0x2b2c30, MARCO = 0xe8eaec;
  const VID = 0xa3aeb2, VOSC = 0x222a2e, BEI = 0xc9b28c, AZ = 0x2a3a86, TEJ = 0x34343a;
  const Y0 = 4.3, H = 2.75, VH = 1.5;
  const sill = j => Y0 + H * j;

  // window strip made of panes with proportional widths
  const tira = (cara, a0, a1, y0, y1, p, partes, vid) => {
    let s = 0;
    for (const w of partes) s += w;
    let a = a0;
    for (const w of partes) {
      const b = a + (a1 - a0) * w / s;
      ventana(cara, a, b, y0, y1, p, { vidrio: vid || VID, marco: MARCO, grosor: 0.07, saliente: 0.06 });
      a = b;
    }
  };

  // ---------- MAIN TOWER ----------
  caja(4, 16.2, 0, 15.2, 4.3, 5.8, 'liso', GR);
  caja(4, 16.5, 0, 15.2, 5.8, 17.7, 'liso', GR);
  // projecting bands, recessed windows between them
  caja(4, 16.5, 3.6, sill(0), 4, 5.8, 'liso', GR);
  for (let j = 0; j < 4; j++) {
    const top = j < 3 ? sill(j + 1) : 15.2;
    caja(4, 16.5, sill(j) + VH, top, 4, 5.8, 'liso', GR);
    caja(4, 4.2, sill(j), sill(j) + VH, 4, 4.3, 'liso', GR);
    caja(8.3, 10.7, sill(j), sill(j) + VH, 4, 4.3, 'liso', GR);
    tira('frente', 4.2, 8.3, sill(j), sill(j) + VH, 4.3, [2.1, 0.9, 2.2, 0.8]);
    tira('frente', 10.7, 16.2, sill(j), sill(j) + VH, 4.3, [0.7, 2.6, 0.8, 2.7]);
    ventana('der', 4.35, 5.75, sill(j), sill(j) + VH, 16.2, { vidrio: VID, marco: MARCO });
    // right side
    tira('der', 8, 11, sill(j), sill(j) + VH, 16.5, [2, 0.8, 2]);
    ventana('der', 13.5, 15, sill(j) + 0.4, sill(j) + VH, 16.5, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  // cornice
  caja(3.92, 16.58, 15.08, 15.25, 3.92, 8.8, 'liso', 0xc6c9d0);
  caja(16.4, 16.58, 15.08, 15.25, 8.8, 17.7, 'liso', 0xc6c9d0);

  // ---------- MANSARD ----------
  const my0 = 15.2, my1 = 17.2;
  inclinado(4.15, 16.35, my0, 4.15, my1, 5.2, 'liso', TEJ);
  cuad([4.15, my0, 4.15], [5.1, my1, 5.2], [5.1, my1, 17.7], [4.15, my0, 17.7], 'liso', TEJ);
  cuad([16.35, my0, 4.15], [15.4, my1, 5.2], [15.4, my1, 17.7], [16.35, my0, 17.7], 'liso', TEJ);
  caja(5.1, 15.4, 15.1, my1, 5.2, 17.7, 'liso', TEJ);
  techo(5.1, 15.4, 5.2, 17.7, my1 + 0.02, 'concreto', 0x6d6e72);
  for (const c of [6.3, 10.2, 14.1]) {
    caja(c - 0.6, c + 0.6, 15.2, 16.55, 4.4, 5.6, 'liso', GR2);
    caja(c - 0.4, c + 0.4, 16.55, 16.8, 4.4, 5.6, 'liso', TEJ);
    caja(c - 0.7, c + 0.7, 16.5, 16.6, 4.3, 5.6, 'liso', TEJ);
    ventana('frente', c - 0.45, c + 0.45, 15.4, 16.4, 4.4, { vidrio: VID, marco: MARCO, nx: 2 });
  }
  caja(4.35, 5.5, 15.2, 16.55, 6.3, 7.5, 'liso', GR2);
  caja(4.35, 5.5, 16.55, 16.8, 6.5, 7.3, 'liso', GR2);
  ventana('izq', 6.45, 7.35, 15.4, 16.4, 4.35, { vidrio: VID, marco: MARCO, nx: 2 });
  for (const c of [7.2, 10.6, 14]) {
    caja(15, 16.15, 15.2, 16.55, c - 0.6, c + 0.6, 'liso', GR2);
    caja(15, 16.25, 16.5, 16.62, c - 0.7, c + 0.7, 'liso', TEJ);
    ventana('der', c - 0.45, c + 0.45, 15.4, 16.4, 16.15, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- BLACK BANDED BAY (left side) ----------
  caja(3.55, 8, 0, 17.4, 9, 17.7, 'liso', NE);
  caja(3.1, 4.2, 3.5, sill(0), 8.8, 17.7, 'liso', NE);
  for (let j = 0; j < 5; j++) {
    const y = sill(j), t = y + VH;
    caja(3.1, j === 4 ? 8 : 4.2, t, j < 4 ? sill(j + 1) : 17.7, 8.8, 17.7, 'liso', NE);
    if (j < 4) {
      caja(3.1, 3.6, y, t, 13.7, 14.6, 'liso', NE);
      tira('izq', 8.95, 13.7, y, t, 3.55, [1.8, 0.8, 2.4, 0.8]);
      tira('izq', 14.6, 17.6, y, t, 3.55, [0.7, 1.7, 0.7, 1.2]);
    } else {
      tira('izq', 8.95, 17.6, y, t, 3.55, [2, 0.8, 2, 2, 0.8, 2, 1.5]);
    }
    ventana('frente', 3.58, 3.98, y, t, 9, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  }
  techo(3.1, 8, 8.8, 17.7, 17.72, 'concreto', 0x55565b);

  // ---------- RECESS / STAIR CORE ----------
  caja(7, 19.8, 0, 17.2, 17.7, 21.7, 'liso', GR2);
  caja(5.4, 7, 14.6, 17.2, 17.7, 21.7, 'liso', GR);
  cuad([5.4, 14.6, 17.75], [5.4, 14.6, 21.65], [7, 12.9, 21.65], [7, 12.9, 17.75], 'liso', GR2);
  for (let j = 0; j < 4; j++) {
    ventana('izq', 18.9, 20.5, sill(j), sill(j) + 1.2, 7, { vidrio: 0x5d686d, marco: MET, nx: 2 });
  }
  // Carrera 17A entrance
  ventana('izq', 18.3, 21.1, 0.15, 2.7, 7, { vidrio: VOSC, marco: MET, nx: 4 });
  caja(5.4, 7, 3.0, 3.15, 17.8, 21.6, 'metal', MET);
  cuad([5.4, 3.15, 17.8], [5.4, 3.15, 21.6], [7, 3.8, 21.6], [7, 3.8, 17.8], 'metal', MET);
  caja(5.42, 5.52, 0, 3.05, 18.7, 18.8, 'metal', MET);
  caja(5.42, 5.52, 0, 3.05, 21.4, 21.5, 'metal', MET);
  caja(5.6, 7, 0, 0.15, 18.7, 21.6, 'concreto', BEI);

  // ---------- REAR GREY WING ----------
  caja(4.3, 19.8, 0, 17.2, 21.7, 35.2, 'liso', GR);
  caja(4, 4.4, 3.2, sill(0), 21.7, 35.2, 'liso', GR);
  for (let j = 0; j < 5; j++) {
    const y = sill(j), t = y + VH;
    caja(4, 4.4, t, j < 4 ? sill(j + 1) : 17.3, 21.7, 35.2, 'liso', GR);
    caja(4, 4.4, y, t, 21.7, 22.1, 'liso', GR);
    caja(4, 4.4, y, t, 28, 30, 'liso', GR);
    caja(4, 4.4, y, t, 34.8, 35.2, 'liso', GR);
    tira('izq', 22.1, 28, y, t, 4.3, [2, 0.8, 2.2, 0.8, 1.6], 0x8f999d);
    tira('izq', 30, 34.8, y, t, 4.3, [1.8, 0.8, 2, 0.8], 0x8f999d);
    // right and back faces
    for (const z of [19, 23.5, 28, 32]) {
      ventana('der', z, z + 2, y, t, 19.8, { vidrio: VID, marco: MARCO, nx: 2 });
    }
    rejilla(5, 19, y, t, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 35.2, { vidrio: VID, marco: MARCO, nx: 3 });
    }, { margenX: 0.5, margenY: 0 });
  }
  ventana('izq', 22.5, 27.8, 0.9, 2.7, 4.3, { vidrio: VOSC, marco: MET, nx: 4 });
  ventana('izq', 30, 34.6, 0.9, 2.7, 4.3, { vidrio: VOSC, marco: MET, nx: 3 });
  caja(4.05, 4.35, 0, 0.8, 21.75, 35.2, 'concreto', BEI);
  // parapets and roof
  techo(4.4, 19.8, 17.7, 35.2, 17.22, 'concreto', 0x77787c);
  caja(4.3, 19.8, 17.2, 17.5, 35, 35.2, 'liso', GR);
  caja(19.6, 19.8, 17.2, 17.5, 17.7, 35.2, 'liso', GR);
  caja(4, 4.2, 17.2, 17.5, 21.7, 35.2, 'liso', GR);
  caja(9.5, 13.5, 17.2, 18.5, 18.2, 22.2, 'liso', GR2);
  caja(9.4, 13.6, 18.5, 18.6, 18.1, 22.3, 'liso', 0x77787c);
  ventana('izq', 19.5, 20.5, 17.45, 18.3, 9.5, { vidrio: VOSC, marco: MET });

  // ---------- LOW BACK VOLUMES ----------
  caja(12.8, 19.9, 0, 6.4, 35.2, 49.7, 'concreto', GR2);
  caja(19.9, 27.1, 0, 6.4, 41.7, 49.7, 'concreto', GR2);
  techo(12.8, 19.9, 35.2, 49.7, 6.42, 'concreto', 0x77787c);
  techo(19.9, 27.1, 41.7, 49.7, 6.42, 'concreto', 0x77787c);
  for (let j = 0; j < 2; j++) {
    rejilla(13, 27, 1 + j * 2.9, 2.4 + j * 2.9, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 49.7, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.5, margenY: 0 });
    rejilla(36, 49, 1 + j * 2.9, 2.4 + j * 2.9, 4, 1, (a0, a1, b0, b1) => {
      ventana('izq', a0, a1, b0, b1, 12.8, { vidrio: VID, marco: MARCO, nx: 2 });
    }, { margenX: 0.6, margenY: 0 });
  }

  // ---------- GLASS PAVILION ----------
  // plinths
  caja(0.8, 6.7, 0, 0.55, 0.25, 16.85, 'concreto', BEI);
  caja(12.7, 17.2, 0, 0.55, 0.25, 3.55, 'concreto', BEI);
  caja(6.7, 12.7, 0, 0.18, 1.1, 4.3, 'concreto', BEI);
  // bodies
  caja(1, 6.6, 0.5, 3.7, 0.5, 16.8, 'metal', MET);
  caja(12.8, 17, 0.5, 3.7, 0.5, 3.5, 'metal', MET);
  caja(6.6, 12.8, 0.1, 3.7, 1.7, 4.3, 'metal', MET);
  const gl = { vidrio: VOSC, marco: MET, grosor: 0.07 };
  for (let i = 0; i < 2; i++) {
    ventana('frente', 1 + i * 2.8, 3.8 + i * 2.8, 0.55, 3.0, 0.5, { ...gl, nx: 2 });
    ventana('frente', 12.8 + i * 2.1, 14.9 + i * 2.1, 0.55, 3.0, 0.5, { ...gl, nx: 2 });
  }
  for (let i = 0; i < 6; i++) {
    const a = 0.5 + i * 16.3 / 6;
    ventana('izq', a, a + 16.3 / 6, 0.55, 3.0, 1, { ...gl, nx: 2 });
  }
  ventana('der', 0.5, 3.5, 0.55, 3.0, 17, { ...gl, nx: 3 });
  // chamfers beside the entrance
  cuad([6.6, 0.18, 0.5], [7.5, 0.18, 1.7], [7.5, 3.1, 1.7], [6.6, 3.1, 0.5], 'vidrio', VOSC);
  cuad([12.8, 0.18, 0.5], [11.9, 0.18, 1.7], [11.9, 3.1, 1.7], [12.8, 3.1, 0.5], 'vidrio', VOSC);
  cuad([6.6, 3.0, 0.5], [7.5, 3.0, 1.7], [7.7, 3.65, 1.3], [6.8, 3.65, 0], 'metal', MET);
  cuad([12.8, 3.0, 0.5], [11.9, 3.0, 1.7], [11.7, 3.65, 1.3], [12.6, 3.65, 0], 'metal', MET);
  // outward flaring fascia
  cuad([1, 3.0, 0.42], [6.6, 3.0, 0.42], [6.8, 3.65, 0], [0.65, 3.65, 0], 'metal', MET);
  cuad([12.8, 3.0, 0.42], [17, 3.0, 0.42], [17.45, 3.65, 0], [12.6, 3.65, 0], 'metal', MET);
  cuad([0.93, 3.0, 0.42], [0.93, 3.0, 16.8], [0.65, 3.65, 16.8], [0.65, 3.65, 0], 'metal', MET);
  cuad([17.07, 3.0, 0.42], [17.07, 3.0, 3.5], [17.45, 3.65, 3.5], [17.45, 3.65, 0], 'metal', MET);
  // roof slabs
  caja(0.65, 6.8, 3.65, 3.8, 0, 4.1, 'metal', 0x202125);
  caja(0.65, 4.1, 3.65, 3.8, 4.1, 16.8, 'metal', 0x202125);
  caja(12.6, 17.45, 3.65, 3.8, 0, 3.55, 'metal', 0x202125);
  caja(6.8, 12.6, 3.65, 3.8, 1.3, 4.1, 'metal', 0x202125);
  // low pyramidal tent roofs
  const carpa = (x0, x1, z0, z1) => {
    const y = 3.8, t = 4.25, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, e = 0.06;
    const A = [xm - e, t, zm - e], B = [xm + e, t, zm - e], C = [xm + e, t, zm + e], D = [xm - e, t, zm + e];
    cuad([x0, y, z0], [x1, y, z0], B, A, 'metal', 0x3a3b40);
    cuad([x1, y, z0], [x1, y, z1], C, B, 'metal', 0x323338);
    cuad([x1, y, z1], [x0, y, z1], D, C, 'metal', 0x3a3b40);
    cuad([x0, y, z1], [x0, y, z0], A, D, 'metal', 0x323338);
  };
  for (let i = 0; i < 3; i++) carpa(0.65 + i * 2.05, 2.7 + i * 2.05, 0, 3.9);
  for (let i = 0; i < 2; i++) carpa(12.6 + i * 2.42, 15.02 + i * 2.42, 0, 3.5);
  for (let i = 0; i < 5; i++) carpa(0.65, 3.1, 3.95 + i * 2.57, 6.52 + i * 2.57);
  // posts
  for (const x of [1, 3.8, 6.6, 12.8, 14.9, 17]) caja(x - 0.06, x + 0.06, 0.5, 3.65, 0.36, 0.52, 'metal', MET);
  // railings on the plinth
  baranda('frente', 0.85, 6.6, 0.55, 0.3, { alto: 0.95, color: MET, cada: 0.3 });
  baranda('frente', 12.8, 17.15, 0.55, 0.3, { alto: 0.95, color: MET, cada: 0.3 });
  baranda('izq', 0.3, 16.8, 0.55, 0.85, { alto: 0.95, color: MET, cada: 0.35 });
  baranda('der', 0.3, 3.5, 0.55, 17.15, { alto: 0.95, color: MET, cada: 0.3 });

  // ---------- ARCHED ENTRANCE ----------
  ventana('frente', 7.5, 8.1, 0.18, 3.0, 1.7, gl);
  ventana('frente', 11.3, 11.9, 0.18, 3.0, 1.7, gl);
  ventana('frente', 8.1, 11.3, 0.18, 3.0, 1.7, { ...gl, nx: 3 });
  caja(7.95, 8.07, 0, 3.1, 1.1, 1.25, 'metal', MET);
  caja(11.33, 11.45, 0, 3.1, 1.1, 1.25, 'metal', MET);
  caja(7.85, 11.55, 3.0, 3.15, 1.05, 1.75, 'metal', MET);
  const N = 12, cx = 9.7, R = 1.85;
  const arco = i => {
    const a = Math.PI * i / N;
    return [cx - R * Math.cos(a), 3.17 + 1.08 * Math.sin(a)];
  };
  for (let i = 0; i < N; i++) {
    const p = arco(i), q = arco(i + 1);
    cuad([p[0], 3.1, 1.1], [q[0], 3.1, 1.1], [q[0], q[1], 1.1], [p[0], p[1], 1.1], 'metal', 0x3b3c41);
    cuad([p[0], p[1], 1.02], [q[0], q[1], 1.02], [q[0], q[1], 4], [p[0], p[1], 4], 'metal', 0x303136);
  }
  // radial ribs
  for (const s of [-1, 1]) {
    cuad([cx + s * 0.03, 3.15, 1.07], [cx + s * 0.1, 3.15, 1.07], [cx + s * 0.98, 4.05, 1.07], [cx + s * 0.88, 4.08, 1.07], 'metal', 0x1d1e21);
  }
  // door notices and small logos
  for (const c of [9.05, 10.35]) {
    aviso('frente', c - 0.5, c + 0.5, 1.05, 1.45, 1.62, 'ENTRADA POR CARRERA 17A', { fondo: 0x4a5a86, tinta: 0xffffff });
    aviso('frente', c - 0.4, c + 0.4, 1.65, 1.85, 1.62, 'FARANDA', { fondo: VOSC, tinta: 0xd8dce0 });
    cuad([c, 1.92, 1.62], [c + 0.18, 2.1, 1.62], [c, 2.28, 1.62], [c - 0.18, 2.1, 1.62], 'liso', 0xd8dce0);
  }

  // ---------- FACADE SIGNS ----------
  const rombo = (P, r, d0) => {
    // P(a, y, d): a along the wall, d outward distance
    const pts = (k, d) => [P(0, -k, d), P(k, 0, d), P(0, k, d), P(-k, 0, d)];
    const f = pts(r, d0), b = pts(r, 0);
    cuad(f[0], f[1], f[2], f[3], 'liso', AZ);
    for (let i = 0; i < 4; i++) {
      const n = (i + 1) % 4;
      cuad(b[i], b[n], f[n], f[i], 'liso', 0x1e2a66);
      const o = pts(r * 0.87, d0 + 0.02), u = pts(r * 0.82, d0 + 0.02);
      cuad(o[i], o[n], u[n], u[i], 'liso', 0xf0f2f5);
    }
  };
  rombo((a, y, d) => [9.6 + a, 11.95 + y, 4 - d], 1.1, 0.2);
  caja(9.2, 10, 11.55, 12.35, 3.82, 4, 'liso', AZ);
  aviso('frente', 9.25, 9.95, 11.5, 12.4, 3.77, 'F', { fondo: AZ, tinta: 0xf0f2f5 });
  aviso('frente', 6.7, 13.1, 9.2, 9.76, 3.95, 'FARANDA EXPRESS', { fondo: GR, tinta: AZ });
  aviso('frente', 7.6, 12.2, 8.66, 9.14, 3.95, 'HOTEL BELVEDERE', { fondo: GR, tinta: 0x5a689c });

  rombo((a, y, d) => [4 - d, 13.75 + y, 6.4 + a], 0.95, 0.15);
  caja(3.87, 4, 13.4, 14.1, 6.05, 6.75, 'liso', AZ);
  aviso('izq', 6.1, 6.7, 13.35, 14.15, 3.82, 'F', { fondo: AZ, tinta: 0xf0f2f5 });
  aviso('izq', 4.6, 8.2, 12.1, 12.7, 3.95, 'FARANDA', { fondo: GR, tinta: AZ });
  aviso('izq', 4.9, 7.9, 11.65, 12.02, 3.95, 'HOTEL BELVEDERE', { fondo: GR, tinta: 0x7a82a0 });
}
