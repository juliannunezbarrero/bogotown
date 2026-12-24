export const medidas = { ancho: 11.9, fondo: 13.4, alto: 6.5 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x5c6166, GRISOSC = 0x494d51, AMAR = 0xd9a021, NEGRO = 0x1c1a1a;
  const BLANCO = 0xe6e8e6, NAVY = 0x1f2340, MURO = 0x85837c;
  // The facade is oblique: L(x) is its depth, B(x) the back wall, I(z) the left party wall
  const L = x => x * 1.7 / 11.9;
  const B = x => 12.72 + (x - 0.9) * 0.5 / 11;
  const I = z => 0.02 + z * 0.0698;
  const P = (x, y, d) => [x, y, L(x) + d];

  // flat panel parallel to the oblique facade
  const q = (x0, x1, y0, y1, d, m, c) => cuad(P(x0,y0,d), P(x1,y0,d), P(x1,y1,d), P(x0,y1,d), m, c);
  // vertical prism on a four-point footprint
  const prisma = (f, y0, y1, m, c) => {
    for (let i = 0; i < 4; i++) {
      const a = f[i], b = f[(i + 1) % 4];
      cuad([a[0],y0,a[1]], [b[0],y0,b[1]], [b[0],y1,b[1]], [a[0],y1,a[1]], m, c);
    }
    cuad([f[0][0],y1,f[0][1]], [f[1][0],y1,f[1][1]], [f[2][0],y1,f[2][1]], [f[3][0],y1,f[3][1]], m, c);
    cuad([f[0][0],y0,f[0][1]], [f[1][0],y0,f[1][1]], [f[2][0],y0,f[2][1]], [f[3][0],y0,f[3][1]], m, c);
  };
  // box parallel to the oblique facade
  const ob = (x0, x1, y0, y1, d0, d1, m, c) =>
    prisma([[x0,L(x0)+d0],[x1,L(x1)+d0],[x1,L(x1)+d1],[x0,L(x0)+d1]], y0, y1, m, c);
  // painted shapes
  const disco = (x, y, rx, ry, d, c) => {
    const n = 12, pt = k => P(x + rx * Math.cos(k * 2 * Math.PI / n), y + ry * Math.sin(k * 2 * Math.PI / n), d);
    for (let k = 0; k < n; k += 2) cuad(P(x, y, d), pt(k), pt(k + 1), pt(k + 2), 'liso', c);
  };
  const trazo = (pts, w, d, c) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * w / 2, ny = dx / l * w / 2;
      cuad(P(a[0]+nx,a[1]+ny,d), P(b[0]+nx,b[1]+ny,d), P(b[0]-nx,b[1]-ny,d), P(a[0]-nx,a[1]-ny,d), 'liso', c);
    }
  };
  const palma = (x, y0, y1, r, d) => {
    trazo([[x - r * 0.12, y0], [x + r * 0.06, (y0 + y1) / 2], [x, y1]], r * 0.13, d, NEGRO);
    for (let k = 0; k < 8; k++) {
      const a = -0.35 + k * (Math.PI + 0.7) / 7;
      const cx = Math.cos(a), cy = Math.sin(a);
      const mx = x + cx * r * 0.55, my = y1 + cy * r * 0.42 + r * 0.06;
      trazo([[x, y1], [mx, my]], r * 0.16, d, NEGRO);
      trazo([[mx, my], [x + cx * r, y1 + cy * r * 0.42 - r * 0.2]], r * 0.11, d, NEGRO);
    }
  };
  // lettering on the oblique plane, with a backing so that it does not float
  const letra = (x0, x1, y0, y1, d, t, fondo, tinta) => {
    const p = L(x0) + d - 0.03;
    caja(x0, x1, y0, y1, p + 0.01, L(x1) + d + 0.02, 'liso', fondo);
    aviso('frente', x0, x1, y0, y1, p, t, {fondo, tinta});
  };

  // ---------- MASSING ----------
  const H = 5.2;
  prisma([[0.03,0.2],[8.1,L(8.1)+0.2],[8.1,B(8.1)],[I(B(0.9)),B(0.9)]], 0, H, 'concreto', MURO);
  prisma([[8.1,L(8.1)+2.5],[11.9,L(11.9)+2.5],[11.9,B(11.9)],[8.1,B(8.1)]], 0, H, 'concreto', MURO);
  ob(11.4, 11.9, 0, 3.95, 0, 2.5, 'concreto', GRIS);
  ob(8.1, 11.9, 3.95, H, 0.05, 2.5, 'concreto', GRISOSC);

  // upper facade and stepped parapet
  ob(0.02, 8.1, 3.25, 6.45, 0, 0.3, 'liso', GRIS);
  ob(8.1, 9.68, 3.95, 6.45, 0, 0.3, 'liso', GRIS);
  ob(9.68, 11.9, 3.95, 5.95, 0, 0.3, 'concreto', 0x646b6e);
  ob(0.02, 9.7, 6.45, 6.5, -0.03, 0.33, 'concreto', 0x74787a);
  ob(9.7, 11.9, 5.95, 6.0, -0.03, 0.33, 'concreto', 0x7b8082);
  ob(9.43, 9.68, H, 6.45, 0.3, 2.3, 'concreto', GRIS);

  // side and rear parapets
  prisma([[0.02,0.3],[0.22,0.33],[I(B(0.9))+0.2,B(0.9)],[I(B(0.9)),B(0.9)]], H, 5.95, 'concreto', 0x7d7b75);
  prisma([[11.7,L(11.7)+0.3],[11.9,L(11.9)+0.3],[11.9,B(11.9)],[11.7,B(11.7)]], H, 5.95, 'concreto', 0x7d7b75);
  prisma([[0.93,B(0.93)-0.2],[11.9,B(11.9)-0.2],[11.9,B(11.9)],[0.93,B(0.93)]], H, 5.45, 'concreto', 0x7d7b75);

  // low-pitched sheet roof behind the parapet
  const nr = 22;
  for (let i = 0; i < nr; i++) {
    const a = i / nr, b = (i + 1) / nr;
    const f0 = 0.2 + 11.5 * a, f1 = 0.2 + 11.5 * b, t0 = 1.1 + 10.6 * a, t1 = 1.1 + 10.6 * b;
    const c = (i === 6 || i === 15) ? 0xb9c2bd : (i % 2 ? 0x8b8d8b : 0x7c7f7e);
    cuad([f0,5.8,L(f0)+0.28], [f1,5.8,L(f1)+0.28], [t1,5.27,B(t1)-0.18], [t0,5.27,B(t0)-0.18], 'metal', c);
  }

  // ---------- YELLOW PAINT WITH DIAGONAL CUT ----------
  const X = y => 3.86 + (6.45 - y) * 0.625;
  cuad(P(0.02,3.25,-0.012), P(X(3.25),3.25,-0.012), P(X(6.45),6.45,-0.012), P(0.02,6.45,-0.012), 'liso', AMAR);
  q(0.03, 8.1, 0, 3.25, 0.19, 'liso', GRISOSC);
  cuad(P(0.03,0.7,0.175), P(X(0.7),0.7,0.175), P(X(3.25),3.25,0.175), P(0.03,3.25,0.175), 'liso', AMAR);
  q(0.03, 7.46, 0, 0.7, 0.175, 'liso', AMAR);
  // projecting grey band and dark pier
  ob(5.6, 8.1, 3.25, 4.25, -0.15, 0.1, 'concreto', 0x64686b);
  ob(7.46, 8.12, 0, 3.95, 0, 0.3, 'concreto', 0x53575a);

  // palms on the upper wall
  palma(0.5, 3.28, 3.85, 0.45, -0.025);
  palma(1.5, 3.28, 3.95, 0.6, -0.025);

  // ---------- GROUND FLOOR ----------
  const persiana = (x0, x1, y1, c0, c1) => {
    q(x0, x1, 0, y1, 0.155, 'metal', c0);
    const n = 22;
    for (let i = 0; i < n; i++) q(x0, x1, y1 * (i + 0.65) / n, y1 * (i + 1) / n, 0.145, 'metal', c1);
    ob(x0 - 0.05, x0, 0, y1, 0.1, 0.2, 'metal', 0x3c3e40);
    ob(x1, x1 + 0.05, 0, y1, 0.1, 0.2, 'metal', 0x3c3e40);
    ob(x0 - 0.05, x1 + 0.05, y1, y1 + 0.08, 0.08, 0.2, 'metal', 0x3c3e40);
  };
  persiana(0.12, 1.32, 2.72, 0x565a60, 0x43474c);
  persiana(3.58, 5.55, 2.72, 0x62676a, 0x4b5053);

  // octopus mural between the shutters
  q(1.4, 3.5, 0.05, 2.75, 0.15, 'liso', 0x2c3c78);
  disco(2.0, 1.0, 0.5, 0.7, 0.14, 0x4a3b82);
  disco(2.95, 1.9, 0.48, 0.6, 0.14, 0x3b63a8);
  disco(2.4, 2.8, 0.75, 0.32, 0.135, 0xe2b53a);
  trazo([[1.55,0.4],[1.8,0.9],[1.6,1.4],[1.9,1.9],[2.2,1.7]], 0.17, 0.13, 0x6fa7b8);
  trazo([[3.35,0.3],[3.0,0.7],[3.3,1.2],[3.0,1.6],[2.6,1.5]], 0.17, 0.13, 0x6fa7b8);
  trazo([[2.2,0.25],[2.5,0.6],[2.3,1.0],[2.6,1.4]], 0.15, 0.13, 0x8a5aa0);
  disco(2.4, 2.05, 0.3, 0.42, 0.12, 0x8fc3bd);
  disco(2.3, 2.12, 0.07, 0.09, 0.11, 0xf2efe0);
  disco(2.52, 2.12, 0.07, 0.09, 0.11, 0xf2efe0);
  trazo([[2.25,1.85],[2.4,1.78],[2.56,1.85]], 0.06, 0.11, NEGRO);
  trazo([[2.35,2.5],[2.6,2.8]], 0.2, 0.12, 0xd7dfcf);
  q(2.7, 3.2, 0.75, 1.3, 0.12, 'liso', 0x6d4632);
  q(2.7, 3.2, 1.22, 1.32, 0.11, 'liso', 0xc89a63);
  q(1.75, 2.15, 1.05, 1.5, 0.12, 'liso', 0x6d4632);
  disco(1.8, 0.55, 0.24, 0.27, 0.12, 0x5f9b3c);
  disco(1.8, 0.55, 0.17, 0.2, 0.11, 0xc4dd8a);
  disco(2.85, 0.4, 0.2, 0.23, 0.12, 0x5f9b3c);
  disco(2.85, 0.4, 0.14, 0.16, 0.11, 0xc4dd8a);
  palma(1.45, 2.78, 3.0, 0.4, 0.12);
  palma(3.35, 2.78, 3.0, 0.45, 0.12);

  // bubble-letter graffiti on the big shutter
  for (let k = 0; k < 3; k++) {
    const x = 3.9 + k * 0.63;
    const s = [[x+0.22,1.85],[x,1.98],[x-0.17,1.75],[x,1.45],[x+0.19,1.18],[x,0.88],[x-0.2,1.02]];
    trazo(s, 0.34, 0.135, 0xa9b8bc);
    trazo(s, 0.25, 0.125, 0x15171a);
  }
  trazo([[3.7,0.55],[4.1,0.65],[4.5,0.5],[4.9,0.66],[5.4,0.52]], 0.04, 0.125, 0x7fb4c9);
  trazo([[4.6,2.3],[4.9,2.45],[5.0,2.2],[5.35,2.4]], 0.04, 0.125, 0x7fb4c9);
  ob(3.85, 5.35, 2.84, 3.1, 0.1, 0.2, 'liso', 0x2a2118);
  letra(4.0, 5.2, 2.87, 3.07, 0.1, 'Servicio de Bar', 0x2a2118, 0xe0b040);

  // tall painted palm by the door
  trazo([[5.78,0.15],[5.92,0.9],[5.95,1.7],[5.82,2.5]], 0.1, 0.15, NEGRO);
  palma(5.8, 2.3, 2.6, 0.42, 0.14);
  palma(5.84, 0.2, 0.85, 0.2, 0.14);

  // corrugated metal door, continuing the diagonal paint
  q(6.1, 7.44, 0.08, 2.8, 0.15, 'metal', 0x575c60);
  cuad(P(6.1,0.7,0.14), P(X(0.7),0.7,0.14), P(X(2.8),2.8,0.14), P(6.1,2.8,0.14), 'metal', 0xd19a1f);
  q(6.1, 7.44, 0.08, 0.7, 0.14, 'metal', 0xd19a1f);
  for (let i = 0; i < 12; i++) {
    const x = 6.17 + i * 0.108;
    const yc = Math.min(2.75, 6.45 - (x - 3.86) / 0.625);
    q(x, x + 0.025, 0.12, yc, 0.128, 'metal', 0xa87914);
    if (yc < 2.7) q(x, x + 0.025, yc, 2.75, 0.128, 'metal', 0x43484c);
  }
  ob(6.04, 6.1, 0, 2.86, 0.08, 0.2, 'metal', 0xb98717);
  ob(6.1, 7.46, 2.8, 2.86, 0.08, 0.2, 'metal', 0x4a4e52);
  ob(6.72, 6.76, 0.08, 2.8, 0.1, 0.16, 'metal', 0xa87914);
  for (let i = 0; i < 5; i++) q(6.95, 7.35, 0.15 + i * 0.09, 0.19 + i * 0.09, 0.115, 'metal', 0x7a5a12);
  q(7.12, 7.25, 2.25, 2.5, 0.115, 'liso', 0xd8c93a);
  ob(6.9, 8.1, 0, 0.16, -0.45, 0.2, 'concreto', 0x8d8a83);

  // ---------- GARAGE OPENING ----------
  cuad(P(8.1,0.02,0), P(11.4,0.02,0), P(11.4,0.02,2.5), P(8.1,0.02,2.5), 'concreto', 0x3a3b3b);
  ob(8.12, 11.4, 0, 0.04, 0, 0.3, 'metal', 0x2b2d2e);
  cuad([8.11,0,L(8.1)+0.2], [8.11,0,L(8.1)+2.5], [8.11,3.95,L(8.1)+2.5], [8.11,3.95,L(8.1)+0.2], 'concreto', 0x5a5d5e);
  q(8.1, 11.4, 0, 3.95, 2.48, 'concreto', 0x55585a);
  // dark glazed background: the workshop interior is not modelled
  ventana('frente', 8.5, 11.3, 0.15, 3.55, L(8.5) + 2.46, {vidrio: 0x20262a, marco: 0x45494c, nx: 3, ny: 2});
  // frame
  ob(8.12, 8.2, 0, 3.95, -0.02, 0.15, 'metal', 0x4c5358);
  ob(11.32, 11.4, 0, 3.95, -0.02, 0.15, 'metal', 0x4c5358);
  ob(8.12, 11.4, 3.85, 3.97, -0.02, 0.15, 'metal', 0x4c5358);
  // left leaf, swung inwards
  const hx = 8.17, hz = L(8.17) + 0.08, ex = 9.42, ez = L(9.42) + 0.95;
  const hoja = (t0, t1, y0, y1, o, c) => {
    const a = hx + (ex - hx) * t0, b = hx + (ex - hx) * t1;
    const za = hz + (ez - hz) * t0 - o, zb = hz + (ez - hz) * t1 - o;
    cuad([a,y0,za], [b,y0,zb], [b,y1,zb], [a,y1,za], 'metal', c);
  };
  hoja(0, 1, 0.03, 3.85, 0, 0x71808c);
  for (let i = 0; i < 13; i++) hoja((i + 0.35) / 13, (i + 0.6) / 13, 0.08, 3.8, 0.012, 0x56636e);
  hoja(0, 1, 0.03, 0.13, 0.025, 0x5d6a75);
  hoja(0, 1, 1.9, 1.97, 0.025, 0x5d6a75);
  hoja(0, 1, 3.76, 3.85, 0.025, 0x5d6a75);
  hoja(0.6, 0.68, 1.35, 1.6, 0.03, 0x2f363c);

  // slab edge below the navy sign
  ob(7.6, 11.9, 4.1, 4.27, -0.2, 0.1, 'concreto', 0x4b5054);

  // ---------- SIGNS ----------
  // Gastrobar
  const GB = 0x241b20;
  ob(2.17, 5.57, 3.3, 4.18, -0.1, 0.05, 'liso', GB);
  letra(2.9, 4.65, 3.78, 4.08, -0.1, 'GASTROBAR', GB, 0xe9dfd2);
  letra(3.1, 4.5, 3.42, 3.72, -0.1, 'Food & Beer', GB, 0xe9dfd2);
  q(2.32, 2.52, 3.45, 3.92, -0.115, 'liso', 0xd99a2b);
  q(2.3, 2.54, 3.9, 4.02, -0.125, 'liso', 0xf3ead2);
  q(2.6, 2.78, 3.42, 3.8, -0.115, 'liso', 0xb8741f);
  q(2.58, 2.8, 3.78, 3.88, -0.125, 'liso', 0xf3ead2);
  cuad(P(4.9,3.95,-0.115), P(5.3,3.95,-0.115), P(5.11,3.68,-0.115), P(5.09,3.68,-0.115), 'liso', 0x9fb6dd);
  trazo([[5.1,3.7],[5.1,3.42]], 0.03, -0.115, 0x9fb6dd);
  trazo([[4.98,3.41],[5.22,3.41]], 0.03, -0.115, 0x9fb6dd);
  trazo([[5.1,3.75],[5.36,4.1]], 0.025, -0.125, 0xc7506a);
  q(5.42, 5.55, 3.33, 4.15, -0.115, 'liso', 0x4a3a35);

  // Servi Autos GNV / vanti
  const VERDE = 0x1f5a3c;
  ob(2.9, 7.27, 4.3, 5.52, -0.1, 0.05, 'liso', BLANCO);
  letra(3.1, 4.95, 5.27, 5.48, -0.1, 'Conversión Gas', BLANCO, 0x33383a);
  letra(5.05, 7.0, 5.27, 5.48, -0.1, 'Natural Vehicular', BLANCO, 0x33383a);
  cuad(P(3.02,5.12,-0.115), P(3.2,4.62,-0.115), P(3.5,4.55,-0.115), P(3.42,4.95,-0.115), 'liso', VERDE);
  cuad(P(3.3,5.2,-0.12), P(3.22,4.75,-0.12), P(3.46,4.55,-0.12), P(3.58,4.92,-0.12), 'liso', 0x2f7a4c);
  letra(3.6, 4.7, 4.75, 5.15, -0.1, 'Servi', BLANCO, VERDE);
  letra(3.5, 4.7, 4.42, 4.68, -0.1, 'Autos GNV', BLANCO, 0x5a9a3a);
  q(4.86, 4.88, 4.4, 5.22, -0.115, 'liso', 0xa9adab);
  letra(5.05, 6.4, 4.72, 5.2, -0.1, 'vanti', BLANCO, 0x3b4146);
  trazo([[6.52,4.98],[6.67,4.8],[7.02,5.2]], 0.1, -0.12, 0xc9d432);
  letra(5.75, 7.0, 4.4, 4.64, -0.1, 'Gas Natural', BLANCO, 0x4a5054);

  // navy Serviautos sign
  ob(7.3, 11.82, 4.3, 5.65, -0.1, 0.05, 'liso', NAVY);
  letra(7.6, 9.45, 5.23, 5.55, -0.1, 'SERVIAUTOS', NAVY, 0xf0f1f4);
  letra(8.65, 9.45, 4.84, 5.17, -0.1, 'GNV', NAVY, 0xf0f1f4);
  letra(7.45, 9.5, 4.6, 4.78, -0.1, 'CEL: 311 5696728 - (60601) 5268551', NAVY, 0xe2e4ea);
  letra(8.0, 9.5, 4.38, 4.56, -0.1, 'www.serviautosgnv.com', NAVY, 0xe2e4ea);
  const contactos = ['311 5696728', '@serviautosgnv', 'Serviautos gnv', 'serviautostallergnv@gmail.com'];
  for (let i = 0; i < 4; i++) {
    const y = 5.33 - i * 0.29;
    disco(9.87, y + 0.1, 0.085, 0.085, -0.115, 0xe8eaf0);
    disco(9.87, y + 0.1, 0.045, 0.045, -0.125, NAVY);
    letra(10.02, i === 3 ? 11.72 : 11.1, y, y + 0.2, -0.1, contactos[i], NAVY, 0xe8eaf0);
  }

  // security camera and conduit under the signs
  caja(6.98, 7.06, 4.08, 4.3, L(7) - 0.3, L(7) - 0.05, 'metal', 0xd5d8d8);
  caja(6.78, 7.1, 4.05, 4.17, L(7) - 0.42, L(7) - 0.28, 'metal', 0xe3e5e4);
  ob(7.75, 7.79, 0.2, 3.95, -0.04, 0.02, 'metal', 0x3d4144);

  // ---------- BACK (inferred) ----------
  const vf = [[1.6, 3.0], [4.2, 5.6], [6.8, 8.2], [9.6, 11.0]];
  for (const v of vf) {
    ventana('fondo', v[0], v[1], 3.3, 4.3, B(v[1]) + 0.01, {vidrio: 0x3c4a52, marco: 0x55595b, nx: 3});
    caja(v[0] - 0.08, v[1] + 0.08, 3.2, 3.29, B(v[0]) - 0.05, B(v[1]) + 0.08, 'concreto', 0x989690);
  }
  caja(5.0, 6.0, 0, 2.2, B(5.0) - 0.05, B(6.0) + 0.03, 'metal', 0x5b646b);
}
