export const medidas = { ancho: 7.6, fondo: 9.7, alto: 4.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xd3d4d2, ROJO = 0xc6302b, GRIS = 0x8b8a86, JUNTA = 0x9fa1a1, OSC = 0x4a4846;
  const X0 = 0.1, X1 = 7.5, D = 9.6, H = 4.0, P = 4.15;
  const B0 = 1.2, B1 = 4.1;          // open service bay
  const RL = 0.6, RR = 1.1, N = 7;   // rounded front corners

  // Solid volumes on both sides of the bay
  caja(X0, B0, 0, H, RL, D, 'liso', BL);
  caja(X0 + RL, B0, 0, H, 0, RL, 'liso', BL);
  caja(B1, X1, 0, H, RR, D, 'liso', BL);
  caja(B1, X1 - RR, 0, H, 0, RR, 'liso', BL);

  // Points of the rounded corners, from side to front
  const arco = (izq, off) => {
    const r = izq ? RL : RR, cx = izq ? X0 + RL : X1 - RR, pts = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N * Math.PI / 2;
      pts.push([cx + (izq ? -1 : 1) * (r + off) * Math.cos(t), r - (r + off) * Math.sin(t)]);
    }
    return pts;
  };
  const curva = (izq, off, y0, y1, mat, col) => {
    const p = arco(izq, off);
    for (let i = 0; i < N; i++) {
      const a = p[i], b = p[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
  };
  const tapa = (izq) => {
    const p = arco(izq, 0), r = izq ? RL : RR;
    for (let i = 0; i < N; i++) {
      const a = p[i], b = p[i + 1];
      const za = Math.min(a[1], r - 0.002);
      cuad([a[0], H, za], [b[0], H, b[1]], [b[0], H, r], [a[0], H, r], 'concreto', GRIS);
    }
  };
  // Continuous strip around both blocks
  const franja = (y0, y1, off, mat, col) => {
    curva(true, off, y0, y1, mat, col);
    curva(false, off, y0, y1, mat, col);
    pano('izq', RL, D, y0, y1, X0 - off, mat, col);
    pano('der', RR, D, y0, y1, X1 + off, mat, col);
    pano('frente', X0 + RL, B0, y0, y1, -off, mat, col);
    pano('frente', B1, X1 - RR, y0, y1, -off, mat, col);
    pano('fondo', X0, B0, y0, y1, D + off, mat, col);
    pano('fondo', B1, X1, y0, y1, D + off, mat, col);
  };
  curva(true, 0, 0, P, 'liso', BL);
  curva(false, 0, 0, P, 'liso', BL);
  tapa(true);
  tapa(false);

  // Metal panel joints, plinth and red corporate band
  franja(0, 0.18, 0.015, 'concreto', 0x77777a);
  franja(1.32, 1.34, 0.008, 'liso', JUNTA);
  franja(2.3, 2.32, 0.008, 'liso', JUNTA);
  franja(3.55, 3.57, 0.008, 'liso', JUNTA);
  franja(2.76, 3.18, 0.025, 'liso', ROJO);
  for (let i = 1; i < 6; i++) {
    const z = 1.1 + i * 1.42;
    pano('izq', z - 0.01, z + 0.01, 0.18, H, X0 - 0.01, 'liso', JUNTA);
    pano('der', z - 0.01, z + 0.01, 0.18, H, X1 + 0.01, 'liso', JUNTA);
  }
  pano('frente', X1 - RR - 0.01, X1 - RR + 0.01, 0.18, H, -0.01, 'liso', JUNTA);

  // Bay: roof slab, concrete fascia, beams, floor
  caja(B0, B1, 3.6, H, 0.1, D, 'concreto', GRIS);
  caja(B0, B1, 3.68, P, -0.04, 0.1, 'concreto', 0x99978f);
  for (let i = 0; i < 4; i++) caja(B0, B1, 3.38, 3.6, 1.6 + i * 2, 1.8 + i * 2, 'concreto', OSC);
  caja(B0, B1, 0, 0.04, 0, D, 'concreto', 0x6b6a67);
  // Yellow and black hazard strip on the threshold
  for (let i = 0; i < 10; i++) {
    const w = (B1 - B0) / 10, x = B0 + i * w;
    techo(x, x + w, 0.05, 0.5, 0.05, 'liso', i % 2 ? 0x2b2a28 : 0xd9ae2c);
  }
  // Inner bay walls
  pano('der', 0.1, 9, 0.04, 3.38, B0 + 0.01, 'concreto', 0xa3a19b);
  pano('izq', 0.1, 9, 0.04, 3.38, B1 - 0.01, 'concreto', 0x8a8882);
  pano('der', 0.1, 9, 2.76, 3.1, B0 + 0.02, 'liso', ROJO);
  pano('izq', 0.1, 9, 2.76, 3.1, B1 - 0.02, 'liso', ROJO);
  // Rear wall of the bay
  caja(B0, B1, 0, 3.6, 9.1, 9.3, 'liso', 0xd6d5d0);
  pano('frente', B0, B1, 2.76, 3.1, 9.08, 'liso', ROJO);
  pano('frente', 1.35, 2.25, 0.04, 2.15, 9.08, 'metal', 0xb52d2a);
  ventana('frente', 2.5, 3.9, 1.0, 2.2, 9.1, { vidrio: 0x53636b, marco: 0xd8d8d6, nx: 2 });
  caja(1.5, 3.8, 0.04, 2.6, 9.3, 9.36, 'metal', 0x8d9193);
  for (let i = 1; i < 9; i++)
    pano('fondo', 1.5, 3.8, 0.04 + i * 0.28, 0.06 + i * 0.28, 9.37, 'liso', 0x65696b);

  // Bright metal jambs
  caja(B0 - 0.08, B0, 0, 3.68, -0.04, 0, 'metal', 0xb9bbbb);
  caja(B1, B1 + 0.08, 0, 3.68, -0.04, 0, 'metal', 0xb9bbbb);

  // Main facade: yellow sign, window and white awning
  caja(4.22, 5.72, 2.0, 2.45, -0.06, 0, 'liso', 0x2c2a27);
  aviso('frente', 4.25, 5.69, 2.03, 2.42, -0.07, 'LUBRICANTES', { fondo: 0xe5ad20, tinta: 0x25211c });
  ventana('frente', 4.5, 6.35, 0.85, 1.88, 0, { vidrio: 0x3e6d80, marco: 0xe2e3e2, nx: 2 });
  inclinado(5.35, 6.38, 1.62, -0.75, 1.96, -0.01, 'liso', 0xe6e7e5);
  cuad([5.35, 1.62, -0.75], [5.35, 1.96, -0.01], [5.35, 1.90, -0.01], [5.35, 1.56, -0.75], 'metal', 0xbfc1c1);
  cuad([6.38, 1.62, -0.75], [6.38, 1.96, -0.01], [6.38, 1.90, -0.01], [6.38, 1.56, -0.75], 'metal', 0xbfc1c1);
  pano('frente', 5.35, 6.38, 1.54, 1.62, -0.75, 'liso', 0xd5d6d4);
  // Small notice on the left pier
  aviso('frente', 0.73, 1.1, 1.85, 2.25, -0.03, 'AVISO', { fondo: 0xd8c763, tinta: 0x35322a });

  // Left side: lubrication centre signs and large poster
  caja(0.04, X0, 3.22, 4.0, 3.7, 8.5, 'liso', 0xe4e4e2);
  aviso('izq', 6.75, 8.45, 3.26, 3.96, 0.03, 'Chevron', { fondo: 0xe9eaea, tinta: 0x24599a });
  aviso('izq', 4.5, 6.75, 3.26, 3.96, 0.03, 'CAMBIO DE LUBRICACIÓN', { fondo: 0xd0342d, tinta: 0xffffff });
  aviso('izq', 3.75, 4.5, 3.26, 3.96, 0.03, 'DELO', { fondo: 0x235c9e, tinta: 0xffffff });
  caja(0.05, X0, 0.75, 2.6, 3.2, 7.4, 'metal', 0xcacccc);
  pano('izq', 3.25, 7.35, 0.8, 2.55, 0.04, 'liso', 0xb9352f);
  aviso('izq', 3.4, 7.2, 1.75, 2.45, 0.03, 'LUBRICACIÓN', { fondo: 0xc83a33, tinta: 0xffffff });
  pano('izq', 5.6, 7.2, 0.9, 1.65, 0.03, 'liso', 0xe0dedb);
  pano('izq', 3.45, 5.3, 0.9, 1.65, 0.03, 'liso', 0x8c2a2a);
  ventana('izq', 1.15, 2.4, 0.9, 2.2, X0, { vidrio: 0x46565e, marco: 0xd9dad9, nx: 2 });

  // Right side: inferred modest openings
  ventana('der', 2.0, 3.6, 0.95, 1.95, X1, { vidrio: 0x46606c, marco: 0xd9dad9, nx: 2 });
  ventana('der', 7.0, 8.0, 1.75, 2.3, X1, { vidrio: 0x55656c, marco: 0xd9dad9 });
  caja(X1, X1 + 0.04, 0.05, 2.15, 5.2, 6.15, 'metal', 0x92989a);

  // Rear service door and high window
  caja(4.6, 5.5, 0.05, 2.15, D, D + 0.04, 'metal', 0x858b8d);
  ventana('fondo', 6.0, 7.0, 1.7, 2.3, D, { vidrio: 0x55656c, marco: 0xd9dad9 });

  // Roof finish, parapets and equipment
  techo(X0 + 0.1, X1 - 0.1, RR, D - 0.1, H + 0.01, 'concreto', 0x85847f);
  caja(X0, X0 + 0.1, H, P, RL, D, 'liso', BL);
  caja(X1 - 0.1, X1, H, P, RR, D, 'liso', BL);
  caja(X0, X1, H, P, D - 0.1, D, 'liso', BL);
  caja(X0 + RL, B0, H, P, 0, 0.1, 'liso', BL);
  caja(B1, X1 - RR, H, P, 0, 0.1, 'liso', BL);
  caja(5.1, 6.1, H, 4.6, 5.8, 6.6, 'metal', 0xa9acab);
  for (let i = 0; i < 4; i++)
    pano('frente', 5.18, 6.02, 4.12 + i * 0.11, 4.15 + i * 0.11, 5.79, 'liso', 0x5c6162);
  caja(2.4, 2.75, H, 4.45, 7.2, 7.55, 'metal', 0x989b9b);
}
