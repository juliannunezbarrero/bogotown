export const medidas = { ancho: 17.8, fondo: 25.3, alto: 18.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xaaa08a, VIGA = 0xb8af9a, VIGA1 = 0xd0ccbf, CRUDO = 0x8f8471, GRIS = 0x85827b;
  const BLANCO = 0xe2e2dd, NEGRO = 0x23262a, VID = 0x9fb0bf, LINEA = 0xc9c7c0;
  const PIEDRA = [0x6f5b49, 0x7d6651, 0x5e4f43, 0x8a7059, 0x685a4e, 0x77604a, 0x54493f];
  const Y0 = 3.3, H = 2.85, N = 5, TOP = 18.1;
  const PF = 0.12, PI = 0.15;   // upper wall planes (front, left)
  const GF = 0.95, GI = 0.27;   // ground floor wall planes

  // box projecting d metres outward from the front or left wall plane
  const bulto = (cara, a0, a1, y0, y1, p, d, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
  };
  // stone cladding in small tiles of varied browns
  const piedra = (cara, a0, a1, y0, y1, p, filas, s) => {
    const n = Math.max(1, Math.round((a1 - a0) / 0.6));
    rejilla(a0, a1, y0, y1, n, filas, (b0, b1, c0, c1, i, j) => {
      const k = (i * i * 3 + i * 5 + j * 11 + s * 7 + ((i * j) % 5)) % PIEDRA.length;
      pano(cara, b0, b1, c0, c1, p - 0.02, 'liso', PIEDRA[k]);
    }, { margenX: 0, margenY: 0 });
  };
  // dark steel lattice
  const reja = (cara, a0, a1, y0, y1, p, paso, nh) => {
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    for (let i = 0; i <= n; i++) {
      const c = a0 + 0.04 + (a1 - a0 - 0.08) * i / n;
      bulto(cara, c - 0.04, c + 0.04, y0, y1, p, 0.08, 'metal', NEGRO);
    }
    for (let j = 0; j <= nh; j++) {
      const c = y0 + 0.04 + (y1 - y0 - 0.08) * j / nh;
      bulto(cara, a0, a1, c - 0.04, c + 0.04, p, 0.1, 'metal', NEGRO);
    }
  };
  // ribbon window with dark main joints and faint glass joints
  const cinta = (cara, a0, a1, y0, y1, p, nx, sub) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: VID, marco: 0x3a3e42, grosor: 0.04, saliente: 0.05, nx: nx, ny: 1 });
    const w = (a1 - a0) / nx;
    for (let i = 0; i < nx; i++) for (let k = 1; k < sub; k++) {
      const c = a0 + w * (i + k / sub);
      bulto(cara, c - 0.01, c + 0.01, y0 + 0.04, y1 - 0.04, p, 0.045, 'liso', 0x8996a0);
    }
  };

  // ---------- MASSING ----------
  caja(PI, 17.65, Y0, 17.6, PF, 25.15, 'concreto', BEIGE);
  caja(GI, 17.65, 0, Y0, 2.0, 25.15, 'concreto', CRUDO);
  caja(GI, 11.4, 0, Y0, GF, 2.0, 'concreto', CRUDO);
  caja(15.1, 15.7, 0, Y0, GF, 2.0, 'concreto', CRUDO);
  caja(17.3, 17.65, 0, Y0, GF, 2.0, 'concreto', CRUDO);

  // ---------- UPPER FLOORS ----------
  for (let f = 0; f < N; f++) {
    const y = Y0 + H * f, col = f === 0 ? VIGA1 : VIGA;
    caja(0.03, 17.74, y, y + 0.6, 0, 0.5, 'concreto', col);
    caja(0.03, 0.5, y, y + 0.6, 0.5, 25.2, 'concreto', col);

    // main facade
    piedra('frente', 1.9, 15.7, y + 0.6, y + 1.4, PF, 2, f);
    bulto('frente', 1.9, 15.7, y + 1.11, y + 1.145, PF, 0.035, 'liso', LINEA);
    cinta('frente', 1.9, 15.7, y + 1.4, y + H, PF, 3, 4);
    for (const a of [0.75, 16.55]) {
      ventana('frente', a, a + 0.45, y + 0.95, y + 2.7, PF, { vidrio: VID, marco: 0x8c8a82, grosor: 0.04, saliente: 0.04 });
      for (let k = 0; k < 3; k++)
        bulto('frente', a + 0.04, a + 0.41, y + 2.48 + k * 0.06, y + 2.51 + k * 0.06, PF, 0.05, 'metal', 0x77756e);
    }

    // left facade
    piedra('izq', 1.5, 24.8, y + 0.6, y + 1.4, PI, 2, f + 3);
    bulto('izq', 1.5, 24.8, y + 1.11, y + 1.145, PI, 0.035, 'liso', LINEA);
    cinta('izq', 1.5, 4.4, y + 1.4, y + H, PI, 1, 3);
    cinta('izq', 6.0, 24.8, y + 1.4, y + H, PI, 4, 4);
    ventana('izq', 0.6, 1.02, y + 0.95, y + 2.7, PI, { vidrio: VID, marco: 0x8c8a82, grosor: 0.04, saliente: 0.04 });

    // back (inferred)
    for (const a of [1.6, 7.0, 12.4])
      ventana('fondo', a, a + 3.8, y + 1.3, y + 2.6, 25.15, { vidrio: VID, marco: 0x3a3e42, grosor: 0.05, nx: 3 });
  }

  // open sashes, front
  const hoja = (a, f, sale) => {
    const y = Y0 + H * f;
    cuad([a, y + H - 0.04, PF - 0.04], [a + 0.6, y + H - 0.04, PF - 0.04],
         [a + 0.6, y + 1.46, PF - sale], [a, y + 1.46, PF - sale], 'vidrio', 0xd3d9de);
    cuad([a + 0.6, y + H - 0.04, PF - 0.04], [a + 0.6, y + 1.46, PF - sale],
         [a + 0.6, y + 1.46, PF - 0.03], [a + 0.6, y + H - 0.06, PF - 0.03], 'liso', NEGRO);
  };
  hoja(15.06, 0, 0.35);
  hoja(15.06, 1, 0.35);
  hoja(15.06, 2, 0.25);
  hoja(10.5, 3, 0.45);
  hoja(1.95, 2, 0.22);
  // open sashes, left
  for (const [z, f] of [[15.6, 0], [10.8, 3]]) {
    const y = Y0 + H * f;
    cuad([PI - 0.05, y + H - 0.04, z], [PI - 0.05, y + H - 0.04, z + 0.6],
         [0.01, y + 1.46, z + 0.6], [0.01, y + 1.46, z], 'vidrio', 0xe4e8ea);
  }

  // ---------- GROUND FLOOR, FRONT ----------
  piedra('frente', GI, 10.9, 0, 1.5, GF, 4, 2);
  bulto('frente', GI, 10.9, 0.98, 1.02, GF, 0.035, 'liso', LINEA);
  piedra('frente', 15.1, 15.7, 0, 1.5, GF, 4, 5);
  bulto('frente', 15.1, 15.7, 0.98, 1.02, GF, 0.035, 'liso', LINEA);
  for (const [a, b] of [[1.0, 5.3], [6.2, 10.8]]) {
    ventana('frente', a, b, 2.1, 3.1, GF, { vidrio: 0x3d474b, marco: NEGRO, grosor: 0.06, saliente: 0.05 });
    reja('frente', a, b, 2.1, 2.9, GF, 0.3, 3);
    bulto('frente', a, b, 2.88, 3.1, GF, 0.09, 'liso', 0x2e2826);
  }
  bulto('frente', 10.9, 11.4, 0, Y0, GF, 0.08, 'concreto', 0x978b76);

  // main gate: open leaf, dark opening, two latticed leaves
  pano('frente', 11.4, 15.1, 0, Y0, 1.98, 'liso', 0x0e0f10);
  caja(11.4, 15.1, 3.1, Y0, GF, 1.1, 'metal', NEGRO);
  cuad([11.42, 0, 1.0], [12.25, 0, 1.75], [12.25, 3.1, 1.75], [11.42, 3.1, 1.0], 'metal', 0x2b2f33);
  pano('frente', 13.2, 15.1, 0.05, 3.1, 1.06, 'vidrio', 0x35423a);
  reja('frente', 13.2, 14.14, 0.03, 3.1, 1.04, 0.24, 9);
  reja('frente', 14.16, 15.1, 0.03, 3.1, 1.04, 0.24, 9);
  pano('frente', 13.2, 15.1, 0.05, 0.4, 0.93, 'metal', NEGRO);

  // secondary gate on the right
  pano('frente', 15.7, 17.3, 0, Y0, 1.98, 'liso', 0x0e0f10);
  caja(15.7, 17.3, 3.1, Y0, GF, 1.1, 'metal', NEGRO);
  pano('frente', 15.7, 17.3, 0.05, 3.1, 1.06, 'vidrio', 0x35423a);
  reja('frente', 15.7, 17.3, 0.03, 3.1, 1.04, 0.24, 9);

  // ---------- GROUND FLOOR, LEFT ----------
  pano('izq', GF, 25.15, 1.5, Y0, GI - 0.015, 'liso', BLANCO);
  piedra('izq', GF, 2.2, 0, 1.5, GI, 4, 1);
  piedra('izq', 3.5, 21.3, 0, 1.5, GI, 4, 4);
  bulto('izq', 3.5, 21.3, 0.98, 1.02, GI, 0.035, 'liso', LINEA);
  for (const [a, b] of [[2.0, 7.4], [8.0, 13.5], [14.6, 20.2]]) {
    ventana('izq', a, b, 2.1, 3.1, GI, { vidrio: 0x3d474b, marco: NEGRO, grosor: 0.06, saliente: 0.05 });
    reja('izq', a, b, 2.1, 2.95, GI, 0.32, 3);
    bulto('izq', a - 0.05, b + 0.05, 2.02, 2.1, GI, 0.12, 'concreto', 0x9a8e7a);
  }
  // barred side door
  pano('izq', 2.2, 3.5, 0, 2.02, GI - 0.03, 'liso', 0x1a1c1e);
  reja('izq', 2.2, 3.5, 0, 2.02, GI, 0.22, 6);
  // rear side gate
  pano('izq', 21.3, 24.8, 0, 3.1, GI - 0.03, 'liso', 0x1a1c1e);
  reja('izq', 21.3, 24.8, 0, 3.1, GI, 0.3, 7);

  // ---------- RIGHT PARTY WALL AND BACK ----------
  pano('der', PF, 25.15, Y0, 17.6, 17.67, 'concreto', GRIS);
  for (let f = 0; f <= N; f++) {
    const y = Y0 + H * f;
    if (f < N) caja(17.6, 17.7, y, y + 0.3, 0.5, 25.15, 'concreto', 0x918d85);
    if (f < N) caja(0.15, 17.65, y, y + 0.35, 25.1, 25.24, 'concreto', VIGA);
  }
  for (const a of [1.6, 12.4])
    ventana('fondo', a, a + 3.0, 1.6, 2.7, 25.15, { vidrio: 0x5d6970, marco: NEGRO, nx: 3 });
  pano('fondo', 8.2, 9.3, 0, 2.2, 25.17, 'metal', 0x3a3d40);

  // ---------- ROOF ----------
  const yp = Y0 + H * N;
  caja(0.03, 17.74, yp, TOP, 0, 0.3, 'concreto', VIGA);
  caja(0.03, 0.33, yp, TOP, 0.3, 25.2, 'concreto', VIGA);
  caja(17.44, 17.74, yp, TOP, 0.3, 25.2, 'concreto', GRIS);
  caja(0.33, 17.44, yp, TOP, 24.9, 25.2, 'concreto', VIGA);
  techo(0.33, 17.44, 0.3, 24.9, 17.63, 'concreto', 0x8b8983);
  // exposed starter bars on the parapet
  for (const z of [2.6, 4.6, 11.5])
    for (let k = 0; k < 4; k++)
      caja(0.14, 0.17, TOP - 0.05, 18.55 - (k % 2) * 0.1, z + k * 0.16, z + k * 0.16 + 0.03, 'metal', 0x6a5a50);
}
