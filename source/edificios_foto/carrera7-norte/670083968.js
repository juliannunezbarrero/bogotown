export const medidas = { ancho: 20, fondo: 13.2, alto: 15.75 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20, L = 5.4, B = 13.1;      // width, joint between both bodies, back wall
  const ZL = 1.2, ZC = 0.3, ZG = 1.1;   // left body plane, window plane, shopfront plane
  const MURO = 0xc6c8ce, CLARO = 0xd9dbdf, SOMBRA = 0xa9abb1, BLANCO = 0xe4e6e8;
  const LAD = 0x8f4f3a, OSC = 0x23272b, ALU = 0xb4b8bb, CUB = 0x8d8e8e;
  const sills = [5.7, 8.55, 11.4], HV = 1.5;

  // ---------- LEFT BODY (set back, terrace on top) ----------
  caja(0, L, 3.6, 13.0, ZL, B, 'concreto', MURO);
  caja(0, L, 0, 3.6, 5, B, 'concreto', MURO);
  caja(0, 0.35, 0, 3.6, ZL, 5, 'concreto', MURO);
  // terrace parapet
  caja(0, L, 13.0, 13.7, ZL, ZL + 0.2, 'concreto', MURO);
  caja(0, 0.2, 13.0, 13.7, ZL + 0.2, B, 'concreto', MURO);
  caja(0.2, L, 13.0, 13.7, B - 0.2, B, 'concreto', MURO);
  techo(0.2, L, ZL + 0.2, B - 0.2, 13.02, 'concreto', CUB);
  // top beam with horizontal rails
  caja(0, L, 14.5, 14.8, ZL, ZL + 0.25, 'concreto', CLARO);
  caja(0, 0.25, 13.7, 14.5, ZL, ZL + 0.25, 'concreto', CLARO);
  caja(L - 0.2, L, 13.7, 14.5, ZL, ZL + 0.25, 'concreto', CLARO);
  caja(2.7, 2.78, 13.7, 14.5, ZL + 0.08, ZL + 0.16, 'metal', BLANCO);
  for (let i = 0; i < 3; i++) {
    const y = 13.86 + i * 0.21;
    caja(0.25, L - 0.2, y, y + 0.07, ZL + 0.06, ZL + 0.13, 'metal', BLANCO);
  }
  // sloping side parapet towards the left neighbour
  cuad([0.1, 13.7, ZL + 0.25], [0.1, 14.8, ZL + 0.25], [0.1, 14.5, 4], [0.1, 13.7, 4], 'concreto', CLARO);
  // set-back penthouse
  caja(0, L, 13.0, 14.5, 4, 10.5, 'concreto', CLARO);
  techo(0, L, 4, 10.5, 14.52, 'concreto', CUB);
  ventana('frente', 0.7, 4.8, 13.1, 14.3, 4, { vidrio: 0x39434a, marco: ALU, nx: 4 });

  // window bands of the left body
  const fL = [0, 0.13, 0.27, 0.45, 0.63, 0.82, 1];
  for (let f = 0; f < 3; f++) {
    const y = sills[f], a = 0.55, w = 4.6;
    for (let i = 0; i < 6; i++) {
      ventana('frente', a + w * fL[i], a + w * fL[i + 1], y, y + HV, ZL, {
        vidrio: i === 1 ? 0x3a4248 : (i % 2 ? 0x8f979b : 0x9da4a6),
        marco: CLARO, grosor: 0.05, saliente: 0.05
      });
    }
    caja(a - 0.05, a + w + 0.05, y - 0.08, y, ZL - 0.08, ZL, 'concreto', CLARO);
  }

  // recessed entrance passage
  caja(0.35, L, 0, 0.45, 3.2, 5, 'ladrillo', LAD);
  caja(2.6, L, 0, 0.3, 2.85, 3.2, 'ladrillo', LAD);
  caja(2.6, L, 0, 0.15, 2.5, 2.85, 'ladrillo', LAD);
  caja(0.35, 2.4, 0, 0.95, 2.95, 3.2, 'ladrillo', LAD);
  ventana('frente', 2.9, 4.9, 0.45, 2.9, 5, { vidrio: 0x2f383d, marco: ALU, nx: 2 });
  ventana('frente', 0.7, 2.4, 1.2, 2.9, 5, { vidrio: 0x3a444a, marco: ALU, nx: 2 });

  // ---------- RIGHT BODY ----------
  caja(L, W, 4.1, 13.95, ZC, B, 'concreto', MURO);
  caja(L, W, 0, 4.1, ZG, B, 'concreto', MURO);
  // projecting white bands between window strips
  const bandas = [[4.1, 5.7], [7.2, 8.55], [10.05, 11.4], [12.9, 13.95]];
  for (const b of bandas) caja(L, W, b[0], b[1], 0, ZC, 'concreto', MURO);

  // window strips: four bays per floor
  const gw = (W - L) / 4;
  const ritmo = [
    [[0, 0.36, 0.7, 1], [0, 0.22, 0.74, 1], [0, 0.24, 0.62, 1], [0, 0.3, 0.7, 1]],
    [[0, 0.4, 0.78, 1], [0, 0.14, 0.86, 1], [0, 0.17, 0.58, 1], [0, 0.13, 0.52, 0.87, 1]],
    [[0, 0.3, 0.7, 1], [0, 0.29, 0.71, 1], [0, 0.28, 0.74, 1], [0, 0.26, 0.74, 1]]
  ];
  const tonos = [
    [0x7d878a, 0x8f989a, 0x858d90, 0x979e9f],
    [0x4a5357, 0x59646a, 0xa09e96, 0x434b50],
    [0x20262b, 0x1c2126, 0x23292e, 0x1b2025]
  ];
  for (let f = 0; f < 3; f++) {
    const y = sills[f];
    for (let g = 0; g < 4; g++) {
      const a = L + g * gw + 0.13, w = gw - 0.26, r = ritmo[f][g];
      for (let i = 0; i < r.length - 1; i++) {
        ventana('frente', a + w * r[i], a + w * r[i + 1], y, y + HV, ZC, {
          vidrio: tonos[f][g], marco: f === 2 ? 0x8e9296 : CLARO, grosor: 0.05, saliente: 0.06
        });
      }
    }
    for (let g = 0; g <= 4; g++) {
      const c = L + g * gw;
      caja(Math.max(L, c - 0.13), Math.min(W, c + 0.13), y, y + HV, 0.08, ZC, 'concreto', CLARO);
    }
    caja(L, W, y - 0.05, y, -0.04, 0, 'concreto', CLARO);
  }
  // small lamps on the bands at the right end
  for (const y of [7.9, 10.75, 13.4]) caja(19.1, 19.25, y, y + 0.12, -0.15, 0, 'metal', BLANCO);

  // ---------- GLAZED ATTIC WITH SCALLOPED VAULT ----------
  const A0 = L + 0.05, A1 = W - 0.05;
  caja(A0, A1, 13.95, 15.0, 0.2, 1.2, 'liso', SOMBRA);
  caja(A0, A1, 13.95, 15.5, 1.2, B, 'concreto', MURO);
  techo(A0, A1, 2.8, B, 15.52, 'concreto', CUB);
  const n = 13, pw = (A1 - A0) / n;
  const perfil = [[0.14, 15.0, 0], [0.3, 15.3, 0.4], [0.65, 15.5, 0.9], [1.3, 15.58, 1], [2.8, 15.5, 0]];
  for (let i = 0; i < n; i++) {
    const a = A0 + i * pw;
    pano('frente', a, a + pw, 13.95, 15.0, 0.14, 'vidrio', i % 3 === 1 ? 0x7f898d : 0x8f999c);
    for (let s = 0; s < 4; s++) {
      const u0 = s / 4, u1 = (s + 1) / 4;
      const h0 = 0.13 * Math.sin(Math.PI * u0), h1 = 0.13 * Math.sin(Math.PI * u1);
      for (let k = 0; k < 4; k++) {
        const p = perfil[k], q = perfil[k + 1];
        cuad([a + pw * u0, p[1] + h0 * p[2], p[0]], [a + pw * u1, p[1] + h1 * p[2], p[0]],
             [a + pw * u1, q[1] + h1 * q[2], q[0]], [a + pw * u0, q[1] + h0 * q[2], q[0]],
             k < 2 ? 'vidrio' : 'liso', k < 2 ? 0xa9b2b5 : 0xbcc2c4);
      }
    }
  }
  for (let i = 0; i <= n; i++) {
    const c = Math.min(A1 - 0.03, Math.max(A0 + 0.03, A0 + i * pw));
    caja(c - 0.03, c + 0.03, 13.95, 15.02, 0.07, 0.2, 'metal', ALU);
    for (let k = 0; k < 3; k++) {
      const p = perfil[k], q = perfil[k + 1];
      inclinado(c - 0.03, c + 0.03, p[1] + 0.03, p[0] - 0.02, q[1] + 0.03, q[0] - 0.02, 'metal', CLARO);
    }
  }
  caja(A0, A1, 13.95, 14.03, 0.05, 0.2, 'metal', ALU);
  caja(A0, A1, 14.96, 15.03, 0.06, 0.2, 'metal', CLARO);
  for (const x of [A0, A1]) {
    pano(x === A0 ? 'izq' : 'der', 0.14, 1.2, 13.95, 15.0, x, 'vidrio', 0x8f999c);
    cuad([x, 15, 0.14], [x, 15.3, 0.3], [x, 15.5, 0.65], [x, 15, 1.3], 'liso', CLARO);
    cuad([x, 15, 1.3], [x, 15.5, 0.65], [x, 15.58, 1.3], [x, 15.5, 2.8], 'liso', CLARO);
  }

  // ---------- GROUND FLOOR, RIGHT BODY ----------
  caja(6.8, W, 0, 0.8, 0.45, ZG, 'ladrillo', LAD);
  caja(6.8, W, 0.8, 0.86, 0.4, ZG, 'concreto', 0xa58f84);
  // white panel with blue lettering beside the entrance
  caja(L, 6.8, 0, 4.1, 0.6, ZG, 'concreto', CLARO);
  pano('frente', 5.6, 6.6, 0.9, 3.4, 0.58, 'liso', 0xcfd9e2);
  aviso('frente', 5.65, 6.55, 2.75, 3.15, 0.56, 'SERVICIO', { fondo: 0xcfd9e2, tinta: 0x2d5486 });
  aviso('frente', 5.65, 6.55, 1.2, 1.5, 0.56, 'EXPRESS', { fondo: 0xcfd9e2, tinta: 0x2d5486 });
  // columns
  caja(12.2, 12.65, 0.8, 4.1, 0.5, ZG, 'concreto', CLARO);
  caja(19.4, W, 0.8, 4.1, 0.5, ZG, 'concreto', CLARO);

  // laundry shop: dark glass front
  ventana('frente', 6.9, 10.6, 0.86, 3.0, ZG, { vidrio: 0x2b3336, marco: 0x6b7072, nx: 3 });
  ventana('frente', 10.6, 12.2, 0.86, 3.0, ZG, { vidrio: 0x222a2d, marco: 0x6b7072, nx: 2 });
  caja(6.8, 12.2, 3.0, 4.1, 0.95, ZG, 'liso', 0x465154);
  aviso('frente', 7.0, 8.9, 3.15, 3.95, 0.93, 'LAV', { fondo: 0x465154, tinta: 0xe8eeee });
  for (let i = 0; i < 14; i++) {
    const t0 = i / 14 * Math.PI * 2, t1 = (i + 1) / 14 * Math.PI * 2;
    const cx = 9.75, cy = 3.55, r0 = 0.3, r1 = 0.46, z = 0.93;
    cuad([cx + r0 * Math.cos(t0), cy + r0 * Math.sin(t0), z], [cx + r1 * Math.cos(t0), cy + r1 * Math.sin(t0), z],
         [cx + r1 * Math.cos(t1), cy + r1 * Math.sin(t1), z], [cx + r0 * Math.cos(t1), cy + r0 * Math.sin(t1), z],
         'liso', i < 7 ? 0x4aa3c4 : 0x2b6f9c);
  }

  // DHL shop
  ventana('frente', 12.75, 14.1, 0.86, 2.95, ZG, { vidrio: 0x39423f, marco: ALU, nx: 2 });
  ventana('frente', 14.1, 19.3, 0.86, 2.95, ZG, { vidrio: 0x4b5552, marco: ALU, nx: 3 });
  caja(12.65, 19.4, 2.95, 4.1, 0.95, ZG, 'liso', 0xc9cbc8);
  caja(13.4, 19.1, 3.05, 4.08, 0.7, 0.95, 'liso', 0xf2a31b);
  aviso('frente', 13.4, 19.1, 3.07, 4.06, 0.68, 'DHL', { fondo: 0xf2a31b, tinta: 0xc8201f });
  // red speed lines at both sides of the logo
  for (let i = 0; i < 3; i++) {
    const y = 3.32 + i * 0.12;
    pano('frente', 13.65, 14.7 - i * 0.05, y, y + 0.05, 0.66, 'liso', 0xc8201f);
    pano('frente', 17.8 + i * 0.05, 18.85, y, y + 0.05, 0.66, 'liso', 0xc8201f);
  }
  // yellow graphics low on the glass
  pano('frente', 16.1, 16.7, 0.95, 2.1, ZG - 0.07, 'liso', 0xe0a828);
  pano('frente', 17.3, 17.6, 0.95, 1.6, ZG - 0.07, 'liso', 0xe0a828);

  // ---------- BACK FACADE ----------
  for (let f = 0; f < 3; f++) {
    rejilla(0.5, W - 0.5, sills[f], sills[f] + HV, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, { vidrio: 0x5b666b, marco: CLARO, nx: 3 });
    }, { margenX: 0.35, margenY: 0 });
  }
  rejilla(0.5, W - 0.5, 1.2, 2.8, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, { vidrio: 0x465054, marco: CLARO, nx: 2 });
  }, { margenX: 0.7, margenY: 0 });
  ventana('fondo', 7, 18.5, 14.1, 15.2, B, { vidrio: 0x6b767a, marco: CLARO, nx: 8 });
}
