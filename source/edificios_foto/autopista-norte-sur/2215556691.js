export const medidas = { ancho: 10.1, fondo: 31.8, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, F = 31.8;
  const AM = 0xe8b91c, AMO = 0xc2960f, AZ = 0x25264f, VE = 0xb9c62c, VT = 0x2f7d3a;
  const GR = 0xa39c8e, OS = 0x17181c, LAM = 0x858a8a, BL = 0xf4f4f0;
  const zR = 2.5;   // depth of the recessed shop openings
  const zN = 6;     // start of the gabled shed
  const yB = 4.4;

  // ---------- main volumes ----------
  caja(0, W, 0, yB, zR, F, 'concreto', GR);
  caja(0, 1.9, 0, 3.28, 0, zR, 'liso', AM);
  caja(8.23, W, 0, 3.28, 0, zR, 'liso', AM);
  caja(0, W, 3.28, yB, 0, zR, 'liso', AM);
  caja(0, W, yB, 4.88, 0, 0.18, 'liso', AM);
  caja(4.66, 4.86, 0, 3.28, 0, 0.25, 'liso', AM);
  techo(0.02, W - 0.02, 0.2, zN, yB + 0.02, 'metal', LAM);

  // ---------- painted block joints on the piers ----------
  const piers = [[0, 1.9], [8.23, W]];
  for (const [a, b] of piers) {
    for (let r = 0; r < 16; r++) {
      const y = r * 0.2;
      if (r > 0) pano('frente', a, b, y - 0.008, y + 0.008, -0.008, 'liso', AMO);
      for (let x = a + (r % 2 ? 0.2 : 0.4); x < b - 0.05; x += 0.4)
        pano('frente', x - 0.007, x + 0.007, y, y + 0.2, -0.008, 'liso', AMO);
    }
  }

  // ---------- recessed openings ----------
  // left bay: glazed back, shelving and goods
  pano('frente', 1.9, 4.76, 0, 3.28, zR - 0.02, 'liso', OS);
  ventana('frente', 2.0, 4.66, 0.1, 2.6, zR - 0.03, {vidrio: 0x23282e, marco: 0x4a4a48, nx: 4, ny: 2});
  // right bay: deep dark access
  pano('frente', 4.76, 8.23, 0, 3.28, zR - 0.02, 'liso', OS);
  ventana('frente', 4.9, 8.15, 0.05, 2.8, zR - 0.03, {vidrio: 0x15191e, marco: 0x2b2c30, nx: 3, ny: 1});
  // display shelves and counter
  for (let i = 0; i < 3; i++) {
    const y = 0.45 + i * 0.5;
    caja(1.9, 4.4, y, y + 0.05, 1.9, 2.46, 'metal', 0x77736a);
    for (let k = 0; k < 6; k++) {
      const c = [0xb8b2a4, 0x8c8880, 0xc9c4b8, 0x6d7078, 0xa8743c, 0x9aa0a2][(k + i * 2) % 6];
      caja(2.0 + k * 0.4, 2.3 + k * 0.4, y + 0.05, y + 0.27 + (k % 3) * 0.05, 2.0, 2.4, 'liso', c);
    }
  }
  caja(4.32, 4.4, 0, 1.5, 1.9, 2.46, 'metal', 0x77736a);
  caja(2.1, 3.9, 0, 0.42, 1.95, 2.44, 'liso', 0x8f8a80);
  caja(7.75, 8.23, 0, 1.1, 1.5, 2.46, 'liso', 0x77736c);

  // rolled blue shutters
  caja(1.9, 4.66, 2.6, 2.92, 0.12, 0.42, 'metal', 0x2c3a68);
  caja(4.86, 8.23, 2.86, 3.28, 0.12, 0.42, 'metal', 0x2c3a68);
  for (let i = 1; i < 4; i++) {
    pano('frente', 1.9, 4.66, 2.6 + i * 0.08, 2.612 + i * 0.08, 0.11, 'metal', 0x1c274a);
    pano('frente', 4.86, 8.23, 2.86 + i * 0.1, 2.872 + i * 0.1, 0.11, 'metal', 0x1c274a);
  }
  // shutter guides
  for (const x of [1.9, 4.58, 4.86, 8.15])
    caja(x, x + 0.08, 0, 2.95, 0.14, 0.24, 'metal', 0x34385a);

  // yellow lattice beam above the left bay
  caja(1.9, 4.66, 2.92, 2.98, 0.02, 0.12, 'metal', AM);
  caja(1.9, 4.66, 3.22, 3.28, 0.02, 0.12, 'metal', AM);
  const n = 9, dx = 2.76 / n;
  for (let i = 0; i < n; i++) {
    const x = 1.9 + i * dx, m = x + dx / 2, e = x + dx, t = 0.035;
    cuad([x, 2.96, 0.05], [x + t, 2.96, 0.05], [m + t / 2, 3.24, 0.05], [m - t / 2, 3.24, 0.05], 'metal', AM);
    cuad([e - t, 2.96, 0.05], [e, 2.96, 0.05], [m + t / 2, 3.24, 0.05], [m - t / 2, 3.24, 0.05], 'metal', AM);
  }

  // ---------- large projecting sign ----------
  const xS = 4.93, p = -0.37, q = -0.39;
  caja(0.03, xS, 3.45, 4.95, -0.35, 0.02, 'liso', AZ);
  caja(xS, W - 0.03, 3.45, 4.95, -0.35, 0.02, 'liso', VE);
  caja(0.03, W - 0.03, 3.38, 3.46, -0.33, 0.02, 'metal', 0x6a6430);
  pano('frente', 0.03, xS + 0.25, 3.45, 3.6, p, 'liso', AZ);
  pano('frente', xS + 0.25, W - 0.03, 3.45, 3.54, p, 'liso', AZ);

  aviso('frente', 0.22, 2.3, 3.7, 4.32, p, 'Pintuco', {fondo: AZ, tinta: BL});
  aviso('frente', 2.45, 4.5, 3.78, 4.06, p, 'el color de la calidad', {fondo: AZ, tinta: 0xd8d8e4});
  // multicolour paint ribbon
  const cols = [0xd8342c, 0xee7a22, 0xf4c21d, 0x74b843, 0x2f8fd0];
  const cen = [[0.42, 4.64], [0.8, 4.52], [1.2, 4.55], [1.6, 4.7], [2.0, 4.74], [2.3, 4.55], [2.42, 4.28]];
  const an = [0.02, 0.16, 0.24, 0.26, 0.24, 0.16, 0.03];
  for (let s = 0; s < 6; s++)
    for (let k = 0; k < 5; k++) {
      const f = (i, u) => [cen[i][0], cen[i][1] + an[i] * (0.5 - u / 5), q];
      cuad(f(s, k), f(s + 1, k), f(s + 1, k + 1), f(s, k + 1), 'liso', cols[k]);
    }
  // small figure beside the logo
  cuad([2.3, 3.86, q], [2.35, 3.86, q], [2.46, 4.24, q], [2.4, 4.24, q], 'liso', BL);

  // Portacolor hexagon and house
  const hex = (cx, cy, r, z, c) => {
    const v = [];
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      v.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z]);
    }
    cuad(v[0], v[1], v[2], v[3], 'liso', c);
    cuad(v[3], v[4], v[5], v[0], 'liso', c);
  };
  hex(5.72, 4.42, 0.46, -0.37, BL);
  hex(5.72, 4.42, 0.37, -0.38, VE);
  cuad([5.46, 4.44, q], [5.98, 4.44, q], [5.74, 4.68, q], [5.7, 4.68, q], 'liso', BL);
  pano('frente', 5.54, 5.9, 4.2, 4.44, q, 'liso', BL);
  pano('frente', 5.67, 5.77, 4.2, 4.36, -0.4, 'liso', VE);
  aviso('frente', 5.2, 6.24, 3.66, 3.9, p, 'Portacolor', {fondo: VE, tinta: 0x30343a});
  aviso('frente', 6.35, 9.95, 4.3, 4.9, p, 'FERRETERIA', {fondo: VE, tinta: VT});
  aviso('frente', 7.85, 8.25, 4.09, 4.3, p, '&', {fondo: VE, tinta: VT});
  aviso('frente', 6.35, 9.95, 3.68, 4.08, p, 'JARDINERIA DEL NORTE', {fondo: VE, tinta: VT});

  // ---------- pier signs ----------
  const argos = (a, b, y0, y1) => {
    const V = 0x8fae22, c = (a + b) / 2, y = y0 + (y1 - y0) * 0.65;
    caja(a, b, y0, y1, -0.05, 0.01, 'liso', V);
    hex(c, y, 0.19, -0.06, 0x263b1c);
    cuad([c - 0.02, y - 0.14, -0.07], [c + 0.09, y, -0.07], [c, y + 0.15, -0.07], [c - 0.08, y, -0.07], 'liso', V);
    aviso('frente', a + 0.08, b - 0.08, y0 + 0.08, y0 + 0.3, -0.06, 'ARGOS', {fondo: V, tinta: 0x263b1c});
  };
  argos(0.9, 1.8, 2.0, 2.92);
  argos(8.4, 9.33, 2.0, 2.92);
  aviso('frente', 1.27, 1.77, 1.62, 1.93, -0.03, 'Ladrillera', {fondo: 0xe07a35, tinta: BL});
  aviso('frente', 8.58, 9.22, 1.6, 1.93, -0.03, 'Pintuco', {fondo: AZ, tinta: BL});
  aviso('frente', 8.58, 8.9, 0.55, 1.12, -0.03, 'HORARIO', {fondo: 0x222222, tinta: BL});
  // black meter box
  caja(0.3, 0.84, 1.82, 2.48, -0.16, 0.01, 'metal', 0x25262a);
  caja(0.27, 0.87, 2.44, 2.5, -0.19, 0.01, 'metal', 0x18191c);

  // ---------- brick stack on the front roof ----------
  caja(2.9, 3.75, yB, 5.85, 3.6, 4.4, 'ladrillo', 0x9a5b43);
  caja(2.86, 3.79, 5.85, 5.92, 3.56, 4.44, 'concreto', 0x8d8478);

  // ---------- rear gabled shed ----------
  const xC = 7.6, yC = 6.9, yI = 4.9, yD = 5.4;
  for (const [z, c] of [[zN, 0x6f6a60], [F - 0.02, GR]]) {
    cuad([0, yB, z], [xC, yB, z], [xC, yC, z], [0, yI, z], 'metal', c);
    cuad([xC, yB, z], [W, yB, z], [W, yD, z], [xC, yC, z], 'metal', c);
  }
  pano('izq', zN, F, yB, yI, 0, 'concreto', GR);
  pano('der', zN, F, yB, yD, W, 'concreto', GR);
  cuad([0, yI, zN - 0.2], [xC, yC, zN - 0.2], [xC, yC, F], [0, yI, F], 'metal', LAM);
  cuad([xC, yC, zN - 0.2], [W, yD, zN - 0.2], [W, yD, F], [xC, yC, F], 'metal', LAM);
  // sheet overlaps and translucent roof panels
  const yL = x => yI + (yC - yI) * x / xC;
  const yRr = x => yC + (yD - yC) * (x - xC) / (W - xC);
  for (let i = 0; i < 25; i++) {
    const z = zN + 0.3 + i, cl = i % 6 === 3;
    cuad([0, yI + 0.02, z], [xC, yC + 0.02, z], [xC, yC + 0.02, z + 0.06], [0, yI + 0.02, z + 0.06], 'metal', 0x666b6b);
    cuad([xC, yC + 0.02, z], [W, yD + 0.02, z], [W, yD + 0.02, z + 0.06], [xC, yC + 0.02, z + 0.06], 'metal', 0x666b6b);
    if (cl) {
      cuad([2, yL(2) + 0.025, z + 0.06], [5.5, yL(5.5) + 0.025, z + 0.06], [5.5, yL(5.5) + 0.025, z + 1], [2, yL(2) + 0.025, z + 1], 'liso', 0xb9c2bd);
      cuad([8.1, yRr(8.1) + 0.025, z + 0.06], [9.6, yRr(9.6) + 0.025, z + 0.06], [9.6, yRr(9.6) + 0.025, z + 1], [8.1, yRr(8.1) + 0.025, z + 1], 'liso', 0xb9c2bd);
    }
  }
  caja(xC - 0.12, xC + 0.12, yC - 0.08, 6.97, zN - 0.2, F, 'metal', 0x6c7070);
  // dark fascia and posts on the visible gable
  const zf = zN - 0.2;
  cuad([0, yI - 0.16, zf], [xC, yC - 0.16, zf], [xC, yC, zf], [0, yI, zf], 'metal', 0x4b4a42);
  cuad([xC, yC - 0.16, zf], [W, yD - 0.16, zf], [W, yD, zf], [xC, yC, zf], 'metal', 0x4b4a42);
  for (let i = 1; i < 12; i++) {
    const x = i * 0.84, y = x < xC ? yL(x) : yRr(x);
    pano('frente', x - 0.03, x + 0.03, yB, y - 0.05, zN - 0.02, 'metal', 0x56534b);
  }

  // ---------- party walls: structural bands ----------
  for (let i = 0; i < 6; i++) {
    const z = 3 + i * 5.6;
    pano('izq', z, z + 0.3, 0, yB, -0.005, 'concreto', 0x8f897d);
    pano('der', z, z + 0.3, 0, yB, W + 0.005, 'concreto', 0x8f897d);
  }

  // ---------- back ----------
  pano('fondo', 3.9, 6.2, 0, 2.7, F + 0.005, 'metal', 0x5b6068);
  for (let i = 1; i < 9; i++)
    pano('fondo', 3.9, 6.2, i * 0.3, i * 0.3 + 0.02, F + 0.01, 'metal', 0x43474e);
  ventana('fondo', 1.2, 2.8, 1.5, 2.7, F - 0.02, {vidrio: 0x39444c, marco: 0x55585a, saliente: 0.02, nx: 2});
  ventana('fondo', 7.3, 8.9, 1.5, 2.7, F - 0.02, {vidrio: 0x39444c, marco: 0x55585a, saliente: 0.02, nx: 2});
}
