export const medidas = { ancho: 10.2, fondo: 20.7, alto: 20.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.2, ZB = 20.6;
  const BRICK = 0xc6ae8f, BRICK2 = 0xb39a7c, CONC = 0x9c978b, PARTY = 0xbdb5a5;
  const BLACK = 0x1d1f22, BLUE = 0x4b6076, CURTAIN = 0x99a09f, GLASS = 0x59666d;
  const SOF = 3.7, PL = 0.9, TOP = 17.4, OL = 1.4, OR = 8.7, ZW = 1.5;
  const rnd = n => { const s = Math.sin(n * 12.9898 + 4.137) * 43758.5453; return s - Math.floor(s); };
  const soffit = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- main volumes ----------
  caja(0, W, 0, PL, 0, 3.2, 'concreto', 0xa39c8e);
  caja(0, W, 0, SOF, 3.2, ZB, 'concreto', PARTY);
  caja(0, W, SOF, 17.0, ZW, 5, 'ladrillo', BRICK);
  caja(0, W, SOF, 17.0, 5, ZB, 'concreto', PARTY);

  // ---------- brick frame of the facade ----------
  caja(0, OL, SOF, TOP, 0, ZW, 'ladrillo', BRICK);
  caja(OR, W, SOF, TOP, 0, ZW, 'ladrillo', BRICK);
  caja(OL, OR, SOF, 4.7, 0, ZW, 'ladrillo', BRICK);
  caja(OL, OR, 16.7, TOP, 0, ZW, 'ladrillo', BRICK);
  soffit(OL, OR, 0, ZW, 16.69, 'ladrillo', BRICK2);
  soffit(0, W, 0, 3.2, SOF - 0.01, 'ladrillo', BRICK2);
  // soldier course at the lower edge
  caja(0, W, SOF, 4.0, -0.03, 0.02, 'ladrillo', 0xbda386);
  for (let i = 1; i < 60; i++) {
    const x = i * W / 60;
    pano('frente', x - 0.01, x + 0.01, SOF, 4.0, -0.035, 'liso', 0x9d876c);
  }
  // parapet cap and side/back parapets
  caja(0, W, TOP, TOP + 0.05, 0, 0.3, 'metal', 0x33373b);
  caja(0, 0.2, 17.0, TOP, ZW, ZB, 'concreto', PARTY);
  caja(W - 0.2, W, 17.0, TOP, ZW, ZB, 'concreto', PARTY);
  caja(0.2, W - 0.2, 17.0, TOP, ZB - 0.2, ZB, 'concreto', PARTY);
  baranda('frente', 0.1, W - 0.1, TOP + 0.05, 0.2, { alto: 0.3, color: BLACK, cada: 1.2 });

  // ---------- four balcony storeys ----------
  const levels = [4.7, 7.75, 10.8, 13.85];
  levels.forEach((y, f) => {
    const ceil = f < 3 ? levels[f + 1] - 0.6 : 16.7;
    if (f > 0) {
      caja(OL, OR, y - 0.6, y, 0.12, ZW, 'concreto', CONC);
      soffit(OL, OR, 0.12, ZW, y - 0.61, 'concreto', 0x777268);
    }
    // full-height dark-framed glazing with curtains behind
    pano('frente', OL, OR, y, ceil, ZW - 0.01, 'liso', BLACK);
    const n = 5, w = (OR - OL) / n;
    for (let i = 0; i < n; i++) {
      ventana('frente', OL + i * w + 0.03, OL + (i + 1) * w - 0.03, y + 0.03, ceil - 0.08, ZW - 0.03,
        { vidrio: i % 2 ? 0x87908f : CURTAIN, marco: BLACK, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1 });
    }
    // planter and railing
    caja(OL + 0.05, OR - 0.05, y, y + 0.35, 0.3, 0.65, 'liso', 0xb9bab4);
    baranda('frente', OL, OR, y, 0.2, { alto: 0.95, color: BLACK, cada: 1.2 });
    pano('frente', OL, OR, y + 0.5, y + 0.54, 0.2, 'metal', BLACK);

    // planting: blades rooted in the planter
    const leaf = (x, z, y0, dx, dz, h, wd, col) => {
      const mx = x + dx * 0.6, my = y0 + h * 0.6, mz = z + dz * 0.6;
      cuad([x, y0, z], [mx - wd, my, mz - wd * 0.3], [x + dx, y0 + h, z + dz], [mx + wd, my, mz + wd * 0.3], 'liso', col);
    };
    const greens = [0x4f6b35, 0x64803f, 0x3e5a2f, 0x7a9150, 0x587447];
    for (let k = 0; k < 170; k++) {
      const s = k + f * 311;
      const x = OL + 0.35 + rnd(s) * (OR - OL - 0.7);
      const bush = 0.5 + 0.5 * Math.sin(x * 2.3 + f * 1.9);
      const h = 0.3 + bush * 0.55 + rnd(s + 0.31) * 0.3;
      const flower = k % 9 === 0;
      leaf(x, 0.45, y + 0.3, (rnd(s + 0.57) - 0.5) * 0.5, (rnd(s + 0.77) - 0.6) * 0.5,
        flower ? h + 0.15 : h, flower ? 0.05 : 0.09 + rnd(s + 0.13) * 0.06,
        flower ? 0x7a559f : greens[k % 5]);
    }
    // tall pale grasses
    [2.7 + f * 0.25, 5.9 - f * 0.4].forEach((gx, g) => {
      for (let k = 0; k < 12; k++) {
        const s = 900 + k + g * 40 + f * 97;
        leaf(gx + (rnd(s) - 0.5) * 0.5, 0.45, y + 0.3, (rnd(s + 0.4) - 0.5) * 0.9,
          (rnd(s + 0.6) - 0.6) * 0.4, 1.1 + rnd(s + 0.2) * 0.6, 0.03, k % 3 ? 0xcfc7a4 : 0x8b9a5c);
      }
    });
    // trailing plants over the slab edge
    for (let k = 0; k < 14; k++) {
      const s = 1700 + k + f * 53;
      const x = OL + 0.3 + rnd(s) * (OR - OL - 0.6);
      const zf = f > 0 ? 0.08 : -0.03;
      const d = 0.15 + rnd(s + 0.3) * 0.3;
      cuad([x - 0.05, y + 0.35, 0.32], [x + 0.05, y + 0.35, 0.32], [x + 0.08, y, zf], [x - 0.08, y, zf], 'liso', greens[k % 5]);
      cuad([x - 0.08, y, zf], [x + 0.08, y, zf], [x + 0.03, y - d, zf], [x - 0.03, y - d, zf], 'liso', greens[(k + 1) % 5]);
    }
  });

  // ---------- recessed ground floor ----------
  // dark blue panelled volume on the left
  caja(0, 1.9, PL, SOF - 0.02, 1.4, 3.2, 'liso', 0x1d2b36);
  for (let i = 1; i < 5; i++) pano('frente', i * 0.38 - 0.01, i * 0.38 + 0.01, PL, SOF - 0.02, 1.39, 'liso', 0x101a21);
  // entrance glazing
  pano('frente', 1.9, 4.5, PL, SOF - 0.02, 3.18, 'liso', BLACK);
  ventana('frente', 1.95, 3.25, PL, 3.55, 3.16, { vidrio: GLASS, marco: BLACK, nx: 2, ny: 1 });
  ventana('frente', 3.25, 4.45, PL, 3.55, 3.16, { vidrio: 0x7b8789, marco: BLACK });
  aviso('frente', 3.45, 4.1, 1.45, 2.0, 3.08, '79', { fondo: 0x7b8789, tinta: 0x15171a });
  // white door leaf beside the entrance
  caja(4.2, 4.5, PL, 3.5, 2.95, 3.2, 'liso', 0xdedbd2);
  // volume at the right with its curtained shopfront
  caja(5.6, W, PL, SOF - 0.02, 1.3, 3.2, 'liso', BLACK);
  // oblique glazed wall leading to the entrance
  cuad([4.5, PL, 3.2], [5.6, PL, 1.3], [5.6, SOF - 0.02, 1.3], [4.5, SOF - 0.02, 3.2], 'vidrio', 0x7d898a);
  [0, 0.5, 0.95].forEach(t => {
    const x = 4.5 + 1.1 * t, z = 3.2 - 1.9 * t;
    caja(x - 0.04, x + 0.04, PL, SOF - 0.02, z - 0.06, z + 0.02, 'metal', BLACK);
  });
  // black steel-clad column
  caja(5.5, 6.25, PL, SOF - 0.02, 0.5, 1.35, 'metal', 0x202226);
  for (let i = 0; i < 3; i++) {
    const w = 3.85 / 3;
    ventana('frente', 6.3 + i * w, 6.3 + (i + 1) * w - 0.04, PL + 0.03, 3.6, 1.28,
      { vidrio: CURTAIN, marco: BLACK, nx: 2, ny: 1 });
  }
  // glass balustrade of the raised terrace and pot
  baranda('frente', 5.4, W - 0.1, PL, 0.12, { alto: 0.95, color: BLACK, vidrio: 0xa9b8b5 });
  caja(6.6, 7.15, PL, PL + 0.6, 0.5, 1.0, 'liso', 0xd9d6cc);
  for (let k = 0; k < 14; k++) {
    const a = k * 2.4, h = 0.6 + rnd(k + 70) * 0.8, r = 0.15 + rnd(k + 90) * 0.15;
    const x = 6.87 + Math.cos(a) * r, z = 0.75 + Math.sin(a) * r;
    cuad([6.87, PL + 0.55, 0.75], [x - 0.12, PL + 0.5 + h * 0.75, z], [x, PL + 0.6 + h, z], [x + 0.12, PL + 0.5 + h * 0.75, z], 'liso', k % 2 ? 0x34502d : 0x48663a);
  }

  // brick entrance steps
  for (let i = 0; i < 5; i++) {
    const h = PL * (i + 1) / 6, z = -1.4 + i * 0.28;
    caja(2.2, 5.2, 0, h, z, 0, 'ladrillo', i % 2 ? 0xbfa98d : 0xc9b498);
    pano('frente', 2.2, 5.2, h - 0.035, h, z - 0.005, 'liso', 0xd6c6ad);
  }
  // sloping concrete cheek and steel handrail
  cuad([2.18, 0, -1.4], [2.18, 0, 0], [2.18, PL, 0], [2.18, 0.2, -1.4], 'concreto', 0x99958b);
  caja(2.22, 2.27, 0, 1.1, -1.4, -1.35, 'metal', BLACK);
  caja(2.22, 2.27, PL, 1.85, 0, 0.05, 'metal', BLACK);
  cuad([2.22, 1.03, -1.4], [2.22, 1.1, -1.4], [2.22, 1.85, 0.05], [2.22, 1.78, 0.05], 'metal', BLACK);
  cuad([2.22, 1.1, -1.4], [2.27, 1.1, -1.4], [2.27, 1.85, 0.05], [2.22, 1.85, 0.05], 'metal', BLACK);

  // ---------- set-back blue metal penthouse ----------
  const PT = 20.2, PX0 = 0.4, PX1 = 9.8, PZ0 = 1.3, PZ1 = 15;
  caja(PX0, PX1, 17.0, PT, PZ0, PZ1, 'metal', BLUE);
  for (let i = 1; i < 16; i++) {
    const x = PX0 + i * (PX1 - PX0) / 16;
    caja(x - 0.015, x + 0.015, TOP, PT, PZ0 - 0.03, PZ0 + 0.01, 'metal', 0x3d5064);
  }
  for (let i = 1; i < 22; i++) {
    const z = PZ0 + i * (PZ1 - PZ0) / 22;
    pano('izq', z - 0.015, z + 0.015, 17.0, PT, PX0 - 0.01, 'metal', 0x3d5064);
    pano('der', z - 0.015, z + 0.015, 17.0, PT, PX1 + 0.01, 'metal', 0x3d5064);
  }
  caja(PX0 - 0.05, PX1 + 0.05, PT - 0.08, PT + 0.04, PZ0 - 0.05, PZ1 + 0.05, 'metal', 0x394956);
  techo(PX0, PX1, PZ0, PZ1, PT + 0.05, 'concreto', 0x85868a);
  for (let i = 0; i < 4; i++)
    ventana('fondo', 0.8 + i * 2.2, 2.8 + i * 2.2, 17.1, 19.6, PZ1, { vidrio: GLASS, marco: BLACK, nx: 2 });
  // lift overrun, skylight and equipment
  caja(6.6, 9.0, PT, 20.9, 8, 11, 'concreto', 0xa5a197);
  caja(2, 4.2, PT, 20.45, 6, 8.5, 'metal', 0x5a6065);
  techo(2.1, 4.1, 6.1, 8.4, 20.46, 'vidrio', 0x7d929c);
  caja(2.2, 3.3, PT, 20.8, 11, 12, 'metal', 0xa7abab);

  // ---------- back facade ----------
  for (let f = 0; f < 5; f++) {
    const y = f === 0 ? 0.9 : levels[f - 1];
    rejilla(0.7, W - 0.7, y + (f ? 0.7 : 0.2), y + 2.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: GLASS, marco: BLACK, nx: 2, ny: 1 });
    }, { margenX: 0.15, margenY: 0 });
    if (f) pano('fondo', 0, W, y - 0.35, y, ZB + 0.01, 'concreto', CONC);
  }
}
