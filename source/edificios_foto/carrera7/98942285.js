export const medidas = { ancho: 20, fondo: 29.3, alto: 54.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb9a686, OSCURO = 0x2b2c31, MARCO = 0x1d1e22, LOSA = 0x34353b;
  const TONOS = [0xc9b89a, 0xa8926d, 0xb49c74, 0xd0c2a8, 0xad9a7c];
  const Y0 = 3.8, HP = 3.2, N = 15;
  const YT = Y0 + HP * N;      // 51.8
  const H = 52.2;              // stone parapet
  const HG = 51.8;             // glazed side volumes

  // box attached to a wall plane, projecting outward by d
  function saliente(cara, a0, a1, y0, y1, p, d, mat, col){
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q0 = Math.min(p, p + s * d), q1 = Math.max(p, p + s * d);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, q0, q1, mat, col);
    else caja(q0, q1, y0, y1, a0, a1, mat, col);
  }
  function fuera(cara, p, d){
    return (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  }

  // curtain wall: glass band + dark spandrel per storey, continuous mullions
  function cortina(cara, a0, a1, p, n, cVidrio){
    const q = fuera(cara, p, 0.03);
    pano(cara, a0, a1, 0.4, 3.4, q, 'vidrio', 0x3a3d44);
    pano(cara, a0, a1, 0, 0.4, q, 'liso', 0x6d6353);
    pano(cara, a0, a1, 3.4, Y0, q, 'liso', OSCURO);
    for (let k = 0; k < N; k++){
      const y = Y0 + HP * k;
      pano(cara, a0, a1, y, y + 1.2, q, 'vidrio', LOSA);
      pano(cara, a0, a1, y + 1.2, y + HP, q, 'vidrio', cVidrio);
      saliente(cara, a0, a1, y + 1.17, y + 1.23, p, 0.07, 'metal', MARCO);
      saliente(cara, a0, a1, y - 0.03, y + 0.03, p, 0.07, 'metal', MARCO);
    }
    for (let i = 0; i <= n; i++){
      const c = a0 + 0.04 + (a1 - a0 - 0.08) * i / n;
      saliente(cara, c - 0.035, c + 0.035, 0, HG, p, 0.09, 'metal', MARCO);
    }
  }

  // travertine slabs of varying tone
  function travertino(cara, a0, a1, y0, y1, p, nx, ny, semilla){
    const q = fuera(cara, p, 0.015);
    rejilla(a0, a1, y0, y1, nx, ny, (b0, b1, c0, c1, i, j) => {
      const h = (i * 73 + j * 151 + i * j * 37 + i * i * 19 + semilla) % 13;
      if (h < 5) pano(cara, b0, b1, c0, c1, q, 'concreto', TONOS[h]);
    }, { margenX: 0, margenY: 0 });
  }

  // ---------- MASSING ----------
  // front stone slab, open below the bay for the entrance
  caja(7.4, 12.05, 0, H, 1.4, 2.4, 'concreto', PIEDRA);
  caja(16.25, 19.6, 0, H, 1.4, 2.4, 'concreto', PIEDRA);
  caja(12.05, 16.25, Y0, H, 1.4, 2.4, 'concreto', PIEDRA);
  // glazed bodies
  caja(7.25, 19.85, 0, HG, 2.4, 8.3, 'liso', OSCURO);
  caja(9.25, 19.85, 0, HG, 8.3, 14, 'liso', OSCURO);
  caja(7.45, 19.85, 0, HG, 14, 21.1, 'liso', OSCURO);
  // rear body with the wing to the left
  caja(1.8, 19.85, 0, HG, 21.15, 27.8, 'concreto', PIEDRA);
  // oblique left end of the wing
  pano('frente', 0.1, 1.8, 0, H, 21.15, 'concreto', PIEDRA);
  cuad([0.1, 0, 21.15], [1.48, 0, 27.8], [1.48, H, 27.8], [0.1, H, 21.15], 'concreto', PIEDRA);
  pano('fondo', 1.48, 1.8, 0, H, 27.8, 'concreto', PIEDRA);
  cuad([0.1, HG, 21.15], [1.8, HG, 21.15], [1.8, HG, 27.8], [1.48, HG, 27.8], 'concreto', 0x77736b);
  // rear service core
  caja(2, 8, 0, H, 27.8, 28.75, 'concreto', PIEDRA);

  // ---------- FRONT STONE ----------
  travertino('frente', 7.4, 12.05, 0, H, 1.4, 8, 48, 3);
  travertino('frente', 16.25, 19.6, 0, H, 1.4, 6, 48, 8);
  aviso('frente', 8.2, 9.5, 2.3, 2.9, 1.36, '97-31', { fondo: 0xb9a686, tinta: 0x3a3128 });

  // ---------- CENTRAL PROJECTING BAY ----------
  caja(12.05, 16.25, Y0 - 0.2, 52.7, 0.15, 1.4, 'liso', OSCURO);
  for (let k = 0; k < N; k++){
    const y = Y0 + HP * k;
    let v = 0x3b3a45;
    if (k < 6) v = (k % 2) ? 0x6b5449 : 0x5b4a43;
    else if (k < 10) v = 0xa09b90;
    if (k === 0) v = 0x3c3a3a;
    pano('frente', 12.05, 16.25, y, y + 1.25, 0.12, 'vidrio', k < 6 ? 0x3a302e : 0x33343b);
    ventana('frente', 12.08, 16.22, y + 1.25, y + HP, 0.13, { vidrio: v, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: 3, ny: 1 });
    pano('izq', 0.17, 1.38, y + 1.25, y + HP, 12.02, 'vidrio', v);
    pano('der', 0.17, 1.38, y + 1.25, y + HP, 16.28, 'vidrio', v);
    pano('izq', 0.17, 1.38, y, y + 1.25, 12.02, 'vidrio', LOSA);
    pano('der', 0.17, 1.38, y, y + 1.25, 16.28, 'vidrio', LOSA);
  }
  for (let i = 0; i <= 3; i++){
    const x = 12.09 + 4.12 * i / 3;
    caja(x - 0.035, x + 0.035, Y0 - 0.2, 52.7, 0.05, 0.16, 'metal', MARCO);
  }

  // ---------- ENTRANCE ----------
  caja(12.05, 16.25, 0, 0.6, 1.4, 2.4, 'ladrillo', 0x7d6a60);
  caja(11.4, 17, 0, 0.6, -0.1, 1.4, 'ladrillo', 0x7d6a60);
  for (let s = 1; s <= 3; s++){
    caja(11.4, 17, 0, 0.6 - 0.15 * s, -0.1 - 0.33 * s, -0.1 - 0.33 * (s - 1), 'ladrillo', s % 2 ? 0x8a766a : 0x7d6a60);
  }
  ventana('frente', 12.1, 13.3, 0.6, 3.55, 2.38, { vidrio: 0x2a2624, marco: 0x1c1a1a, nx: 1, ny: 2 });
  ventana('frente', 13.3, 15.1, 0.6, 3.55, 2.38, { vidrio: 0x3b2622, marco: 0x4a2c25, grosor: 0.1, nx: 2, ny: 1 });
  ventana('frente', 15.1, 16.2, 0.6, 3.55, 2.38, { vidrio: 0x2a2624, marco: 0x1c1a1a, nx: 1, ny: 2 });
  baranda('izq', 0, 1.35, 0.6, 11.5, { alto: 0.9, color: 0xb59a55, cada: 0.6 });
  baranda('der', 0, 1.35, 0.6, 16.9, { alto: 0.9, color: 0xb59a55, cada: 0.6 });

  // ---------- LEFT SIDE ----------
  cortina('izq', 2.42, 8.28, 7.25, 5, 0x7f8c9b);
  cortina('izq', 8.32, 13.98, 9.25, 4, 0x4b515b);
  cortina('izq', 14.6, 21.1, 7.45, 5, 0x6f7b89);
  // stone return at the edge of the second body
  caja(7.3, 9.25, 0, H, 13.92, 14.6, 'concreto', PIEDRA);
  travertino('frente', 7.3, 9.25, 0, H, 13.92, 3, 32, 5);

  // wing front: two stone piers separated by a dark vertical slot
  travertino('frente', 0.1, 2.9, 0, H, 21.15, 4, 40, 1);
  pano('frente', 2.9, 3.8, 0, HG, 21.12, 'vidrio', 0x25272c);
  for (let k = 0; k <= N; k++){
    const y = Y0 + HP * k;
    caja(2.9, 3.8, y - 0.35, y, 21.08, 21.16, 'metal', MARCO);
  }
  caja(3.8, 6.4, 0, H, 20.95, 21.3, 'concreto', PIEDRA);
  travertino('frente', 3.8, 6.4, 0, H, 20.95, 4, 40, 6);
  pano('frente', 6.4, 7.45, 0, HG, 21.12, 'vidrio', 0x33363d);

  // ---------- RIGHT SIDE ----------
  cortina('der', 2.42, 13.6, 19.85, 9, 0x59616f);
  caja(19.5, 19.98, 0, H, 13.6, 15.4, 'concreto', PIEDRA);
  cortina('der', 15.4, 27.2, 19.85, 9, 0x59616f);
  caja(19.5, 19.95, 0, H, 27.2, 27.8, 'concreto', PIEDRA);

  // ---------- BACK ----------
  cortina('fondo', 10, 17.5, 27.8, 6, 0x555d69);
  for (let k = 0; k < N; k++){
    const y = Y0 + HP * k;
    ventana('fondo', 4.3, 5.7, y + 1.3, y + 2.6, 28.75, { vidrio: 0x4b525c, marco: MARCO, nx: 2 });
  }

  // ---------- ROOF ----------
  const GRIS = 0x77736b;
  techo(7.25, 19.85, 2.4, 8.3, HG + 0.02, 'concreto', GRIS);
  techo(9.25, 19.85, 8.3, 14, HG + 0.02, 'concreto', GRIS);
  techo(7.45, 19.85, 14, 21.15, HG + 0.02, 'concreto', GRIS);
  techo(1.8, 19.85, 21.15, 27.8, HG + 0.02, 'concreto', GRIS);
  // low parapets
  const P0 = HG - 0.05, P1 = H;
  caja(19.65, 19.85, P0, P1, 2.4, 27.8, 'metal', OSCURO);
  caja(7.25, 7.45, P0, P1, 2.4, 8.3, 'metal', OSCURO);
  caja(7.25, 9.45, P0, P1, 8.1, 8.3, 'metal', OSCURO);
  caja(9.25, 9.45, P0, P1, 8.3, 14, 'metal', OSCURO);
  caja(7.45, 7.65, P0, P1, 14.6, 21.15, 'metal', OSCURO);
  caja(1.8, 7.65, P0, P1, 21.15, 21.35, 'concreto', PIEDRA);
  caja(1.5, 19.85, P0, P1, 27.6, 27.8, 'concreto', PIEDRA);
  // lift machine room and equipment
  caja(11, 16.5, HG, 54.1, 11, 18, 'concreto', 0xa39378);
  caja(10.9, 16.6, 54.05, 54.2, 10.9, 18.1, 'concreto', 0x8a8478);
  pano('frente', 13, 14, HG + 0.05, 53.8, 10.97, 'metal', 0x4a4c50);
  caja(12, 14.5, HG, 53.1, 21.5, 24, 'metal', 0x8d9094);
  caja(16, 17.5, HG, 52.9, 21.5, 23.5, 'metal', 0x8d9094);
}
