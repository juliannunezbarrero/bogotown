export const medidas = { ancho: 12.6, fondo: 23.8, alto: 8.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.6, L = 0.1, F = -0.45;
  const BLANCO = 0xdcdde0, GRIS = 0x85868c, OSCURO = 0x2b2e35, AZUL = 0x1d2f63;
  const VERDOSO = 0x53645f, POSTE = 0xc9c8c0, MARCO = 0x20263a;
  const zG = 8.6, zB = 17, zR = 23.7;

  // ---------- Main volumes ----------
  caja(0.75, W, 0, 2.9, 0.5, zG, 'liso', OSCURO);          // recessed ground floor
  caja(0.45, W, 2.9, 3.5, -0.05, zG, 'liso', GRIS);        // grey slab band
  caja(0.5, W, 3.5, 5.7, 0, zG, 'liso', OSCURO);           // glazed upper floor
  caja(L, W, 0, 5.7, zG, zB, 'liso', BLANCO);              // blind white side body
  caja(L, W, 5.7, 7.75, F, zB, 'liso', BLANCO);            // projecting white crown
  caja(L, W, 0, 5.1, zB, zR, 'liso', 0xb9babd);            // lower rear volume

  // Soffits
  cuad([L, 5.7, F], [W, 5.7, F], [W, 5.7, 0], [L, 5.7, 0], 'liso', 0xb5b6ba);
  cuad([L, 5.7, 0], [0.5, 5.7, 0], [0.5, 5.7, zG], [L, 5.7, zG], 'liso', 0xb5b6ba);
  cuad([0.45, 2.9, -0.05], [W, 2.9, -0.05], [W, 2.9, 0.5], [0.45, 2.9, 0.5], 'liso', 0x6d6e73);
  cuad([0.45, 2.9, 0.5], [0.75, 2.9, 0.5], [0.75, 2.9, zG], [0.45, 2.9, zG], 'liso', 0x6d6e73);

  // ---------- Roof and parapets ----------
  const parapeto = (x0, x1, z0, z1, y0, y1, c) => {
    const t = 0.22;
    const tramos = [
      [x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1],
      [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]
    ];
    for (const q of tramos) {
      caja(q[0], q[1], y0, y1 - 0.05, q[2], q[3], 'liso', c);
      caja(q[0], q[1], y1 - 0.05, y1, q[2], q[3], 'metal', 0x77797d);
    }
  };
  parapeto(L, W, F, zB, 7.75, 8.25, BLANCO);
  techo(L + 0.22, W - 0.22, F + 0.22, zB - 0.22, 7.77, 'concreto', 0x8f8e8a);
  parapeto(L, W, zB, zR, 5.1, 5.5, 0xb9babd);
  techo(L + 0.22, W - 0.22, zB + 0.22, zR - 0.22, 5.12, 'concreto', 0x858480);
  caja(7.5, 8.7, 7.75, 8.15, 10, 11, 'metal', 0xa9abad);
  caja(9.4, 10.6, 7.75, 8.15, 10, 11, 'metal', 0xa9abad);
  caja(3, 5, 7.75, 8.0, 11.5, 13.5, 'metal', 0x9a9c9e);
  techo(3.1, 4.9, 11.6, 13.4, 8.02, 'vidrio', 0x6f8794);
  caja(8, 9.2, 5.1, 5.45, 19.5, 20.5, 'metal', 0xa9abad);

  // ---------- Upper floor: continuous blue glazing ----------
  ventana('frente', 0.5, W, 3.5, 5.7, 0, {vidrio: AZUL, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 12, ny: 1});
  ventana('izq', 0, zG, 3.5, 5.7, 0.5, {vidrio: AZUL, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 8, ny: 1});

  // ---------- Ground floor ----------
  const n = 7, gx0 = 0.75, paso = (W - gx0) / n;
  for (let i = 0; i < n; i++) {
    const a = gx0 + i * paso;
    const puerta = i === 2 || i === 3;
    ventana('frente', a, a + paso, puerta ? 0.05 : 0.2, 2.9, 0.5,
      {vidrio: VERDOSO, marco: 0x8b8f8e, grosor: 0.05, saliente: 0.04, nx: puerta ? 2 : 1, ny: 1});
  }
  ventana('izq', 0.5, zG, 0.35, 2.9, 0.75, {vidrio: 0x24386a, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: 7, ny: 1});

  // Low kerb, interrupted at the entrance
  const e0 = gx0 + 2 * paso, e1 = gx0 + 4 * paso;
  caja(L, e0, 0, 0.22, -0.3, 0.5, 'concreto', 0x77736c);
  caja(e1, W, 0, 0.22, -0.3, 0.5, 'concreto', 0x77736c);
  caja(e0, e1, 0, 0.05, -0.3, 0.5, 'concreto', 0x9a958c);
  caja(L, 0.75, 0, 0.35, 0.5, zG, 'concreto', 0x7d7972);

  // Slim pale posts of the glass front
  for (let i = 0; i <= n; i++) {
    const x = Math.min(gx0 + i * paso, W - 0.04);
    caja(x - 0.035, x + 0.035, 0, 2.9, 0, 0.07, 'metal', POSTE);
  }
  for (let i = 1; i <= 5; i++) {
    const z = i * 1.6;
    caja(0.5, 0.56, 0.35, 2.9, z - 0.03, z + 0.03, 'metal', POSTE);
  }
  // Grey corner column
  caja(0.8, 1.15, 0, 2.9, 0.1, 0.5, 'concreto', 0x64666a);

  // Door pulls and transom
  for (const i of [2, 3]) {
    const m = gx0 + (i + 0.5) * paso;
    caja(m - 0.15, m - 0.1, 0.75, 1.65, 0.4, 0.5, 'metal', 0xd8d8d4);
    caja(m + 0.1, m + 0.15, 0.75, 1.65, 0.4, 0.5, 'metal', 0xd8d8d4);
    caja(m - paso / 2, m + paso / 2, 2.25, 2.32, 0.42, 0.5, 'metal', 0x9b9e9d);
  }

  // ---------- Logo: oval ring with an inner stroke ----------
  const ovalo = (cara, c, y, ra, ry, p, col, col2) => {
    const P = (u, v) => cara === 'frente' ? [c + u, y + v, p] : [p, y + v, c - u];
    const N = 20;
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2, k = 0.76;
      cuad(P(Math.cos(a) * ra, Math.sin(a) * ry), P(Math.cos(b) * ra, Math.sin(b) * ry),
        P(Math.cos(b) * ra * k, Math.sin(b) * ry * k), P(Math.cos(a) * ra * k, Math.sin(a) * ry * k), 'liso', col);
    }
    cuad(P(-ra * 0.1, ry * 0.6), P(ra * 0.25, ry * 0.4), P(-ra * 0.05, 0), P(-ra * 0.45, ry * 0.05), 'liso', col2);
    cuad(P(-ra * 0.45, ry * 0.05), P(-ra * 0.05, 0), P(ra * 0.4, -ry * 0.5), P(ra * 0.05, -ry * 0.6), 'liso', col2);
  };

  // ---------- Front signs ----------
  aviso('frente', 0.65, 1.95, 7.2, 7.85, F - 0.02, 'Cero', {fondo: BLANCO, tinta: 0x85878c});
  ovalo('frente', 2.24, 7.5, 0.24, 0.38, F - 0.03, 0x85878c, 0x9b9da2);
  aviso('frente', 2.52, 4.15, 7.2, 7.85, F - 0.02, 'Dolor', {fondo: BLANCO, tinta: 0x85878c});
  aviso('frente', 0.65, 4.4, 6.65, 6.98, F - 0.02, 'CLINICA DE CIRUGIA PLASTICA', {fondo: BLANCO, tinta: 0x9a9ca1});
  // Dark blank panel
  caja(4.55, 7.4, 6.12, 7.98, F - 0.06, F, 'liso', 0x3b3a3b);

  // ---------- Left side signs (read from back to front) ----------
  aviso('izq', 11.0, 15.2, 6.55, 7.85, L - 0.02, 'Cero', {fondo: BLANCO, tinta: 0x6d9a58});
  ovalo('izq', 10.15, 7.15, 0.72, 0.95, L - 0.04, 0x343f78, 0x4a62a8);
  aviso('izq', 4.0, 9.3, 6.55, 7.85, L - 0.02, 'Dolor', {fondo: BLANCO, tinta: 0x39478a});
  aviso('izq', 4.6, 14.6, 5.8, 6.18, L - 0.02, 'CLINICA DE CIRUGIA PLASTICA', {fondo: BLANCO, tinta: 0x4a5488});

  // Floodlight at the crown corner
  caja(L, 0.35, 7.98, 8.12, F - 0.25, F, 'metal', 0x2e2e30);

  // ---------- Rear volume: left side and back ----------
  rejilla(17.6, 23.2, 3.0, 4.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, L, {vidrio: 0x3b4650, marco: 0x55585c, nx: 2, ny: 1});
  }, {margenX: 0.2, margenY: 0.05});
  pano('izq', 18, 19.1, 0, 2.2, L - 0.02, 'metal', 0x5c6065);
  rejilla(0.6, 12.1, 0.9, 4.7, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, zR, {vidrio: 0x3b4650, marco: 0x55585c, nx: 2, ny: 1});
  }, {margenX: 0.45, margenY: 0.25});
}
