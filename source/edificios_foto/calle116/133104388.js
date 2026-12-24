export const medidas = { ancho: 9.9, fondo: 16.2, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e3, MURO = 0xcfcdc6, GRIS = 0x9b9c99, PIEDRA = 0x6a5440;
  const VID = 0x3f5a70, OSCURO = 0x23272b, TURQ = 0x86b9bd, AZUL = 0x2456a8;
  const W = 1.2, ZF = -1.3, CX = 5.6;

  // ---------- main volumes ----------
  caja(0, 9.9, 0, 6.5, W, 13, 'concreto', MURO);
  caja(0, 9.9, 0, 3.6, 13, 16.2, 'concreto', GRIS);
  techo(0.15, 9.75, W, 12.85, 6.52, 'concreto', 0x7c7b77);
  techo(0.1, 9.8, 13, 16.1, 3.62, 'concreto', 0x85837e);
  // parapets
  caja(0, 0.15, 6.5, 6.95, W, 13, 'concreto', GRIS);
  caja(9.75, 9.9, 6.5, 6.95, W, 13, 'concreto', GRIS);
  caja(0.15, 9.75, 6.5, 6.95, 12.85, 13, 'concreto', GRIS);

  // ---------- rough stone fascia, both wings ----------
  const tonos = [0x6a5440, 0x7a634b, 0x59463a, 0x857058, 0x624d3b];
  const alas = [[0, 4.25], [6.95, 9.9]];
  for (let k = 0; k < 2; k++) {
    const a = alas[k][0], b = alas[k][1];
    caja(a, b, 5.9, 7.0, 0.85, 1.4, 'concreto', PIEDRA);
    rejilla(a, b, 5.92, 6.98, k === 0 ? 17 : 12, 5, (x0, x1, y0, y1, i, j) => {
      pano('frente', x0, x1, y0, y1, 0.838, 'concreto', tonos[(i * 7 + j * 3 + i * j) % 5]);
    }, { margenX: 0.012, margenY: 0.012 });
  }

  // ---------- upper floor windows ----------
  ventana('frente', 0.75, 3.85, 4.15, 5.85, W, { vidrio: VID, marco: OSCURO, nx: 3, ny: 1, grosor: 0.08 });
  ventana('frente', 7.4, 9.15, 4.15, 5.85, W, { vidrio: VID, marco: OSCURO, nx: 2, ny: 1, grosor: 0.08 });
  // white pilasters beside the bay
  caja(3.9, 4.25, 0, 5.95, 0.95, W, 'liso', BLANCO);
  caja(6.95, 7.3, 0, 5.95, 0.95, W, 'liso', BLANCO);
  // white slatted ends
  for (let i = 0; i < 5; i++) {
    const xl = 0.03 + i * 0.14, xr = 9.25 + i * 0.14;
    caja(xl, xl + 0.06, 3.9, 5.92, 1.02, W, 'metal', BLANCO);
    caja(xr, xr + 0.06, 3.9, 5.92, 1.02, W, 'metal', BLANCO);
  }
  // floor band
  caja(0, 9.9, 3.6, 4.0, 1.0, W, 'liso', BLANCO);

  // ---------- ground floor behind the grille ----------
  ventana('frente', 0.3, 3.8, 0.35, 3.1, W, { vidrio: 0x35618f, marco: BLANCO, nx: 4, ny: 2 });
  ventana('frente', 7.4, 9.6, 0.35, 3.1, W, { vidrio: 0x35618f, marco: BLANCO, nx: 3, ny: 2 });
  cuad([7.35, 3.2, W], [9.65, 3.2, W], [9.65, 2.55, 0.2], [7.35, 2.55, 0.2], 'liso', AZUL);
  cuad([7.35, 2.55, 0.2], [9.65, 2.55, 0.2], [9.65, 2.25, 0.2], [7.35, 2.25, 0.2], 'liso', AZUL);

  // ---------- faceted glazed central bay ----------
  const P = [[4.3, W], [4.55, 0.62], [5.15, 0.22], [6.05, 0.22], [6.65, 0.62], [6.9, W]];
  const fuera = (q) => [CX + (q[0] - CX) * 1.025, W + (q[1] - W) * 1.03];
  for (let i = 0; i < 5; i++) {
    const a = P[i], b = P[i + 1], oa = fuera(a), ob = fuera(b);
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], 6.85, b[1]], [a[0], 6.85, a[1]], 'vidrio', 0x5c6c76);
    const bandas = [[0, 0.3], [2.35, 2.43], [3.55, 4.0], [5.3, 5.37], [6.65, 6.88]];
    for (const h of bandas) {
      cuad([oa[0], h[0], oa[1]], [ob[0], h[0], ob[1]], [ob[0], h[1], ob[1]], [oa[0], h[1], oa[1]], 'liso', BLANCO);
    }
    if (i > 0 && i < 4) {
      const mx = (oa[0] + ob[0]) / 2, mz = (oa[1] + ob[1]) / 2;
      caja(mx - 0.025, mx + 0.025, 0, 6.85, mz - 0.02, mz + 0.03, 'metal', BLANCO);
    }
  }
  for (let i = 1; i < 5; i++) {
    const q = P[i];
    caja(q[0] - 0.045, q[0] + 0.045, 0, 6.87, q[1] - 0.045, q[1] + 0.045, 'metal', BLANCO);
  }

  // ---------- barrel vault with rounded front ----------
  const RX = 1.42, RY = 1.65, RZ = 1.12, Y0 = 6.85, ZB = 10, N = 14, M = 6;
  caja(CX - RX, CX + RX, 6.5, Y0, W, ZB, 'concreto', GRIS);
  const arco = (i) => {
    const t = Math.PI * i / N;
    return [CX - RX * Math.cos(t), Y0 + RY * Math.sin(t)];
  };
  for (let i = 0; i < N; i++) {
    const a = arco(i), b = arco(i + 1);
    for (let s = 0; s < 8; s++) {
      const z0 = W + (ZB - W) * s / 8, z1 = W + (ZB - W) * (s + 1) / 8;
      cuad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1],
        'metal', (i + s) % 2 ? 0x858b8c : 0x7b8183);
    }
    cuad([a[0], a[1], ZB], [b[0], b[1], ZB], [b[0], Y0, ZB], [a[0], Y0, ZB], 'concreto', GRIS);
  }
  const domo = (i, j) => {
    const t = Math.PI * i / N, f = (Math.PI / 2) * j / M;
    return [CX - RX * Math.cos(t) * Math.cos(f), Y0 + RY * Math.sin(f), W - RZ * Math.sin(t) * Math.cos(f)];
  };
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < M; j++) {
      cuad(domo(i, j), domo(i + 1, j), domo(i + 1, j + 1), domo(i, j + 1), 'metal', i % 2 ? 0x82888a : 0x757b7d);
    }
  }

  // ---------- white street grille enclosing the forecourt ----------
  const barra = (x0, y0, x1, y1, z, w) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'metal', BLANCO);
  };
  // plinth and rails
  caja(0, 9.9, 0, 0.18, ZF, ZF + 0.14, 'concreto', 0xb9bab7);
  for (const y of [0.95, 2.3, 3.1]) caja(0, 9.9, y, y + 0.07, ZF + 0.02, ZF + 0.09, 'metal', BLANCO);
  caja(0, 9.9, 3.68, 3.76, ZF, ZF + 0.12, 'metal', BLANCO);
  const E = [0.1, 1.5, 2.9, 4.3, 5.7, 7.0, 8.4, 9.8];
  for (let k = 0; k < E.length; k++) {
    caja(E[k] - 0.05, E[k] + 0.05, 0, 3.8, ZF, ZF + 0.12, 'metal', k === 0 ? TURQ : BLANCO);
  }
  for (let k = 0; k < 7; k++) {
    const a = E[k], b = E[k + 1], n = 8, d = (b - a) / n;
    if (k === 4) {
      // solid lower door leaf with bars above
      caja(a + 0.05, b - 0.05, 0.1, 2.3, ZF + 0.01, ZF + 0.08, 'metal', 0xdadcda);
      rejilla(a + 0.08, b - 0.08, 0.2, 2.25, 2, 3, (x0, x1, y0, y1) => {
        pano('frente', x0, x1, y0, y1, ZF, 'metal', 0xc7cac9);
      }, { margenX: 0.05, margenY: 0.05 });
      for (let i = 1; i < n; i++) barra(a + i * d, 2.3, a + i * d, 3.15, ZF + 0.05, 0.03);
      continue;
    }
    for (let i = 1; i < n; i++) {
      caja(a + i * d - 0.015, a + i * d + 0.015, 0.15, 3.15, ZF + 0.035, ZF + 0.065, 'metal', BLANCO);
    }
    // ornamental diamonds
    for (let c = 0; c < 2; c++) {
      const x0 = a + d * (c * 4 + 0.5), x1 = x0 + 3 * d, xm = (x0 + x1) / 2;
      for (let r = 0; r < 3; r++) {
        const y0 = 0.98 + r * 0.45, y1 = y0 + 0.45, ym = (y0 + y1) / 2;
        barra(x0, ym, xm, y1, ZF + 0.03, 0.035);
        barra(xm, y1, x1, ym, ZF + 0.03, 0.035);
        barra(x1, ym, xm, y0, ZF + 0.03, 0.035);
        barra(xm, y0, x0, ym, ZF + 0.03, 0.035);
      }
      barra(x0, 0.2, x1, 0.95, ZF + 0.03, 0.03);
      barra(x1, 0.2, x0, 0.95, ZF + 0.03, 0.03);
    }
  }
  // dense slatted crest
  for (let i = 0; i < 66; i++) {
    const x = 0.02 + i * 0.15;
    caja(x, x + 0.085, 3.12, 3.9, ZF - 0.03, ZF + 0.02, 'metal', BLANCO);
  }
  // light roof over the forecourt
  cuad([0, 3.72, ZF + 0.1], [9.9, 3.72, ZF + 0.1], [9.9, 3.85, 1.02], [0, 3.85, 1.02], 'metal', 0xb9bdbd);

  // left return: lattice with turquoise corner post
  caja(0, 0.3, 0, 3.5, ZF + 0.02, ZF + 0.4, 'liso', TURQ);
  caja(0, 0.1, 0, 0.25, ZF + 0.3, W, 'concreto', TURQ);
  for (const y of [1.3, 2.4, 3.1, 3.7]) caja(0.01, 0.08, y, y + 0.07, ZF + 0.1, W, 'metal', BLANCO);
  for (let i = 0; i < 14; i++) {
    const z = -0.85 + i * 0.15;
    caja(0.03, 0.06, 0.2, 3.75, z, z + 0.03, 'metal', BLANCO);
  }
  for (let i = 0; i < 4; i++) {
    for (let r = 0; r < 5; r++) {
      const z0 = -0.88 + i * 0.52, z1 = z0 + 0.52, y0 = 0.25 + r * 0.57, y1 = y0 + 0.57;
      cuad([0.02, y0, z0], [0.02, y0 + 0.05, z0], [0.02, y1, z1], [0.02, y1 - 0.05, z1], 'metal', BLANCO);
      cuad([0.02, y1, z0], [0.02, y1 - 0.05, z0], [0.02, y0, z1], [0.02, y0 + 0.05, z1], 'metal', BLANCO);
    }
  }
  // right return: blank wall with slatted crest
  caja(9.78, 9.9, 0, 3.1, ZF + 0.1, W, 'concreto', 0xa9aaa7);
  caja(9.8, 9.88, 3.1, 3.76, ZF + 0.1, W, 'metal', 0xc9cccb);
  for (let i = 0; i < 16; i++) {
    const z = ZF + 0.12 + i * 0.15;
    caja(9.84, 9.9, 3.05, 3.88, z, z + 0.085, 'metal', BLANCO);
  }

  // sale / rental banner on the grille
  caja(5.85, 7.15, 2.5, 3.1, ZF - 0.03, ZF + 0.06, 'liso', 0xe8e6e2);
  aviso('frente', 5.87, 7.13, 2.52, 3.08, ZF - 0.045, 'SE ARRIENDA', { fondo: 0xe9e4e0, tinta: 0xb8322f });

  // ---------- back ----------
  ventana('fondo', 0.9, 3.4, 4.4, 5.8, 13, { vidrio: VID, marco: BLANCO, nx: 3 });
  ventana('fondo', 6.4, 8.9, 4.4, 5.8, 13, { vidrio: VID, marco: BLANCO, nx: 3 });
  ventana('fondo', 1.0, 3.2, 1.1, 2.5, 16.2, { vidrio: VID, marco: BLANCO, nx: 2, saliente: 0 });
  ventana('fondo', 6.6, 8.8, 1.1, 2.5, 16.2, { vidrio: VID, marco: BLANCO, nx: 2, saliente: 0 });
}
