export const medidas = { ancho: 7.4, fondo: 35.1, alto: 6.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d2cc, SUCIO = 0xb5b2a9, GRIS = 0x7d888b, NEGRO = 0x1d1e20;
  const VID = 0x2b3236, AZUL = 0x234a80, AZUL2 = 0x2f78ad, TINTA = 0xf0f3f5;
  const OXIDO = 0x75655d, LAMINA = 0x92979a;

  // Oblique lot sides
  const xl = z => 0.02 + 0.0234 * z;
  const xr = z => z <= 20.2 ? 7.38 - 0.0743 * z : 5.88 + 0.0275 * (z - 20.2);

  // Prism with a trapezoidal plan
  function prisma(a0, b0, z0, a1, b1, z1, y0, y1, mat, col, tapa) {
    cuad([a0,y0,z0],[b0,y0,z0],[b0,y1,z0],[a0,y1,z0], mat, col);
    cuad([b1,y0,z1],[a1,y0,z1],[a1,y1,z1],[b1,y1,z1], mat, col);
    cuad([a1,y0,z1],[a0,y0,z0],[a0,y1,z0],[a1,y1,z1], mat, col);
    cuad([b0,y0,z0],[b1,y0,z1],[b1,y1,z1],[b0,y1,z0], mat, col);
    if (tapa) cuad([a0,y1,z0],[b0,y1,z0],[b1,y1,z1],[a1,y1,z1], mat, col);
  }

  const ZF = 10, YS = 3.6, YT = 6.5;

  // ---------- Front block: upper storey, slightly oversailing ----------
  prisma(xl(0), xr(0), 0, xl(ZF), xr(ZF), ZF, YS, YT, 'liso', BLANCO, false);
  cuad([xl(0),YS,0],[xr(0),YS,0],[xr(ZF),YS,ZF],[xl(ZF),YS,ZF], 'concreto', 0xa09d95);
  cuad([xl(0),6.42,0.1],[xr(0.1),6.42,0.1],[xr(ZF),6.3,ZF],[xl(ZF),6.3,ZF], 'metal', 0x8b9190);
  // Grey-blue flashing band and side copings
  caja(0.02, 7.36, 6.48, 6.82, -0.07, 0.18, 'metal', GRIS);
  cuad([xl(0.1),6.48,0.1],[xl(ZF),6.48,ZF],[xl(ZF),6.66,ZF],[xl(0.1),6.8,0.1], 'metal', GRIS);
  cuad([xr(0.2),6.48,0.2],[xr(ZF),6.48,ZF],[xr(ZF),6.66,ZF],[xr(0.2),6.8,0.2], 'metal', GRIS);
  caja(0.03, 7.36, 3.55, 3.68, -0.02, 0.2, 'concreto', SUCIO);

  // ---------- Ground floor masses ----------
  prisma(0.03, 0.45, 0.25, xl(ZF), 0.45, ZF, 0, YS, 'liso', BLANCO, false);
  prisma(3.65, xr(0.5), 0.5, 3.65, xr(ZF), ZF, 0, YS, 'liso', 0xaaa69d, false);
  // Front piers
  caja(3.65, 4.0, 0, YS, 0.22, 0.6, 'liso', BLANCO);
  caja(5.95, 6.2, 0, YS, 0.22, 0.6, 'liso', BLANCO);
  caja(6.95, 7.34, 0, YS, 0.22, 0.6, 'liso', BLANCO);
  // Worn plinths
  caja(0.05, 0.46, 0, 0.3, 0.22, 0.4, 'concreto', 0x8b939a);
  caja(3.64, 4.01, 0, 0.25, 0.2, 0.4, 'concreto', 0x9b978e);

  // ---------- Vehicle passage ----------
  techo(0.45, 3.65, 0.3, ZF, 0.03, 'concreto', 0x77736c);
  pano('frente', 0.45, 3.65, 0, YS, 9.9, 'liso', 0x3a3835);
  pano('frente', 0.6, 2.2, 2.55, 3.45, 9.86, 'vidrio', 0xcbd3d2);
  for (let i = 0; i <= 4; i++) caja(0.6 + i*0.4, 0.64 + i*0.4, 2.55, 3.45, 9.8, 9.88, 'metal', 0x4b4a46);
  pano('frente', 1.6, 2.4, 0.03, 2.3, 9.86, 'metal', 0x77736b);
  pano('frente', 2.6, 3.5, 0.03, 3.3, 9.86, 'liso', 0xa5a198);
  // Passage beams
  caja(0.45, 3.65, 3.38, 3.6, 0.3, 0.5, 'concreto', 0x8c8981);
  caja(0.45, 3.65, 3.4, 3.6, 4.6, 4.8, 'concreto', 0x77746d);
  // Dark window and stains on the right-hand passage wall
  ventana('izq', 6.0, 7.0, 1.3, 2.2, 3.65, {vidrio: VID, marco: 0x3b3835});
  pano('izq', 2.6, 9.8, 0.03, 0.75, 3.635, 'concreto', 0x88847b);
  // Open metal gate leaf, folded against the wall
  caja(3.53, 3.63, 0.05, 2.25, 0.35, 2.3, 'metal', OXIDO);
  for (let i = 0; i < 9; i++) {
    const z = 0.4 + i * 0.225;
    caja(3.5, 3.54, 0.08, 2.22, z, z + 0.04, 'metal', 0x5f514b);
  }
  caja(3.57, 3.63, 2.25, 3.4, 0.35, 2.3, 'metal', 0x353230);
  for (let i = 0; i < 6; i++) {
    const z = 0.38 + i * 0.31;
    cuad([3.55,2.25,z],[3.55,2.25,z+0.04],[3.55,3.4,z+0.34],[3.55,3.4,z+0.3], 'metal', 0x7b6d64);
    cuad([3.54,3.4,z],[3.54,3.4,z+0.04],[3.54,2.25,z+0.34],[3.54,2.25,z+0.3], 'metal', 0x7b6d64);
  }
  caja(3.5, 3.63, 2.2, 2.3, 0.35, 2.3, 'metal', OXIDO);

  // Electricity meter cabinet on the left pier
  caja(0.06, 0.42, 0.95, 2.3, 0.12, 0.27, 'metal', 0xb3b5aa);
  for (let j = 0; j < 3; j++) {
    pano('frente', 0.13, 0.35, 1.08 + j*0.41, 1.36 + j*0.41, 0.11, 'liso', 0x858980);
    pano('frente', 0.18, 0.28, 1.2 + j*0.41, 1.3 + j*0.41, 0.1, 'liso', 0x33383a);
  }

  // ---------- Upper windows ----------
  const om = {vidrio: VID, marco: NEGRO, grosor: 0.06};
  ventana('frente', 0.86, 1.28, 4.8, 6.1, 0, om);
  ventana('frente', 1.28, 2.92, 4.8, 6.1, 0, {vidrio: 0x4a5254, marco: NEGRO, grosor: 0.06});
  ventana('frente', 2.92, 3.39, 4.8, 6.1, 0, om);
  ventana('frente', 4.36, 4.82, 4.8, 6.05, 0, om);
  ventana('frente', 4.82, 6.28, 4.8, 6.05, 0, om);
  caja(0.82, 3.43, 4.74, 4.8, -0.08, 0.02, 'concreto', SUCIO);
  caja(4.32, 6.32, 4.74, 4.8, -0.08, 0.02, 'concreto', SUCIO);

  // ---------- Radiadores Colmenares banner ----------
  caja(0.06, 3.82, 3.7, 4.73, -0.06, 0.01, 'liso', AZUL);
  const f1 = {fondo: AZUL, tinta: TINTA};
  aviso('frente', 0.62, 3.2, 4.45, 4.7, -0.07, 'TORNO SOLDADURAS ESPECIALES', f1);
  aviso('frente', 0.62, 3.2, 4.3, 4.44, -0.07, 'Estructura metálica, diseño y fabricación tel 310 860 07 62', f1);
  aviso('frente', 0.62, 3.2, 3.95, 4.24, -0.07, 'RADIADORES COLMENARES', f1);
  aviso('frente', 0.62, 3.2, 3.77, 3.94, -0.07, 'Reparación, venta, mantenimiento tel 320 421 55 46', f1);
  aviso('frente', 0.12, 0.55, 4.45, 4.62, -0.07, 'LUBRITEK', {fondo: NEGRO, tinta: 0xd8c48a});
  aviso('frente', 0.12, 0.58, 4.02, 4.2, -0.07, 'HYUNDAI', f1);
  aviso('frente', 0.12, 0.58, 3.8, 3.96, -0.07, 'CHEVROLET', f1);
  aviso('frente', 3.3, 3.76, 4.42, 4.6, -0.07, 'TOTTO', f1);
  aviso('frente', 3.3, 3.76, 4.05, 4.23, -0.07, 'mazda', f1);
  pano('frente', 3.4, 3.68, 3.77, 3.98, -0.07, 'liso', 0xd9dfe6);

  // ---------- Locksmith banner ----------
  caja(4.28, 6.3, 3.74, 4.7, -0.06, 0.01, 'liso', AZUL2);
  const f2 = {fondo: AZUL2, tinta: TINTA};
  aviso('frente', 4.85, 6.24, 4.4, 4.67, -0.07, 'Cerrajería', {fondo: AZUL2, tinta: 0xf0c9bd});
  aviso('frente', 4.32, 5.45, 4.24, 4.37, -0.07, 'Apertura y Cerrajería Automotriz', f2);
  aviso('frente', 4.32, 5.45, 4.1, 4.23, -0.07, 'Residencial - Comercial - Puertas', f2);
  aviso('frente', 4.32, 5.45, 3.96, 4.09, -0.07, 'Duplicamos toda clase de llaves', f2);
  aviso('frente', 5.5, 6.25, 4.12, 4.28, -0.07, 'SERVICIO A', f2);
  aviso('frente', 5.5, 6.25, 3.94, 4.11, -0.07, 'DOMICILIO', f2);
  pano('frente', 4.38, 4.75, 4.42, 4.64, -0.07, 'liso', 0xb9d3e4);
  pano('frente', 4.28, 6.3, 3.75, 3.87, -0.07, 'liso', 0xd8dfe2);

  // ---------- Vertical arrow sign at the right end ----------
  caja(6.4, 7.34, 3.66, 6.75, -0.1, 0.02, 'liso', 0xc8cdcc);
  pano('frente', 6.44, 7.28, 4.35, 6.71, -0.115, 'liso', AZUL);
  cuad([6.44,4.35,-0.115],[7.28,4.35,-0.115],[6.88,3.76,-0.115],[6.84,3.76,-0.115], 'liso', AZUL);
  const letras = 'CERRAJERIA';
  for (let i = 0; i < letras.length; i++) {
    const y = 6.66 - i * 0.125;
    aviso('frente', 6.74, 6.98, y - 0.12, y, -0.125, letras[i], f1);
  }
  aviso('frente', 6.47, 7.25, 5.14, 5.34, -0.125, 'SERVICIO', f1);
  aviso('frente', 6.47, 7.25, 4.88, 5.09, -0.125, '321 220 9283', f1);
  aviso('frente', 6.47, 7.25, 4.65, 4.86, -0.125, '311 501 8181', f1);
  aviso('frente', 6.55, 7.17, 4.37, 4.58, -0.125, '2 PISO', f1);

  // ---------- Envia shop ----------
  ventana('frente', 4.0, 5.95, 3.24, 3.56, 0.48, {vidrio: 0x23272a, marco: NEGRO, nx: 5});
  caja(3.75, 6.15, 2.66, 3.24, 0.08, 0.5, 'liso', 0xc3202f);
  aviso('frente', 4.72, 6.05, 2.83, 3.18, 0.065, 'envia', {fondo: 0xc3202f, tinta: 0xffffff});
  aviso('frente', 4.95, 6.05, 2.7, 2.82, 0.065, 'pasión por lo que hacemos', {fondo: 0xc3202f, tinta: 0xffffff});
  // "e" logo with its swoosh
  const W = 0xffffff, L = 0.06;
  pano('frente', 4.1, 4.42, 3.08, 3.14, L, 'liso', W);
  pano('frente', 4.04, 4.12, 2.8, 3.1, L, 'liso', W);
  pano('frente', 4.4, 4.47, 2.95, 3.1, L, 'liso', W);
  pano('frente', 4.1, 4.45, 2.92, 2.97, L, 'liso', W);
  pano('frente', 4.1, 4.44, 2.76, 2.82, L, 'liso', W);
  cuad([4.42,2.76,L],[4.46,2.82,L],[4.78,3.06,L],[4.74,2.96,L], 'liso', W);
  // Lintel and roller shutter
  caja(4.0, 5.95, 2.36, 2.7, 0.3, 0.52, 'liso', BLANCO);
  pano('frente', 4.0, 5.95, 0, 2.4, 0.47, 'metal', LAMINA);
  for (let i = 0; i < 17; i++) {
    caja(4.02, 5.93, 0.06 + i*0.137, 0.1 + i*0.137, 0.445, 0.48, 'metal', 0xa9adae);
  }
  // Graffiti strokes
  const G = 0x252629, zg = 0.435;
  function trazo(x0, y0, x1, y1, g, c) {
    const dx = x1 - x0, dy = y1 - y0, d = Math.sqrt(dx*dx + dy*dy);
    const nx = -dy / d * g, ny = dx / d * g;
    cuad([x0-nx,y0-ny,zg],[x1-nx,y1-ny,zg],[x1+nx,y1+ny,zg],[x0+nx,y0+ny,zg], 'liso', c);
  }
  const tr = [
    [4.25,2.1,4.2,1.75],[4.2,1.75,4.42,1.75],[4.48,1.75,4.58,2.1],[4.58,2.1,4.7,1.75],
    [4.85,2.05,4.85,1.75],[4.85,1.75,5.08,1.8],[5.08,1.8,5.05,2.08],[5.05,2.08,4.85,2.05],
    [5.18,1.75,5.2,2.1],[5.2,2.1,5.4,1.75],[5.4,1.75,5.42,2.1],[5.55,2.1,5.5,1.78],
    [5.55,2.1,5.75,2.1],[5.5,1.78,5.75,1.78],
    [4.2,1.5,4.65,1.6],[4.4,1.55,4.35,1.15],[4.6,1.15,4.7,1.5],[4.7,1.5,4.85,1.2],
    [4.85,1.2,5.0,1.5],[5.0,1.5,5.1,1.15],[5.1,1.15,5.3,1.5],[5.2,1.32,5.7,1.45],[4.3,1.25,5.6,1.05]
  ];
  for (const t of tr) trazo(t[0], t[1], t[2], t[3], 0.018, G);
  trazo(4.3, 0.62, 5.55, 0.75, 0.11, 0x79a765);
  trazo(4.7, 0.85, 5.4, 0.92, 0.05, 0x8d9ba8);
  // House number plate
  aviso('frente', 3.7, 3.95, 2.45, 2.6, 0.21, '68-13', {fondo: 0x3b4a48, tinta: 0xe8e8e0});

  // ---------- Stair door to the second floor ----------
  pano('frente', 6.2, 6.95, 0, 2.4, 0.47, 'metal', 0x3a2c2a);
  caja(6.25, 6.56, 0.1, 2.3, 0.43, 0.48, 'metal', 0x4a3835);
  caja(6.6, 6.9, 0.1, 2.3, 0.43, 0.48, 'metal', 0x4a3835);
  caja(6.2, 6.95, 2.4, 2.5, 0.38, 0.5, 'metal', 0x5a4b47);
  ventana('frente', 6.2, 6.95, 2.5, 3.5, 0.48, {vidrio: 0x292729, marco: 0x4c3a38, nx: 3, ny: 3});
  // Hanging yellow key sign
  const KY = 0xd2a630;
  caja(6.67, 6.71, 2.95, 3.6, 0.12, 0.16, 'metal', 0x4a4a48);
  caja(6.56, 6.82, 2.76, 2.98, 0.11, 0.17, 'liso', KY);
  caja(6.65, 6.73, 2.35, 2.78, 0.11, 0.17, 'liso', KY);
  caja(6.71, 6.81, 2.38, 2.45, 0.11, 0.17, 'liso', KY);
  caja(6.71, 6.79, 2.51, 2.57, 0.11, 0.17, 'liso', KY);

  // ---------- Rear of the front block ----------
  ventana('fondo', 1.1, 2.6, 5.0, 6.05, ZF, {vidrio: VID, marco: 0x4a4d4e, nx: 3});
  ventana('fondo', 4.1, 5.6, 5.0, 6.05, ZF, {vidrio: VID, marco: 0x4a4d4e, nx: 3});

  // ---------- Deep single-storey workshop ----------
  const YE = 3.7, YC = 4.65, ZQ = 20.2, ZB = 34.15;
  function nave(z0, z1) {
    const a0 = xl(z0), b0 = xr(z0), a1 = xl(z1), b1 = xr(z1);
    const m0 = (a0 + b0) / 2, m1 = (a1 + b1) / 2;
    prisma(a0, b0, z0, a1, b1, z1, 0, YE, 'ladrillo', 0xa27e69, false);
    cuad([a0,YE,z0],[m0,YC,z0],[m1,YC,z1],[a1,YE,z1], 'metal', 0x8d908d);
    cuad([m0,YC,z0],[b0,YE,z0],[b1,YE,z1],[m1,YC,z1], 'metal', 0x858985);
    // Translucent roof strips
    const n = Math.floor((z1 - z0) / 3.3);
    for (let i = 0; i < n; i++) {
      const za = z0 + 1.1 + i * 3.3, zb = za + 0.9;
      const p = (z, t, lado) => {
        const m = (xl(z) + xr(z)) / 2, e = lado ? xr(z) : xl(z);
        return [m + (e - m) * t, YC + (YE - YC) * t + 0.03, z];
      };
      for (let l = 0; l < 2; l++)
        cuad(p(za,0.15,l), p(za,0.85,l), p(zb,0.85,l), p(zb,0.15,l), 'vidrio', 0xc3cecb);
    }
  }
  nave(ZF, ZQ);
  nave(ZQ, ZB);
  // Rear gable
  const a = xl(ZB), b = xr(ZB), m = (a + b) / 2;
  cuad([m,YC,ZB],[a,YE,ZB],[m,YE,ZB],[b,YE,ZB], 'ladrillo', 0xa27e69);
  // Small rear projection following the lot outline
  caja(2.85, 6.2, 0, 3.3, 34.1, 34.65, 'ladrillo', 0x9c7a66);
  techo(2.85, 6.2, 34.16, 34.65, 3.32, 'concreto', 0x8c8a84);
  ventana('fondo', 3.3, 4.3, 1.5, 2.6, 34.65, {vidrio: VID, marco: 0x4a4d4e, nx: 2});
  pano('fondo', 4.8, 5.7, 0, 2.2, 34.67, 'metal', 0x5c6163);
}
