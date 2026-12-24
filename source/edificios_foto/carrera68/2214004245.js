export const medidas = { ancho: 40.2, fondo: 11.9, alto: 13.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d5d6, GRIS = 0x9a9d9f, OCRE = 0xab9068, VERDE = 0x2f4a3b, VERDE2 = 0x263d31;
  const MARCO = 0x2b2624, VIDRIO = 0x4a5357, CORTINA = 0xb4b6b0, ZOCALO = 0x85888a;
  const H = 2.7, ALERO = 10.8, TOPE = 13.6;
  const F = 0.45, R = 1.7, B = 10.1, XI = 1.4, XD = 38.9;

  // ---------- main volumes ----------
  caja(XI, XD, 0, ALERO, R, B, 'ladrillo', BLANCO);
  const tramos = [[XI, 5.5], [8.2, 26.9], [30.1, XD]];
  for (const [a, b] of tramos) {
    caja(a, b, 0, ALERO, F, R, 'ladrillo', BLANCO);
    caja(a, b, 0, 0.35, F - 0.05, F, 'concreto', ZOCALO);
  }

  // ---------- front windows ----------
  const ventanaFrente = (c, w, y0, y1, k) => {
    const a = c - w / 2, b = c + w / 2;
    ventana('frente', a, b, y0, y1, F, { vidrio: VIDRIO, marco: MARCO, grosor: 0.08, nx: w > 1.8 ? 3 : 2 });
    // light curtains between the dark side panes
    if (k % 4 !== 3) {
      const m = w * 0.27, d = (k % 3 - 1) * 0.1;
      pano('frente', a + m + d, b - m + d, y0 + 0.1, y1 - 0.1, F - 0.05, 'vidrio', CORTINA);
    }
    caja(a - 0.08, b + 0.08, y0 - 0.1, y0, F - 0.09, F, 'concreto', GRIS);
  };
  const ejes = [[3.3, 1.6], [12.3, 1.65], [15.5, 1.65], [19.2, 2.1], [22.4, 1.6], [34.4, 1.7], [37.4, 1.6]];
  for (let p = 0; p < 4; p++) {
    ejes.forEach(([c, w], i) => {
      ventanaFrente(c, w, p * H + 0.9, p * H + 2.45, i * 2 + p);
    });
  }

  // ---------- recessed vertical bays ----------
  for (const [a, b] of [[5.5, 8.2], [26.9, 30.1]]) {
    for (let p = 0; p < 4; p++) {
      const y = p * H;
      caja(a, b, y, y + 0.85, R - 0.22, R, 'liso', GRIS);
      ventana('frente', a + 0.1, b - 0.1, y + 0.92, y + 2.45, R, { vidrio: VIDRIO, marco: MARCO, grosor: 0.08, nx: 4 });
      const w = b - a;
      pano('frente', a + w * 0.3, b - w * 0.3, y + 1.02, y + 2.35, R - 0.05, 'vidrio', CORTINA);
    }
  }

  // ---------- ochre side bays ----------
  // left
  caja(0.45, XI, 0, ALERO, 3.2, 6.1, 'liso', OCRE);
  // right
  caja(XD, 39.8, 0, ALERO, 5.75, 8.75, 'liso', OCRE);
  for (let p = 0; p < 4; p++) {
    const y0 = p * H + 0.9, y1 = p * H + 2.4;
    const o = { vidrio: VIDRIO, marco: MARCO, nx: 2 };
    ventana('izq', 3.85, 5.45, y0, y1, 0.45, o);
    ventana('izq', 7.6, 8.9, y0, y1, XI, o);
    ventana('der', 6.45, 8.05, y0, y1, 39.8, o);
    ventana('der', 2.6, 3.9, y0, y1, XD, o);
  }

  // ---------- rear stair and service bays ----------
  const cuerpos = [[4, 8.5, 11.25], [27.2, 31.8, 11.45]];
  for (const [a, b, z] of cuerpos) {
    caja(a, b, 0, ALERO, B, z, 'ladrillo', BLANCO);
    caja(a, b, ALERO, ALERO + 0.2, B, z, 'liso', VERDE2);
    const m = (a + b) / 2;
    for (let p = 0; p < 4; p++) {
      const y = p * H;
      if (p === 0) {
        ventana('fondo', m - 0.9, m + 0.9, 0.05, 2.35, z, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
        caja(m - 1.2, m + 1.2, 2.45, 2.6, z, z + 0.25, 'concreto', GRIS);
      } else {
        ventana('fondo', m - 1.1, m + 1.1, y + 0.9, y + 2.4, z, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
      }
    }
  }
  for (const c of [2.6, 10.3, 13.3, 16.3, 19.3, 22.3, 25.2, 33.9, 37]) {
    for (let p = 0; p < 4; p++) {
      ventana('fondo', c - 0.8, c + 0.8, p * H + 0.9, p * H + 2.4, B, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
    }
  }

  // ---------- green mansard storey ----------
  const x0 = 1.2, x1 = 39.1, z0 = 0.2, z1 = 10.3, d = 1.0, yb = ALERO + 0.12;
  caja(x0, x1, ALERO, yb, z0, z1, 'liso', VERDE2);
  caja(x0 + d, x1 - d, yb, TOPE, z0 + d, z1 - d, 'concreto', 0x6d7270);
  cuad([x0, yb, z0], [x1, yb, z0], [x1 - d, TOPE, z0 + d], [x0 + d, TOPE, z0 + d], 'liso', VERDE);
  cuad([x1, yb, z1], [x0, yb, z1], [x0 + d, TOPE, z1 - d], [x1 - d, TOPE, z1 - d], 'liso', VERDE);
  cuad([x0, yb, z1], [x0, yb, z0], [x0 + d, TOPE, z0 + d], [x0 + d, TOPE, z1 - d], 'liso', VERDE);
  cuad([x1, yb, z0], [x1, yb, z1], [x1 - d, TOPE, z1 - d], [x1 - d, TOPE, z0 + d], 'liso', VERDE);

  // mansard extended over the ochre bays
  const faldon = (xe, xm, xt, za, zb) => {
    caja(Math.min(xe, xm), Math.max(xe, xm), ALERO, yb, za, zb, 'liso', VERDE2);
    cuad([xe, yb, za], [xe, yb, zb], [xt, TOPE, zb], [xt, TOPE, za], 'liso', VERDE);
    for (const z of [za, zb]) {
      cuad([xe, yb, z], [xm, yb, z], [xt, TOPE, z], [(xe + xt) / 2, (yb + TOPE) / 2, z], 'liso', VERDE2);
    }
  };
  faldon(0.45, x0, x0 + d, 3.2, 6.1);
  faldon(39.8, x1, x1 - d, 5.75, 8.75);

  // metal trim around the flat roof
  caja(x0 + d, x1 - d, TOPE, TOPE + 0.12, z0 + d, z0 + d + 0.15, 'liso', VERDE2);
  caja(x0 + d, x1 - d, TOPE, TOPE + 0.12, z1 - d - 0.15, z1 - d, 'liso', VERDE2);
  caja(x0 + d, x0 + d + 0.15, TOPE, TOPE + 0.12, z0 + d + 0.15, z1 - d - 0.15, 'liso', VERDE2);
  caja(x1 - d - 0.15, x1 - d, TOPE, TOPE + 0.12, z0 + d + 0.15, z1 - d - 0.15, 'liso', VERDE2);

  // standing seams on the front and rear slopes
  for (let i = 1; i < 32; i++) {
    const x = x0 + d + (x1 - x0 - 2 * d) * i / 32;
    cuad([x - 0.025, yb, z0 - 0.02], [x + 0.025, yb, z0 - 0.02],
      [x + 0.025, TOPE, z0 + d - 0.02], [x - 0.025, TOPE, z0 + d - 0.02], 'liso', VERDE2);
    cuad([x + 0.025, yb, z1 + 0.02], [x - 0.025, yb, z1 + 0.02],
      [x - 0.025, TOPE, z1 - d + 0.02], [x + 0.025, TOPE, z1 - d + 0.02], 'liso', VERDE2);
  }

  // narrow dormer windows set into the slope
  const buhardas = [3.3, 6.85, 12.3, 15.5, 19.2, 22.4, 28.5, 34.4, 37.2];
  buhardas.forEach((c, i) => {
    const zf = 0.36, w = 0.55;
    caja(c - w - 0.1, c + w + 0.1, 11.25, 13.1, zf, 1.25, 'liso', VERDE2);
    ventana('frente', c - w, c + w, 11.4, 12.98, zf, { vidrio: i % 3 === 2 ? VIDRIO : CORTINA, marco: MARCO, nx: 2 });
    const zt = 10.14;
    caja(c - w - 0.1, c + w + 0.1, 11.25, 13.1, 9.25, zt, 'liso', VERDE2);
    ventana('fondo', c - w, c + w, 11.4, 12.98, zt, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  });
}
