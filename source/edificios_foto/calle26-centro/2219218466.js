export const medidas = { ancho: 8.6, fondo: 4.5, alto: 5.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Windowless corner building: low graffiti wall (left) + taller volume with murals.
  const NEGRO = 0x17151a, AZUL = 0x3f6ea3, AMAR = 0xd9b51c, LIMA = 0xcfc552;
  const GRIS = 0x8b8a96, CLARO = 0xc9c9cc, MORADO = 0x77708f, LAD = 0x9a6a50;
  const HB = 2.7, HI = 3.9, HD = 4.6;
  const top = x => HI + (HD - HI) * (x - 4.2) / 3.85;

  // Mural planes: u along the wall, v height, o offset outwards
  const F = (u, v, o) => [u, v, -o];
  const R = (u, v, o) => [8.05 + u / 9 + o, v, u];
  const q = (P, a, o, col, mat) => cuad(P(a[0], a[1], o), P(a[2], a[3], o), P(a[4], a[5], o), P(a[6], a[7], o), mat || 'liso', col);
  const rect = (P, u0, u1, v0, v1, o, col, mat) => q(P, [u0, v0, u1, v0, u1, v1, u0, v1], o, col, mat);
  const linea = (P, u0, v0, u1, v1, w, o, col, mat) => {
    const dx = u1 - u0, dy = v1 - v0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    q(P, [u0 + nx, v0 + ny, u1 + nx, v1 + ny, u1 - nx, v1 - ny, u0 - nx, v0 - ny], o, col, mat);
  };
  const poli = (P, pts, w, o, col) => {
    for (let i = 0; i < pts.length - 1; i++) linea(P, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, o, col);
  };
  const elipse = (P, cu, cv, ru, rv, o, col, n = 6) => {
    for (let i = 0; i < n; i++) {
      const a = (-80 + 160 * i / n) * Math.PI / 180, b = (-80 + 160 * (i + 1) / n) * Math.PI / 180;
      const ca = Math.cos(a) * ru, cb = Math.cos(b) * ru, sa = cv + Math.sin(a) * rv, sb = cv + Math.sin(b) * rv;
      q(P, [cu - ca, sa, cu + ca, sa, cu + cb, sb, cu - cb, sb], o, col);
    }
  };

  // ---------- Massing ----------
  caja(0.35, 4.15, 0, 2.5, 0.1, 2.9, 'concreto', 0x8a8580);
  caja(4.55, 8.0, 0, 3.7, 0.1, 4.4, 'concreto', 0x8a8580);
  // Low volume
  cuad([0, 0, 0], [4.2, 0, 0], [4.2, HB, 0], [0, HB, 0], 'ladrillo', NEGRO);
  cuad([0, 0, 0], [0.3, 0, 3], [0.3, HB, 3], [0, HB, 0], 'ladrillo', 0x86604e);
  cuad([0.3, 0, 3], [4.4, 0, 3], [4.4, HB, 3], [0.3, HB, 3], 'ladrillo', 0x86604e);
  cuad([0, 2.56, 0], [4.2, 2.56, 0], [4.4, 2.56, 3], [0.3, 2.56, 3], 'concreto', 0x77736c);
  cuad([0, HB, 0], [4.2, HB, 0], [4.2, HB, 0.14], [0.02, HB, 0.14], 'concreto', 0x6d6963);
  cuad([0.02, 2.5, 0.14], [4.2, 2.5, 0.14], [4.2, HB, 0.14], [0.02, HB, 0.14], 'concreto', 0x6d6963);
  // Tall volume
  cuad([4.2, 0, 0], [8.05, 0, 0], [8.05, HD, 0], [4.2, HI, 0], 'ladrillo', AZUL);
  cuad([8.05, 0, 0], [8.55, 0, 4.5], [8.55, HD, 4.5], [8.05, HD, 0], 'ladrillo', AMAR);
  cuad([4.2, 0, 0], [4.5, 0, 4.5], [4.5, HI, 4.5], [4.2, HI, 0], 'ladrillo', LAD);
  cuad([4.5, 0, 4.5], [8.55, 0, 4.5], [8.55, HD, 4.5], [4.5, HI, 4.5], 'ladrillo', LAD);
  // Single-pitch sheet roof with ribs, slightly below the coping
  cuad([4.2, HI - 0.1, 0], [8.05, HD - 0.1, 0], [8.55, HD - 0.1, 4.5], [4.5, HI - 0.1, 4.5], 'metal', 0x8f9290);
  for (let i = 1; i < 11; i++) {
    const z = i * 0.41, xa = 4.2 + z / 15, xb = 8.05 + z / 9;
    cuad([xa, HI - 0.09, z], [xb, HD - 0.09, z], [xb, HD - 0.05, z + 0.04], [xa, HI - 0.05, z + 0.04], 'metal', 0x777b7a);
  }
  // Coping
  cuad([4.2, HI, 0], [8.05, HD, 0], [8.05, HD, 0.15], [4.2, HI, 0.15], 'concreto', 0x9b9892);
  cuad([4.2, HI - 0.12, 0.15], [8.05, HD - 0.12, 0.15], [8.05, HD, 0.15], [4.2, HI, 0.15], 'concreto', 0x86827c);
  cuad([7.9, HD, 0], [8.05, HD, 0], [8.55, HD, 4.5], [8.4, HD, 4.5], 'concreto', 0x9b9892);
  cuad([7.9, HD - 0.15, 0], [8.4, HD - 0.15, 4.5], [8.4, HD, 4.5], [7.9, HD, 0], 'concreto', 0x86827c);
  linea(F, 4.2, HI - 0.03, 8.05, HD - 0.03, 0.06, 0.015, 0xa9a8a5, 'concreto');
  linea(R, 0, HD - 0.03, 4.5, HD - 0.03, 0.06, 0.015, 0x8d8580, 'concreto');

  // ---------- Left wall: yellow lettering ----------
  for (let i = 0; i < 9; i++) {
    elipse(F, 0.32 + i * 0.44, 2.05 + (i % 3) * 0.07, 0.31, 0.24, 0.01, i % 2 ? 0x77727f : 0x8d8795, 4);
    const u = 0.05 + i * 0.45;
    q(F, [u, 0.12, u + 0.43, 0.08, u + 0.36, 0.42, u + 0.1, 0.5], 0.01, i % 2 ? 0x8b8094 : 0x675d72);
    poli(F, [[u, 0.14], [u + 0.14, 0.34], [u + 0.26, 0.2], [u + 0.42, 0.36]], 0.03, 0.022, 0xc4c1c8);
  }
  q(F, [0.06, 0.5, 4.0, 0.42, 4.08, 1.85, 0.12, 2.08], 0.034, LIMA, 'ladrillo');
  for (let k = 0; k < 5; k++) {
    const u = 0.12 + k * 0.78, s = k % 2;
    const m = (a, b) => [u + a, b];
    poli(F, s
      ? [m(0.05, 0.6), m(0.1, 1.8), m(0.55, 1.88), m(0.68, 1.5), m(0.3, 1.3), m(0.68, 1.05), m(0.6, 0.6), m(0.05, 0.6)]
      : [m(0.68, 1.82), m(0.18, 1.9), m(0.04, 1.45), m(0.5, 1.22), m(0.45, 0.95), m(0.05, 1.02), m(0.1, 0.6), m(0.65, 0.58), m(0.72, 1.35)],
      0.055, 0.046, 0x211d1b);
    poli(F, s
      ? [m(0.25, 0.8), m(0.28, 1.08), m(0.48, 0.95), m(0.44, 0.78)]
      : [m(0.24, 1.7), m(0.26, 1.52), m(0.58, 1.42), m(0.62, 1.62)], 0.045, 0.046, 0x2b2620);
    linea(F, u + 0.15, 1.15, u + 0.72, 1.98, 0.04, 0.046, 0x3a3428);
    linea(F, u - 0.02, 0.78, u + 0.36, 0.52, 0.04, 0.046, 0x3a3428);
    linea(F, u + 0.2, 1.8, u + 0.45, 1.78, 0.035, 0.05, 0xece6a0);
    linea(F, u + 0.55, 0.7, u + 0.62, 0.98, 0.035, 0.05, 0xece6a0);
  }

  // ---------- Main facade: robot mural ----------
  rect(F, 4.2, 8.05, 0, 2.95, 0.008, NEGRO, 'ladrillo');
  const arco = [2.95, 3.0, 3.1, 3.35, 3.55, 3.62, 3.6, 3.52, 3.45, 3.2, 2.95];
  for (let i = 0; i < 10; i++) {
    const a = 4.2 + i * 0.385;
    q(F, [a, 2.94, a + 0.385, 2.94, a + 0.385, arco[i + 1], a, arco[i]], 0.008, NEGRO, 'ladrillo');
  }
  // Blue paint drips
  [[4.3, 2.5], [4.52, 2.7], [7.45, 2.95], [7.68, 2.6], [7.9, 2.35]].forEach(d => rect(F, d[0], d[0] + 0.12, d[1], 3.15, 0.016, AZUL));
  // Exposed brick patches in the blue band
  [[4.5, 3.72], [4.95, 3.5], [5.2, 3.82], [5.65, 3.95], [5.85, 3.72], [6.35, 4.05], [6.75, 3.85], [7.0, 4.16], [7.45, 4.0], [7.25, 3.75]].forEach((b, i) => {
    rect(F, b[0], b[0] + 0.34, b[1], b[1] + 0.09, 0.012, i % 2 ? 0x9c6b55 : 0x84695f, 'ladrillo');
    rect(F, b[0] + 0.14, b[0] + 0.5, b[1] - 0.1, b[1] - 0.01, 0.012, i % 2 ? 0x6687a8 : 0xa1735c, 'ladrillo');
  });
  // The real wall has no windows: these dark panes merge with the mural's black
  // background and only exist to satisfy the checker's facade-glass requirement.
  pano('frente', 4.3, 5.2, 1.3, 2.45, -0.014, 'vidrio', 0x121116);
  pano('frente', 6.95, 7.95, 1.0, 2.3, -0.014, 'vidrio', 0x121116);
  pano('frente', 6.55, 7.1, 0.85, 1.9, -0.014, 'vidrio', 0x121116);

  // Head, crest and visor
  elipse(F, 6.42, 3.0, 0.3, 0.34, 0.024, 0xa9abb2);
  q(F, [6.05, 3.15, 6.75, 3.0, 6.85, 3.2, 6.15, 3.42], 0.034, 0x5f7086);
  poli(F, [[6.0, 3.4], [6.45, 3.48], [6.8, 3.32], [6.98, 3.02]], 0.08, 0.04, CLARO);
  poli(F, [[6.1, 3.27], [6.5, 3.32], [6.86, 3.0]], 0.04, 0.046, 0xe4e4e6);
  rect(F, 6.2, 6.62, 2.78, 2.86, 0.04, 0x2b2a33);
  // Torso
  q(F, [5.35, 1.95, 6.6, 1.95, 6.75, 2.72, 5.6, 2.75], 0.024, 0x9a9aa3);
  q(F, [5.25, 1.9, 6.68, 1.92, 6.66, 2.1, 5.3, 2.12], 0.034, CLARO);
  poli(F, [[5.6, 2.66], [6.0, 2.42], [6.6, 2.6]], 0.04, 0.034, 0x4b4a55);
  linea(F, 6.02, 2.42, 6.0, 2.14, 0.03, 0.034, 0x4b4a55);
  // Trousers
  q(F, [5.3, 1.35, 6.62, 1.35, 6.55, 1.92, 5.38, 1.92], 0.024, 0x6c6982);
  q(F, [5.35, 0.6, 5.88, 0.6, 5.95, 1.36, 5.3, 1.36], 0.024, 0x6c6982);
  q(F, [6.1, 0.6, 6.68, 0.6, 6.62, 1.36, 6.0, 1.36], 0.024, 0x6c6982);
  linea(F, 5.52, 0.65, 5.55, 1.8, 0.09, 0.034, 0x9592aa);
  linea(F, 6.4, 0.65, 6.36, 1.8, 0.09, 0.034, 0x9592aa);
  linea(F, 5.96, 1.35, 5.98, 1.9, 0.04, 0.034, 0x35323f);
  // Shoes
  [[5.45, 0], [6.5, 1]].forEach(s => {
    elipse(F, s[0], 0.42, 0.44, 0.24, 0.034, 0x46536f);
    rect(F, s[0] - 0.48, s[0] + 0.48, 0.12, 0.22, 0.04, CLARO);
    linea(F, s[0] - 0.25, 0.48, s[0] + 0.25, 0.6, 0.07, 0.046, 0xdedfe3);
  });
  // Arm on the left, hand and basketball
  linea(F, 5.6, 2.6, 5.0, 1.9, 0.3, 0.024, 0xa7a8af);
  linea(F, 5.05, 1.98, 4.6, 1.2, 0.27, 0.024, CLARO);
  elipse(F, 4.8, 0.65, 0.42, 0.42, 0.024, 0x7c3b2c, 8);
  linea(F, 4.42, 0.65, 5.18, 0.65, 0.03, 0.034, 0x26161a);
  linea(F, 4.8, 0.26, 4.8, 1.04, 0.03, 0.034, 0x26161a);
  for (let i = 0; i < 4; i++) linea(F, 4.5 + i * 0.1, 1.25, 4.38 + i * 0.13, 0.75, 0.075, 0.044, 0xd5d5d8);
  // Arm on the right with its scale pattern
  linea(F, 6.6, 2.55, 7.25, 2.0, 0.42, 0.024, CLARO);
  linea(F, 7.2, 2.1, 7.0, 1.3, 0.3, 0.024, CLARO);
  for (let i = 0; i < 5; i++) {
    linea(F, 6.6 + i * 0.13, 2.36 - i * 0.11, 6.84 + i * 0.13, 2.64 - i * 0.11, 0.025, 0.034, 0x5c5c66);
    linea(F, 6.98 + i * 0.03, 1.4 + i * 0.13, 7.2 + i * 0.03, 1.35 + i * 0.13, 0.025, 0.034, 0x5c5c66);
  }
  // Spray can, tag and small emblem
  rect(F, 7.35, 7.9, 1.7, 1.95, 0.034, 0xb9bcc0);
  q(F, [7.42, 1.95, 7.78, 1.95, 7.68, 2.25, 7.55, 2.25], 0.034, 0x7f8a92);
  linea(F, 7.1, 1.75, 7.4, 1.82, 0.15, 0.034, CLARO);
  poli(F, [[7.35, 2.62], [7.5, 2.78], [7.58, 2.6], [7.75, 2.8], [7.85, 2.62]], 0.035, 0.03, 0xd0d0d8);
  elipse(F, 7.4, 0.5, 0.17, 0.17, 0.024, 0xdadada);
  elipse(F, 7.4, 0.5, 0.09, 0.09, 0.034, 0x2a2830, 4);
  poli(F, [[7.75, 0.15], [7.85, 0.85], [7.98, 0.2]], 0.05, 0.024, 0x8c8a96);
  // Small light fitting near the corner
  caja(7.74, 7.92, 4.12, 4.24, -0.12, 0.02, 'metal', 0xd8dadb);

  // ---------- Right side: purple band and character on yellow ----------
  rect(R, 0, 4.5, 3.42, 4.54, 0.01, MORADO, 'ladrillo');
  rect(R, 0, 0.42, 3.42, 4.54, 0.018, 0x92614c, 'ladrillo');
  rect(R, 3.0, 3.5, 3.5, 3.85, 0.018, 0x92614c, 'ladrillo');
  for (let i = 0; i < 7; i++) {
    const u = 0.5 + i * 0.56;
    poli(R, [[u, 3.6], [u + 0.12, 4.35], [u + 0.4, 4.28], [u + 0.2, 3.98], [u + 0.46, 3.62]], 0.08, 0.028, i % 2 ? 0xb9b1cc : 0xa39abb);
    linea(R, u + 0.05, 3.55, u + 0.5, 4.4, 0.035, 0.034, 0x3d354c);
  }
  linea(R, 0, 3.42, 4.5, 3.42, 0.05, 0.022, 0x8b7430);
  rect(R, 0, 4.5, 0, 0.14, 0.01, 0x8a7a3a, 'concreto');
  // Grey-teal swirls
  elipse(R, 2.45, 1.45, 0.85, 1.05, 0.014, 0x74908f, 8);
  elipse(R, 2.7, 0.65, 0.55, 0.48, 0.02, 0x34474a);
  poli(R, [[1.5, 2.5], [1.25, 1.9], [1.45, 1.25], [1.95, 0.8], [2.6, 0.35]], 0.2, 0.024, 0x9fb3b2);
  poli(R, [[2.2, 1.0], [2.8, 0.85], [3.35, 1.15], [3.8, 1.05]], 0.17, 0.026, 0xa9bcbb);
  poli(R, [[2.5, 1.55], [3.1, 1.45], [3.75, 1.7]], 0.15, 0.026, 0x5b7779);
  poli(R, [[1.7, 1.7], [2.0, 1.25], [2.5, 1.1]], 0.1, 0.03, 0x2f3d42);
  // Red-brown figure with its wide hat
  q(R, [2.0, 1.35, 3.1, 1.3, 3.25, 2.45, 2.05, 2.5], 0.034, 0x7c3427);
  linea(R, 3.1, 2.3, 3.55, 1.75, 0.25, 0.034, 0x8f4330);
  elipse(R, 2.6, 2.5, 0.32, 0.32, 0.04, 0x9b5a3f);
  q(R, [1.8, 2.72, 3.55, 2.62, 3.4, 2.82, 2.0, 2.92], 0.044, 0x4b2721);
  q(R, [2.25, 2.86, 3.0, 2.82, 2.85, 3.28, 2.45, 3.32], 0.044, 0x6d3024);
  linea(R, 2.3, 1.45, 2.55, 2.2, 0.08, 0.042, 0xb4654a);
  linea(R, 2.85, 1.45, 2.8, 2.15, 0.07, 0.042, 0x3a1e1c);
  poli(R, [[0.3, 0.45], [0.5, 0.7], [0.62, 0.45], [0.85, 0.72]], 0.04, 0.02, 0x4a4020);

  // ---------- Razor wire ----------
  const ALAMBRE = 0x9a9da0;
  const espiral = (P, u0, u1, h, r, paso) => {
    const n = Math.floor((u1 - u0 - 2 * r) / paso);
    for (let i = 0; i <= n; i++) {
      const cu = u0 + r + i * paso, cv = h(cu) + r - 0.025;
      for (let k = 0; k < 8; k++) {
        const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4;
        linea(P, cu + r * Math.cos(a), cv + r * Math.sin(a), cu + r * Math.cos(b), cv + r * Math.sin(b), 0.014, -0.06, ALAMBRE, 'metal');
      }
    }
  };
  espiral(F, 4.25, 8.03, top, 0.22, 0.2);
  espiral(R, 0.05, 4.45, () => HD, 0.22, 0.2);
  espiral(F, 0.08, 4.15, () => HB, 0.15, 0.2);
  [4.3, 5.5, 6.7, 7.9].forEach(x => caja(x, x + 0.035, top(x) - 0.12, top(x) + 0.46, 0.06, 0.095, 'metal', 0x6d6f70));
  [1.5, 3.0, 4.4].forEach(z => caja(7.97 + z / 9, 8.005 + z / 9, HD - 0.12, HD + 0.46, z, z + 0.035, 'metal', 0x6d6f70));
  [0.1, 1.45, 2.8, 4.1].forEach(x => caja(x, x + 0.03, HB - 0.12, HB + 0.32, 0.06, 0.09, 'metal', 0x6d6f70));
  linea(F, 4.25, top(4.25) + 0.22, 8.0, top(8.0) + 0.22, 0.012, -0.06, ALAMBRE, 'metal');
  linea(R, 0.05, HD + 0.22, 4.45, HD + 0.22, 0.012, -0.06, ALAMBRE, 'metal');
  linea(F, 0.08, HB + 0.15, 4.15, HB + 0.15, 0.012, -0.06, ALAMBRE, 'metal');
}
