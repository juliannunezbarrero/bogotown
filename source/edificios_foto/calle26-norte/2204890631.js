export const medidas = { ancho: 12.2, fondo: 7.0, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d8d0, ROJO = 0xb3262d, ROJO2 = 0x8f2025, LIMA = 0x9dbb2e;
  const MARCO = 0xe6e6e0, OSCURO = 0x2a3036, GRIS = 0x7d7f7e;
  const X0 = 0.15, X1 = 12.2, ZB = 6.85, ZR = 0.35;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 4.15, ZR, ZB, 'liso', BLANCO);
  caja(X0, X1, 4.15, 6.3, 0.12, ZB, 'liso', BLANCO);
  // red band behind the signs
  caja(X0, X1, 3.05, 4.1, 0, ZR, 'liso', ROJO);
  // slab edge and ledge
  caja(X0, X1, 4.1, 4.32, -0.1, 0.14, 'liso', BLANCO);
  caja(X0, X1, 4.06, 4.11, -0.11, 0.05, 'liso', LIMA);

  // ---------- ground floor pillars ----------
  const pilares = [[X0, 0.42], [3.2, 3.55], [5.35, 6.05], [9.15, 9.7], [11.95, X1]];
  for (const [a, b] of pilares) caja(a, b, 0, 3.05, 0, ZR, 'liso', ROJO);
  caja(X0, 0.3, 0, 4.1, -0.05, 0.02, 'liso', BLANCO);

  // white grille in front of glass
  function reja(a0, a1, y0, y1, z, paso) {
    const n = Math.max(2, Math.round((a1 - a0) / paso));
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.014, x + 0.014, y0, y1, z - 0.025, z, 'metal', MARCO);
    }
    const m = Math.max(2, Math.round((y1 - y0) / 0.42));
    for (let j = 0; j <= m; j++) {
      const y = y0 + (y1 - y0) * j / m;
      caja(a0, a1, y - 0.016, y + 0.016, z - 0.03, z, 'metal', MARCO);
    }
  }

  // Bay 1: Inter Rapidisimo, light shopfront
  caja(0.42, 3.2, 0, 0.35, 0.2, ZR, 'liso', BLANCO);
  ventana('frente', 0.5, 2.1, 0.4, 2.95, ZR, {vidrio: 0x59636a, marco: MARCO, nx: 2, ny: 2});
  caja(2.2, 3.15, 0, 2.95, 0.28, ZR, 'metal', 0xd4d5d2);
  for (let i = 1; i < 14; i++) caja(2.22, 3.13, i * 0.21, i * 0.21 + 0.02, 0.26, 0.29, 'metal', 0xb0b2b0);

  // Bay 2: poster panel and white door
  caja(3.55, 5.35, 0, 0.2, 0.18, ZR, 'liso', ROJO2);
  caja(3.6, 4.6, 0.55, 2.7, 0.24, ZR, 'liso', 0xe9e6e0);
  caja(3.55, 4.62, 0.2, 0.55, 0.22, ZR, 'liso', ROJO);
  const manchas = [0xc9474a, 0xd8a24a, 0x7c8aa0, 0xb9605c];
  rejilla(3.7, 4.5, 0.7, 2.5, 3, 5, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.232, 'liso', manchas[(i * 2 + j) % 4]);
  }, {margenX: 0.06, margenY: 0.09});
  ventana('frente', 3.6, 5.3, 2.72, 3.02, ZR, {vidrio: OSCURO, marco: MARCO, nx: 6, grosor: 0.04});
  caja(4.68, 5.3, 0.2, 2.68, 0.27, ZR, 'metal', 0xdededa);
  ventana('frente', 4.76, 5.22, 1.35, 2.5, 0.27, {vidrio: 0x5a646a, marco: MARCO, nx: 2, ny: 3, grosor: 0.04, saliente: 0.04});

  // Bay 3: Envia, large grille and door
  caja(6.05, 8.3, 0, 0.5, 0.05, ZR, 'liso', ROJO);
  ventana('frente', 6.08, 8.28, 0.5, 3.02, ZR, {vidrio: 0x46505a, marco: MARCO, nx: 2});
  reja(6.1, 8.26, 0.53, 3.0, 0.24, 0.17);
  ventana('frente', 8.36, 9.12, 0.05, 2.5, ZR, {vidrio: 0x3c454c, marco: MARCO, ny: 2});
  ventana('frente', 8.36, 9.12, 2.55, 3.02, ZR, {vidrio: OSCURO, marco: MARCO, nx: 3, grosor: 0.04});

  // meter boxes on the red pillar
  caja(9.28, 9.58, 1.45, 2.15, -0.06, 0.02, 'metal', 0xd2d2cc);
  pano('frente', 9.34, 9.52, 1.85, 2.07, -0.065, 'vidrio', 0x4d565c);

  // Bay 4: Boutique, grille and open door
  caja(9.7, 11.25, 0, 0.5, 0.05, ZR, 'liso', ROJO);
  ventana('frente', 9.73, 11.23, 0.5, 3.02, ZR, {vidrio: 0x46505a, marco: MARCO, nx: 2});
  reja(9.75, 11.21, 0.53, 3.0, 0.24, 0.17);
  ventana('frente', 11.3, 11.92, 0.05, 2.45, ZR, {vidrio: 0x2b2526, marco: MARCO});
  ventana('frente', 11.3, 11.92, 2.5, 3.02, ZR, {vidrio: OSCURO, marco: MARCO, nx: 3, grosor: 0.04});

  // ---------- signs ----------
  function letrero(a0, a1, y0, y1, texto, fondo, tinta, sal) {
    caja(a0, a1, y0, y1, -sal, 0.02, 'liso', fondo);
    aviso('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, -sal - 0.01, texto, {fondo, tinta});
  }
  letrero(0.4, 3.3, 3.08, 3.92, 'INTER RAPIDISIMO', 0x25262a, 0xf2f2f2, 0.12);
  letrero(3.55, 5.4, 3.02, 4.3, 'TIENDA CARGA Xpress', 0xeeeeea, 0x3a3436, 0.16);
  letrero(5.75, 9.1, 3.12, 3.96, 'e envia', 0xc8262f, 0xffffff, 0.14);
  letrero(9.65, 11.95, 3.12, 4.08, 'BOUTIQUE', 0x2b2a3c, 0xf0b23a, 0.14);
  pano('frente', 9.7, 11.9, 3.15, 3.32, -0.16, 'liso', 0xc65a2c);
  letrero(5.47, 5.92, 1.05, 2.95, 'FOTOCOPIAS', 0xe2d98a, 0x33402c, 0.08);

  // ---------- upper floor, front ----------
  const Y0 = 4.36, Y1 = 6.08;
  const vanos = [
    [0.32, 1.35, 1], [1.45, 3.0, 2], [3.25, 4.88, 2], [5.12, 6.45, 1],
    [7.12, 7.78, 1], [8.05, 9.45, 1], [10.2, 10.95, 1], [11.22, 11.72, 1]
  ];
  for (const [a, b, n] of vanos)
    ventana('frente', a, b, Y0, Y1, 0.12, {vidrio: 0x46524f, marco: MARCO, nx: n, grosor: 0.06});
  // lime green panels between panes
  for (const [a, b] of [[6.5, 7.08], [9.52, 10.15], [11.76, 12.06]]) {
    caja(a, b, Y0, Y1, 0.07, 0.13, 'liso', LIMA);
    caja(a - 0.04, a + 0.02, Y0, Y1, 0.05, 0.13, 'liso', MARCO);
  }
  // white posts
  for (const x of [0.15, 3.05, 4.93, 7.83, 10.99, 12.08])
    caja(x, x + 0.12, 4.32, 6.12, 0, 0.14, 'liso', BLANCO);

  // front fascia and parapet
  caja(X0, X1, 6.1, 6.6, -0.02, 0.24, 'concreto', 0xcfcec6);
  caja(X0, X1, 6.08, 6.15, -0.12, 0.05, 'liso', 0xe2e1da);
  caja(X0, X1, 6.6, 6.66, -0.08, 0.28, 'concreto', 0x9b9a92);

  // ---------- left side ----------
  caja(0.1, 0.17, 0, 0.95, 0.02, ZB, 'liso', LIMA);
  caja(0.06, 0.2, 4.08, 4.22, 0, ZB, 'liso', LIMA);
  caja(0.08, 0.17, 0, 4.1, 0, 0.32, 'liso', ROJO);
  // ribbon window with transoms
  const nL = 6, zA = 0.5, zF = 6.7;
  for (let i = 0; i < nL; i++) {
    const a = zA + (zF - zA) * i / nL, b = zA + (zF - zA) * (i + 1) / nL;
    ventana('izq', a, b, 4.35, 5.62, X0, {vidrio: OSCURO, marco: MARCO, grosor: 0.05});
    ventana('izq', a, b, 5.62, 6.08, X0, {vidrio: 0x20262b, marco: MARCO, grosor: 0.05});
  }
  // small barred windows
  for (const [a, b] of [[1.35, 2.05], [5.6, 6.4]]) {
    ventana('izq', a, b, 2.05, 2.75, X0, {vidrio: OSCURO, marco: MARCO, nx: 4, ny: 4, grosor: 0.04});
  }
  aviso('izq', 0.55, 1.2, 3.25, 3.5, 0.13, 'CALLE', {fondo: 0x2f6b55, tinta: 0xffffff});
  // grey eave
  caja(0.02, 0.4, 6.14, 6.32, 0.2, ZB, 'metal', GRIS);

  // ---------- roof ----------
  inclinado(0.04, 12.05, 6.52, 0.24, 6.34, 6.9, 'metal', 0x858784);
  cuad([0.04, 6.3, 0.24], [0.04, 6.52, 0.24], [0.04, 6.34, 6.9], [0.04, 6.3, 6.9], 'metal', GRIS);
  caja(0.04, 12.05, 6.24, 6.34, 6.8, 6.93, 'metal', GRIS);
  for (let i = 1; i < 14; i++) {
    const x = 0.04 + 12.01 * i / 14;
    inclinado(x - 0.03, x + 0.03, 6.535, 0.26, 6.355, 6.88, 'metal', 0x6f716f);
  }
  caja(12.05, X1, 6.2, 6.66, 0.1, ZB, 'concreto', 0xbdbcb4);

  // thin hooked posts on the parapet
  for (const x of [2.6, 5.9, 6.25, 9.4, 11.85]) {
    caja(x - 0.02, x + 0.02, 6.6, 7.48, 0.08, 0.12, 'metal', 0xb9bab6);
    caja(x - 0.2, x + 0.02, 7.44, 7.48, 0.08, 0.12, 'metal', 0xb9bab6);
  }

  // ---------- back (inferred) ----------
  caja(X0, X1, 0, 0.5, 6.8, 6.9, 'concreto', 0xa5a59d);
  caja(X0, X1, 4.08, 4.22, 6.8, 6.9, 'liso', BLANCO);
  for (let i = 0; i < 4; i++) {
    const a = 1.0 + i * 2.8;
    ventana('fondo', a, a + 1.7, 4.7, 5.9, ZB, {vidrio: OSCURO, marco: MARCO, nx: 2});
    if (i !== 1) ventana('fondo', a + 0.3, a + 1.4, 1.7, 2.7, ZB, {vidrio: OSCURO, marco: MARCO, nx: 2});
  }
  caja(4.2, 5.15, 0, 2.2, 6.82, 6.92, 'metal', 0x8b8d8a);
}
