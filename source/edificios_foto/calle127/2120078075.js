export const medidas = { ancho: 13.0, fondo: 22.7, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VALLA = 0x262e30, NERVIO = 0x323b3d, CREMA = 0xcfc8b6, SUCIO = 0xb3a994;
  const LADR = 0x9a6a4c, TEJA = 0x8a5f49, ZINC = 0xa9adac, ACERO = 0x2b2f33;
  const BLANCO = 0xdfe5e3, TEAL = 0x5fa79f, AZUL = 0x3f86c4;

  // ---------- lot slab ----------
  caja(0.02, 8.45, 0, 0.08, 0.02, 16.0, 'concreto', 0x86827a);
  caja(0.02, 4.75, 0, 0.08, 16.0, 22.55, 'concreto', 0x86827a);
  caja(8.45, 12.85, 0, 0.08, 11.3, 22.55, 'concreto', 0x86827a);

  // ---------- dark corrugated hoarding on the street ----------
  caja(0.02, 5.3, 0, 3.0, 0, 0.08, 'metal', VALLA);
  caja(5.3, 8.48, 0, 3.15, 0, 0.08, 'metal', VALLA);
  for (let i = 0; i < 30; i++) {
    const x = 0.1 + i * 0.28;
    caja(x, x + 0.09, 0.03, x < 5.2 ? 2.98 : 3.13, -0.035, 0, 'metal', NERVIO);
  }
  caja(5.22, 5.34, 0, 3.3, -0.05, 0.1, 'metal', 0x9a9c98);
  caja(6.85, 6.9, 0, 3.15, -0.045, 0, 'metal', 0x111416);
  for (let i = 0; i < 5; i++) {
    const x = 0.3 + i * 1.95;
    caja(x, x + 0.1, 0, 2.9, 0.08, 0.18, 'metal', 0x55595a);
  }
  caja(0.02, 8.45, 2.3, 2.4, 0.08, 0.16, 'metal', 0x55595a);

  // ---------- graffiti ----------
  const G = -0.045, G2 = -0.055, G3 = -0.065;
  const trazo = (x0, y0, x1, y1, w, c, p) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, p], [x1 + nx, y1 + ny, p], [x1 - nx, y1 - ny, p], [x0 - nx, y0 - ny, p], 'liso', c);
  };
  // white spiky drawing at the left
  for (let i = 0; i < 9; i++) {
    const a = i * Math.PI * 2 / 9 + 0.2, r = i % 2 ? 0.62 : 0.85;
    trazo(0.95 + Math.cos(a) * 0.15, 1.45 + Math.sin(a) * 0.15, 0.95 + Math.cos(a) * r, 1.45 + Math.sin(a) * r * 1.15, 0.06, BLANCO, G);
    trazo(0.95 + Math.cos(a) * 0.45, 1.45 + Math.sin(a) * 0.5, 0.95 + Math.cos(a + 0.4) * 0.65, 1.45 + Math.sin(a + 0.4) * 0.75, 0.04, BLANCO, G2);
  }
  // teal and white block letters in the middle
  const letra = (segs, ox, oy, s, w) => {
    for (const q of segs) trazo(ox + q[0] * s, oy + q[1] * s, ox + q[2] * s, oy + q[3] * s, w + 0.13, BLANCO, G);
    for (const q of segs) trazo(ox + q[0] * s, oy + q[1] * s, ox + q[2] * s, oy + q[3] * s, w, TEAL, G2);
  };
  letra([[0, 1, 0.8, 1.05], [0.4, 1, 0.35, 0]], 1.95, 0.85, 1.15, 0.2);
  letra([[0, 0, 0.1, 1], [0.1, 1, 0.4, 0.4], [0.4, 0.4, 0.7, 1], [0.7, 1, 0.75, 0]], 2.98, 0.85, 1.15, 0.2);
  letra([[0.65, 1, 0.1, 0.85], [0.1, 0.85, 0.6, 0.4], [0.6, 0.4, 0, 0]], 4.02, 0.85, 1.15, 0.2);
  trazo(4.98, 2.1, 4.95, 1.2, 0.12, BLANCO, G);
  trazo(4.95, 0.98, 4.95, 0.84, 0.12, BLANCO, G);
  // blue bubble piece on the right
  const burb = [[5.55, 0.55, 6.25, 2.05], [6.15, 0.75, 6.95, 2.25], [6.85, 0.6, 7.5, 2.05], [7.35, 0.7, 8.1, 2.3]];
  for (const b of burb) cuad([b[0], b[1] + 0.15, G], [b[2], b[1], G], [b[2] + 0.08, b[3], G], [b[0] + 0.06, b[3] - 0.12, G], 'liso', BLANCO);
  for (const b of burb) cuad([b[0] + 0.1, b[1] + 0.25, G2], [b[2] - 0.08, b[1] + 0.11, G2], [b[2] - 0.02, b[3] - 0.1, G2], [b[0] + 0.15, b[3] - 0.22, G2], 'liso', AZUL);
  for (const b of burb) {
    const m = (b[0] + b[2]) / 2;
    trazo(m - 0.15, b[1] + 0.5, m + 0.18, b[1] + 0.65, 0.08, 0x16232e, G3);
    trazo(m - 0.12, b[3] - 0.5, m + 0.14, b[3] - 0.38, 0.08, BLANCO, G3);
  }

  // ---------- old party wall on the left, broken and stepping down ----------
  const alt = [5.5, 5.35, 5.15, 5.0, 4.7, 4.75];
  for (let i = 0; i < 6; i++) {
    const z = 0.1 + i * 1.5;
    caja(0.02, 0.28, 0.05, alt[i], z, z + 1.5, 'concreto', i % 2 ? 0xc8c1af : CREMA);
    pano('der', z + 0.25, z + 1.1, 3.1 + (i % 3) * 0.35, 3.7 + (i % 3) * 0.35, 0.29, i % 2 ? 'ladrillo' : 'concreto', i % 2 ? LADR : SUCIO);
  }
  caja(0.28, 0.5, 0.05, 4.9, 4.4, 4.7, 'concreto', SUCIO);

  // ---------- right boundary fence ----------
  caja(8.38, 8.46, 0.05, 2.7, 0.08, 11.2, 'metal', VALLA);
  for (let i = 0; i < 12; i++) caja(8.32, 8.38, 0.05, 2.7, 0.4 + i * 0.9, 0.48 + i * 0.9, 'metal', NERVIO);

  // ---------- half-demolished house behind the hoarding ----------
  const F = 9.1;
  caja(0.05, 5.4, 0.05, 4.1, F, 16.0, 'concreto', CREMA);
  // ragged top of the front wall: plaster and exposed brick
  const rag = [[0.05, 0.9, 4.75], [0.9, 1.6, 4.95], [1.6, 2.3, 5.45], [2.3, 3.0, 5.7], [3.0, 3.6, 5.5], [3.6, 4.2, 5.15], [4.2, 4.8, 4.75], [4.8, 5.4, 4.4]];
  rag.forEach((r, i) => {
    caja(r[0], r[1], 4.1, r[2], F, F + 0.35, i > 1 && i < 6 ? 'ladrillo' : 'concreto', i > 1 && i < 6 ? LADR : CREMA);
    if (i > 1 && i < 6) caja(r[0], r[1], r[2], r[2] + 0.07, F - 0.04, F + 0.39, 'ladrillo', TEJA);
  });
  pano('frente', 1.7, 2.35, 3.3, 4.6, F - 0.015, 'ladrillo', LADR);
  pano('frente', 0.4, 1.3, 3.5, 4.2, F - 0.015, 'concreto', SUCIO);
  pano('frente', 4.4, 5.2, 3.1, 3.9, F - 0.015, 'ladrillo', 0xa87b5e);
  // yellow banner
  aviso('frente', 2.75, 4.2, 3.75, 4.4, F - 0.03, 'SE VENDE', { fondo: 0xe3d33c, tinta: 0x3a3a2a });
  // old openings
  rejilla(0.3, 5.2, 0.7, 2.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, F, { vidrio: 0x55646a, marco: 0x6d5a48, nx: 3, ny: 2 });
  }, { margenX: 0.12, margenY: 0.05 });
  // tiled roof
  inclinado(0.05, 5.45, 4.35, F + 0.35, 5.35, 12.6, 'ladrillo', TEJA);
  inclinado(0.05, 5.45, 5.35, 12.6, 4.1, 16.0, 'ladrillo', TEJA);
  for (const x of [0.06, 5.39]) {
    cuad([x, 4.1, F + 0.35], [x, 4.35, F + 0.35], [x, 5.35, 12.6], [x, 4.1, 12.6], 'concreto', SUCIO);
    cuad([x, 4.1, 12.6], [x, 5.35, 12.6], [x, 4.2, 15.73], [x, 4.1, 16.0], 'concreto', SUCIO);
  }
  caja(0.05, 5.45, 5.28, 5.42, 12.5, 12.7, 'ladrillo', 0x74503f);
  for (let i = 1; i < 11; i++) {
    const x = 0.05 + i * 0.49;
    cuad([x, 4.37, F + 0.37], [x + 0.08, 4.37, F + 0.37], [x + 0.08, 5.37, 12.6], [x, 5.37, 12.6], 'ladrillo', 0x74503f);
  }

  // ---------- low shed with zinc roof on the right ----------
  caja(5.4, 8.45, 0.05, 3.3, 11.3, 16.0, 'concreto', 0xbdb6a6);
  inclinado(5.4, 8.45, 3.35, 11.25, 4.0, 16.0, 'metal', ZINC);
  cuad([5.41, 3.3, 11.3], [5.41, 3.35, 11.3], [5.41, 4.0, 16], [5.41, 3.3, 16], 'liso', SUCIO);
  cuad([8.45, 3.3, 11.3], [8.45, 3.35, 11.3], [8.45, 4.0, 16], [8.45, 3.3, 16], 'liso', SUCIO);
  pano('fondo', 5.4, 8.45, 3.3, 4.0, 16.0, 'concreto', SUCIO);
  for (let i = 0; i < 8; i++) {
    const x = 5.5 + i * 0.38;
    cuad([x, 3.38, 11.27], [x + 0.06, 3.38, 11.27], [x + 0.06, 4.03, 16], [x, 4.03, 16], 'metal', 0x8b908f);
  }
  ventana('frente', 5.75, 8.1, 0.8, 2.8, 11.3, { vidrio: 0x55646a, marco: 0x5c5f5e, nx: 4, ny: 2 });

  // ---------- rear left wing ----------
  caja(0.05, 4.7, 0.05, 3.5, 16.0, 22.5, 'concreto', 0xc2baa8);
  inclinado(0.05, 4.7, 4.1, 16.0, 3.52, 22.5, 'ladrillo', TEJA);
  for (const x of [0.05, 4.7]) cuad([x, 3.5, 16], [x, 4.1, 16], [x, 3.52, 22.5], [x, 3.5, 22.5], 'concreto', SUCIO);
  ventana('fondo', 0.7, 2.0, 1.1, 2.5, 22.5, { vidrio: 0x55646a, marco: 0x6d5a48, nx: 2 });
  ventana('fondo', 2.8, 4.1, 1.1, 2.5, 22.5, { vidrio: 0x55646a, marco: 0x6d5a48, nx: 2 });

  // ---------- rear right wing ----------
  caja(8.45, 12.85, 0.05, 3.4, 11.35, 22.5, 'concreto', 0xc6bfae);
  inclinado(8.45, 12.85, 3.42, 11.35, 4.2, 17.0, 'ladrillo', TEJA);
  inclinado(8.45, 12.85, 4.2, 17.0, 3.42, 22.5, 'ladrillo', TEJA);
  for (const x of [8.46, 12.84]) {
    cuad([x, 3.4, 11.35], [x, 3.42, 11.35], [x, 4.2, 17], [x, 3.4, 17], 'concreto', SUCIO);
    cuad([x, 3.4, 17], [x, 4.2, 17], [x, 3.42, 22.5], [x, 3.4, 22.5], 'concreto', SUCIO);
  }
  ventana('frente', 9.3, 10.6, 1.0, 2.4, 11.35, { vidrio: 0x55646a, marco: 0x6d5a48, nx: 2 });
  ventana('fondo', 9.2, 10.5, 1.1, 2.5, 22.5, { vidrio: 0x55646a, marco: 0x6d5a48, nx: 2 });
  ventana('fondo', 11.0, 12.3, 1.1, 2.5, 22.5, { vidrio: 0x55646a, marco: 0x6d5a48, nx: 2 });

  // ---------- billboard: mast and double-sided panel, edge-on to the street ----------
  const X = 7.45, Z0 = 0.4, Z1 = 8.4, ZP = 4.2, Y0 = 10.2, Y1 = 13.85;
  caja(X - 0.4, X + 0.4, 0.05, 0.45, ZP - 0.4, ZP + 0.4, 'concreto', 0x8b8780);
  caja(X - 0.2, X + 0.2, 0.4, Y0, ZP - 0.2, ZP + 0.2, 'metal', ACERO);
  caja(X - 0.13, X + 0.13, 9.5, 9.75, Z0, Z1, 'metal', ACERO);
  caja(X - 0.22, X + 0.22, Y0, Y1, Z0, Z1, 'metal', 0x4a5054);
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 3; j++) {
      const z = Z0 + 0.1 + i * 0.975, y = Y0 + 0.1 + j * 1.15;
      const k = (i * 5 + j * 3) % 7;
      const c = k === 0 ? 0xa9b0b2 : k < 3 ? 0x7f888b : 0x6c7578;
      pano('izq', z, z + 0.96, y, y + 1.14, X - 0.235, 'liso', c);
      pano('der', z, z + 0.96, y, y + 1.14, X + 0.235, 'liso', c);
    }
  }
  // truss under the panel, catwalks and lamp arms
  for (let i = 0; i <= 8; i++) {
    const z = Z0 + 0.04 + i * 0.98;
    caja(X - 0.75, X + 0.75, 9.72, 9.8, z, z + 0.08, 'metal', ACERO);
    for (const s of [-1, 1]) {
      caja(X + s * 0.18 - 0.03, X + s * 0.18 + 0.03, 9.78, Y0 + 0.02, z, z + 0.06, 'metal', ACERO);
      if (i < 8) cuad([X + s * 0.18, 9.78, z], [X + s * 0.18, 9.85, z], [X + s * 0.18, Y0 + 0.02, z + 0.98], [X + s * 0.18, Y0 - 0.05, z + 0.98], 'metal', ACERO);
    }
  }
  for (const s of [-1, 1]) {
    const c = X + s * 0.68;
    caja(c - 0.06, c + 0.06, 9.78, 9.84, Z0, Z1, 'metal', 0x3a3f42);
  }
  for (let i = 0; i < 4; i++) {
    const z = Z0 + 0.35 + i * 2.35;
    caja(X - 2.2, X + 0.95, 9.62, 9.7, z, z + 0.07, 'metal', ACERO);
    for (const x of [X - 2.2, X + 0.72]) {
      caja(x, x + 0.26, 9.69, 9.84, z - 0.1, z + 0.18, 'metal', 0x54595c);
    }
  }
  // cross arms at the head of the mast
  for (let k = 0; k < 2; k++) {
    const y = 8.5 + k * 0.6;
    caja(X - 1.9 + k * 0.1, X + 0.95, y, y + 0.08, ZP - 0.04, ZP + 0.04, 'metal', ACERO);
    caja(X - 1.95 + k * 0.1, X - 1.7 + k * 0.1, y + 0.05, y + 0.2, ZP - 0.12, ZP + 0.12, 'metal', 0x54595c);
  }
  // service ladder on the mast
  for (const s of [-0.18, 0.13]) caja(X + s, X + s + 0.05, 3.2, 9.6, ZP + 0.28, ZP + 0.33, 'metal', 0x4a5054);
  for (let i = 0; i < 14; i++) caja(X - 0.16, X + 0.16, 3.4 + i * 0.44, 3.44 + i * 0.44, ZP + 0.18, ZP + 0.33, 'metal', 0x4a5054);
}
