export const medidas = { ancho: 10, fondo: 11.7, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa3a19b, CON2 = 0x8f8e89, BLANCO = 0xe3e6e6, NEGRO = 0x1d1e21;
  const VID = 0x65747d, VOSC = 0x3c474e, ROSA = 0xe3b3bf;
  const zf = 0.2, zb = 11.6;

  // ---------- main volumes ----------
  caja(0, 10, 0, 2.75, 0.7, zb, 'concreto', CON2);
  caja(0, 10, 2.75, 11.1, zf, zb, 'concreto', CON);
  // painted block side walls
  pano('izq', 0.7, zb, 0, 2.75, -0.0 + 0, 'ladrillo', 0xa5a29b);

  // facade frame: horizontal bands
  const bandas = [[2.75, 3.65], [5.5, 6.4], [8.4, 9.1], [11.1, 12]];
  for (const b of bandas) caja(0, 10, b[0], b[1], 0, zf, 'concreto', CON);
  // facade columns, storey by storey
  const pisos = [[3.65, 5.5], [6.4, 8.4], [9.1, 11.1]];
  for (const q of pisos) {
    caja(0, 0.2, q[0], q[1], 0.02, zf, 'concreto', CON);
    caja(5.0, 5.3, q[0], q[1], 0.02, zf, 'concreto', CON);
    caja(9.6, 10, q[0], q[1], 0.02, zf, 'concreto', CON);
  }

  // ---------- roof ----------
  caja(0, 0.18, 11.1, 11.95, zf, zb, 'concreto', CON);
  caja(9.82, 10, 11.1, 11.95, zf, zb, 'concreto', CON);
  caja(0.18, 9.82, 11.1, 11.95, zb - 0.18, zb, 'concreto', CON);
  techo(0.18, 9.82, zf, zb - 0.18, 11.12, 'concreto', 0x7d7c78);
  caja(6.6, 8.4, 11.1, 11.5, 7.2, 9.0, 'concreto', CON2);
  techo(6.7, 8.3, 7.3, 8.9, 11.52, 'vidrio', VID);

  // ---------- helpers ----------
  const v = (a0, a1, y0, y1, c) =>
    ventana('frente', a0, a1, y0, y1, zf, { vidrio: c || VID, marco: BLANCO, grosor: 0.05, saliente: 0.07 });
  const montante = (x, y0, y1) => caja(x - 0.05, x + 0.05, y0, y1, 0.06, zf, 'metal', BLANCO);
  const baranditas = (a0, a1, ys) => {
    for (const y of ys) caja(a0, a1, y, y + 0.05, 0.05, 0.1, 'metal', BLANCO);
  };
  // top-hung window, opened outwards
  const abierta = (a0, a1, y0, y1, sale) => {
    const zt = 0.12, zo = zt - sale, g = 0.05;
    const P = (x, t, d) => [x, y1 + (y0 - y1) * t, zt + (zo - zt) * t - d];
    const tira = (xa, xb, ta, tb) =>
      cuad(P(xa, ta, 0.012), P(xb, ta, 0.012), P(xb, tb, 0.012), P(xa, tb, 0.012), 'metal', BLANCO);
    pano('frente', a0, a1, y0, y1, 0.125, 'vidrio', 0x252c31);
    cuad(P(a0, 0, 0), P(a1, 0, 0), P(a1, 1, 0), P(a0, 1, 0), 'vidrio', 0x93a1a8);
    tira(a0, a1, 0, 0.12);
    tira(a0, a1, 0.88, 1);
    tira(a0, a0 + g, 0, 1);
    tira(a1 - g, a1, 0, 1);
    caja(a0, a1, y1 - 0.02, y1 + 0.03, 0.1, zf, 'metal', BLANCO);
  };

  // ---------- second floor ----------
  {
    const y0 = 3.65, y1 = 5.5, t = 4.5;
    v(0.2, 1.45, t, y1); v(1.45, 2.55, t, y1);
    v(0.2, 2.55, y0, t);
    montante(2.55, y0, y1);
    v(2.55, 3.95, t, y1); v(2.55, 3.95, y0, t);
    v(3.95, 5.0, y0, y1);
    abierta(2.63, 3.9, 4.52, 4.92, 0.4);
    v(5.3, 7.5, t, y1, VOSC); v(5.3, 7.5, y0, t, VOSC);
    montante(7.5, y0, y1);
    abierta(5.38, 7.42, 4.52, 4.92, 0.42);
    v(7.5, 8.6, 4.85, y1); v(7.5, 8.6, y0, 4.85);
    v(8.6, 9.6, y0, y1);
    abierta(7.58, 8.55, 4.9, 5.42, 0.4);
  }

  // ---------- third floor ----------
  {
    const y0 = 6.4, y1 = 8.4, t = 7.55;
    v(0.2, 2.45, t, y1);
    v(0.2, 1.15, y0, t); v(1.15, 2.45, y0, t);
    montante(2.45, y0, y1);
    v(2.45, 3.45, t, y1); v(2.45, 3.45, y0, t);
    v(3.45, 5.0, y0, y1);
    v(5.3, 7.35, t, y1, VOSC); v(5.3, 7.35, y0, t, VOSC);
    montante(7.35, y0, y1);
    v(7.35, 8.5, t, y1, VOSC); v(7.35, 8.5, y0, t, VOSC);
    v(8.5, 9.6, t, y1, VOSC); v(8.5, 9.6, y0, t, VOSC);
    abierta(7.43, 8.75, 7.58, 7.95, 0.38);
    baranditas(0.2, 5.0, [6.72, 7.05]);
    baranditas(5.3, 9.6, [6.72, 7.05]);
    for (const x of [1.3, 3.7, 6.3, 8.45]) caja(x - 0.025, x + 0.025, y0, 7.05, 0.05, 0.1, 'metal', BLANCO);
    aviso('frente', 0.26, 2.39, 7.6, 8.35, 0.11, 'yami', { fondo: 0x2947b5, tinta: 0xffffff });
  }

  // ---------- fourth floor ----------
  {
    const y0 = 9.1, y1 = 11.1, t = 10.2;
    v(0.2, 2.5, t, y1); v(0.2, 2.5, y0, t);
    montante(2.5, y0, y1);
    v(2.5, 3.85, t, y1); v(3.85, 5.0, t, y1);
    v(2.5, 5.0, y0, t);
    v(5.3, 6.2, y0, y1);
    v(6.2, 7.5, t, y1); v(6.2, 7.5, y0, t);
    montante(7.5, y0, y1);
    v(7.5, 9.6, t, y1); v(7.5, 9.6, y0, t);
    abierta(6.27, 7.43, 9.82, 10.25, 0.35);
    baranditas(0.2, 5.0, [9.4, 9.75]);
    baranditas(5.3, 9.6, [9.4, 9.75]);
    for (const x of [1.35, 3.75, 6.3, 8.55]) caja(x - 0.025, x + 0.025, y0, 9.75, 0.05, 0.1, 'metal', BLANCO);
    aviso('frente', 0.5, 2.15, 10.5, 10.85, 0.12, 'CIRCULAR', { fondo: 0x7d898f, tinta: 0x30373c });
  }

  // ---------- upper signs ----------
  caja(4.95, 9.8, 11.25, 11.97, -0.1, 0, 'liso', 0x87958f);
  aviso('frente', 5.15, 9.6, 11.3, 11.92, -0.11, 'Blissful Beauty', { fondo: 0x87958f, tinta: 0xf0eee4 });

  caja(0, 5.12, 5.47, 6.42, -0.16, 0, 'liso', 0x292b2f);
  aviso('frente', 0.5, 3.75, 5.65, 6.25, -0.17, 'BARTOLO UOMO', { fondo: 0x292b2f, tinta: 0xdedbd4 });
  // crossed hammers logo
  const trazo = (xa, ya, xb, yb, g, z, c) => {
    const dx = xb - xa, dy = yb - ya, L = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / L * g / 2, ny = dx / L * g / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', c);
  };
  trazo(3.95, 5.77, 4.4, 6.12, 0.04, -0.17, 0xdedbd4);
  trazo(4.5, 5.77, 4.05, 6.12, 0.04, -0.17, 0xdedbd4);
  trazo(4.3, 6.18, 4.5, 6.0, 0.07, -0.17, 0xdedbd4);
  trazo(4.15, 6.18, 3.95, 6.0, 0.07, -0.17, 0xdedbd4);

  caja(5.18, 9.65, 5.5, 6.36, -0.1, 0, 'liso', NEGRO);
  aviso('frente', 5.3, 7.4, 5.65, 6.28, -0.11, 'KAPAVARI', { fondo: NEGRO, tinta: 0xc9a65a });
  aviso('frente', 7.6, 9.55, 5.7, 5.98, -0.11, 'PELUQUERÍA Y ESTÉTICA', { fondo: NEGRO, tinta: 0xe6e6e6 });

  // ---------- ground floor signs ----------
  caja(0, 5.35, 2.65, 3.55, -0.22, 0, 'liso', ROSA);
  caja(0, 5.35, 2.61, 2.65, -0.23, 0, 'metal', 0xc9b48e);
  caja(0, 5.35, 3.55, 3.59, -0.23, 0, 'metal', 0xc9b48e);
  aviso('frente', 1.1, 4.1, 2.93, 3.28, -0.23, 'BEAUTY STUDIO', { fondo: ROSA, tinta: 0x33272c });
  aviso('frente', 1.1, 4.1, 2.72, 2.91, -0.23, 'NAILS+LASHES+MORE', { fondo: ROSA, tinta: 0xa8476c });
  const CORONA = 0xc94f86;
  cuad([2.4, 3.29, -0.23], [2.8, 3.29, -0.23], [2.8, 3.35, -0.23], [2.4, 3.35, -0.23], 'liso', CORONA);
  for (const c of [[2.4, 2.53, 2.36], [2.53, 2.67, 2.6], [2.67, 2.8, 2.84]])
    cuad([c[0], 3.35, -0.23], [c[1], 3.35, -0.23], [c[2] + 0.02, 3.51, -0.23], [c[2] - 0.02, 3.51, -0.23], 'liso', CORONA);

  caja(5.6, 8.35, 2.6, 3.5, -0.2, 0, 'liso', NEGRO);
  aviso('frente', 5.8, 8.2, 2.68, 2.9, -0.21, 'HANDMADE', { fondo: NEGRO, tinta: 0x57545a });

  // ---------- ground floor structure ----------
  caja(0, 0.3, 0, 2.75, 0, 0.7, 'concreto', CON);
  caja(4.55, 5.35, 0, 2.75, 0, 0.7, 'concreto', CON);
  caja(8.35, 10, 0, 2.75, 0, 0.7, 'concreto', CON);
  caja(9.12, 9.15, 0, 2.75, -0.012, 0, 'liso', 0x6d6c69);
  caja(0.3, 4.55, 0, 0.08, 0.05, 0.7, 'concreto', 0xb5b2aa);
  caja(5.35, 8.35, 0, 0.08, 0.05, 0.7, 'concreto', 0x55544f);

  // Beauty Studio: roller shutter box, open entrance, shop window
  caja(0.3, 4.55, 2.45, 2.75, 0.3, 0.7, 'metal', 0x9b9c9a);
  for (let i = 0; i < 3; i++) caja(0.3, 4.55, 2.49 + i * 0.08, 2.52 + i * 0.08, 0.28, 0.3, 'metal', 0x757674);
  ventana('frente', 0.3, 1.35, 0.08, 2.45, 0.7, { vidrio: 0x25282b, marco: 0x55585a, grosor: 0.06 });
  caja(1.35, 1.43, 0.08, 2.45, 0.45, 0.7, 'metal', 0xc8cbcb);
  ventana('frente', 1.43, 4.55, 0.25, 2.45, 0.7, { vidrio: 0x74777d, marco: 0xc8cbcb, grosor: 0.06, nx: 2 });
  caja(1.43, 4.55, 0.08, 0.25, 0.6, 0.7, 'liso', 0xd2cdca);
  caja(0.26, 0.32, 0.08, 2.45, 0.2, 0.3, 'metal', 0x757674);
  caja(4.5, 4.56, 0.08, 2.45, 0.2, 0.3, 'metal', 0x757674);

  // clothing shop: black front
  caja(5.35, 8.35, 2.3, 2.75, 0.3, 0.7, 'liso', NEGRO);
  caja(5.35, 5.5, 0.08, 2.3, 0.3, 0.7, 'liso', NEGRO);
  caja(8.2, 8.35, 0.08, 2.3, 0.3, 0.7, 'liso', NEGRO);
  ventana('frente', 5.5, 6.35, 0.08, 2.3, 0.7, { vidrio: 0x2b3033, marco: 0x17181a, grosor: 0.07 });
  caja(6.35, 6.47, 0.08, 2.3, 0.5, 0.7, 'liso', NEGRO);
  ventana('frente', 6.47, 8.2, 0.2, 2.3, 0.7, { vidrio: 0x565650, marco: 0x17181a, grosor: 0.07, nx: 2 });
  caja(6.47, 8.2, 0.08, 0.2, 0.55, 0.7, 'liso', NEGRO);
  caja(6.13, 6.17, 0.9, 1.4, 0.58, 0.7, 'metal', 0xb8b8b4);

  // small fittings on the concrete piers
  caja(4.85, 5.05, 2.1, 2.22, -0.02, 0, 'liso', 0xe8e8e4);
  caja(8.55, 8.8, 1.35, 1.7, -0.05, 0, 'metal', 0x777875);

  // ---------- back facade (inferred) ----------
  for (const q of [[3.95, 5.35], [6.85, 8.25], [9.5, 10.9]]) {
    for (const a of [[0.8, 2.8], [3.9, 6.1], [7.2, 9.2]])
      ventana('fondo', a[0], a[1], q[0], q[1], zb, { vidrio: VID, marco: BLANCO, nx: 2, saliente: 0.05 });
  }
  ventana('fondo', 0.8, 2.8, 1.1, 2.3, zb, { vidrio: VOSC, marco: BLANCO, nx: 2, saliente: 0.05 });
  ventana('fondo', 7.2, 9.2, 1.1, 2.3, zb, { vidrio: VOSC, marco: BLANCO, nx: 2, saliente: 0.05 });
  caja(4.5, 5.5, 0, 2.2, zb, zb + 0.05, 'metal', 0x5d6062);
  for (const y of [2.95, 5.85, 8.6]) caja(0, 10, y, y + 0.2, zb, zb + 0.04, 'concreto', CON2);
}
