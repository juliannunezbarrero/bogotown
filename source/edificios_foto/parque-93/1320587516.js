export const medidas = { ancho: 20, fondo: 20.9, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2a2c32, FASCIA = 0x383b42, OSC = 0x1d1f23;
  const MURO = 0xcdc7ba, MURO2 = 0xb3ac9e, CREMA = 0xd9d2c3, OXIDO = 0xa8754a;
  const VID = 0x39434b;
  const HM = 3.1, XG = 6.6, ZC = 5.5;
  const rnd = (i, j) => { const s = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453; return s - Math.floor(s); };

  // ---------- front yard and boundary walls ----------
  caja(0, 20, 0, 0.08, 0, ZC, 'concreto', 0x8f8b82);
  caja(0, 0.2, 0, HM, 0.25, ZC, 'concreto', MURO);
  caja(19.8, 20, 0, HM, 0.25, ZC, 'concreto', MURO);
  // ivy-covered front wall
  caja(XG, 20, 0, HM, 0, 0.25, 'concreto', MURO);
  caja(XG, 20, HM, HM + 0.06, -0.04, 0.29, 'concreto', MURO2);
  // stone footing
  caja(XG + 0.2, 20, 0, 0.42, -0.12, 0, 'concreto', 0x6d6455);
  for (let i = 0; i < 26; i++) {
    const a = XG + 0.25 + i * 0.505;
    pano('frente', a, a + 0.44, 0.04 + 0.04 * rnd(i, 1), 0.38, -0.13, 'concreto', rnd(i, 2) > 0.5 ? 0x7d7362 : 0x5f584b);
  }

  // ---------- gate section ----------
  caja(0, XG, 2.4, HM, 0, 0.25, 'concreto', MURO);
  caja(0, XG, HM, HM + 0.06, -0.04, 0.29, 'concreto', MURO2);
  caja(0, XG, 2.4, 2.58, -0.05, 0, 'concreto', MURO2);
  // weather stains
  for (let i = 0; i < 16; i++) {
    const a = 0.1 + i * 0.4;
    pano('frente', a, a + 0.2 + 0.15 * rnd(i, 5), HM - 0.08 - 0.22 * rnd(i, 6), HM, -0.01, 'concreto', 0xa7a093);
  }
  caja(0, 0.12, 0, 2.4, 0, 0.25, 'concreto', MURO);
  caja(XG - 0.15, XG, 0, 2.4, 0, 0.25, 'concreto', MURO);
  const hojas = [[0.12, 2.62], [2.62, 4.55], [4.55, XG - 0.15]];
  hojas.forEach(([a, b], k) => {
    caja(a, b, 0.05, 2.4, 0.12, 0.17, 'metal', CREMA);
    // rust patches
    const n = Math.round((b - a) / 0.16);
    const w = (b - a - 0.16) / n;
    for (let i = 0; i < n; i++) {
      const x = a + 0.08 + i * w;
      const h = 0.4 + 1.1 * rnd(i + k * 20, 3);
      if (rnd(i, k + 8) > 0.35) pano('frente', x, x + w, 0.15, h, 0.112, 'metal', rnd(i, k) > 0.5 ? 0xb98d63 : 0xc7ab88);
      caja(x + w / 2 - 0.012, x + w / 2 + 0.012, 0.1, 2.35, 0.07, 0.12, 'metal', 0xe3ddd0);
    }
    // frame
    caja(a, a + 0.08, 0.02, 2.4, 0.03, 0.17, 'metal', 0xe6e1d6);
    caja(b - 0.08, b, 0.02, 2.4, 0.03, 0.17, 'metal', 0xe6e1d6);
    [0.05, 0.36, 2.02, 2.32].forEach((y, q) =>
      caja(a + 0.08, b - 0.08, y, y + 0.05, 0.05, 0.12, 'metal', q < 2 ? OXIDO : 0xd5c9b4));
    // rings along the top and bottom bands
    const m = Math.round((b - a) / 0.24);
    for (let i = 0; i < m; i++) {
      const c = a + 0.1 + (i + 0.5) * (b - a - 0.2) / m;
      [0.23, 2.19].forEach(y => {
        const r = 0.085;
        cuad([c - r, y, 0.06], [c, y - r, 0.06], [c + r, y, 0.06], [c, y + r, 0.06], 'metal', y < 1 ? OXIDO : 0xbfae95);
      });
    }
    // scroll ornaments
    const s = k === 0 ? 3 : 2;
    for (let i = 0; i < s; i++) {
      const c = a + (i + 0.5) * (b - a) / s;
      [[-0.09, 0.1], [0.09, 0.1], [-0.09, -0.1], [0.09, -0.1]].forEach(([dx, dy]) => {
        const r = 0.085, x = c + dx, y = 1.22 + dy;
        cuad([x - r, y, 0.055], [x, y - r, 0.055], [x + r, y, 0.055], [x, y + r, 0.055], 'metal', 0x9d8f7c);
        cuad([x - 0.04, y, 0.05], [x, y - 0.04, 0.05], [x + 0.04, y, 0.05], [x, y + 0.04, 0.05], 'metal', CREMA);
      });
      caja(c - 0.17, c + 0.17, 1.2, 1.24, 0.045, 0.12, 'metal', 0xa89a86);
    }
  });

  // ---------- ivy: dense below, thinner near the top ----------
  const verdes = [0x2f4424, 0x3a532b, 0x28391f, 0x456033, 0x334a28];
  const nx = 40, ny = 8, x0 = XG - 0.1, dx = (20 - x0) / nx, y0 = 0.36, dy = (HM + 0.02 - y0) / ny;
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < ny; j++) {
      const r = rnd(i + 3, j + 11);
      if (j === ny - 1 && r < 0.3) continue;
      if (j === ny - 2 && r < 0.1) continue;
      const t = (j < 5 ? 0.25 : 0.1) + 0.13 * rnd(i + 50, j);
      const a = x0 + i * dx, b = y0 + j * dy;
      const low = j === 0 ? 0.14 * r : 0;
      caja(a, a + dx, b + low, b + dy, -t, 0.02, 'liso', verdes[Math.floor(rnd(i, j + 30) * 5)]);
      // leaf clusters
      for (let q = 0; q < 3; q++) {
        const cx = a + dx * (0.2 + 0.6 * rnd(i * 3 + q, j + 60));
        const cy = b + dy * (0.25 + 0.5 * rnd(i * 3 + q, j + 90));
        const s = 0.07;
        cuad([cx - s, cy, -t - 0.005], [cx, cy - s, -t - 0.02], [cx + s, cy, -t - 0.005], [cx, cy + s, -t],
          'liso', q === 0 ? 0x5d7a45 : verdes[(i + j + q) % 5]);
      }
    }
  }

  // ---------- main house: low, dark, two storeys behind the wall ----------
  caja(0, 20, 0, 5.1, ZC, 20.9, 'liso', NEGRO);
  // projecting flat roof with a deep fascia
  caja(0, 20, 5.1, 5.5, ZC - 1.1, 20.9, 'liso', FASCIA);
  caja(0, 20, 5.5, 5.56, ZC - 1.15, ZC - 0.95, 'metal', 0x4a4e56);
  techo(0.2, 19.8, ZC - 0.9, 20.7, 5.51, 'concreto', 0x55565a);
  // roof edge parapets
  caja(0, 0.2, 5.5, 5.7, ZC - 0.95, 20.9, 'liso', FASCIA);
  caja(19.8, 20, 5.5, 5.7, ZC - 0.95, 20.9, 'liso', FASCIA);
  caja(0.2, 19.8, 5.5, 5.7, 20.7, 20.9, 'liso', FASCIA);
  // intermediate slab band and columns under the eave
  caja(0, 20, 2.6, 2.8, ZC - 0.12, ZC, 'liso', FASCIA);
  [0.1, 6.4, 13, 19.65].forEach(x => caja(x, x + 0.25, 0, 5.1, ZC - 0.9, ZC - 0.65, 'metal', OSC));

  // sloping dark parapet at the left of the roof
  const zp = 7.2, zq = 7.5;
  cuad([0, 5.5, zp], [5, 5.5, zp], [5, 5.65, zp], [0, 7.1, zp], 'liso', 0x40434b);
  cuad([0, 5.5, zq], [5, 5.5, zq], [5, 5.65, zq], [0, 7.1, zq], 'liso', 0x40434b);
  cuad([0, 7.1, zp], [5, 5.65, zp], [5, 5.65, zq], [0, 7.1, zq], 'liso', 0x555962);
  cuad([0, 5.5, zp], [0, 5.5, zq], [0, 7.1, zq], [0, 7.1, zp], 'liso', 0x40434b);
  cuad([5, 5.5, zp], [5, 5.5, zq], [5, 5.65, zq], [5, 5.65, zp], 'liso', 0x40434b);

  // skylights and chimney
  caja(8.5, 11.5, 5.5, 5.8, 11, 13, 'metal', FASCIA);
  techo(8.62, 11.38, 11.12, 12.88, 5.81, 'vidrio', 0x5a6a74);
  caja(15.5, 16.3, 5.5, 6.5, 14, 14.8, 'concreto', 0x55575c);
  caja(15.4, 16.4, 6.5, 6.6, 13.9, 14.9, 'concreto', 0x3c3e43);

  // front windows, upper floor
  const op = { vidrio: VID, marco: OSC, nx: 3, ny: 1 };
  ventana('frente', 1.0, 2.0, 2.95, 4.8, ZC, { vidrio: VID, marco: OSC, nx: 1, ny: 2 });
  ventana('frente', 2.1, 5.2, 2.95, 4.8, ZC, op);
  // diamond security lattice on the left window
  for (let i = 0; i < 12; i++) {
    for (let d = 0; d < 2; d++) {
      const a = 2.15 + i * 0.25;
      for (let j = 0; j < 4; j++) {
        const b = 3.0 + j * 0.44, up = (i + j + d) % 2 === 0;
        if (d === 1) continue;
        const ya = up ? b : b + 0.44, yb = up ? b + 0.44 : b;
        cuad([a, ya, ZC - 0.065], [a + 0.25, yb, ZC - 0.065], [a + 0.25, yb + 0.03, ZC - 0.065], [a, ya + 0.03, ZC - 0.065], 'metal', 0x50545c);
      }
    }
  }
  ventana('frente', 7.1, 9.7, 2.95, 4.8, ZC, op);
  ventana('frente', 10.1, 12.7, 2.95, 4.8, ZC, op);
  ventana('frente', 13.6, 16.2, 2.95, 4.8, ZC, op);
  ventana('frente', 16.6, 19.2, 2.95, 4.8, ZC, op);

  // ground floor: garage door, entrance and yard windows
  caja(0.8, 5.6, 0.08, 2.4, ZC - 0.06, ZC, 'metal', 0x484b52);
  for (let i = 0; i < 7; i++) caja(0.8, 5.6, 0.35 + i * 0.29, 0.38 + i * 0.29, ZC - 0.09, ZC - 0.06, 'metal', OSC);
  caja(7.2, 8.4, 0.08, 2.35, ZC - 0.07, ZC, 'liso', 0x6a432b);
  caja(8.2, 8.26, 0.9, 1.4, ZC - 0.12, ZC - 0.07, 'metal', 0xb0b0aa);
  ventana('frente', 8.5, 9.2, 0.1, 2.35, ZC, { vidrio: VID, marco: OSC });
  ventana('frente', 10.1, 12.7, 0.5, 2.35, ZC, op);
  ventana('frente', 13.6, 16.2, 0.1, 2.35, ZC, op);
  ventana('frente', 16.6, 19.2, 0.1, 2.35, ZC, op);

  // ---------- back facade ----------
  rejilla(0.6, 19.4, 0.3, 5.0, 6, 2, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0 + 0.55, b1, 20.9, { vidrio: VID, marco: OSC, nx: 2 });
  }, { margenX: 0.4, margenY: 0.25 });

  // ---------- side party walls: blank, with faint panel joints ----------
  for (let i = 1; i < 5; i++) {
    const z = ZC + i * 3.08;
    pano('izq', z, z + 0.04, 0, 5.1, -0.005 + 0.005, 'liso', OSC);
    pano('der', z, z + 0.04, 0, 5.1, 20, 'liso', OSC);
  }
}
