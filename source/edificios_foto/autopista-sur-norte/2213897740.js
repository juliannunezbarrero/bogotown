export const medidas = { ancho: 9.9, fondo: 23.1, alto: 21.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.9, D = 23.1;
  const BLANCO = 0xd9dad5, BEIGE = 0xa89c80, AZUL = 0x2c5288, GRIS = 0x8d9092;
  const OSCURO = 0x2b2f33, ROSA = 0xc98088, LINEA = 0x4a2c38;

  // ---------- Volumes ----------
  caja(0, W, 0, 6.6, 0.4, 7, 'liso', BLANCO);
  caja(0, W, 0, 9.2, 7, D, 'concreto', BEIGE);

  // front roof and parapet
  techo(0.2, W - 0.2, 0.6, 7, 6.62, 'concreto', 0x85837c);
  caja(0, W, 6.6, 6.95, 0.4, 0.6, 'liso', 0xc9cac5);
  caja(0, 0.2, 6.6, 6.95, 0.6, 7, 'liso', 0xc9cac5);
  caja(W - 0.2, W, 6.6, 6.95, 0.6, 7, 'liso', 0xc9cac5);
  // rear roof and parapet
  techo(0.2, W - 0.2, 7.2, D - 0.2, 9.22, 'metal', 0x858783);
  caja(0, W, 9.2, 9.55, 7, 7.2, 'concreto', 0x988d74);
  caja(0, W, 9.2, 9.55, D - 0.2, D, 'concreto', 0x988d74);
  caja(0, 0.2, 9.2, 9.55, 7.2, D - 0.2, 'concreto', 0x988d74);
  caja(W - 0.2, W, 9.2, 9.55, 7.2, D - 0.2, 'concreto', 0x988d74);
  for (let i = 0; i < 3; i++) {
    caja(2, 3.4, 9.2, 9.42, 10 + i * 4, 11.8 + i * 4, 'liso', 0xb9c4c4);
  }

  // ---------- Upper facade: large plain panels ----------
  for (let i = 1; i < 4; i++) {
    pano('frente', i * W / 4 - 0.015, i * W / 4 + 0.015, 4.45, 6.6, 0.385, 'liso', 0xb4b6b2);
  }
  pano('frente', 0, W, 5.5, 5.53, 0.383, 'liso', 0xb9bbb7);
  caja(0, W, 4.4, 4.5, -0.05, 0.4, 'metal', 0xa8aaa8);

  // ---------- Sign band ----------
  caja(0, 5.35, 3.05, 4.4, 0, 0.4, 'liso', 0xe6e8e2);
  caja(5.35, W, 3.05, 4.4, 0.08, 0.4, 'liso', 0xc3c6c5);
  aviso('frente', 1.15, 5.2, 3.55, 4.25, -0.02, 'Dra. Sofía Alegría', {fondo: 0xe6e8e2, tinta: 0x4b8f76});
  aviso('frente', 1.15, 5.2, 3.18, 3.5, -0.02, 'Clínica Odontológica Especializada', {fondo: 0xe6e8e2, tinta: 0x3f8a92});
  // round tooth logo
  const aro = (cx, cy, r0, r1, z, n, col) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  aro(0.6, 3.73, 0.36, 0.45, -0.02, 20, 0x4f9c96);
  pano('frente', 0.4, 0.8, 3.75, 3.95, -0.02, 'liso', 0x5fa79c);
  pano('frente', 0.42, 0.55, 3.5, 3.75, -0.02, 'liso', 0x5fa79c);
  pano('frente', 0.65, 0.78, 3.5, 3.75, -0.02, 'liso', 0x5fa79c);

  // ---------- Ground floor ----------
  caja(0, 0.15, 0, 3.05, 0.1, 0.4, 'liso', BLANCO);
  caja(0.15, 4.6, 0, 0.12, 0.15, 0.4, 'concreto', 0x8b8a84);
  // glazed entrance
  pano('frente', 0.15, 2.1, 0.12, 3.05, 0.38, 'liso', OSCURO);
  ventana('frente', 0.2, 1.12, 0.12, 2.4, 0.36, {vidrio: 0x36434a, marco: 0xc6c9c8, grosor: 0.06});
  ventana('frente', 1.14, 2.06, 0.12, 2.4, 0.36, {vidrio: 0x36434a, marco: 0xc6c9c8, grosor: 0.06});
  ventana('frente', 0.2, 2.06, 2.44, 3.0, 0.36, {vidrio: 0x3a474e, marco: 0xc6c9c8, grosor: 0.05, nx: 2});
  caja(1.02, 1.06, 0.95, 1.5, 0.25, 0.36, 'metal', 0xd0d2d2);
  caja(1.2, 1.24, 0.95, 1.5, 0.25, 0.36, 'metal', 0xd0d2d2);
  caja(2.1, 2.25, 0, 3.05, 0.12, 0.4, 'liso', BLANCO);
  // display windows with a security grille
  caja(2.25, 4.6, 0.12, 0.5, 0.2, 0.4, 'liso', 0xcfd1cc);
  rejilla(2.25, 4.6, 0.5, 3.05, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.36, {vidrio: 0x75848a, marco: 0xe1e3e1, grosor: 0.07});
    for (let k = 1; k < 10; k++) {
      const y = y0 + k * (y1 - y0) / 10;
      pano('frente', a0 + 0.06, a1 - 0.06, y - 0.012, y + 0.012, 0.31, 'metal', 0xb9bebf);
    }
  }, {margenX: 0.04, margenY: 0.04});
  // blue pier and pale pier
  caja(4.6, 5.2, 0, 3.05, 0.05, 0.4, 'liso', AZUL);
  caja(5.2, 5.55, 0, 3.05, 0.12, 0.4, 'liso', 0xcfd0cb);
  caja(9.5, W, 0, 3.05, 0.1, 0.4, 'liso', 0xcac8bf);

  // roller shutter with mural
  caja(5.55, 9.5, 2.85, 3.05, 0.16, 0.4, 'metal', 0x7f8587);
  pano('frente', 5.55, 9.5, 0, 2.85, 0.37, 'metal', 0x737c83);
  pano('frente', 8.2, 9.5, 0.05, 2.85, 0.36, 'liso', 0x78909b);
  const M = (pts, col, z) => cuad([pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', col);
  M([5.65, 0.05, 8.2, 0.05, 8.3, 1.0, 5.6, 1.0], ROSA, 0.35);
  M([5.6, 1.0, 8.3, 1.0, 7.9, 1.8, 5.75, 1.9], ROSA, 0.35);
  M([5.75, 1.9, 7.9, 1.8, 7.4, 2.35, 6.1, 2.55], ROSA, 0.35);
  M([6.1, 2.55, 7.4, 2.35, 7.1, 2.65, 6.4, 2.75], ROSA, 0.35);
  const trazo = (p, col, g) => {
    for (let i = 0; i < p.length - 1; i++) {
      const [x0, y0] = p[i], [x1, y1] = p[i + 1];
      const l = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / l * g, ny = (x1 - x0) / l * g;
      M([x0 - nx, y0 - ny, x1 - nx, y1 - ny, x1 + nx, y1 + ny, x0 + nx, y0 + ny], col, 0.34);
    }
  };
  trazo([[5.65, 0.1], [5.6, 1.0], [5.75, 1.9], [6.1, 2.55], [6.4, 2.75], [7.1, 2.65], [7.4, 2.35], [7.9, 1.8], [8.3, 1.0], [8.2, 0.1]], LINEA, 0.035);
  trazo([[6.2, 2.4], [6.15, 1.8], [6.5, 1.45], [7.1, 1.5], [7.45, 1.85], [7.2, 2.2], [6.7, 2.1]], LINEA, 0.03);
  trazo([[5.9, 1.2], [6.5, 0.95], [7.2, 1.05], [7.8, 0.75], [8.0, 0.3]], LINEA, 0.03);
  trazo([[6.0, 0.2], [6.5, 0.6], [7.1, 0.55], [7.5, 0.15]], LINEA, 0.03);
  trazo([[8.45, 0.6], [8.7, 1.1], [8.9, 0.6], [9.15, 1.15], [9.35, 0.7]], 0x34598a, 0.03);
  trazo([[8.45, 1.6], [8.75, 2.1], [8.95, 1.55], [9.3, 2.15]], 0x34598a, 0.03);
  for (let i = 1; i < 19; i++) {
    pano('frente', 5.55, 9.5, i * 0.15, i * 0.15 + 0.014, 0.33, 'metal', 0x596167);
  }

  // ---------- Back and party walls ----------
  rejilla(0.6, 9.3, 3.6, 8.4, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x54646b, marco: 0x9a9d9c, nx: 2, saliente: 0.05});
  }, {margenX: 0.6, margenY: 0.5});
  pano('fondo', 4.2, 5.4, 0, 2.3, D - 0.005, 'metal', 0x666b6c);
  for (const y of [3.1, 6.2]) {
    pano('izq', 7, D, y, y + 0.08, 0.005, 'concreto', 0x8f856e);
    pano('der', 7, D, y, y + 0.08, W - 0.005, 'concreto', 0x8f856e);
  }

  // ---------- Rooftop billboard on its column, turned to the street ----------
  const P = (u, v, y) => [1 + 0.816 * u + 0.578 * v, y, 3.2 + 0.578 * u - 0.816 * v];
  const bloque = (u0, u1, v0, v1, y0, y1, mat, col) => {
    const q = (a, b, c, d) => cuad(a, b, c, d, mat, col);
    q(P(u0, v1, y0), P(u1, v1, y0), P(u1, v1, y1), P(u0, v1, y1));
    q(P(u1, v0, y0), P(u0, v0, y0), P(u0, v0, y1), P(u1, v0, y1));
    q(P(u0, v0, y0), P(u0, v1, y0), P(u0, v1, y1), P(u0, v0, y1));
    q(P(u1, v1, y0), P(u1, v0, y0), P(u1, v0, y1), P(u1, v1, y1));
    q(P(u0, v1, y1), P(u1, v1, y1), P(u1, v0, y1), P(u0, v0, y1));
    q(P(u0, v0, y0), P(u1, v0, y0), P(u1, v1, y0), P(u0, v1, y0));
  };
  const L = 9.6, Y0 = 16.6, Y1 = 21;
  // octagonal column
  const cx = 4.95, cz = 6.0, R = 0.42;
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
    const xa = cx + R * Math.cos(a), za = cz + R * Math.sin(a), xb = cx + R * Math.cos(b), zb = cz + R * Math.sin(b);
    cuad([xa, 6.5, za], [xb, 6.5, zb], [xb, 16.2, zb], [xa, 16.2, za], 'metal', GRIS);
  }
  caja(cx - 0.65, cx + 0.65, 6.6, 6.8, cz - 0.65, cz + 0.65, 'concreto', 0x8a8882);
  caja(cx + 0.38, cx + 0.48, 6.6, 16.2, cz - 0.1, cz + 0.1, 'metal', 0x4e5254);
  // beams, catwalk and lattice
  bloque(0, L, -0.25, 0.25, 15.95, 16.2, 'metal', 0x83888a);
  bloque(0, L, 0.72, 0.84, 16.1, 16.22, 'metal', 0x9a9fa0);
  bloque(0, L, 0.72, 0.78, 16.55, 16.62, 'metal', 0x9a9fa0);
  for (let i = 0; i <= 12; i++) {
    const u = 0.03 + i * (L - 0.12) / 12;
    bloque(u, u + 0.06, -0.2, 0.8, 16.1, 16.18, 'metal', 0x6d7274);
    bloque(u, u + 0.05, 0.73, 0.78, 16.2, 16.56, 'metal', 0x8b9092);
    bloque(u, u + 0.07, -0.12, 0.12, 16.18, Y0 + 0.02, 'metal', 0x6d7274);
    if (i < 12) {
      const w = u + (L - 0.12) / 12;
      cuad(P(u, 0.76, 16.2), P(u + 0.06, 0.76, 16.2), P(w + 0.05, 0.76, 16.56), P(w, 0.76, 16.56), 'metal', 0x8b9092);
    }
  }
  // lighting arms
  for (let i = 0; i < 4; i++) {
    const u = 1.1 + i * 2.4;
    bloque(u, u + 0.05, 0.7, 1.5, 16.14, 16.19, 'metal', 0x74797b);
    bloque(u - 0.12, u + 0.17, 1.42, 1.6, 16.12, 16.3, 'metal', 0x404446);
  }
  // panel
  bloque(0, L, -0.15, 0.15, Y0, Y1, 'liso', 0x77767a);
  const S = (u0, u1, y0, y1, v, col) => cuad(P(u0, v, y0), P(u1, v, y0), P(u1, v, y1), P(u0, v, y1), 'liso', col);
  S(0.06, 3.1, Y0 + 0.06, Y1 - 0.06, 0.165, 0xd3d4d4);
  S(3.1, L - 0.06, Y0 + 0.06, Y1 - 0.06, 0.165, 0x77757a);
  // round emblem
  const anillo = (r0, r1, n, col, v) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const p = (r, t) => P(1.58 + r * Math.cos(t), v, 18.85 + r * Math.sin(t));
      cuad(p(r0, a), p(r1, a), p(r1, b), p(r0, b), 'liso', col);
    }
  };
  anillo(1.22, 1.3, 28, 0x66686b, 0.18);
  anillo(0.8, 0.88, 24, 0x66686b, 0.18);
  for (let i = 0; i < 24; i++) {
    const a = i * Math.PI / 12, b = a + 0.14;
    const p = (r, t) => P(1.58 + r * Math.cos(t), 0.18, 18.85 + r * Math.sin(t));
    cuad(p(0.97, a), p(1.13, a), p(1.13, b), p(0.97, b), 'liso', 0x77797c);
  }
  const E = (a, b, c, d) => cuad(P(1.58 + a[0], 0.18, 18.85 + a[1]), P(1.58 + b[0], 0.18, 18.85 + b[1]),
    P(1.58 + c[0], 0.18, 18.85 + c[1]), P(1.58 + d[0], 0.18, 18.85 + d[1]), 'liso', 0x66686b);
  E([-0.5, -0.45], [-0.2, -0.6], [-0.1, 0.3], [-0.45, 0.35]);
  E([-0.45, 0.35], [-0.1, 0.3], [0.35, 0.45], [0.0, 0.65]);
  E([0.0, 0.2], [0.55, 0.1], [0.5, -0.1], [0.1, 0.0]);
  E([0.0, -0.2], [0.4, -0.3], [0.2, -0.6], [-0.05, -0.55]);

  // lettering, 3x5 grid per glyph (each digit is one row in octal)
  const G = {A: '25755', E: '74647', L: '44447', T: '72222', R: '65655', D: '65556', O: '75557', S: '74717',
    G: '74557', M: '57755', '3': '71717', '5': '74717', '0': '75557', '7': '71111', '8': '75757', '9': '75717'};
  const letras = (t, u, y, s) => {
    for (let i = 0; i < t.length; i++) {
      const g = G[t[i]];
      if (!g) continue;
      for (let r = 0; r < 5; r++) {
        const bits = Number(g[r]);
        let c = 0;
        while (c < 3) {
          if (bits & (4 >> c)) {
            let e = c;
            while (e < 3 && (bits & (4 >> e))) e++;
            S(u + (i * 4 + c) * s, u + (i * 4 + e) * s, y + (4 - r) * s, y + (5 - r) * s, 0.18, 0xe9e9ea);
            c = e;
          } else c++;
        }
      }
    }
  };
  letras('EL TALLER DE LOS ALTA GAMA', 3.5, 19.3, 0.055);
  letras('350 780 9005', 4.9, 18.5, 0.068);
  S(4.55, 4.7, 18.5, 18.84, 0.18, 0xe9e9ea);
  // row of small brand logos
  for (let i = 0; i < 7; i++) {
    const u = 3.7 + i * 0.8;
    cuad(P(u, 0.18, 17.55), P(u + 0.19, 0.18, 17.36), P(u + 0.38, 0.18, 17.55), P(u + 0.19, 0.18, 17.74), 'liso', 0xc4c4c7);
  }
  // rear bracing of the panel
  for (let i = 0; i < 6; i++) {
    const u = 0.3 + i * 1.78;
    bloque(u, u + 0.1, -0.3, -0.14, 16.0, Y1 - 0.1, 'metal', 0x6d7274);
  }
  // antennas at both ends
  bloque(-0.3, 0.02, -0.1, 0.1, 17.2, 17.3, 'metal', 0x74797b);
  bloque(-0.3, 0.02, -0.1, 0.1, 19.8, 19.9, 'metal', 0x74797b);
  bloque(-0.4, -0.18, -0.12, 0.12, 19.0, 21.1, 'liso', 0xc3c5c4);
  bloque(-0.32, -0.26, -0.03, 0.03, 16.9, 19.1, 'metal', 0x74797b);
  bloque(L - 0.02, L + 0.25, -0.1, 0.1, 17.4, 17.5, 'metal', 0x74797b);
  bloque(L + 0.12, L + 0.32, -0.12, 0.12, 17.0, 19.2, 'liso', 0xc3c5c4);
  bloque(2.6, 2.64, -0.02, 0.02, Y1 - 0.05, 21.6, 'metal', 0x74797b);
}
