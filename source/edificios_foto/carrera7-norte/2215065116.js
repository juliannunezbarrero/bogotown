export const medidas = { ancho: 13.6, fondo: 8.1, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.6, D = 8.1, H = 9.2; // H: junction between low shed and two-storey house
  const GRIS = 0x9b9d9f, GRIS2 = 0x8b8d8f, TEJA = 0x8f8f8a, TEJA2 = 0x73746f;
  const NEGRO = 0x1d1e21, BLANCO = 0xd3d5d3, TEAL = 0x2f7472, LADR = 0x9a5a40;

  // ---------- helpers ----------
  // real corrugated sheet: zigzag profile running along the slope
  function teja(x0, x1, y0, z0, y1, z1, paso, alto, cA, cB){
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      cuad([a, y0, z0], [m, y0 + alto, z0], [m, y1 + alto, z1], [a, y1, z1], 'concreto', cA);
      cuad([m, y0 + alto, z0], [b, y0, z0], [b, y1, z1], [m, y1 + alto, z1], 'concreto', cB);
    }
  }
  // side wall piece with sloped top
  function lado(x, z0, z1, yb, ya, yc, mat, col){
    cuad([x, yb, z0], [x, yb, z1], [x, yc, z1], [x, ya, z0], mat, col);
  }
  // painted strokes and blobs on the front wall
  function trazo(xa, ya, xb, yb, g, col, z){
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([xa + nx, ya + ny, z], [xb + nx, yb + ny, z], [xb - nx, yb - ny, z], [xa - nx, ya - ny, z], 'liso', col);
  }
  function mancha(cx, cy, rx, ry, col, z){
    const n = 12, p = [];
    for (let i = 0; i <= n; i++){
      const t = i / n * Math.PI * 2;
      p.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry, z]);
    }
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p[i], p[i + 1], p[i + 2], 'liso', col);
  }
  function aro(cx, cy, rx, ry, g, col, z){
    const n = 12;
    for (let i = 0; i < n; i++){
      const t = i / n * Math.PI * 2, u = (i + 1) / n * Math.PI * 2;
      trazo(cx + Math.cos(t) * rx, cy + Math.sin(t) * ry, cx + Math.cos(u) * rx, cy + Math.sin(u) * ry, g, col, z);
    }
  }
  function burbuja(cx, cy, rx, ry, z){
    mancha(cx, cy, rx, ry, NEGRO, z);
    mancha(cx, cy, rx - 0.06, ry - 0.06, 0xb9bcbd, z - 0.006);
  }

  // ---------- front shed ----------
  const zM = 3.9;
  caja(0, H, 0, 3.5, 0, zM, 'concreto', GRIS);
  pano('frente', 0, H, 3.5, 3.72, 0, 'concreto', GRIS);
  lado(0, 0, zM, 3.5, 3.72, 4.9, 'concreto', GRIS2);
  teja(0, H, 3.66, -0.22, 4.92, zM, 0.2, 0.06, TEJA, TEJA2);
  caja(0, H, 3.56, 3.68, -0.12, 0, 'concreto', 0x77776f);
  // translucent sheets
  [[1.7, 2.3], [3.5, 4.3], [7.3, 8.1]].forEach(function(t){
    inclinado(t[0], t[1], 4.15, 1.1, 4.7, 2.95, 'liso', 0xdfe3e2);
  });

  // ---------- rear, higher shed ----------
  caja(0, H, 0, 5.3, zM, D, 'ladrillo', LADR);
  pano('frente', 0, H, 5.3, 5.55, zM, 'ladrillo', LADR);
  // amber clerestory panels between both roofs (glazing assumed: the photos only show their colour)
  pano('frente', 1.7, 3.6, 4.98, 5.45, zM - 0.02, 'vidrio', 0xb9793a);
  pano('frente', 4.2, 5.7, 4.98, 5.45, zM - 0.02, 'vidrio', 0xb9793a);
  lado(0, zM, D, 5.3, 5.55, 6.5, 'ladrillo', LADR);
  pano('fondo', 0, H, 5.3, 6.5, D, 'ladrillo', LADR);
  teja(0, H, 5.5, zM - 0.3, 6.5, D, 0.44, 0.15, 0x92938e, 0x62645f);
  caja(3.3, 3.55, 4.75, 6.9, 3.6, 3.85, 'concreto', 0x76584a); // flue
  caja(3.24, 3.61, 6.9, 7.0, 3.54, 3.91, 'concreto', 0x5e5550);

  // ---------- two-storey house ----------
  const zR = 4.05, yE = 6.7, yR = 7.65;
  caja(H, W, 0, 6.4, 0, D, 'concreto', GRIS);
  pano('frente', H, W, 6.4, yE, 0, 'concreto', GRIS);
  pano('fondo', H, W, 6.4, yE, D, 'concreto', GRIS2);
  [H, W].forEach(function(x){
    lado(x, 0, zR, 6.4, yE, yR, 'concreto', GRIS);
    lado(x, zR, D, 6.4, yR, yE, 'concreto', GRIS);
  });
  teja(H, W, yE - 0.06, -0.4, yR, zR, 0.2, 0.06, 0x85857f, 0x686963);
  teja(H, W, yR, zR, yE, D, 0.2, 0.06, 0x85857f, 0x686963);
  caja(H, W, yE - 0.14, yE - 0.04, -0.36, 0, 'concreto', 0x74746e);
  caja(H, W, yR + 0.02, yR + 0.12, zR - 0.12, zR + 0.12, 'concreto', 0x777770);

  // beige side parapet with its open metal frame
  caja(H - 0.06, H + 0.1, 6.45, 7.75, 0.15, 3.2, 'liso', 0xb3a78c);
  [0.15, 1.15, 2.15, 3.14].forEach(function(z){
    caja(H - 0.09, H - 0.03, 6.45, 8.54, z, z + 0.06, 'metal', 0x756a55);
  });
  caja(H - 0.09, H - 0.03, 8.54, 8.6, 0.15, 3.2, 'metal', 0x756a55);

  // front openings of the upper storey
  ventana('frente', 10.6, 11.95, 5.1, 6.5, 0, {vidrio: 0x7d878b, marco: 0xb5b6b3, nx: 3, ny: 1});
  ventana('frente', 12.1, 13.3, 3.95, 6.5, 0, {vidrio: 0x3f4a50, marco: 0x555c60, nx: 2, ny: 3});
  caja(10.53, 12.02, 4.98, 5.06, -0.1, 0, 'concreto', 0x858789);
  // side windows over the shed roof
  ventana('izq', 0.55, 1.35, 5.05, 6.3, H, {vidrio: 0x5b666c, marco: 0xc3c4c0, nx: 2});
  ventana('izq', 1.8, 2.6, 5.05, 6.3, H, {vidrio: 0x5b666c, marco: 0xc3c4c0, nx: 2});
  // plaque and downpipe
  pano('frente', 10.5, 11.2, 3.15, 3.48, -0.012, 'liso', 0x77736b);
  pano('frente', 10.54, 11.16, 3.19, 3.44, -0.02, 'liso', 0xd8d3c6);
  caja(13.36, 13.46, 0, 6.6, -0.1, 0, 'liso', 0xb2b5b6);
  // joint between both volumes, damp base
  pano('frente', H - 0.03, H + 0.03, 0, 3.56, -0.008, 'liso', 0x6c6e70);
  pano('frente', 0, W, 0, 0.22, -0.006, 'concreto', 0x74776c);

  // ---------- graffiti ----------
  pano('frente', 0.05, 7.1, 0.25, 2.35, -0.008, 'liso', 0xa9abab);
  pano('frente', 7.1, 9.1, 0.25, 2.75, -0.008, 'liso', 0xb7b9b8);
  // soot / black paint band
  const alt = [2.5, 2.9, 3.1, 3.0, 3.15, 2.95, 3.05, 2.85, 3.0, 2.8, 2.9, 2.6];
  const baj = [1.9, 1.5, 1.1, 1.5, 1.0, 1.4, 0.9, 1.5, 1.2, 1.7, 1.3, 1.9];
  for (let i = 0; i < 11; i++){
    const a = 1.25 + i * 0.53, b = a + 0.53;
    cuad([a, baj[i], -0.014], [b, baj[i + 1], -0.014], [b, alt[i + 1], -0.014], [a, alt[i], -0.014], 'liso', i % 3 === 1 ? 0x35363a : 0x27282b);
  }
  // tangled letters
  for (let i = 0; i < 13; i++){
    const x = 0.3 + i * 0.52, s = (i * 7 % 5) * 0.09;
    trazo(x, 0.4 + s, x + 0.22, 2.1 - s, 0.09, NEGRO, -0.022);
    trazo(x + 0.22, 2.1 - s, x + 0.46, 0.5 + s, 0.07, NEGRO, -0.024);
    if (i % 2 === 0) aro(x + 0.25, 0.95 + s, 0.27, 0.42, 0.07, NEGRO, -0.026);
    else trazo(x - 0.1, 1.1 + s, x + 0.5, 1.3, 0.07, NEGRO, -0.026);
  }
  // pale tag over the black
  for (let i = 0; i < 3; i++){
    const y = 1.35 + i * 0.35;
    trazo(2.6, y, 2.82, y + 0.24, 0.05, BLANCO, -0.03);
    trazo(2.82, y + 0.24, 2.9, y, 0.05, BLANCO, -0.032);
    trazo(2.98, y + 0.22, 3.2, y + 0.02, 0.05, BLANCO, -0.03);
  }
  // teal character
  mancha(8.08, 1.95, 0.56, 0.66, NEGRO, -0.016);
  mancha(8.08, 1.95, 0.5, 0.6, TEAL, -0.022);
  cuad([7.62, 0.25, -0.02], [8.6, 0.25, -0.02], [8.5, 1.75, -0.02], [7.7, 1.75, -0.02], 'liso', TEAL);
  trazo(7.55, 1.72, 8.62, 1.72, 0.08, NEGRO, -0.028);
  trazo(7.85, 0.35, 7.9, 1.5, 0.05, 0x1f4f50, -0.028);
  trazo(8.3, 0.35, 8.27, 1.5, 0.05, 0x1f4f50, -0.028);
  mancha(7.9, 2.0, 0.1, 0.12, BLANCO, -0.03);
  mancha(8.25, 2.0, 0.1, 0.12, BLANCO, -0.03);
  // bubble throw-ups
  burbuja(9.0, 1.7, 0.36, 0.58, -0.034);
  burbuja(9.5, 1.55, 0.42, 0.55, -0.046);
  trazo(9.25, 1.5, 9.72, 1.55, 0.05, NEGRO, -0.058);
  burbuja(10.75, 1.25, 0.52, 0.45, -0.016);
  burbuja(11.15, 2.05, 0.45, 0.6, -0.028);
  burbuja(11.6, 1.35, 0.5, 0.5, -0.04);
  burbuja(12.25, 1.45, 0.45, 0.55, -0.052);
  burbuja(12.75, 1.4, 0.4, 0.52, -0.064);
  trazo(10.95, 2.05, 11.35, 2.1, 0.05, NEGRO, -0.04);
  trazo(12.6, 1.4, 12.95, 1.42, 0.05, NEGRO, -0.076);
  for (let i = 0; i < 4; i++){
    const x = 12.05 + i * 0.2;
    trazo(x, 2.4, x + 0.1, 2.72, 0.04, NEGRO, -0.016);
    trazo(x + 0.1, 2.72, x + 0.18, 2.42, 0.04, NEGRO, -0.018);
  }

  // ---------- back (inferred) ----------
  ventana('fondo', 10.2, 11.4, 4.3, 5.5, D, {vidrio: 0x5b666c, marco: 0xb5b6b3, nx: 2});
  ventana('fondo', 12.0, 13.0, 4.3, 5.5, D, {vidrio: 0x5b666c, marco: 0xb5b6b3, nx: 2});
  ventana('fondo', 11.9, 13.0, 1.1, 2.2, D, {vidrio: 0x5b666c, marco: 0xb5b6b3, nx: 2});
  pano('fondo', 10.2, 11.1, 0, 2.1, D, 'metal', 0x555c60);
}
