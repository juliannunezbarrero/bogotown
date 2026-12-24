export const medidas = { ancho: 10.5, fondo: 16, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e7e6, JUNTA = 0xc3c6c7, GRIS = 0x92969a, GRISOSC = 0x6d7276;
  const VERDE = 0x4f9c78, NEGRO = 0x24282b, VID = 0x46565c, PERFIL = 0xd4d8d9;
  const H = 5.6, HV = 3.3;

  // ---------- Front volume ----------
  caja(1, 10.5, 0, 5.2, 0.3, 8, 'liso', BLANCO);
  caja(0, 1, 0, 5.2, 4.1, 8, 'liso', 0xdcdddc);
  // facade skin, leaving the shopfront recessed
  caja(1, 10.5, HV, H, 0, 0.3, 'liso', BLANCO);
  caja(1, 1.15, 0, HV, 0, 0.3, 'liso', BLANCO);
  caja(7.8, 10.5, 0, HV, 0, 0.3, 'liso', BLANCO);
  // parapets and roof
  caja(1, 1.15, 5.2, H, 0.3, 4.25, 'liso', BLANCO);
  caja(0, 1.15, 5.2, H, 4.1, 4.25, 'liso', BLANCO);
  caja(0, 0.15, 5.2, H, 4.25, 8, 'liso', BLANCO);
  caja(10.35, 10.5, 5.2, H, 0.3, 8, 'liso', BLANCO);
  techo(1.15, 10.35, 0.3, 8, 5.22, 'concreto', 0x9a9a96);
  techo(0.15, 1.15, 4.25, 8, 5.22, 'concreto', 0x9a9a96);
  // metal coping
  caja(1, 10.5, H, H + 0.05, -0.03, 0.3, 'metal', 0xc9cccd);

  // horizontal cladding joints
  for (const y of [3.75, 4.2, 4.65, 5.1]) pano('frente', 1, 10.5, y, y + 0.025, -0.006, 'liso', JUNTA);
  for (const y of [0.5, 0.95, 1.4, 1.85, 2.3, 2.75, 3.25]) pano('frente', 7.85, 10.5, y, y + 0.025, -0.006, 'liso', JUNTA);
  pano('frente', 7.86, 7.885, 0, H, -0.008, 'liso', JUNTA);

  // ---------- Grey shutter, left ----------
  caja(1.15, 3.42, 0, HV, 0.1, 0.3, 'metal', GRIS);
  for (let i = 1; i < 11; i++) {
    const y = i * 0.3;
    pano('frente', 1.15, 3.42, y, y + 0.03, 0.09, 'liso', GRISOSC);
  }
  caja(3.42, 3.54, 0, HV, 0.02, 0.3, 'metal', 0xb4b8ba);
  aviso('frente', 2.25, 3.2, 2.35, 2.68, 0.07, 'ABIERTO', { fondo: 0xf0eeee, tinta: 0xc8323a });

  // ---------- Shopfront glazing ----------
  caja(3.54, 7.8, 0, 0.18, 0.08, 0.3, 'liso', 0xd9dbdb);
  // side panes with pale horizontal bars
  for (const [a, b] of [[3.54, 4.85], [6.2, 7.8]]) {
    ventana('frente', a, b, 0.18, 2.62, 0.28, { vidrio: VID, marco: PERFIL, grosor: 0.06, saliente: 0.08 });
    for (let i = 1; i < 5; i++) {
      const y = 0.18 + i * 0.488;
      caja(a + 0.04, b - 0.04, y - 0.03, y + 0.03, 0.18, 0.3, 'metal', PERFIL);
    }
  }
  // double glass door
  ventana('frente', 4.85, 6.2, 0.06, 2.62, 0.27, { vidrio: 0x35454a, marco: 0x4a5054, grosor: 0.07, saliente: 0.1, nx: 2, ny: 1 });
  caja(5.42, 5.45, 0.9, 1.5, 0.1, 0.27, 'metal', 0xc8cccd);
  caja(5.6, 5.63, 0.9, 1.5, 0.1, 0.27, 'metal', 0xc8cccd);
  aviso('frente', 5.0, 6.05, 2.1, 2.5, 0.14, 'TIENDA NATURISTA', { fondo: 0x1f7f78, tinta: 0xf2f6f4 });
  // teal posters on the left pane
  pano('frente', 3.66, 4.0, 0.75, 1.1, 0.16, 'liso', 0x3d9c8d);
  pano('frente', 3.66, 3.95, 1.25, 1.5, 0.16, 'liso', 0x7dbbae);
  // dark strip with lettering
  caja(3.54, 7.8, 2.62, 3.0, 0.12, 0.3, 'liso', NEGRO);
  aviso('frente', 3.7, 5.3, 2.7, 2.92, 0.11, '316 316 8881', { fondo: NEGRO, tinta: 0xc9d3d1 });
  aviso('frente', 5.9, 7.7, 2.7, 2.92, 0.11, 'natures_sunshinecolombia', { fondo: NEGRO, tinta: 0xc9d3d1 });
  // projecting shutter housing
  caja(3.4, 7.88, 3.0, 3.42, -0.25, 0.3, 'metal', 0x9da1a3);
  pano('frente', 3.4, 7.88, 3.0, 3.06, -0.257, 'liso', GRISOSC);
  pano('frente', 3.4, 7.88, 3.36, 3.42, -0.257, 'liso', 0xb9bdbe);
  // small camera / alarm box
  caja(3.2, 3.38, 3.02, 3.24, -0.06, 0.1, 'liso', 0x5b4a40);

  // ---------- Logo and name ----------
  const cx = 3.4, cy = 4.28, r = 0.48;
  const pt = (a, k, z) => [cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k, z];
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    cuad([cx, cy, -0.02], pt(a, 1, -0.02), pt(a + Math.PI / 12, 1, -0.02), pt(a + Math.PI / 6, 1, -0.02), 'liso', VERDE);
  }
  // white veins forming the leaves
  const vena = (x0, y0, x1, y1, w) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w, ny = dx / l * w;
    cuad([cx + x0 - nx, cy + y0 - ny, -0.03], [cx + x1 - nx, cy + y1 - ny, -0.03],
         [cx + x1 + nx, cy + y1 + ny, -0.03], [cx + x0 + nx, cy + y0 + ny, -0.03], 'liso', BLANCO);
  };
  vena(0, -0.47, 0, 0.08, 0.025);
  vena(0, 0.08, -0.2, 0.2, 0.022);
  vena(-0.2, 0.2, -0.42, 0.2, 0.022);
  vena(0, 0.08, 0.2, 0.2, 0.022);
  vena(0.2, 0.2, 0.42, 0.2, 0.022);
  vena(0, -0.3, -0.2, -0.08, 0.02);
  vena(-0.2, -0.08, -0.44, 0, 0.02);
  vena(0, -0.3, 0.2, -0.08, 0.02);
  vena(0.2, -0.08, 0.44, 0, 0.02);
  vena(-0.14, 0.3, 0.14, 0.3, 0.018);
  aviso('frente', 4.02, 5.85, 4.3, 4.78, -0.02, 'NATURES', { fondo: BLANCO, tinta: VERDE });
  aviso('frente', 4.02, 5.85, 3.8, 4.28, -0.02, 'SUNSHINE', { fondo: BLANCO, tinta: VERDE });

  // ---------- Advertising panel, right ----------
  caja(8.42, 10.22, 2.28, 5.02, -0.08, 0, 'metal', 0x2b2c2e);
  pano('frente', 8.47, 10.17, 2.33, 4.97, -0.087, 'liso', 0x4b4a4a);
  aviso('frente', 8.52, 10.12, 4.67, 4.92, -0.094, 'Bienestar para', { fondo: 0x4b4a4a, tinta: 0xf4f4f4 });
  aviso('frente', 8.52, 10.12, 4.38, 4.67, -0.094, 'TODOS LOS DÍAS', { fondo: 0x4b4a4a, tinta: 0xffffff });
  pano('frente', 8.47, 10.17, 2.33, 2.6, -0.092, 'liso', 0x77706a);
  pano('frente', 8.55, 10.1, 2.95, 3.1, -0.095, 'liso', 0xc4482f);
  const gente = [[8.6, 0x7e9cc4, 0x4d6488], [9.13, 0xe4e0dc, 0x7f98b8], [9.64, 0xb8433c, 0xd8d2ca]];
  for (const [x, camisa, pantalon] of gente) {
    pano('frente', x, x + 0.42, 3.15, 3.8, -0.1, 'liso', camisa);
    pano('frente', x + 0.04, x + 0.18, 2.5, 3.15, -0.1, 'liso', pantalon);
    pano('frente', x + 0.24, x + 0.38, 2.5, 3.15, -0.1, 'liso', pantalon);
    pano('frente', x + 0.02, x + 0.4, 2.42, 2.5, -0.1, 'liso', 0xf0efec);
    pano('frente', x + 0.11, x + 0.31, 3.8, 4.08, -0.1, 'liso', 0x9a6a50);
    pano('frente', x + 0.09, x + 0.33, 4.06, 4.2, -0.102, 'liso', 0x2e211c);
  }

  // ---------- Rear hall with curved roof ----------
  const B = 6.2, ZA = 8, ZB = 16, N = 20;
  const arco = x => 8.2 - 0.048 * (x - 4.2) * (x - 4.2);
  caja(0, 10.5, 0, B, ZA, ZB, 'liso', 0xdededb);
  for (let i = 0; i < N; i++) {
    const a = 10.5 * i / N, b = 10.5 * (i + 1) / N;
    const ya = arco(a), yb = arco(b);
    // curved roof
    cuad([a, ya, ZA], [b, yb, ZA], [b, yb, ZB], [a, ya, ZB], 'metal', 0x8c9294);
    // glazed front and solid rear gable
    cuad([a, B, ZA + 0.08], [b, B, ZA + 0.08], [b, yb, ZA + 0.08], [a, ya, ZA + 0.08], 'vidrio', 0x8b9896);
    cuad([a, B, ZB], [b, B, ZB], [b, yb, ZB], [a, ya, ZB], 'liso', 0xd2d2ce);
    // thick upper chord
    cuad([a, ya - 0.17, ZA], [b, yb - 0.17, ZA], [b, yb, ZA], [a, ya, ZA], 'metal', 0x5f6668);
    // posts and diagonals
    if (i > 0) caja(a - 0.025, a + 0.025, B, ya - 0.03, ZA, ZA + 0.08, 'metal', 0xa9adab);
    if (i < N - 1) {
      const sube = i % 2 === 0;
      const p = sube ? B : ya - 0.12, q = sube ? yb - 0.12 : B;
      const s = 0.055;
      const p1 = sube ? p + s : p - s, q1 = sube ? q - s : q + s;
      cuad([a, p, ZA + 0.02], [a, p1, ZA + 0.02], [b, sube ? q : q1, ZA + 0.02], [b, sube ? q1 : q, ZA + 0.02], 'metal', 0xa9adab);
    }
  }
  caja(0, 10.5, B, B + 0.1, ZA - 0.04, ZA + 0.1, 'metal', 0x6d7476);
  // gable ends of the vault
  pano('izq', ZA, ZB, B, arco(0), 0, 'liso', 0xd2d2ce);
  pano('der', ZA, ZB, B, arco(10.5), 10.5, 'liso', 0xd2d2ce);
  // roof seams
  for (let k = 1; k < 8; k++) {
    const z = ZA + k;
    for (let i = 0; i < N; i++) {
      const a = 10.5 * i / N, b = 10.5 * (i + 1) / N;
      cuad([a, arco(a) + 0.012, z - 0.025], [b, arco(b) + 0.012, z - 0.025],
           [b, arco(b) + 0.012, z + 0.025], [a, arco(a) + 0.012, z + 0.025], 'metal', 0x70777a);
    }
  }
  // small vent pipe behind the parapet
  caja(5.5, 5.62, 5.2, 6.7, 7.7, 7.82, 'metal', 0x9b9f9f);

  // ---------- Rear facade (inferred) ----------
  rejilla(0.8, 9.7, 3.4, 4.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB - 0.07, { vidrio: 0x55656a, marco: 0x8b9092, nx: 3, saliente: 0.06 });
    pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, ZB, 'vidrio', 0x55656a);
  }, { margenX: 0.3, margenY: 0.1 });
  pano('fondo', 4.3, 5.3, 0, 2.2, ZB, 'metal', 0x7b8184);
}
