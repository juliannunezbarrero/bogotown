export const medidas = { ancho: 17.5, fondo: 24.3, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.5, F = 24.3;
  const SOF = 5.1, TOP = 19.6, ROOF = 19.15;
  const LAV = 0xb4b6c6, MURO = 0xb9bac0, OSC = 0x23222a, MARCO = 0x51483f, NEGRO = 0x17171a;
  const zR = 2.6; // plane of the recessed ground floor

  // ---------- Upper volume ----------
  caja(0.05, W - 0.05, SOF, ROOF, 0.25, F - 0.05, 'concreto', MURO);
  caja(0, W, SOF, TOP, 0, 0.25, 'metal', OSC);
  // parapets
  caja(0.05, 0.25, ROOF, TOP, 0.25, F - 0.05, 'concreto', MURO);
  caja(W - 0.25, W - 0.05, ROOF, TOP, 0.25, F - 0.05, 'concreto', MURO);
  caja(0.25, W - 0.25, ROOF, TOP, F - 0.25, F - 0.05, 'concreto', MURO);
  techo(0.25, W - 0.25, 0.25, F - 0.25, ROOF + 0.02, 'concreto', 0x7d7c79);

  // ---------- Curtain wall ----------
  const N = 18, m = W / N, H = 2.75, HG = 1.65, Y0 = 6.2;
  const tonos = {
    d: 0x2b3340, // dark interior
    p: 0x3d3640, // purplish dark
    b: 0x36455c, // bluish
    m: 0x62666a, // half-open blinds
    l: 0x92938f, // light blinds
    w: 0xc3c8ca, // white blinds
    y: 0x98937c  // beige film
  };
  // from the lowest office floor to the highest
  const filas = [
    'lbbbbblllllllyyyyy',
    'lllbddwwlmmmmllmmm',
    'pppppplmmlllmllwmm',
    'dddlllddmdddmllmmm',
    'dmdddddmdddlddldld'
  ];
  for (let f = 0; f < 5; f++) {
    const y = Y0 + f * H;
    for (let i = 0; i < N; i++) {
      pano('frente', i * m, (i + 1) * m, y, y + HG, -0.02, 'vidrio', tonos[filas[f][i]]);
    }
  }
  for (let s = 0; s < 6; s++) {
    const a = s === 0 ? SOF + 0.05 : Y0 + (s - 1) * H + HG;
    const b = s === 5 ? TOP - 0.06 : Y0 + s * H;
    for (let i = 0; i < N; i++) {
      pano('frente', i * m, (i + 1) * m, a, b, -0.02, 'vidrio', (i + s) % 3 === 0 ? 0x25242f : 0x211f29);
    }
    if (s > 0) caja(0, W, a - 0.03, a + 0.03, -0.07, 0, 'metal', MARCO);
    if (s < 5) caja(0, W, b - 0.03, b + 0.03, -0.07, 0, 'metal', MARCO);
  }
  for (let i = 0; i <= N; i++) {
    const c = Math.min(W - 0.03, Math.max(0.03, i * m));
    caja(c - 0.03, c + 0.03, SOF, TOP, -0.09, 0, 'metal', MARCO);
  }
  caja(0, W, SOF, SOF + 0.08, -0.09, 0, 'metal', 0x3a3531);
  caja(0, W, TOP - 0.08, TOP, -0.09, 0, 'metal', 0x3a3531);

  // ---------- Stroke lettering ----------
  const letras = {
    M: [[0,0,0,1],[0,1,0.5,0.35],[0.5,0.35,1,1],[1,1,1,0]],
    A: [[0,0,0.5,1],[0.5,1,1,0],[0.2,0.35,0.8,0.35]],
    G: [[1,0.85,0.7,1],[0.7,1,0.25,1],[0.25,1,0,0.7],[0,0.7,0,0.3],[0,0.3,0.25,0],[0.25,0,1,0],[1,0,1,0.45],[1,0.45,0.55,0.45]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    I: [[0.5,0,0.5,1]],
    C: [[1,0.9,0.7,1],[0.7,1,0.25,1],[0.25,1,0,0.7],[0,0.7,0,0.3],[0,0.3,0.25,0],[0.25,0,0.7,0],[0.7,0,1,0.1]],
    E: [[0,0,0,1],[0,1,1,1],[0,0.5,0.8,0.5],[0,0,1,0]],
    T: [[0.5,0,0.5,1],[0,1,1,1]],
    R: [[0,0,0,1],[0,1,0.8,1],[0.8,1,1,0.8],[1,0.8,0.8,0.5],[0.8,0.5,0,0.5],[0.45,0.5,1,0]],
    O: [[0.25,0,0,0.3],[0,0.3,0,0.7],[0,0.7,0.25,1],[0.25,1,0.75,1],[0.75,1,1,0.7],[1,0.7,1,0.3],[1,0.3,0.75,0],[0.75,0,0.25,0]],
    D: [[0,0,0,1],[0,1,0.65,1],[0.65,1,1,0.7],[1,0.7,1,0.3],[1,0.3,0.65,0],[0.65,0,0,0]],
    U: [[0,1,0,0.25],[0,0.25,0.25,0],[0.25,0,0.75,0],[0.75,0,1,0.25],[1,0.25,1,1]],
    L: [[0,1,0,0],[0,0,1,0]]
  };
  const trazar = (txt, avance, ancho, alturaDe, t, punto, color) => {
    for (let k = 0; k < txt.length; k++) {
      const h = alturaDe(k);
      for (const s of letras[txt[k]]) {
        const u0 = k * avance + s[0] * ancho, v0 = s[1] * h;
        const u1 = k * avance + s[2] * ancho, v1 = s[3] * h;
        const L = Math.hypot(u1 - u0, v1 - v0);
        const du = (u1 - u0) / L * t / 2, dv = (v1 - v0) / L * t / 2;
        cuad(
          punto(u0 - du - dv, v0 - dv + du),
          punto(u1 + du - dv, v1 + dv + du),
          punto(u1 + du + dv, v1 + dv - du),
          punto(u0 - du + dv, v0 - dv - du),
          'liso', color
        );
      }
    }
  };
  // DORMEUIL across the lowest office windows
  trazar('DORMEUIL', 0.46, 0.33, k => (k === 0 ? 0.68 : 0.5), 0.08,
    (u, v) => [12.6 + u, Y0 + 0.2 + v, -0.1], 0x46566b);
  // "for sale" notice on the second office floor
  aviso('frente', 9.2, 9.95, Y0 + H + 0.15, Y0 + H + 0.65, -0.04, 'VENDE', { fondo: 0xd9dbdc, tinta: 0x2c3340 });

  // ---------- Ground floor and mezzanine, recessed ----------
  caja(0, 0.8, 0, 2.6, zR, F - 0.05, 'liso', LAV);
  caja(3.2, W, 0, 2.6, zR, F - 0.05, 'liso', LAV);
  caja(0.8, 3.2, 0, 2.6, 6, F - 0.05, 'liso', 0x3a3836);
  caja(0, W, 2.6, SOF, zR, F - 0.05, 'liso', LAV);
  // side walls of the portico
  caja(16.6, W, 0, SOF, 0.05, zR, 'liso', LAV);
  caja(0, 0.25, 0, SOF, 0.8, zR, 'liso', LAV);
  // soffit with panel joints
  cuad([0, SOF - 0.01, 0], [W, SOF - 0.01, 0], [W, SOF - 0.01, zR], [0, SOF - 0.01, zR], 'liso', 0x68625f);
  for (let i = 1; i < N; i++) {
    cuad([i * m - 0.015, SOF - 0.025, 0.02], [i * m + 0.015, SOF - 0.025, 0.02],
      [i * m + 0.015, SOF - 0.025, zR], [i * m - 0.015, SOF - 0.025, zR], 'liso', 0x47423f);
  }

  // front columns
  const cols = [0, 6.9, 11.9];
  for (const x of cols) caja(x, x + 0.75, 0, SOF, 0.04, 0.75, 'liso', x === 0 ? 0xc6c7cf : LAV);
  for (let c = 1; c < 3; c++) {
    const x = cols[c];
    pano('frente', x + 0.03, x + 0.72, 0.1, SOF - 0.03, 0.03, 'liso', 0xd6d7de);
    trazar('MAGNICENTRO', 0.19, 0.135, () => 0.32, 0.04,
      (u, v) => [x + 0.54 - v, 2.45 + u, 0.015], NEGRO);
    const cx = x + 0.375, cy = 4.82;
    const rombo = (r, z, col) => cuad([cx - r, cy, z], [cx, cy + r, z], [cx + r, cy, z], [cx, cy - r, z], 'liso', col);
    rombo(0.21, 0.02, NEGRO);
    rombo(0.13, 0.012, 0xd6d7de);
    rombo(0.08, 0.004, NEGRO);
  }

  // garage entrance
  pano('der', zR, 6, 0, 2.6, 0.815, 'liso', 0x4a4746);
  pano('izq', zR, 6, 0, 2.6, 3.185, 'liso', 0x4a4746);
  cuad([0.8, 2.59, zR], [3.2, 2.59, zR], [3.2, 2.59, 6], [0.8, 2.59, 6], 'liso', 0x2c2a2a);
  pano('frente', 0.85, 3.15, 0, 2.4, 5.97, 'metal', 0x3b2f29);
  for (let i = 1; i < 8; i++) pano('frente', 0.85, 3.15, i * 0.3, i * 0.3 + 0.03, 5.95, 'metal', 0x221c19);
  // pedestrian entrance beside it
  ventana('frente', 3.3, 4.2, 0.05, 2.45, zR, { vidrio: 0x3a4044, marco: 0x8d8f92, nx: 2 });
  // building name
  caja(0.25, 4.3, 2.58, 3.25, 2.48, zR, 'liso', 0xcac9c5);
  aviso('frente', 0.6, 4.2, 2.92, 3.22, 2.465, 'EDIFICIO MAGNICENTRO', { fondo: 0xcac9c5, tinta: 0x85795c });
  aviso('frente', 0.6, 4.2, 2.61, 2.91, 2.465, 'AVENIDA 15 Nº 122-45', { fondo: 0xcac9c5, tinta: 0x85795c });

  // shopfront
  caja(4.35, 16.6, 2.3, 3.02, 2.3, zR, 'liso', NEGRO);
  cuad([4.35, 2.29, 2.3], [16.6, 2.29, 2.3], [16.6, 2.29, zR], [4.35, 2.29, zR], 'liso', NEGRO);
  caja(4.35, 16.6, 0, 0.22, 2.48, zR, 'liso', 0x2a2829);
  pano('frente', 4.35, 16.6, 0.22, 2.3, 2.58, 'liso', NEGRO);
  const vit = [4.4, 6.3, 8.1, 9.8, 11.5, 13.0, 14.1, 15.3, 16.55];
  for (let i = 0; i < vit.length - 1; i++) {
    const puerta = i === 5;
    ventana('frente', vit[i] + 0.04, vit[i + 1] - 0.04, puerta ? 0.05 : 0.24, 2.27, puerta ? 2.47 : 2.57,
      { vidrio: puerta ? 0x23272a : 0x3a4146, marco: 0x1d1d20, grosor: 0.06, nx: puerta ? 2 : 1 });
  }
  // the door leaf touches the plinth
  const rot = (a, b, y0, y1, t) => aviso('frente', a, b, y0, y1, 2.285, t, { fondo: NEGRO, tinta: 0xe6e6e6 });
  rot(4.5, 6.3, 2.48, 2.86, 'ALQUILER');
  rot(7.3, 11.5, 2.38, 2.96, 'ALEXIS VARGAS');
  rot(12.2, 13.9, 2.48, 2.86, 'SMOKING');
  rot(14.8, 16.3, 2.48, 2.86, 'NOVIAS');

  // mezzanine windows
  const mez = [[0.35, 2.9, 2], [3.05, 4.1, 1], [4.6, 5.85, 1], [6.3, 8.2, 1], [8.3, 10.25, 1], [10.55, 12.4, 1], [12.6, 14.65, 1]];
  for (const v of mez) {
    ventana('frente', v[0], v[1], 3.32, 4.88, zR, { vidrio: 0x596160, marco: 0x3a3a3e, nx: v[2] });
  }
  caja(4.2, 4.5, 3.02, SOF, 2.45, zR, 'liso', 0x9b9dae);

  // ---------- Side party walls: faint floor-slab lines ----------
  for (let s = 0; s < 6; s++) {
    const y = SOF + 0.35 + s * H;
    if (y + 0.2 > TOP) continue;
    pano('der', 0.25, F - 0.05, y, y + 0.18, W - 0.035, 'concreto', 0xa7a8ae);
    pano('izq', 0.25, F - 0.05, y, y + 0.18, 0.035, 'concreto', 0xa7a8ae);
  }

  // ---------- Rear facade ----------
  const pb = F - 0.05;
  for (let f = 0; f < 5; f++) {
    const y = Y0 + f * H;
    rejilla(0.9, W - 0.9, y, y + HG, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0 + 0.2, a1 - 0.2, y0 + 0.05, y1 - 0.05, pb,
        { vidrio: 0x3c444c, marco: 0x4a4540, saliente: 0.04, nx: 2 });
    });
  }
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 1.5 + i * 3.9, 4.1 + i * 3.9, 3.4, 4.7, pb,
      { vidrio: 0x3c444c, marco: 0x4a4540, saliente: 0.04, nx: 2 });
  }
  pano('fondo', 2, 3.2, 0, 2.2, pb + 0.02, 'metal', 0x4b4d52);
  pano('fondo', 11, 14, 0, 2.5, pb + 0.02, 'metal', 0x6b6d72);

  // ---------- Roof ----------
  // stair and lift housing, set back out of sight from the street
  caja(1.2, 5.6, ROOF, 21.7, 13, 18.5, 'concreto', 0xa9a9aa);
  caja(1.1, 5.7, 21.7, 21.9, 12.9, 18.6, 'concreto', 0x8b8a88);
  pano('der', 14.2, 15.1, ROOF + 0.02, 21.2, 5.62, 'metal', 0x55575b);
  caja(9, 10.6, ROOF, 20.2, 15, 16.4, 'metal', 0x93969a);
  // corner mast and small fixture on the front parapet
  caja(W - 0.18, W - 0.12, ROOF, 21.8, 0.4, 0.46, 'metal', 0x6d6f73);
  caja(W - 0.55, W - 0.25, TOP, TOP + 0.14, 0.02, 0.22, 'metal', 0x2b2a2e);
}
