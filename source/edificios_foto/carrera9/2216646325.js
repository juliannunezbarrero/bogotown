export const medidas = { ancho: 8.0, fondo: 20.3, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.0, D = 20.3, H = 6.45, E = 5.6;
  const BLANCO = 0xe4e5e8, PUERTA = 0xdcdde0, SURCO = 0xc3c5ca, NEGRO = 0x1d1d21;

  // ---------- Main volumes ----------
  caja(0.1, W, 0, E, 0.5, D, 'liso', 0xcfcfcc);
  caja(0, W, 0, H, 0.2, 0.5, 'liso', BLANCO);

  // Front skin, leaving real openings
  const Z = 0.2;
  caja(0, 0.65, 0, 2.8, 0, Z, 'liso', BLANCO);
  caja(3.1, 3.4, 0, 2.8, 0, Z, 'liso', BLANCO);
  caja(0, 3.4, 2.8, 4.05, 0, Z, 'liso', BLANCO);
  caja(0, 0.5, 4.05, 5.6, 0, Z, 'liso', BLANCO);
  caja(2.85, 3.4, 4.05, 5.6, 0, Z, 'liso', BLANCO);
  caja(0, 3.4, 5.6, H, 0, Z, 'liso', BLANCO);
  caja(7.8, W, 0, 4.95, 0, Z, 'liso', BLANCO);
  caja(3.4, W, 4.95, H, 0, Z, 'liso', BLANCO);
  // Parapet coping and slim lintel over the shutter
  caja(0, W, H, H + 0.04, 0, 0.5, 'concreto', 0xd0d0ce);
  caja(0.55, 3.15, 2.8, 2.86, -0.04, 0, 'liso', 0xd6d7da);

  // ---------- Roller shutter ----------
  caja(0.65, 3.1, 0, 2.8, 0.16, 0.2, 'metal', 0xc4c6ca);
  for (let i = 0; i < 27; i++) {
    const y = 0.1 + i * 0.1;
    caja(0.7, 3.05, y, y + 0.07, 0.135, 0.16, 'liso', 0xdddfe2);
  }
  caja(0.65, 0.7, 0, 2.8, 0.1, 0.16, 'metal', 0xc9cbce);
  caja(3.05, 3.1, 0, 2.8, 0.1, 0.16, 'metal', 0xc9cbce);
  caja(0.65, 3.1, 0, 0.08, 0.08, 0.16, 'concreto', 0x77736b);
  caja(1.82, 1.94, 0.13, 0.19, 0.11, 0.135, 'metal', 0x8c8c8c);

  // ---------- Large two-leaf metal gate ----------
  const g0 = 3.4, g1 = 7.8, gm = 5.62;
  caja(g0, g1, 0, 4.95, 0.07, 0.2, 'liso', PUERTA);
  const hojas = [[g0 + 0.06, gm - 0.015], [gm + 0.015, g1 - 0.06]];
  for (const [a, b] of hojas) {
    for (const [y0, y1] of [[0.06, 2.52], [2.58, 4.88]]) {
      caja(a, b, y0, y0 + 0.07, 0.03, 0.07, 'liso', PUERTA);
      caja(a, b, y1 - 0.07, y1, 0.03, 0.07, 'liso', PUERTA);
      caja(a, a + 0.07, y0, y1, 0.03, 0.07, 'liso', PUERTA);
      caja(b - 0.07, b, y0, y1, 0.03, 0.07, 'liso', PUERTA);
      const n = 11, paso = (b - a - 0.14) / n;
      for (let i = 0; i < n; i++) {
        const x = a + 0.07 + i * paso;
        caja(x + 0.05, x + paso - 0.015, y0 + 0.07, y1 - 0.07, 0.045, 0.07, 'liso', PUERTA);
        pano('frente', x, x + 0.045, y0 + 0.07, y1 - 0.07, 0.066, 'liso', SURCO);
      }
    }
  }
  pano('frente', gm - 0.015, gm + 0.015, 0.05, 4.9, 0.065, 'liso', 0x85878b);
  pano('frente', g0 + 0.06, g1 - 0.06, 2.52, 2.58, 0.065, 'liso', 0xa5a7ab);
  pano('frente', g0, g1, 0, 0.05, 0.065, 'liso', 0x55534f);
  // Bolts, lock plate and hinges
  caja(gm - 0.03, gm + 0.03, 2.4, 2.78, 0, 0.05, 'metal', 0xa9a9a8);
  caja(gm - 0.1, gm + 0.1, 2.53, 2.57, 0, 0.05, 'metal', 0x9b9a97);
  caja(gm - 0.05, gm + 0.04, 1.15, 1.45, 0.0, 0.05, 'metal', 0xc2c3c5);
  caja(5.78, 5.96, 0.97, 1.17, 0.01, 0.05, 'liso', 0xeeeeec);
  caja(5.84, 5.89, 1.03, 1.1, 0, 0.01, 'metal', 0x6c6c6c);
  for (const y of [0.4, 1.8, 3.3, 4.6]) {
    caja(g0 - 0.02, g0 + 0.05, y, y + 0.16, -0.02, 0.07, 'metal', 0xc7c8ca);
    caja(g1 - 0.05, g1 + 0.02, y, y + 0.16, -0.02, 0.07, 'metal', 0xc7c8ca);
  }

  // ---------- Upper window with security grille ----------
  ventana('frente', 0.5, 2.85, 4.05, 5.6, 0.16, {vidrio: 0x25282b, marco: 0x73736f, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1});
  for (let i = 1; i < 16; i++) {
    const x = 0.5 + i * 2.35 / 16;
    caja(x - 0.008, x + 0.008, 4.05, 5.6, 0.05, 0.066, 'metal', 0x85847e);
  }
  for (const y of [4.47, 5.12]) caja(0.5, 2.85, y, y + 0.025, 0.045, 0.07, 'metal', 0x85847e);
  caja(0.45, 2.9, 4.0, 4.05, -0.03, 0.1, 'liso', 0xd5d6d8);

  // House number plate and cable bracket
  aviso('frente', 3.13, 3.39, 2.99, 3.09, -0.012, '15A - 30', {fondo: 0x26423a, tinta: 0xe8e8e0});
  caja(3.13, 3.39, 2.99, 3.09, -0.01, 0, 'liso', 0x26423a);
  caja(7.78, 7.9, 5.82, 5.96, -0.1, 0, 'metal', 0xb9b9b6);

  // ---------- Razor wire and electric fence ----------
  const R = 0.21, cy = H + 0.03 + R, cz = 0.25;
  const rings = 34;
  for (let i = 0; i < rings; i++) {
    const x = 0.2 + i * (W - 0.55) / (rings - 1);
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4 - Math.PI / 2, b = a + Math.PI / 4;
      const xa = x + 0.12 * (k / 8), xb = x + 0.12 * ((k + 1) / 8);
      const ya = cy + R * Math.sin(a), yb = cy + R * Math.sin(b);
      const za = cz + R * Math.cos(a), zb = cz + R * Math.cos(b);
      cuad([xa, ya, za], [xb, yb, zb], [xb + 0.016, yb, zb], [xa + 0.016, ya, za], 'metal', 0xc4c8cc);
    }
  }
  const postes = [[0.12, 7.6], [3.6, 7.6], [7.86, 8.3]];
  for (const [x, top] of postes) {
    caja(x - 0.02, x + 0.02, H, top, 0.4, 0.44, 'metal', 0x24262a);
    for (let k = 0; k < 5; k++) {
      const y = H + 0.3 + k * 0.19;
      caja(x - 0.04, x + 0.04, y, y + 0.05, 0.37, 0.41, 'liso', 0x15171a);
    }
  }
  for (let k = 0; k < 5; k++) {
    const y = H + 0.32 + k * 0.19;
    caja(0.12, 7.86, y, y + 0.008, 0.385, 0.393, 'metal', 0x6d7175);
  }

  // ---------- Low-pitched sheet roof ----------
  const xm = 4.05, yr = 6.2, ye = E + 0.03, n = 22;
  for (let i = 0; i < n; i++) {
    const z0 = 0.5 + i * (D - 0.5) / n, z1 = 0.5 + (i + 1) * (D - 0.5) / n;
    const claro = i % 6 === 3;
    const c = claro ? 0xc3cbc9 : (i % 2 ? 0x9a958c : 0x8d887f);
    cuad([0.03, ye, z0], [0.03, ye, z1], [xm, yr, z1], [xm, yr, z0], 'metal', c);
    cuad([xm, yr, z0], [xm, yr, z1], [W, ye, z1], [W, ye, z0], 'metal', c);
  }
  caja(xm - 0.12, xm + 0.12, yr - 0.04, yr + 0.04, 0.5, D, 'metal', 0x858079);
  cuad([0.1, E, D - 0.01], [xm, E, D - 0.01], [W, E, D - 0.01], [xm, yr, D - 0.01], 'ladrillo', 0xa0644c);
  caja(0.02, 0.1, E - 0.14, E + 0.04, 0.5, D, 'metal', 0x44464a);
  caja(W - 0.05, W, E, E + 0.12, 0.5, D, 'concreto', 0xb5b2ab);

  // ---------- Left side: black wall with murals ----------
  pano('izq', 0.5, D, 0, E - 0.14, 0.09, 'liso', NEGRO);
  caja(0.05, 0.1, 0, 0.3, 0.5, D, 'concreto', 0x5b5955);
  ventana('izq', 1.9, 4.2, 4.1, 5.2, 0.085, {vidrio: 0x2c3234, marco: 0x5c5b52, grosor: 0.06, saliente: 0.05, nx: 4, ny: 2});
  ventana('izq', 4.5, 6.8, 4.1, 5.2, 0.085, {vidrio: 0x2c3234, marco: 0x5c5b52, grosor: 0.06, saliente: 0.05, nx: 4, ny: 2});
  caja(0.06, 0.1, 2.9, 3.9, 1.0, 1.8, 'liso', 0xb9b84a);

  // Mural strokes: u runs left to right as seen from the side street
  const q = (pts, color, p) => {
    const v = pts.map(([u, y]) => [p, y, D - u]);
    cuad(v[0], v[1], v[2], v[3], 'liso', color);
  };
  const trazo = (u0, y0, u1, y1, g, color, p) => {
    const l = Math.hypot(u1 - u0, y1 - y0);
    const nx = -(y1 - y0) / l * g / 2, ny = (u1 - u0) / l * g / 2;
    q([[u0 + nx, y0 + ny], [u1 + nx, y1 + ny], [u1 - nx, y1 - ny], [u0 - nx, y0 - ny]], color, p);
  };
  const letras = {
    H: [[0.1, 0, 0.18, 1], [0.85, 0, 0.8, 1], [0.1, 0.45, 0.9, 0.58]],
    E: [[0.15, 0, 0.1, 1], [0.1, 0.92, 0.9, 0.97], [0.1, 0.5, 0.75, 0.52], [0.1, 0.08, 0.95, 0.05]],
    M: [[0.08, 0, 0.12, 1], [0.12, 0.95, 0.5, 0.35], [0.5, 0.35, 0.88, 0.95], [0.88, 1, 0.94, 0]],
    N: [[0.1, 0, 0.12, 1], [0.12, 0.95, 0.88, 0.08], [0.88, 0, 0.9, 1]],
    S: [[0.9, 0.93, 0.12, 0.9], [0.12, 0.9, 0.15, 0.5], [0.15, 0.52, 0.88, 0.48], [0.88, 0.5, 0.85, 0.08], [0.88, 0.08, 0.08, 0.06]],
    C: [[0.9, 0.93, 0.15, 0.85], [0.12, 0.9, 0.12, 0.1], [0.12, 0.1, 0.9, 0.06]]
  };
  const pinta = (txt, u0, y0, w, h, g, relleno, borde) => {
    for (let i = 0; i < txt.length; i++) {
      const L = letras[txt[i]], u = u0 + i * (w + 0.12);
      for (const [a, b, c, d] of L)
        trazo(u + a * w, y0 + b * h, u + c * w, y0 + d * h, g + 0.16, borde, 0.075);
      for (const [a, b, c, d] of L)
        trazo(u + a * w, y0 + b * h, u + c * w, y0 + d * h, g, relleno, 0.06);
    }
  };
  pinta('SHEM', 0.7, 2.95, 2.75, 1.95, 0.5, 0x8d6468, 0x3f4e78);
  pinta('SEMC', 1.0, 0.75, 2.6, 1.5, 0.38, 0xb4b6b4, 0x55585c);

  // Pink cat mural next to the front corner
  const cu = 14.6;
  q([[cu - 1.0, 2.2], [cu + 1.0, 2.2], [cu + 0.7, 0.9], [cu - 0.7, 0.9]], 0xd0709a, 0.075);
  q([[cu - 1.0, 2.2], [cu - 0.95, 2.9], [cu - 0.3, 2.45], [cu - 0.2, 2.2]], 0xd0709a, 0.075);
  q([[cu + 1.0, 2.2], [cu + 0.95, 2.9], [cu + 0.3, 2.45], [cu + 0.2, 2.2]], 0xd0709a, 0.075);
  q([[cu - 0.32, 2.45], [cu + 0.32, 2.45], [cu + 0.32, 2.18], [cu - 0.32, 2.18]], 0xd0709a, 0.07);
  for (const s of [-1, 1]) {
    q([[cu + s * 0.7, 2.05], [cu + s * 0.2, 1.9], [cu + s * 0.25, 1.68], [cu + s * 0.6, 1.72]], 0xf0e6d8, 0.06);
    q([[cu + s * 0.5, 1.96], [cu + s * 0.38, 1.94], [cu + s * 0.38, 1.72], [cu + s * 0.5, 1.72]], 0x171719, 0.05);
  }
  q([[cu - 0.55, 1.45], [cu + 0.55, 1.45], [cu + 0.4, 1.08], [cu - 0.4, 1.08]], 0x3a1826, 0.06);
  for (let i = 0; i < 5; i++) {
    const u = cu - 0.42 + i * 0.18;
    q([[u, 1.44], [u + 0.13, 1.44], [u + 0.08, 1.24], [u + 0.05, 1.24]], 0xf2eee4, 0.05);
  }
  // Small tags by the corner
  trazo(16.6, 1.3, 17.3, 2.1, 0.07, 0xc9c9c4, 0.07);
  trazo(17.3, 2.1, 17.6, 1.2, 0.07, 0xc9c9c4, 0.07);
  trazo(17.6, 1.2, 18.5, 1.9, 0.07, 0xc9c9c4, 0.07);
  trazo(16.8, 3.2, 17.8, 3.6, 0.06, 0xb9b84a, 0.07);

  // ---------- Back: plain brick party wall ----------
  pano('fondo', 0.1, W, 0, E, D - 0.005 + 0.005, 'ladrillo', 0xa0644c);
}
