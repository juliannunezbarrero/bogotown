export const medidas = { ancho: 18, fondo: 34.7, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb9785a, BR2 = 0xa96a4e, BRL = 0xc48566, JUNTA = 0x8a543e;
  const PIEDRA = [0xc9bd98, 0xbdb089, 0xd3c8a8, 0xc4b48a, 0xb8ad8e];
  const CONC = 0xb0a894, MAD = 0x7a3b22, MAD2 = 0x8f4a2c, HIERRO = 0x3a2a24;
  const VID = 0x6f7f86, VIDO = 0x3c4a48, MARCO = 0x5a4636, TEJA = 0x6b5146;
  const F = [3.6, 6.5, 9.4, 12.3], R = 15.2;
  const TX0 = 0.9, TX1 = 13.6, TZ1 = 28;

  // railing along any straight segment, standing on height y
  const riel = (a, b, y, h, n) => {
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t;
      caja(x - 0.013, x + 0.013, y - 0.02, y + h, z - 0.013, z + 0.013, 'metal', HIERRO);
    }
    for (const r of [0.08, h - 0.05]) {
      cuad([a[0], y + r, a[1]], [b[0], y + r, b[1]], [b[0], y + r + 0.05, b[1]], [a[0], y + r + 0.05, a[1]], 'metal', HIERRO);
    }
  };

  // ---------- GROUND FLOOR ----------
  caja(0, 13.6, 0, 3.2, 1.9, 29.5, 'ladrillo', BR);
  caja(0, 1.3, 0, 3.2, 1.2, 1.9, 'ladrillo', BR);
  caja(1.3, 4.7, 2.85, 3.2, 1.2, 1.9, 'ladrillo', BR2);
  caja(4.7, 13.6, 0, 3.2, 1.2, 1.9, 'ladrillo', BR);
  caja(13.6, 18, 0, 3.2, 1.6, 29.5, 'ladrillo', BR);
  caja(6.4, 18, 0, 3.2, 29.5, 34.7, 'ladrillo', BR2);
  techo(6.4, 18, 29.5, 34.7, 3.21, 'concreto', 0x8d877c);
  techo(13.6, 18, 1.6, 29.5, 3.21, 'concreto', 0x9a7a68);

  // horizontal grooves in the brick
  for (let k = 1; k <= 5; k++) {
    const y = k * 0.52;
    pano('frente', 0, 1.3, y, y + 0.035, 1.19, 'liso', JUNTA);
    pano('frente', 4.7, y > 2.3 ? 7.8 : 9.8, y, y + 0.035, 1.19, 'liso', JUNTA);
    pano('frente', 12.9, 13.6, y, y + 0.035, 1.19, 'liso', JUNTA);
    pano('izq', 1.2, 14, y, y + 0.035, -0.0 + 0.0, 'liso', JUNTA);
  }

  // panelled wooden garage door
  caja(1.3, 4.7, 0, 2.85, 1.78, 1.9, 'liso', MAD);
  rejilla(1.4, 4.6, 0.08, 2.35, 4, 5, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 1.73, 1.78, 'liso', MAD2);
    pano('frente', a0 + 0.1, a1 - 0.1, y0 + 0.08, y1 - 0.08, 1.725, 'liso', MAD);
  }, { margenX: 0.06, margenY: 0.05 });
  ventana('frente', 1.4, 4.6, 2.45, 2.8, 1.78, { vidrio: 0x2c3030, marco: MAD, nx: 4, ny: 1 });

  // small window and lobby window
  ventana('frente', 7.85, 8.55, 2.4, 3.05, 1.2, { vidrio: VIDO, marco: MARCO });
  ventana('frente', 9.9, 12.8, 0.65, 2.5, 1.2, { vidrio: VIDO, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 9.9, 12.8, 2.5, 3.1, 1.2, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });

  // stone name sign
  caja(6.9, 9.2, 0, 1.75, 1.0, 1.2, 'concreto', 0xcdc6b2);
  aviso('frente', 7.0, 9.1, 0.95, 1.65, 0.985, 'EL CEDRO', { fondo: 0xcdc6b2, tinta: 0x6b5a3a });

  // ---------- ENTRANCE (right, one storey with planter terrace) ----------
  caja(13.6, 14.1, 0, 3.2, 0.75, 1.6, 'ladrillo', BR);
  caja(17.1, 18, 0, 3.2, 0.75, 1.6, 'ladrillo', BR);
  caja(14.1, 17.1, 2.85, 3.2, 0.75, 1.6, 'ladrillo', BR2);
  caja(14.1, 17.1, 0, 0.15, 0.75, 1.6, 'concreto', 0xa39a8a);
  caja(14.1, 17.1, 0.15, 0.3, 1.1, 1.6, 'ladrillo', BR2);
  caja(14.1, 17.1, 0.3, 2.85, 1.5, 1.6, 'liso', MAD);
  for (const x of [14.55, 15.65]) {
    caja(x, x + 1.05, 0.32, 2.7, 1.44, 1.5, 'liso', MAD2);
    ventana('frente', x + 0.17, x + 0.88, 1.2, 2.55, 1.44, { vidrio: VID, marco: MAD, nx: 3, ny: 4, grosor: 0.04, saliente: 0.03 });
    caja(x + 0.17, x + 0.88, 0.45, 1.05, 1.41, 1.44, 'liso', MAD);
  }
  ventana('frente', 14.15, 14.5, 0.9, 2.6, 1.5, { vidrio: VID, marco: MAD, nx: 1, ny: 4, grosor: 0.04 });
  ventana('frente', 16.75, 17.08, 0.9, 2.6, 1.5, { vidrio: VID, marco: MAD, nx: 1, ny: 4, grosor: 0.04 });
  caja(13.85, 17.4, 3.0, 4.35, 0.62, 0.78, 'concreto', 0xb5ae9c);
  caja(13.6, 17.4, 3.2, 4.2, 0.78, 1.3, 'concreto', 0xa59d8b);
  baranda('frente', 13.85, 17.4, 4.35, 0.7, { alto: 0.9, color: HIERRO, cada: 0.16 });
  caja(17.4, 17.8, 3.2, 5.3, 0.75, 1.2, 'ladrillo', BR);
  caja(17.8, 18, 3.2, 4.4, 0.75, 29.5, 'ladrillo', BR2);

  // ---------- TOWER MASSING ----------
  caja(TX0, TX1, 3.2, R, 2.7, TZ1, 'ladrillo', BR);
  caja(7.0, TX1, 3.2, R, 0.7, 2.7, 'ladrillo', BR);
  caja(3.7, 4.1, 3.2, R, 0.7, 2.7, 'ladrillo', BR);
  pano('frente', 7.0, TX1, 3.2, 3.42, 0.69, 'ladrillo', BRL);

  // ---------- LEFT BAY, chamfered corner, strip windows ----------
  const banda = (y0, y1) => {
    caja(2.0, 3.7, y0, y1, 0.7, 2.7, 'ladrillo', BR);
    cuad([0.9, y0, 2.7], [2.0, y0, 0.7], [2.0, y1, 0.7], [0.9, y1, 2.7], 'ladrillo', BR);
    for (const y of [y0, y1]) {
      cuad([0.9, y, 2.7], [1.45, y, 1.7], [2.0, y, 0.7], [2.0, y, 2.7], 'ladrillo', BR2);
    }
    // soldier course on top edge
    pano('frente', 2.0, 3.7, y1 - 0.2, y1, 0.69, 'ladrillo', BRL);
  };
  banda(3.2, 4.2);
  banda(5.85, 7.1);
  banda(8.75, 10.0);
  banda(11.65, 12.9);
  for (let i = 0; i < 3; i++) {
    const y0 = F[i] + 0.6, y1 = F[i] + 2.25;
    const v = i === 1 ? 0xaeb4b2 : (i === 0 ? VIDO : VID);
    caja(2.15, 3.7, y0, y1, 1.05, 2.7, 'liso', MARCO);
    ventana('frente', 2.15, 3.7, y0, y1, 1.05, { vidrio: v, marco: MARCO, nx: 2, ny: 1 });
    cuad([1.24, y0, 2.7], [2.15, y0, 1.05], [2.15, y1, 1.05], [1.24, y1, 2.7], 'vidrio', v);
    for (const t of [0.02, 0.5, 0.97]) {
      const x = 1.24 + 0.91 * t, z = 2.7 - 1.65 * t;
      caja(x - 0.035, x + 0.035, y0, y1, z - 0.035, z + 0.035, 'metal', MARCO);
    }
  }
  // terrace on top of the bay
  riel([2.03, 0.78], [3.7, 0.78], 12.9, 0.6, 11);
  riel([0.98, 2.68], [2.03, 0.78], 12.9, 0.6, 13);
  ventana('frente', 1.4, 3.4, 12.95, 14.6, 2.7, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });

  // ---------- BALCONY COLUMN ----------
  for (let i = 0; i < 4; i++) {
    const f = F[i];
    caja(4.1, 7.0, f - 0.4, f, 0.7, 2.7, 'concreto', 0xb9ac94);
    ventana('frente', 4.7, 6.7, f, f + 2.2, 2.7, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    if (i === 0) {
      for (let k = 0; k <= 12; k++) {
        const x = 4.75 + k * 0.158;
        caja(x - 0.012, x + 0.012, f, f + 2.15, 2.6, 2.7, 'metal', HIERRO);
      }
    }
  }
  caja(4.1, 7.0, 14.85, R, 0.7, 2.7, 'concreto', 0xb9ac94);

  // lowest balcony: straight front
  {
    const f = F[0], y0 = f - 0.4, y1 = f + 0.65;
    caja(3.6, 7.2, y0, f, 0.0, 0.7, 'concreto', 0xb9ac94);
    caja(3.6, 7.2, f, y1, 0.0, 0.12, 'concreto', PIEDRA[0]);
    caja(3.6, 3.72, f, y1, 0.12, 0.7, 'concreto', PIEDRA[1]);
    caja(7.08, 7.2, f, y1, 0.12, 0.7, 'concreto', PIEDRA[1]);
    rejilla(3.6, 7.2, y0, y1, 8, 3, (a0, a1, b0, b1, c, r) => {
      pano('frente', a0, a1, b0, b1, -0.01, 'concreto', PIEDRA[(c * 3 + r * 2) % 5]);
    }, { margenX: 0, margenY: 0 });
    riel([3.66, 0.06], [7.14, 0.06], y1, 0.55, 24);
    riel([3.66, 0.06], [3.66, 0.7], y1, 0.55, 4);
    riel([7.14, 0.06], [7.14, 0.7], y1, 0.55, 4);
  }
  // upper balconies: bowed stone parapets
  const N = 10, curva = [];
  for (let k = 0; k <= N; k++) {
    const t = k / N;
    curva.push([3.6 + 3.6 * t, 0.45 - 0.95 * (1 - (2 * t - 1) * (2 * t - 1))]);
  }
  for (let i = 1; i < 4; i++) {
    const f = F[i], y0 = f - 0.4, y1 = f + 0.65, h = (y1 - y0) / 3;
    for (let k = 0; k < N; k++) {
      const a = curva[k], b = curva[k + 1];
      for (let r = 0; r < 3; r++) {
        const u = y0 + r * h, w = u + h;
        cuad([a[0], u, a[1]], [b[0], u, b[1]], [b[0], w, b[1]], [a[0], w, a[1]], 'concreto', PIEDRA[(k * 3 + r * 2 + i) % 5]);
      }
      for (const y of [y0, f]) {
        cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, 0.7], [a[0], y, 0.7], 'concreto', 0xb9ac94);
      }
      riel(a, b, y1, 0.55, 3);
    }
    for (const x of [3.6, 7.2]) {
      cuad([x, y0, 0.45], [x, y0, 0.7], [x, y1, 0.7], [x, y1, 0.45], 'concreto', PIEDRA[1]);
      riel([x, 0.45], [x, 0.69], y1, 0.55, 2);
    }
  }

  // ---------- MAIN WINDOWS with stepped brick surround ----------
  for (let i = 0; i < 4; i++) {
    const y0 = F[i] + 0.6, y1 = F[i] + 2.3, a0 = 8.5, a1 = 12.1;
    caja(a0 - 0.4, a0, y0 - 0.35, y1 + 0.25, 0.56, 0.7, 'ladrillo', BRL);
    caja(a1, a1 + 0.4, y0 - 0.35, y1 + 0.25, 0.56, 0.7, 'ladrillo', BRL);
    caja(a0, a1, y1, y1 + 0.25, 0.56, 0.7, 'ladrillo', BRL);
    caja(a0, a1, y0 - 0.35, y0, 0.56, 0.7, 'ladrillo', BRL);
    caja(a0 - 0.5, a1 + 0.5, y0 - 0.47, y0 - 0.35, 0.5, 0.7, 'ladrillo', BR2);
    ventana('frente', a0, a1, y0, y1, 0.7, { vidrio: i % 2 ? VID : 0x9aa5a6, marco: MARCO, saliente: 0.05 });
    for (const x of [a0 + 0.75, a1 - 0.75]) caja(x - 0.03, x + 0.03, y0, y1, 0.64, 0.7, 'metal', MARCO);
  }

  // ---------- LEFT SIDE: terrace, chimney, windows ----------
  techo(0, 0.9, 1.2, 29.5, 3.21, 'concreto', 0x9a7a68);
  caja(0, 1.6, 3.2, 4.1, 1.2, 1.4, 'ladrillo', BR);
  caja(0, 0.18, 3.2, 4.1, 1.4, 29.5, 'ladrillo', BR);
  baranda('frente', 0, 1.3, 4.1, 1.3, { alto: 1.1, color: HIERRO, cada: 0.15 });
  baranda('izq', 1.4, 14, 4.1, 0.09, { alto: 1.1, color: HIERRO, cada: 0.2 });
  caja(0.3, 0.9, 3.2, 16.3, 3.3, 4.8, 'ladrillo', BR);
  caja(0.25, 0.95, 16.3, 16.42, 3.25, 4.85, 'concreto', CONC);
  for (const z of [3.65, 4.05, 4.45]) {
    caja(0.49, 0.71, 16.42, 17.4, z - 0.11, z + 0.11, 'metal', 0x6d6a58);
    caja(0.44, 0.76, 17.4, 17.58, z - 0.16, z + 0.16, 'metal', 0x57564a);
  }
  for (let i = 0; i < 4; i++) {
    const f = F[i];
    for (const z of [6.2, 9.2, 16, 19.5, 23.5]) {
      ventana('izq', z, z + 1.3, f + 0.8, f + 2.3, TX0, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    }
    ventana('izq', 12.3, 14.3, f + 0.05, f + 2.3, TX0, { vidrio: VIDO, marco: MARCO, nx: 2, ny: 1 });
    if (i > 0) {
      caja(0.2, 0.9, f - 0.3, f, 12, 14.6, 'concreto', PIEDRA[1]);
      caja(0.2, 0.32, f, f + 0.6, 12, 14.6, 'concreto', PIEDRA[0]);
      baranda('izq', 12, 14.6, f + 0.6, 0.26, { alto: 0.45, color: HIERRO, cada: 0.2 });
    }
  }

  // ---------- RIGHT SIDE: blank brick near the street, windows behind ----------
  for (let i = 0; i < 4; i++) {
    const f = F[i];
    for (const z of [9.5, 13.5, 18, 22.5]) {
      ventana('der', z, z + 1.8, f + 0.7, f + 2.3, TX1, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    }
  }

  // ---------- BACK ----------
  for (let i = 0; i < 4; i++) {
    const f = F[i];
    for (const x of [1.8, 5.8, 9.8]) {
      ventana('fondo', x, x + 2.8, f + 0.7, f + 2.3, TZ1, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    }
    pano('fondo', TX0, TX1, f - 0.3, f - 0.05, TZ1 + 0.01, 'concreto', CONC);
  }
  for (const x of [8, 12, 15]) {
    ventana('fondo', x, x + 1.8, 0.9, 2.5, 34.62, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  }

  // ---------- ROOF ----------
  caja(3.6, 13.8, R, 15.6, 0.3, 2.5, 'concreto', CONC);
  caja(0.7, 13.8, R, 15.6, 2.5, 28.2, 'concreto', CONC);
  techo(0.9, 13.6, 2.7, 28, 15.61, 'concreto', 0x8b857a);
  // set-back roof volume with tiled slopes
  caja(6.5, 12.8, 15.6, 16.4, 9, 17, 'ladrillo', BR2);
  inclinado(6.4, 12.9, 16.35, 8.9, 17.3, 13, 'liso', TEJA);
  inclinado(6.4, 12.9, 17.3, 13, 16.35, 17.1, 'liso', TEJA);
  for (const x of [6.5, 12.8]) {
    cuad([x, 16.35, 9], [x, 16.35, 17], [x, 17.27, 13.05], [x, 17.27, 12.95], 'ladrillo', BR2);
  }
  // slender flue seen from the right
  caja(11.6, 12.2, 15.6, 16.2, 5.2, 5.8, 'concreto', CONC);
  caja(11.8, 12.0, 16.2, 17.55, 5.4, 5.6, 'metal', 0x77695a);
}
