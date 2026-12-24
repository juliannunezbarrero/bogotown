export const medidas = { ancho: 37.0, fondo: 44.6, alto: 38.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x17191c, FIN = 0x5d6266, LINEA = 0x23272c, GRIS = 0x7b7c79;
  const G0 = 7.0, H = 4.2;
  const X0 = 4.45, X1 = 36.25;

  // box attached to a wall plane, from depth d0 to d1 measured outwards
  function bx(cara, a0, a1, y0, y1, p, d0, d1, mat, col){
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q0 = Math.min(p + s * d0, p + s * d1), q1 = Math.max(p + s * d0, p + s * d1);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, q0, q1, mat, col);
    else caja(q0, q1, y0, y1, a0, a1, mat, col);
  }
  function fuera(cara, p, d){
    return (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  }

  const azul = [0x587ba6, 0x6788ae, 0x4d6e98, 0x7492b3, 0x5f82aa];
  const gris = [0x71869c, 0x8296a8, 0x667b92, 0x8d9fae, 0x768ba0];

  // one storey of curtain wall
  function banda(cara, a0, a1, y0, p, n, k){
    const y1 = y0 + H, w = (a1 - a0) / n, ym = y0 + 1.35;
    const tonos = (cara === 'frente' || cara === 'izq') ? azul : gris;
    const g = fuera(cara, p, 0.03), m = fuera(cara, p, 0.06);
    for (let i = 0; i < n; i++){
      const b0 = a0 + i * w, b1 = b0 + w, c = (b0 + b1) / 2;
      pano(cara, b0, c, ym, y1, g, 'vidrio', tonos[(i * 3 + k * 2) % 5]);
      pano(cara, c, b1, ym, y1, g, 'vidrio', tonos[(i * 2 + k * 3 + 1) % 5]);
      pano(cara, b0, b1, y0, ym, g, 'vidrio', i % 2 ? 0x48596b : 0x506275);
      pano(cara, c - 0.025, c + 0.025, y0, y1, m, 'metal', 0x3c444c);
    }
    for (let i = 0; i <= n; i++){
      const c = Math.min(a1 - 0.06, Math.max(a0 + 0.06, a0 + i * w));
      bx(cara, c - 0.06, c + 0.06, y0, y1, p, 0, 0.15, 'metal', FIN);
    }
    pano(cara, a0, a1, ym - 0.03, ym + 0.03, m, 'metal', 0x39424b);
    pano(cara, a0, a1, y0 + 0.68, y0 + 0.73, m, 'metal', 0x39424b);
    if (cara === 'der'){
      pano(cara, a0, a1, y0 + 0.45, y0 + 0.48, m, 'metal', 0x4a545e);
      pano(cara, a0, a1, y0 + 0.95, y0 + 0.98, m, 'metal', 0x4a545e);
      pano(cara, a0, a1, y1 - 0.62, y1 - 0.58, m, 'metal', 0x4a545e);
    }
    bx(cara, a0, a1, y0 - 0.11, y0 + 0.11, p, 0, 0.2, 'metal', LINEA);
  }

  // ---------- GROUND FLOOR (double height, recessed) ----------
  const GX0 = 4.9, GX1 = 35.7, GZ = 0.5, ZE = 20.5, XE = 33.5;
  caja(GX0, GX1, 0, G0, GZ, ZE, 'liso', NEGRO);
  caja(GX0, XE, 0, G0, ZE, 41.5, 'liso', 0x2a2c2e);
  cuad([X0, G0 - 0.02, 0], [X1, G0 - 0.02, 0], [X1, G0 - 0.02, 42], [X0, G0 - 0.02, 42], 'liso', 0x222426);

  function vitrina(cara, a0, a1, p, n){
    const w = (a1 - a0) / n, g = fuera(cara, p, 0.03);
    const alturas = [0.15, 1.9, 3.4, 5.1, 6.1, 6.8];
    for (let i = 0; i < n; i++){
      const b0 = a0 + i * w;
      for (let j = 0; j < 5; j++){
        pano(cara, b0, b0 + w, alturas[j], alturas[j + 1], g, 'vidrio',
          j > 2 ? 0x3d4a50 : ((i + j) % 2 ? 0x56625f : 0x4b5757));
      }
    }
    for (let i = 0; i <= n; i++){
      const c = Math.min(a1 - 0.1, Math.max(a0 + 0.1, a0 + i * w));
      bx(cara, c - 0.1, c + 0.1, 0, G0, p, 0, 0.2, 'metal', NEGRO);
    }
    for (let j = 0; j < 6; j++){
      if (j === 1) continue;
      bx(cara, a0, a1, alturas[j] - 0.06, alturas[j] + 0.06, p, 0, 0.12, 'metal', NEGRO);
    }
  }
  vitrina('frente', GX0, GX1, GZ, 11);
  vitrina('der', GZ, ZE, GX1, 7);
  vitrina('izq', GZ, 41.5, GX0, 14);
  // plain back wall with service openings
  pano('fondo', GX0, XE, 0, G0, 41.53, 'concreto', GRIS);
  for (let i = 0; i < 5; i++) ventana('fondo', 7 + i * 5, 10 + i * 5, 3.6, 6, 41.53, {vidrio: 0x46525a, marco: NEGRO, nx: 2});
  pano('fondo', 25, 28, 0, 2.8, 41.56, 'metal', 0x3b3e41);

  // black fascia under the glass volume
  bx('frente', X0, X1, G0 - 0.28, G0 + 0.05, 0.3, 0, 0.32, 'metal', NEGRO);
  bx('der', 0, 42, G0 - 0.28, G0 + 0.05, X1 - 0.3, 0, 0.32, 'metal', NEGRO);
  bx('izq', 0, 42, G0 - 0.28, G0 + 0.05, X0 + 0.3, 0, 0.32, 'metal', NEGRO);

  // Godo cafe: projecting portal and sign
  caja(10.2, 10.45, 0, 3.4, -0.5, GZ, 'metal', 0x202326);
  caja(13.35, 13.6, 0, 3.4, -0.5, GZ, 'metal', 0x202326);
  caja(10.2, 13.6, 3.15, 3.45, -0.5, GZ, 'metal', 0x202326);
  pano('frente', 10.45, 13.35, 0, 3.15, 0.28, 'vidrio', 0x2c3233);
  pano('frente', 11.86, 11.94, 0, 3.15, 0.25, 'metal', 0x5a2f26);
  caja(10.1, 12.7, 4.5, 5.4, 0.3, GZ, 'liso', 0x2b3336);
  aviso('frente', 10.1, 12.7, 4.5, 5.4, 0.27, 'godo', {fondo: 0x2b3336, tinta: 0xf1ead8});

  // Bank entrance portal
  caja(24.5, 24.75, 0, 3.5, -0.2, GZ, 'metal', NEGRO);
  caja(27.0, 27.25, 0, 3.5, -0.2, GZ, 'metal', NEGRO);
  caja(24.5, 27.25, 3.3, 3.6, -0.2, GZ, 'metal', NEGRO);
  pano('frente', 24.75, 27.0, 0, 3.3, 0.28, 'vidrio', 0x4a2426);

  // metallic bank lettering
  const letras = [[29.6, 0.35], [30.25, 0.85], [31.5, 0.35], [32.15, 0.35], [32.8, 0.35]];
  for (let i = 0; i < letras.length; i++){
    const l = letras[i];
    caja(l[0], l[0] + l[1], i === 1 ? 4.0 : 3.8, i === 1 ? 4.7 : 5.1, 0.2, GZ, 'metal', 0xb9bcbd);
  }

  // window posters
  const carteles = [[19.4, 'PAGOS', 0x2d5f8c], [22.0, 'CUENTA', 0x1f4a96], [28.6, 'CUENTA', 0x3f7f80], [31.6, 'LIBRE DE PAGOS', 0x23479a]];
  for (const c of carteles){
    caja(c[0], c[0] + 1.4, 0, 3.0, 0.2, GZ, 'liso', 0xd9dcdb);
    aviso('frente', c[0] + 0.12, c[0] + 1.28, 0.7, 2.88, 0.17, c[1], {fondo: c[2], tinta: 0xffffff});
  }

  // Office entrance on the right side: steps, porch and columns
  for (let i = 0; i < 6; i++) caja(XE, 36.2, 0, 0.17 * (i + 1), ZE + i * 0.35, ZE + (i + 1) * 0.35, 'concreto', 0x55585a);
  caja(XE, 36.2, 0, 1.05, ZE + 2.1, 41.5, 'concreto', 0x74777a);
  for (const z of [27.6, 34.2, 40.4]) caja(34.9, 36.0, 1.05, G0, z, z + 0.9, 'concreto', 0x8f8d86);
  for (let i = 0; i < 3; i++){
    ventana('der', 21.2 + i * 2, 23.1 + i * 2, 1.05, 4.6, XE, {vidrio: 0x3e494c, marco: NEGRO, nx: 2, grosor: 0.1});
  }
  caja(XE, 35.9, 4.7, 5.0, 20.5, 27.6, 'metal', NEGRO);
  caja(35.6, 35.9, 5.0, 6.75, 20.5, 27.6, 'metal', 0x25282a);
  aviso('der', 21.4, 26.7, 5.25, 6.35, 35.93, 'ONCE 93', {fondo: 0x25282a, tinta: 0xc79a78});
  pano('der', 28.2, 41.5, 1.05, G0, XE + 0.03, 'concreto', 0x64676a);
  caja(XE, XE + 0.12, 1.05, 3.6, 30, 32.2, 'metal', 0x34383b);
  caja(XE, XE + 0.12, 3.9, 5.2, 30.2, 31.6, 'liso', 0xb3322c);
  baranda('der', 28.6, 41.4, 1.05, 36.1, {alto: 1.0, color: 0x303437, vidrio: 0x7d8f98});

  // ---------- GLASS VOLUME (7 storeys, three tiers) ----------
  const tiers = [
    {x0: X0,   x1: X1,   z1: 42, i0: 0, i1: 3, nf: 11, nl: 14},
    {x0: 7.35, x1: X1,   z1: 40, i0: 3, i1: 5, nf: 10, nl: 14},
    {x0: 10.2, x1: 35.2, z1: 40, i0: 5, i1: 7, nf: 9,  nl: 14}
  ];
  for (let t = 0; t < 3; t++){
    const T = tiers[t];
    const ya = G0 + T.i0 * H, yb = G0 + T.i1 * H;
    caja(T.x0, T.x1, ya, t === 2 ? yb - 1.1 : yb, 0, T.z1, 'liso', 0x39434d);
    for (let i = T.i0; i < T.i1; i++){
      const y = G0 + i * H;
      banda('frente', T.x0, T.x1, y, 0, T.nf, i);
      banda('der', 0, T.z1, y, T.x1, T.nl, i);
      banda('fondo', T.x0, T.x1, y, T.z1, T.nf, i);
      banda('izq', 0, T.z1, y, T.x0, T.nl, i);
    }
  }

  // terraces left by the setbacks
  const y3 = G0 + 3 * H, y5 = G0 + 5 * H, YT = G0 + 7 * H;
  techo(X0, 7.35, 0, 42, y3 + 0.03, 'concreto', 0x8a8985);
  techo(7.35, X1, 40, 42, y3 + 0.03, 'concreto', 0x8a8985);
  techo(7.35, 10.2, 0, 40, y5 + 0.03, 'concreto', 0x8a8985);
  techo(35.2, X1, 0, 40, y5 + 0.03, 'metal', 0x3a3f44);
  const vb = {alto: 1.1, color: 0x4a5056, vidrio: 0x7f9ab4};
  baranda('frente', X0, 7.35, y3, 0.08, vb);
  baranda('izq', 0.1, 41.9, y3, X0 + 0.08, vb);
  baranda('fondo', X0, X1, y3, 41.9, vb);
  baranda('frente', 7.35, 10.2, y5, 0.08, vb);
  baranda('izq', 0.1, 39.9, y5, 7.43, vb);
  bx('frente', X0, 7.35, y3 - 0.11, y3 + 0.11, 0, 0, 0.2, 'metal', LINEA);
  bx('frente', 7.35, 10.2, y5 - 0.11, y5 + 0.11, 0, 0, 0.2, 'metal', LINEA);
  // dark open slot beside the left step
  bx('frente', 7.45, 10.1, y3 + 0.15, y3 + 1.3, 0, 0, 0.3, 'metal', 0x1c2024);

  // dark horizontal shelves and grooves at the top of the right side
  const estantes = [y5 + 1.5, y5 + 3.9, y5 + 6.1];
  for (let i = 0; i < 3; i++){
    const y = estantes[i];
    caja(35.2, 36.2, y, y + 0.65, 0, 21, 'metal', 0x24282d);
    caja(35.2, 35.65, y, y + 0.65, 21, 40, 'metal', 0x24282d);
    pano('der', 0.1, 20.9, y + 0.28, y + 0.36, 36.23, 'metal', 0x6b7278);
  }

  // ---------- CROWN AND ROOF ----------
  const yr = YT - 1.1;
  caja(10.2, 35.2, yr, YT, 0, 0.15, 'vidrio', 0x6f8fb2);
  caja(10.2, 35.2, yr, YT, 39.85, 40, 'vidrio', 0x7d90a3);
  caja(10.2, 10.35, yr, YT, 0.15, 39.85, 'vidrio', 0x6f8fb2);
  caja(35.05, 35.2, yr, YT, 0.15, 39.85, 'vidrio', 0x7d90a3);
  bx('frente', 10.2, 35.2, YT - 0.08, YT + 0.04, 0, -0.15, 0.17, 'metal', FIN);
  bx('fondo', 10.2, 35.2, YT - 0.08, YT + 0.04, 40, -0.15, 0.17, 'metal', FIN);
  bx('izq', 0, 40, YT - 0.08, YT + 0.04, 10.2, -0.15, 0.17, 'metal', FIN);
  bx('der', 0, 40, YT - 0.08, YT + 0.04, 35.2, -0.15, 0.17, 'metal', FIN);
  techo(10.35, 35.05, 0.15, 39.85, yr + 0.03, 'concreto', 0x85847f);

  // lift core and rooftop plant
  caja(17, 26, yr, 38.3, 17, 27, 'concreto', 0x7e7f7d);
  techo(16.9, 26.1, 16.9, 27.1, 38.32, 'concreto', 0x91908b);
  pano('frente', 18, 19.1, yr + 0.05, yr + 2.2, 16.96, 'metal', 0x4b5054);
  for (let i = 0; i < 4; i++){
    caja(14 + i * 4.3, 16.6 + i * 4.3, yr, yr + 1.5, 31, 34, 'metal', 0x9a9d9e);
    techo(14.4 + i * 4.3, 16.2 + i * 4.3, 31.5, 33.5, yr + 1.53, 'metal', 0x3d4144);
  }
  caja(28.5, 32, yr, yr + 1.2, 19, 25, 'metal', 0x8b8f91);
}
