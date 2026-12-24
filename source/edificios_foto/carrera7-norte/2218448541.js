export const medidas = { ancho: 10, fondo: 20, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb9664b, LAD2 = 0xa5543c, LISO = 0xb0644d, GRIS = 0x8b8985;
  const MET = 0x9a9ca6, JAMBA = 0x8a8ca6, OSC = 0x34363a, NAVY = 0x2a2b40, AZUL = 0x3a41a6, BLANCO = 0xf2f4f5;
  const L = 9.767, ux = 0.98287, uz = 0.18429;

  // Point on the oblique facade: s along it, y height, d outwards
  const P = (s, y, d) => [Math.max(0, Math.min(10, s * ux + d * uz)), y, s * uz - d * ux];
  const Q = (s0, s1, y0, y1, d, m, c) => cuad(P(s0, y0, d), P(s1, y0, d), P(s1, y1, d), P(s0, y1, d), m, c);
  const poly = (a, b, c, e, d, col) => cuad(P(a[0], a[1], d), P(b[0], b[1], d), P(c[0], c[1], d), P(e[0], e[1], d), 'liso', col);
  const B = (s0, s1, y0, y1, d0, d1, m, c) => {
    Q(s0, s1, y0, y1, d0, m, c);
    Q(s0, s1, y0, y1, d1, m, c);
    cuad(P(s0, y0, d0), P(s0, y0, d1), P(s0, y1, d1), P(s0, y1, d0), m, c);
    cuad(P(s1, y0, d0), P(s1, y0, d1), P(s1, y1, d1), P(s1, y1, d0), m, c);
    cuad(P(s0, y1, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y1, d1), m, c);
    cuad(P(s0, y0, d0), P(s1, y0, d0), P(s1, y0, d1), P(s0, y0, d1), m, c);
  };

  // Stroke lettering that follows the oblique facade
  const F = {
    A: '0003142320 0222', C: '24040020', D: '00041423211000', E: '24040020 0212', F: '240400 0212',
    G: '240400202212', H: '0004 2024 0222', I: '1014', J: '24200001', K: '0004 240220', L: '040020',
    M: '0004122420', N: '00042024', O: '0004242000', P: '0004242202', Q: '0004242000 1120',
    R: '0004242202 1220', S: '240402222000', T: '0424 1410', U: '04002024', V: '041024',
    W: '0400122024', Y: '041224 1210', Z: '04240020', '1': '1014', '3': '04242000 0222',
    '5': '240402222000', '6': '240400202202', '7': '042410', '8': '0004242000 0222',
    '9': '220204242000', '#': '0121 0323 0004 2024', '/': '0024', '-': '0222', '.': '1011', '*': '1113'
  };
  const texto = (str, s0, s1, y0, h, d, col, t, sl) => {
    const paso = (s1 - s0) / str.length, w = paso * 0.68;
    for (let i = 0; i < str.length; i++) {
      const g = F[str[i]];
      if (!g) continue;
      const partes = g.split(' ');
      for (let k = 0; k < partes.length; k++) {
        const r = partes[k];
        for (let j = 0; j + 3 < r.length; j += 2) {
          const ya = Number(r[j + 1]) / 4 * h, yb = Number(r[j + 3]) / 4 * h;
          const xa = s0 + i * paso + Number(r[j]) / 2 * w + sl * ya;
          const xb = s0 + i * paso + Number(r[j + 2]) / 2 * w + sl * yb;
          const len = Math.hypot(xb - xa, yb - ya) || 1;
          const dx = (xb - xa) / len * t, dy = (yb - ya) / len * t;
          poly([xa - dx - dy, y0 + ya - dy + dx], [xb + dx - dy, y0 + yb + dy + dx],
               [xb + dx + dy, y0 + yb + dy - dx], [xa - dx + dy, y0 + ya - dy - dx], d, col);
        }
      }
    }
  };

  // ---------- Massing ----------
  caja(0.05, 9.55, 0, 6.6, 5, 19.1, 'concreto', GRIS);
  caja(0.05, 9.55, 3.7, 6.6, 2.2, 5.05, 'concreto', GRIS);
  caja(0.05, 0.6, 0, 3.75, 0.45, 5.05, 'liso', 0x6d6f73);
  caja(3.7, 5.0, 0, 3.75, 1.2, 5.05, 'liso', 0x6d6f73);
  caja(8.8, 9.58, 0, 3.75, 2.1, 5.05, 'liso', 0x55575b);
  caja(0.55, 3.75, 0, 3.75, 2.6, 5.05, 'liso', 0x55575b);

  // Party walls and back
  caja(0, 0.2, 0, 7.15, 0.2, 19.2, 'ladrillo', LAD2);
  cuad([9.6, 0, 1.8], [9.995, 0, 19.9], [9.995, 7.15, 19.9], [9.6, 7.15, 1.8], 'concreto', GRIS);
  cuad([9.4, 6.5, 1.9], [9.795, 6.5, 19.9], [9.795, 7.15, 19.9], [9.4, 7.15, 1.9], 'concreto', GRIS);
  cuad([9.4, 7.15, 1.9], [9.6, 7.15, 1.8], [9.995, 7.15, 19.9], [9.795, 7.15, 19.9], 'concreto', 0x9b9994);
  const R = (x0, x1, y0, y1, o, m, c) => cuad([x0, y0, 19.2 + x0 * 0.07 + o], [x1, y0, 19.2 + x1 * 0.07 + o],
    [x1, y1, 19.2 + x1 * 0.07 + o], [x0, y1, 19.2 + x0 * 0.07 + o], m, c);
  R(0, 9.995, 0, 7.15, 0, 'ladrillo', LAD2);
  R(0, 9.8, 6.5, 7.15, -0.2, 'ladrillo', LAD2);
  cuad([0, 7.15, 19.0], [9.8, 7.15, 19.686], [9.995, 7.15, 19.9], [0, 7.15, 19.2], 'concreto', 0x9b9994);
  for (let i = 0; i < 4; i++) {
    const x = 1 + i * 2.2;
    R(x - 0.07, x + 1.47, 4.53, 5.57, 0.02, 'metal', 0x55585e);
    R(x, x + 1.4, 4.6, 5.5, 0.04, 'vidrio', 0x33424d);
  }
  R(4.4, 5.5, 0, 2.2, 0.03, 'metal', 0x5c6068);

  // Low-pitched sheet roof hidden behind the parapet, with skylights
  cuad([0.15, 6.65, 0.25], [4.9, 7.0, 1.1], [4.9, 7.0, 19.4], [0.15, 6.65, 19.1], 'metal', 0xa3a5a6);
  cuad([4.9, 7.0, 1.1], [9.45, 6.65, 1.95], [9.8, 6.65, 19.75], [4.9, 7.0, 19.4], 'metal', 0x989a9c);
  for (let i = 0; i < 4; i++) {
    const z = 4 + i * 3.8;
    cuad([1.2, 6.75, z], [4.2, 6.97, z], [4.2, 6.97, z + 0.9], [1.2, 6.75, z + 0.9], 'liso', 0xd5dcda);
    cuad([5.7, 6.96, z], [8.6, 6.74, z], [8.6, 6.74, z + 0.9], [5.7, 6.96, z + 0.9], 'liso', 0xd5dcda);
  }

  // ---------- Oblique main facade ----------
  B(0, 0.65, 0, 3.75, 0, -0.4, 'ladrillo', LAD);
  B(3.7, 5.1, 0, 3.75, 0, -0.4, 'ladrillo', LAD);
  B(8.9, L, 0, 3.75, 0, -0.4, 'ladrillo', LAD);
  B(0, L, 3.75, 7.17, 0, -0.25, 'ladrillo', LAD);
  // Smooth painted beams
  B(0.6, 8.95, 3.75, 4.08, 0.025, -0.02, 'liso', LISO);
  B(0.6, 8.6, 5.72, 6.04, 0.02, -0.02, 'liso', LISO);
  for (let i = 1; i < 5; i++) Q(0.6 + i * 1.6 - 0.012, 0.6 + i * 1.6 + 0.012, 5.72, 6.04, 0.026, 'liso', 0x8a4a38);
  // Soldier-course coping
  B(0, L, 7.15, 7.4, 0.045, -0.3, 'ladrillo', 0xa65a45);
  for (let i = 1; i < 75; i++) {
    const s = i * L / 75;
    Q(s - 0.01, s + 0.01, 7.16, 7.39, 0.052, 'liso', 0x74402f);
  }

  // ---------- Garage bays ----------
  const bahia = (s0, s1, zf) => {
    const a = P(s0, 0, 0), b = P(s1, 0, 0);
    cuad([a[0], 0.03, a[2]], [b[0], 0.03, b[2]], [b[0], 0.03, zf], [a[0], 0.03, zf], 'concreto', 0x6f7a86);
    cuad([a[0], 3.45, a[2] + 0.2], [b[0], 3.45, b[2] + 0.2], [b[0], 3.45, zf], [a[0], 3.45, zf], 'liso', 0x77766f);
    Q(s0, s1, 0.0, 0.04, 0.004, 'liso', 0x55789f);
    // Rolled-up shutter
    B(s0, s1, 3.27, 3.75, -0.05, -0.32, 'metal', MET);
    const n = Math.round((s1 - s0) / 0.13);
    for (let i = 1; i < n; i++) {
      const s = s0 + i * (s1 - s0) / n;
      Q(s - 0.018, s + 0.018, 3.34, 3.74, -0.042, 'metal', 0x6f727c);
    }
    B(s0, s1, 3.2, 3.29, -0.02, -0.34, 'metal', 0xc3c5ca);
    // Guide rails
    B(s0, s0 + 0.1, 0, 3.27, -0.04, -0.2, 'metal', JAMBA);
    B(s1 - 0.1, s1, 0, 3.27, -0.04, -0.2, 'metal', JAMBA);
  };
  bahia(0.65, 3.7, 2.6);
  bahia(5.1, 8.9, 5);

  // Left bay: dark glazed back and price board
  ventana('frente', 0.65, 2.0, 0.05, 3.2, 2.58, { vidrio: 0x25292e, marco: 0x4a4d52, nx: 1, ny: 1 });
  ventana('frente', 2.0, 3.65, 0.05, 3.2, 2.58, { vidrio: 0x25292e, marco: 0x4a4d52, nx: 1, ny: 1 });
  caja(2.05, 3.6, 0.8, 3.1, 2.46, 2.6, 'liso', 0x23294f);
  pano('frente', 2.05, 3.6, 0.8, 1.15, 2.45, 'liso', 0xa8322f);
  pano('frente', 2.15, 2.65, 2.82, 3.0, 2.45, 'liso', 0xdfe5ec);
  pano('frente', 2.85, 3.4, 2.85, 2.98, 2.45, 'liso', 0x55a06a);
  for (let j = 0; j < 9; j++) {
    const y = 1.3 + j * 0.16;
    pano('frente', 2.13, 2.65, y, y + 0.045, 2.45, 'liso', 0xaab2cc);
    for (let i = 0; i < 3; i++) pano('frente', 2.76 + i * 0.27, 2.97 + i * 0.27, y - 0.02, y + 0.08, 2.45, 'liso', 0xe4e7ec);
  }

  // Right bay: dark back with the chequered band
  ventana('frente', 5.0, 6.9, 1.9, 3.2, 4.98, { vidrio: 0x22262a, marco: 0x4b4d50 });
  ventana('frente', 6.9, 8.8, 1.9, 3.2, 4.98, { vidrio: 0x1d2024, marco: 0x4b4d50 });
  pano('frente', 5.0, 8.8, 0, 0.85, 4.98, 'liso', 0x5b6068);
  pano('frente', 5.0, 8.8, 0.85, 1.85, 4.97, 'liso', 0xe6e2d2);
  rejilla(5.0, 8.8, 0.85, 1.85, 16, 4, (a0, a1, y0, y1, i, j) => {
    if ((i + j) % 2 === 0) pano('frente', a0, a1, y0, y1, 4.955, 'liso', 0x17181a);
  }, { margenX: 0, margenY: 0 });
  // The chequered band continues on the bay's left wall
  pano('der', 1.5, 5, 0.85, 1.85, 5.01, 'liso', 0xe6e2d2);
  for (let i = 0; i < 14; i++) for (let j = 0; j < 4; j++) {
    if ((i + j) % 2 === 0) pano('der', 1.5 + i * 0.25, 1.75 + i * 0.25, 0.85 + j * 0.25, 1.1 + j * 0.25, 5.02, 'liso', 0x17181a);
  }

  // ---------- Upper banner ----------
  B(0.65, 8.5, 6.1, 7.1, 0.05, -0.02, 'liso', BLANCO);
  const db = 0.057, dt = 0.066;
  poly([0.65, 6.1], [3.2, 6.1], [2.7, 6.42], [0.65, 6.3], db, 0xb5d6e8);
  poly([2.9, 6.1], [6.6, 6.1], [5.6, 7.1], [3.3, 7.1], db, 0xa9cfe4);
  poly([6.6, 6.1], [8.5, 6.1], [8.5, 6.3], [6.3, 6.45], db, 0x8fc0dc);
  const carro = (s, y, w, col, alto) => {
    const h = w * 0.2;
    poly([s, y + h * 0.4], [s + w, y + h * 0.4], [s + w * 0.98, y + h * 1.35], [s + w * 0.03, y + h * 1.3], dt, col);
    poly([s + w * 0.16, y + h * 1.3], [s + w * 0.9, y + h * 1.3], [s + w * 0.76, y + h * alto], [s + w * 0.32, y + h * alto], dt, col);
    poly([s + w * 0.25, y + h * 1.36], [s + w * 0.8, y + h * 1.36], [s + w * 0.71, y + h * (alto - 0.18)], [s + w * 0.35, y + h * (alto - 0.18)], dt + 0.005, 0x2b3036);
    for (let k = 0; k < 2; k++) {
      const c = s + w * (0.22 + k * 0.56), r = h * 0.42, cy = y + r;
      poly([c - r, cy], [c, cy - r], [c + r, cy], [c, cy + r], dt + 0.006, 0x1d1f22);
      poly([c - r * 0.72, cy - r * 0.72], [c + r * 0.72, cy - r * 0.72], [c + r * 0.72, cy + r * 0.72], [c - r * 0.72, cy + r * 0.72], dt + 0.006, 0x1d1f22);
    }
  };
  carro(0.82, 6.55, 0.6, 0x9aa2a8, 2.1);
  carro(1.55, 6.46, 0.45, 0x4a4f55, 2.0);
  carro(2.3, 6.55, 0.85, 0x8a939a, 2.2);
  carro(5.6, 6.6, 0.85, 0x878e96, 2.1);
  carro(6.5, 6.4, 0.75, 0x40464d, 2.3);
  carro(7.4, 6.58, 0.95, 0xc3c9cd, 2.4);
  const TB = 0x59626b;
  texto('ENJUAGUE', 1.5, 2.08, 6.3, 0.07, dt, TB, 0.007, 0);
  texto('TAPIZADO', 2.33, 3.1, 6.4, 0.085, dt, TB, 0.009, 0);
  texto('POLICHADO', 5.55, 6.42, 6.46, 0.09, dt, TB, 0.01, 0);
  texto('ASPIRADO', 6.5, 7.22, 6.24, 0.09, dt, TB, 0.01, 0);
  texto('LAVADO GENERAL', 7.28, 8.44, 6.42, 0.085, dt, TB, 0.009, 0);
  texto('MR.', 4.45, 4.85, 6.84, 0.12, dt, 0xffffff, 0.015, 0.2);
  texto('WASH', 4.45, 5.35, 6.5, 0.26, dt, 0xffffff, 0.026, 0.2);
  carro(3.5, 6.5, 0.85, 0xe9f4fa, 2.2);
  Q(3.0, 5.55, 6.17, 6.37, db + 0.004, 'liso', 0xf4f7f8);
  texto('CRA 7 # 155-33 / 313 396 7386', 3.05, 5.53, 6.21, 0.12, dt, 0x4c5964, 0.009, 0.1);

  // ---------- Main sign ----------
  B(1.85, 6.95, 4.25, 5.6, 0.26, -0.02, 'liso', NAVY);
  const ds = 0.267, dl = 0.276;
  Q(1.85, 6.95, 4.25, 4.47, ds, 'liso', AZUL);
  poly([2.95, 4.98], [3.8, 4.98], [3.95, 5.15], [3.35, 5.13], ds, 0x2c4a9c);
  poly([3.35, 5.13], [3.95, 5.15], [4.2, 5.25], [3.75, 5.21], ds, 0x2f79a8);
  poly([3.8, 5.19], [4.25, 5.22], [4.55, 5.42], [4.3, 5.4], ds, 0x3fa080);
  poly([4.3, 5.4], [4.55, 5.35], [4.85, 5.35], [4.6, 5.43], ds, 0x6cb552);
  poly([4.85, 5.35], [4.8, 5.29], [5.05, 5.2], [5.12, 5.24], ds, 0xb5c93f);
  poly([5.05, 5.2], [5.12, 5.25], [5.36, 5.2], [5.36, 5.14], ds, 0xd9d23c);
  texto('MR.', 3.8, 4.2, 4.88, 0.2, dl, 0xffffff, 0.02, 0.22);
  texto('WASH', 4.2, 5.28, 4.88, 0.28, dl, 0xffffff, 0.032, 0.22);
  texto('WE DO THE DIRTY WORK', 3.35, 5.05, 4.69, 0.1, dl, 0xf0f0f4, 0.009, 0.12);
  texto('ENCERADO * RESTAURACION * RETOQUE * DESMANCHADO * FULL WASH', 2.15, 6.55, 4.315, 0.085, dl, 0xe9ecff, 0.008, 0);
  poly([4.075, 4.415], [4.095, 4.41], [4.125, 4.445], [4.105, 4.45], dl, 0xe9ecff);

  // ---------- Vertical AUTOLAVADO sign ----------
  B(9.42, 9.72, 2.7, 5.85, 0.1, -0.02, 'liso', 0x27508f);
  Q(9.44, 9.7, 2.73, 5.82, 0.106, 'liso', 0x2f5fa6);
  const av = 'AUTOLAVADO';
  for (let i = 0; i < av.length; i++) texto(av[i], 9.5, 9.72, 5.36 - i * 0.255, 0.17, 0.114, 0xffffff, 0.015, 0);
  Q(9.48, 9.66, 5.62, 5.74, 0.114, 'liso', 0xdbe8f5);
  Q(9.48, 9.66, 2.8, 2.92, 0.114, 'liso', 0xdbe8f5);

  // ---------- Small fittings ----------
  // Floodlights
  B(8.72, 8.98, 4.22, 4.38, 0.24, 0.12, 'metal', 0x2a2c2f);
  Q(8.74, 8.96, 4.24, 4.36, 0.247, 'liso', 0xc9cec6);
  B(8.83, 8.87, 4.26, 4.32, 0.13, -0.02, 'metal', 0x2a2c2f);
  B(0.48, 0.62, 3.95, 4.05, 0.16, -0.02, 'metal', 0x2a2c2f);
  // Camera on the left end
  B(0.06, 0.16, 4.5, 4.6, 0.18, -0.02, 'liso', 0xdedede);
  // Barred meter niches
  const medidor = (s0, s1, y0, y1) => {
    B(s0, s1, y0, y1, 0.035, -0.02, 'metal', 0x8c5a48);
    Q(s0 + 0.03, s1 - 0.03, y0 + 0.03, y1 - 0.03, 0.042, 'liso', 0x2b2827);
    for (let i = 1; i < 5; i++) {
      const s = s0 + i * (s1 - s0) / 5;
      Q(s - 0.008, s + 0.008, y0 + 0.03, y1 - 0.03, 0.05, 'metal', 0xb5aaa0);
    }
  };
  medidor(0.14, 0.42, 1.2, 1.75);
  medidor(9.15, 9.36, 1.85, 2.18);
  // House number plate
  B(9.12, 9.36, 2.93, 3.06, 0.03, -0.02, 'liso', 0xdfe3cf);
  texto('155-33', 9.14, 9.35, 2.965, 0.06, 0.038, 0x2f5b3c, 0.006, 0);
}
