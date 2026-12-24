export const medidas = { ancho: 7.0, fondo: 18.6, alto: 5.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.0, D = 18.6, H = 5.6;
  const NAR = 0xd9592c, BLA = 0xe9e9ea, AMA = 0xf0a51e, GRI = 0xb9bcc0, OSC = 0x2b2c30;
  const MOR = 0x3a2a7c, LILA = 0x9a94d2, AZU = 0x24408f, ROJ = 0xc4302a, NEG = 0x17181a;
  const yS = 4.6, yB = 4.8;

  // ---------- CANOPY: white lower band and orange fascia ----------
  caja(0, W, yS, yB, -0.03, 0.14, 'liso', BLA);
  caja(0, W, yS, yB, D - 0.14, D, 'liso', BLA);
  caja(0, 0.14, yS, yB, 0.14, D - 0.14, 'liso', BLA);
  caja(W - 0.14, W, yS, yB, 0.14, D - 0.14, 'liso', BLA);
  caja(0.02, W - 0.02, yB, H, 0, 0.14, 'liso', NAR);
  caja(0.02, W - 0.02, yB, H, D - 0.14, D - 0.02, 'liso', NAR);
  caja(0.02, 0.14, yB, H, 0.14, D - 0.14, 'liso', NAR);
  caja(W - 0.14, W - 0.02, yB, H, 0.14, D - 0.14, 'liso', NAR);

  // Roof deck sunk behind the fascia, with sheet ribs and central gutter
  caja(0.14, W - 0.14, yS + 0.02, 5.25, 0.14, D - 0.14, 'metal', 0xa9adb0);
  for (let i = 0; i < 30; i++) {
    const z = 0.45 + i * 0.61;
    caja(0.14, W - 0.14, 5.25, 5.29, z, z + 0.06, 'metal', 0xc0c3c5);
  }
  caja(3.35, 3.65, 5.25, 5.33, 0.14, D - 0.14, 'metal', 0x85898c);

  // Slatted metal soffit
  const nS = 62, dz = (D - 0.2) / nS;
  for (let i = 0; i < nS; i++) {
    const z = 0.1 + i * dz;
    cuad([0.1, yS + 0.01, z], [W - 0.1, yS + 0.01, z], [W - 0.1, yS + 0.01, z + dz - 0.03], [0.1, yS + 0.01, z + dz - 0.03], 'liso', i % 2 ? 0xd9dad8 : 0xcfd0cf);
    cuad([0.1, yS + 0.015, z + dz - 0.03], [W - 0.1, yS + 0.015, z + dz - 0.03], [W - 0.1, yS + 0.015, z + dz], [0.1, yS + 0.015, z + dz], 'liso', 0x8f9294);
  }
  // Recessed luminaires
  for (const z of [2.7, 6.8, 11.6, 15.9]) for (const x of [1.4, 5.0]) {
    cuad([x, yS, z], [x + 0.6, yS, z], [x + 0.6, yS, z + 0.6], [x, yS, z + 0.6], 'liso', 0xfafaf2);
  }

  // ---------- MAIN FASCIA: white curved field, logo, raised letters ----------
  const curva = [[0.95, 4.8], [1.12, 4.98], [1.35, 5.15], [1.65, 5.31], [2.05, 5.46], [2.6, 5.6]];
  for (let i = 0; i < curva.length - 1; i++) {
    const a = curva[i], b = curva[i + 1];
    cuad([0.02, a[1], -0.015], [a[0], a[1], -0.015], [b[0], b[1], -0.015], [0.02, b[1], -0.015], 'liso', BLA);
  }

  // Extruded quadrilateral anchored to the fascia
  function prisma(p, zf, col, lado) {
    cuad([p[0][0], p[0][1], zf], [p[1][0], p[1][1], zf], [p[2][0], p[2][1], zf], [p[3][0], p[3][1], zf], 'liso', col);
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], a[1], zf], [b[0], b[1], zf], [b[0], b[1], 0], [a[0], a[1], 0], 'liso', lado);
    }
  }
  // Primax emblem
  prisma([[0.12, 5.2], [0.3, 5.02], [0.52, 5.24], [0.42, 5.46]], -0.1, NAR, 0x8b8d90);
  prisma([[0.42, 5.46], [0.5, 5.27], [0.78, 5.36], [0.98, 5.54]], -0.1, 0xc7452a, 0x8b8d90);
  prisma([[0.5, 5.27], [0.6, 5.07], [0.7, 5.1], [0.78, 5.36]], -0.08, 0x77797d, 0x5e6063);
  prisma([[0.46, 4.86], [0.8, 4.86], [0.68, 5.09], [0.6, 5.09]], -0.1, 0xc7452a, 0x8b8d90);

  // PRIMAX
  const y0 = 4.89, y1 = 5.5, s = 0.15, zL = -0.17;
  const LET = 0xf6f6f4, SOM = 0xb5b5b5;
  const barra = (xa, ya, xb, yb, w) => prisma([[xa, ya], [xa + w, ya], [xb + w, yb], [xb, yb]], zL, LET, SOM);
  const hor = (xa, xb, ya, yb) => prisma([[xa, ya], [xb, ya], [xb, yb], [xa, yb]], zL + 0.002, LET, SOM);
  let x = 2.1;
  // P
  barra(x, y0, x, y1, s);
  hor(x + s, x + 0.42, y1 - 0.13, y1);
  hor(x + s, x + 0.42, 5.08, 5.2);
  barra(x + 0.36, 5.12, x + 0.36, y1 - 0.04, 0.14);
  x += 0.59;
  // R
  barra(x, y0, x, y1, s);
  hor(x + s, x + 0.42, y1 - 0.13, y1);
  hor(x + s, x + 0.42, 5.1, 5.22);
  barra(x + 0.36, 5.14, x + 0.36, y1 - 0.04, 0.14);
  barra(x + 0.36, y0, x + 0.2, 5.12, 0.16);
  x += 0.61;
  // I
  barra(x, y0, x, y1, s);
  x += 0.24;
  // M
  barra(x, y0, x, y1, s);
  barra(x + 0.51, y0, x + 0.51, y1, s);
  barra(x + 0.26, 5.05, x + 0.05, y1, 0.14);
  barra(x + 0.26, 5.05, x + 0.47, y1, 0.14);
  x += 0.74;
  // A
  barra(x, y0, x + 0.21, y1, 0.16);
  barra(x + 0.44, y0, x + 0.23, y1, 0.16);
  hor(x + 0.15, x + 0.45, 5.0, 5.11);
  x += 0.66;
  // X
  barra(x, y0, x + 0.42, y1, 0.17);
  barra(x + 0.42, y0, x, y1, 0.17);

  // ---------- PROMOTIONAL BANNER hung from the soffit ----------
  caja(0.8, 6.6, 3.92, yS + 0.02, 1.6, 1.63, 'liso', LILA);
  aviso('frente', 0.82, 4.55, 4.24, 4.56, 1.585, 'TANQUEA, AHORRA Y PUNTO', { fondo: LILA, tinta: MOR });
  aviso('frente', 0.82, 4.55, 3.94, 4.24, 1.585, 'Acumula y redime AQUÍ', { fondo: LILA, tinta: MOR });
  pano('frente', 4.55, 6.6, 3.92, 4.6, 1.585, 'liso', MOR);
  aviso('frente', 5.2, 6.5, 4.22, 4.52, 1.575, 'Puntos', { fondo: MOR, tinta: 0xffffff });
  aviso('frente', 5.2, 6.1, 4.02, 4.2, 1.575, 'Colombia', { fondo: MOR, tinta: 0xffffff });
  // Round "P" badge
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 6, b = a + Math.PI / 6, r = 0.23, cx = 4.9, cy = 4.27;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), 1.575], [cx + r * Math.cos(b), cy + r * Math.sin(b), 1.575],
      [cx - r * Math.cos(a), cy - r * Math.sin(a), 1.575], [cx - r * Math.cos(b), cy - r * Math.sin(b), 1.575], 'liso', 0xffffff);
  }
  aviso('frente', 4.79, 5.01, 4.13, 4.41, 1.565, 'P', { fondo: 0xffffff, tinta: MOR });

  // ---------- PUMP ISLANDS ----------
  function manguera(xh, z, dir, col) {
    // nozzle and hanging hose, on the plane z
    const zf = dir < 0 ? z - 0.09 : z + 0.09;
    caja(xh - 0.05, xh + 0.05, 1.0, 1.28, Math.min(z, zf), Math.max(z, zf), 'liso', col);
    const p = [[0, 1.02], [0.03, 0.6], [0.09, 0.3], [0.17, 0.2], [0.25, 0.32], [0.27, 0.8], [0.27, 1.6]];
    const zh = dir < 0 ? z - 0.04 : z + 0.04;
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i], b = p[i + 1];
      cuad([xh + a[0] - 0.02, a[1], zh], [xh + a[0] + 0.025, a[1], zh], [xh + b[0] + 0.025, b[1], zh], [xh + b[0] - 0.02, b[1], zh], 'liso', NEG);
    }
    caja(xh + 0.24, xh + 0.3, 1.56, 1.64, Math.min(z, zf), Math.max(z, zf), 'metal', OSC);
  }

  function surtidor(xa, xb, zc) {
    const za = zc - 0.3, zb = zc + 0.3;
    caja(xa, xb, 0.15, 2.1, za, zb, 'metal', 0xcfd2d4);
    caja(xa - 0.04, xb + 0.04, 2.1, 2.28, za - 0.05, zb + 0.05, 'liso', BLA);
    for (const cara of ['frente', 'fondo']) {
      const f = cara === 'frente', p = f ? za : zb, e = f ? -0.012 : 0.012;
      pano(cara, xa + 0.05, xb - 0.05, 0.22, 0.85, p + e, 'liso', 0xe8e9ea);
      pano(cara, xa + 0.05, xb - 0.05, 0.22, 0.34, p + e * 2, 'liso', NAR);
      pano(cara, xa + 0.05, xb - 0.05, 0.9, 1.35, p + e, 'liso', 0x55595f);
      ventana(cara, xa + 0.06, xb - 0.06, 1.4, 2.05, p, { vidrio: 0x2a3a48, marco: 0xdfe1e3, grosor: 0.05, saliente: 0.03, ny: 2 });
      aviso(cara, xa + 0.1, xb - 0.1, 2.12, 2.26, f ? za - 0.062 : zb + 0.062, 'PRIMAX', { fondo: BLA, tinta: AZU });
      manguera(xa + 0.14, p, f ? -1 : 1, ROJ);
      manguera(xa + 0.52, p, f ? -1 : 1, 0x2d62b5);
    }
  }

  function defensa(xa, xb, zc) {
    // yellow hoop guards on both sides of the island end
    for (const z of [zc - 0.6, zc + 0.52]) {
      caja(xa, xa + 0.08, 0.1, 1.1, z, z + 0.08, 'metal', AMA);
      caja(xb - 0.08, xb, 0.1, 1.1, z, z + 0.08, 'metal', AMA);
      caja(xa, xb, 1.04, 1.13, z, z + 0.08, 'metal', AMA);
      cuad([xa, 1.04, z], [xb, 1.04, z], [xb, 1.04, z + 0.08], [xa, 1.04, z + 0.08], 'metal', AMA);
    }
  }

  function letrero(xa, xb, zc, der) {
    // blade signs fixed to the columns
    const ya = 3.12, yb = 3.8, za = zc - 0.07, zb = zc + 0.07;
    caja(xa, xb, ya, yb, za, zb, 'liso', der ? BLA : OSC);
    cuad([xa, ya, za], [xb, ya, za], [xb, ya, zb], [xa, ya, zb], 'liso', GRI);
    for (const cara of ['frente', 'fondo']) {
      const f = cara === 'frente', e = f ? -1 : 1, p = f ? za : zb;
      if (der) {
        pano(cara, xa, xa + 0.38, ya, yb, p + e * 0.01, 'liso', NAR);
        aviso(cara, xa + 0.08, xa + 0.3, ya + 0.17, yb - 0.17, p + e * 0.02, '3', { fondo: NAR, tinta: 0xffffff });
        cuad([xa + 0.4, ya + 0.05, p + e * 0.01], [xb - 0.22, ya + 0.05, p + e * 0.01], [xb - 0.03, yb - 0.05, p + e * 0.01], [xa + 0.4, yb - 0.05, p + e * 0.01], 'liso', AZU);
        aviso(cara, xa + 0.45, xb - 0.24, ya + 0.36, yb - 0.1, p + e * 0.02, 'Extra', { fondo: AZU, tinta: 0xffffff });
        aviso(cara, xa + 0.45, xb - 0.24, ya + 0.1, ya + 0.36, p + e * 0.02, 'G-Prix', { fondo: AZU, tinta: 0xffffff });
      } else {
        pano(cara, xb - 0.34, xb, ya, yb, p + e * 0.01, 'liso', NAR);
        aviso(cara, xa + 0.06, xb - 0.38, ya + 0.18, yb - 0.18, p + e * 0.02, 'Max Pro', { fondo: OSC, tinta: 0xffffff });
      }
    }
  }

  const islas = [4.6, 13.6];
  for (let k = 0; k < islas.length; k++) {
    const zc = islas[k];
    // Raised concrete island with yellow edge
    caja(0.45, 6.6, 0, 0.15, zc - 0.68, zc + 0.68, 'concreto', 0xa9a59c);
    for (const z of [zc - 0.7, zc + 0.68]) caja(0.45, 6.6, 0, 0.13, z, z + 0.02, 'liso', AMA);

    // Pair of yellow columns
    for (const xc of [2.5, 3.9]) {
      caja(xc, xc + 0.38, 0.1, yS + 0.05, zc - 0.2, zc + 0.2, 'liso', AMA);
      caja(xc - 0.05, xc + 0.43, 0.15, 0.27, zc - 0.25, zc + 0.25, 'liso', 0xd18d18);
    }

    surtidor(1.15, 2.05, zc);
    surtidor(4.7, 5.6, zc);

    // Orange cladding between pumps and columns
    caja(2.05, 2.5, 0.15, 1.35, zc - 0.2, zc + 0.2, 'liso', NAR);
    caja(4.28, 4.7, 0.15, 1.35, zc - 0.2, zc + 0.2, 'liso', NAR);
    for (const z of [zc - 0.2, zc + 0.2]) {
      cuad([2.05, 1.35, z], [2.5, 1.35, z], [2.5, 1.85, z], [2.05, 1.36, z], 'liso', GRI);
      cuad([4.28, 1.35, z], [4.7, 1.35, z], [4.7, 1.36, z], [4.28, 1.85, z], 'liso', GRI);
    }

    // Red glazed display cabinet between the columns
    caja(2.88, 3.9, 0.15, 1.95, zc - 0.28, zc + 0.28, 'liso', ROJ);
    ventana('frente', 2.96, 3.82, 0.35, 1.65, zc - 0.28, { vidrio: 0x3a4850, marco: 0xa82420, grosor: 0.06, saliente: 0.04, ny: 4 });
    ventana('fondo', 2.96, 3.82, 0.35, 1.65, zc + 0.28, { vidrio: 0x3a4850, marco: 0xa82420, grosor: 0.06, saliente: 0.04, ny: 4 });
    aviso('frente', 2.96, 3.82, 1.7, 1.91, zc - 0.295, 'LUBRICANTES', { fondo: ROJ, tinta: 0xffffff });

    // Planter box held between the columns
    caja(2.88, 3.9, 2.3, 2.42, zc - 0.2, zc + 0.2, 'liso', 0x3b3a34);
    cuad([2.88, 2.3, zc - 0.2], [3.9, 2.3, zc - 0.2], [3.9, 2.3, zc + 0.2], [2.88, 2.3, zc + 0.2], 'liso', 0x3b3a34);
    caja(2.88, 3.9, 2.42, 3.0, zc - 0.24, zc + 0.24, 'concreto', 0x34482a);

    letrero(1.4, 2.5, zc, false);
    letrero(4.28, 5.5, zc, true);

    // End guards
    defensa(5.75, 6.45, zc);
    defensa(0.55, 1.05, zc);

    // Advertising board on the end facing the right side
    const xp = 6.1;
    caja(xp - 0.08, xp, 0.15, 2.35, zc - 0.5, zc + 0.5, 'liso', 0xf1f1f3);
    if (k === 0) {
      const T = { fondo: 0xf1f1f3, tinta: AZU };
      aviso('der', zc - 0.44, zc + 0.44, 2.08, 2.3, xp + 0.012, 'TANQUEA', T);
      aviso('der', zc - 0.44, zc + 0.44, 1.86, 2.08, xp + 0.012, 'AHORRA', T);
      aviso('der', zc - 0.44, zc + 0.44, 1.64, 1.86, xp + 0.012, 'Y PUNTO', T);
      aviso('der', zc - 0.3, zc + 0.36, 1.46, 1.62, xp + 0.012, 'Puntos Colombia', { fondo: 0xf1f1f3, tinta: MOR });
      aviso('der', zc - 0.36, zc + 0.08, 1.14, 1.4, xp + 0.012, 'ACUMULA', { fondo: 0xe2622f, tinta: 0xffffff });
      // Yellow car and purple plane artwork
      pano('der', zc - 0.46, zc + 0.24, 0.78, 0.95, xp + 0.012, 'liso', 0xe9a33a);
      cuad([xp + 0.012, 0.95, zc - 0.36], [xp + 0.012, 0.95, zc + 0.14], [xp + 0.012, 1.09, zc + 0.04], [xp + 0.012, 1.09, zc - 0.26], 'liso', 0x3b3f55);
      cuad([xp + 0.02, 0.62, zc - 0.25], [xp + 0.02, 0.76, zc - 0.28], [xp + 0.02, 0.92, zc + 0.44], [xp + 0.02, 0.8, zc + 0.46], 'liso', 0x4a3fae);
      cuad([xp + 0.024, 0.5, zc - 0.08], [xp + 0.024, 0.54, zc + 0.04], [xp + 0.024, 1.08, zc + 0.3], [xp + 0.024, 1.04, zc + 0.18], 'liso', 0x5f55c8);
      for (let i = 0; i < 5; i++) {
        const z = zc + 0.14 + (i % 3) * 0.1, y = 1.12 + i * 0.05;
        pano('der', z, z + 0.05, y, y + 0.05, xp + 0.012, 'liso', AZU);
      }
    } else {
      aviso('der', zc - 0.44, zc + 0.44, 1.75, 2.15, xp + 0.012, 'PRIMAX', { fondo: 0xf1f1f3, tinta: AZU });
      pano('der', zc - 0.5, zc + 0.5, 0.15, 1.3, xp + 0.012, 'liso', NAR);
      cuad([xp + 0.012, 1.3, zc - 0.5], [xp + 0.012, 1.3, zc + 0.5], [xp + 0.012, 1.65, zc + 0.5], [xp + 0.012, 1.32, zc - 0.5], 'liso', NAR);
      // Orange plaque high on the rear pair of columns
      caja(3.86, 4.32, 3.0, 4.3, zc - 0.25, zc - 0.2, 'liso', NAR);
      aviso('frente', 3.88, 4.3, 3.55, 3.78, zc - 0.262, 'PRIMAX', { fondo: NAR, tinta: 0xffffff });
    }
  }
}
