export const medidas = { ancho: 18, fondo: 28.4, alto: 23.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xb87c5e, B2 = 0xa66c50, B3 = 0x95604a, PISO = 0xa9654c;
  const MARCO = 0x4b4540, VID = 0x9fb0b6, CLARO = 0xc3cbc8, OSC = 0x3c4448;
  const GRAVA = 0x8f8a82, NEGRO = 0x26221f, MADERA = 0xb07a3e;
  const HL = 21.75, HR = 22.05, HT = 21.2;
  const X0 = 3.5, X1 = 14.5, ZB = 2.2, ZF = 18.8;
  const tono = (i, j) => [CLARO, VID, CLARO, OSC, VID][(i * 2 + j * 3) % 5];

  // ---------- main tower ----------
  caja(X0, X1, 0, HT, ZB, ZF, 'ladrillo', B);
  techo(X0 + 0.25, X1 - 0.25, ZB + 0.25, ZF - 0.25, HT + 0.02, 'concreto', GRAVA);
  caja(X0, 9.75, HT, HL, ZB, ZB + 0.25, 'ladrillo', B);
  caja(9.75, X1, HT, HR, ZB, ZB + 0.25, 'ladrillo', B);
  caja(X0, X0 + 0.25, HT, HL, ZB, ZF, 'ladrillo', B);
  caja(X1 - 0.25, X1, HT, HR, ZB, ZF, 'ladrillo', B);
  caja(X0, X1, HT, HL, ZF - 0.25, ZF, 'ladrillo', B);
  // lift and stair room
  caja(7, 11, HT, 23.8, 9, 13, 'ladrillo', B2);
  caja(6.9, 11.1, 23.7, 23.9, 8.9, 13.1, 'concreto', GRAVA);

  // chamfered front corners
  const zl = 0.45, zr = 0.2, xl = 4.4, xr = 13.6;
  cuad([X0, 0, ZB], [xl, 0, zl], [xl, HL, zl], [X0, HL, ZB], 'ladrillo', B);
  cuad([xr, 0, zr], [X1, 0, ZB], [X1, HR, ZB], [xr, HR, zr], 'ladrillo', B2);
  cuad([X0, HL, ZB], [3.95, HL, ZB], [xl, HL, ZB], [xl, HL, zl], 'ladrillo', B3);
  cuad([xr, HR, zr], [xr, HR, ZB], [14.05, HR, ZB], [X1, HR, ZB], 'ladrillo', B3);

  // ---------- front, left bay with the big arch ----------
  const a0 = 4.75, a1 = 8.95, cx = 6.85, R = 2.1, ys = 18.5, zg = 0.85, yb = 3.8;
  caja(xl, a0, 0, HL, zl, ZB, 'ladrillo', B);
  caja(a1, 9.75, 0, HL, zl, ZB, 'ladrillo', B);
  caja(a0, a1, yb, HL, zg, ZB, 'ladrillo', B2);
  caja(a0, a1, yb, 4.75, zl, zg, 'ladrillo', B);
  cuad([a0, yb, zl], [a1, yb, zl], [a1, yb, ZB], [a0, yb, ZB], 'concreto', 0x8d7768);
  techo(a0, a1, zl, zg, HL, 'ladrillo', B3);
  const N = 18;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const c0 = Math.cos(t0), c1 = Math.cos(t1);
    const s0 = Math.max(0, Math.sin(t0)), s1 = Math.max(0, Math.sin(t1));
    const P = (c, s, r, z) => [cx + r * c, ys + r * s, z];
    // wall above the arch
    cuad(P(c0, s0, R, zl), P(c1, s1, R, zl), [cx + R * c1, HL, zl], [cx + R * c0, HL, zl], 'ladrillo', B);
    // soffit
    cuad(P(c0, s0, R, zl), P(c1, s1, R, zl), P(c1, s1, R, zg), P(c0, s0, R, zg), 'ladrillo', B3);
    // brick voussoir ring
    cuad(P(c0, s0, R, zl - 0.02), P(c1, s1, R, zl - 0.02), P(c1, s1, R + 0.28, zl - 0.02), P(c0, s0, R + 0.28, zl - 0.02), 'ladrillo', B3);
    // glass and curved frame
    const y = ys + 0.05, r = R - 0.1;
    cuad([cx + r * c0, y, zg - 0.03], [cx + r * c1, y, zg - 0.03],
      [cx + r * c1, y + r * s1 + 0.01, zg - 0.03], [cx + r * c0, y + r * s0 + 0.01, zg - 0.03], 'vidrio', VID);
    cuad(P(c0, s0, R - 0.12, zg - 0.05), P(c1, s1, R - 0.12, zg - 0.05), P(c1, s1, R, zg - 0.05), P(c0, s0, R, zg - 0.05), 'metal', MARCO);
  }
  caja(a0, a1, ys - 0.1, ys + 0.08, zg - 0.12, zg, 'concreto', 0xcfc4b5);
  caja(cx - 1.75, cx + 1.75, ys + 0.95, ys + 1.02, zg - 0.08, zg, 'metal', MARCO);
  for (const dx of [-0.75, 0.75])
    caja(cx + dx - 0.03, cx + dx + 0.03, ys, ys + 1.86, zg - 0.08, zg, 'metal', MARCO);

  const bay = [[4.9, 6.75], [7.8, 9.6], [10.7, 12.45], [13.55, 15.25], [16.25, 17.8]];
  bay.forEach((f, j) => {
    ventana('frente', a0 + 0.03, a1 - 0.03, f[0], f[1], zg, {vidrio: j === 4 ? VID : CLARO, marco: MARCO, nx: 4, ny: 1});
    caja(a0, a1, f[0] - 0.14, f[0], zg - 0.16, zg, 'ladrillo', B3);
    caja(a0, a1, f[1], f[1] + 0.2, zg - 0.06, zg, 'ladrillo', B3);
  });

  // ---------- front, right bay ----------
  caja(9.75, xr, 3.6, HR, zr, ZB, 'ladrillo', B);
  caja(9.75, 10.6, 0, 3.6, zr, ZB, 'ladrillo', B);
  caja(13.4, xr, 0, 3.6, zr, ZB, 'ladrillo', B);
  cuad([10.6, 3.6, zr], [13.4, 3.6, zr], [13.4, 3.6, ZB], [10.6, 3.6, ZB], 'concreto', 0x8d7768);
  // vertical brick grooves
  pano('frente', 9.98, 10.06, 3.6, HR, zr - 0.012, 'ladrillo', 0x744a39);
  pano('frente', 9.32, 9.4, 0.7, HL, zl - 0.012, 'ladrillo', 0x744a39);

  const filas = [[5.1, 6.7], [8.2, 9.75], [11.15, 12.65], [14.05, 15.5], [16.75, 18.15], [19.35, 20.7]];
  filas.forEach((f, j) => {
    ventana('frente', 11.05, 12.85, f[0], f[1], zr, {vidrio: j < 2 ? OSC : (j === 3 ? CLARO : VID), marco: MARCO, nx: 2, ny: 1});
    caja(10.95, 12.95, f[0] - 0.14, f[0], zr - 0.08, zr, 'ladrillo', B3);
    pano('frente', 10.95, 12.95, f[1], f[1] + 0.22, zr - 0.015, 'ladrillo', B3);
  });
  // lettering over the entrance
  aviso('frente', 10.9, 13.35, 4.27, 4.68, zr - 0.03, 'CENTENARIO', {fondo: B, tinta: 0x2a201b});
  aviso('frente', 11.3, 12.95, 3.92, 4.2, zr - 0.03, 'CALLE 94', {fondo: B, tinta: 0x2a201b});

  // ---------- ground floor ----------
  // brick terrace and entrance steps
  caja(0.3, 10.4, 0, 0.7, -1.2, 3, 'ladrillo', B2);
  techo(0.3, 10.4, -1.2, 3, 0.715, 'ladrillo', PISO);
  caja(0.3, 10.4, 0.62, 0.74, -1.25, -0.95, 'ladrillo', B3);
  caja(10.4, 14.2, 0, 0.23, -1.2, -0.8, 'ladrillo', PISO);
  caja(10.4, 14.2, 0, 0.46, -0.8, -0.4, 'ladrillo', PISO);
  caja(10.4, 14.2, 0, 0.7, -0.4, 0.2, 'ladrillo', PISO);
  caja(10.6, 13.4, 0, 0.7, 0.2, ZB, 'ladrillo', PISO);
  // recessed ground floor glazing with grilles
  caja(a0, a1, 0, yb, 1.4, ZB, 'ladrillo', B2);
  ventana('frente', a0 + 0.15, 6.75, 1.2, 3.4, 1.4, {vidrio: OSC, marco: MARCO, nx: 5, ny: 3});
  ventana('frente', 6.95, a1 - 0.15, 1.2, 3.4, 1.4, {vidrio: OSC, marco: MARCO, nx: 5, ny: 3});
  // recessed entrance
  pano('frente', 10.6, 13.4, 0.7, 3.6, ZB - 0.02, 'liso', NEGRO);
  ventana('frente', 10.65, 11.45, 0.72, 3.5, ZB - 0.03, {vidrio: 0x2d3336, marco: NEGRO, nx: 2, ny: 4});
  ventana('frente', 11.5, 12.6, 0.72, 3.5, ZB - 0.03, {vidrio: 0x2d3336, marco: 0x5a4a3c, nx: 2, ny: 4});
  ventana('frente', 12.65, 13.35, 0.72, 3.5, ZB - 0.03, {vidrio: 0x2d3336, marco: NEGRO, nx: 2, ny: 4});

  // ---------- tower sides ----------
  filas.forEach((f, j) => {
    [[2.8, 3.9], [5.2, 6.6], [7.9, 9.3], [10.6, 12.0], [13.1, 14.4]].forEach((c, i) => {
      ventana('der', c[0], c[1], f[0], f[1], X1, {vidrio: tono(i, j), marco: MARCO, nx: 2, ny: 1});
      caja(X1, X1 + 0.07, f[0] - 0.13, f[0], c[0] - 0.08, c[1] + 0.08, 'ladrillo', B3);
    });
    [[3.6, 4.6], [6.4, 7.4], [8.8, 9.8], [11.6, 12.8]].forEach((c, i) => {
      if (j === 0) return; // hidden behind the annex
      ventana('izq', c[0], c[1], f[0], f[1], X0, {vidrio: tono(i + 1, j), marco: MARCO, nx: 2, ny: 1});
      caja(X0 - 0.07, X0, f[0] - 0.13, f[0], c[0] - 0.08, c[1] + 0.08, 'ladrillo', B3);
    });
    // back facade, inside the rear court
    [[4.6, 6.6], [8, 10], [11.4, 13.4]].forEach((c, i) =>
      ventana('fondo', c[0], c[1], f[0], f[1], ZF, {vidrio: tono(i, j + 1), marco: MARCO, nx: 2, ny: 1}));
  });
  ventana('fondo', 7.6, 10.4, 0.3, 2.9, ZF, {vidrio: OSC, marco: MARCO, nx: 4, ny: 1});

  // ---------- rear wings ----------
  const ala = (x0, x1, z0, z1, h, cara, p, n) => {
    caja(x0, x1, 0, h - 0.7, z0, z1, 'ladrillo', B);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, h - 0.68, 'concreto', GRAVA);
    caja(x0, x1, h - 0.7, h, z0, z0 + 0.2, 'ladrillo', B);
    caja(x0, x1, h - 0.7, h, z1 - 0.2, z1, 'ladrillo', B);
    caja(x0, x0 + 0.2, h - 0.7, h, z0, z1, 'ladrillo', B);
    caja(x1 - 0.2, x1, h - 0.7, h, z0, z1, 'ladrillo', B);
    for (let j = 0; j < n; j++) {
      const f = filas[j];
      for (let i = 0; i < 4; i++) {
        const z = z0 + 1.2 + i * 3.15;
        ventana(cara, z, z + 1.4, f[0], f[1], p, {vidrio: tono(i, j), marco: MARCO, nx: 2, ny: 1});
      }
      ventana('fondo', x0 + 0.9, x1 - 0.9, f[0], f[1], z1, {vidrio: tono(j, 1), marco: MARCO, nx: 2, ny: 1});
      if (j > 0) ventana('frente', x0 + 1, x1 - 1, f[0], f[1], z0, {vidrio: tono(j, 2), marco: MARCO, nx: 2, ny: 1});
    }
  };
  ala(0.25, X0, 14.5, 28.2, 19.1, 'izq', 0.25, 5);
  ala(X1, 17.9, 15, 28.2, 19.1, 'der', 17.9, 5);

  // ---------- left low annex with planted terrace ----------
  const ha = 6.5;
  caja(0.3, X0, 0, ha, 2.6, 14.5, 'ladrillo', B2);
  techo(0.3, X0, 2.6, 14.5, ha + 0.015, 'ladrillo', PISO);
  caja(0.3, X0, ha, ha + 0.45, 2.6, 2.95, 'ladrillo', B);
  caja(0.3, 0.55, ha, ha + 0.45, 2.95, 14.5, 'ladrillo', B);
  caja(0.45, 3.4, ha + 0.45, ha + 0.75, 2.68, 2.9, 'liso', 0x4f6a38);
  baranda('frente', 0.35, X0, ha + 0.45, 2.64, {alto: 0.8, color: NEGRO, cada: 0.25});
  baranda('izq', 2.7, 14.4, ha + 0.45, 0.4, {alto: 0.8, color: NEGRO, cada: 0.4});
  ventana('frente', 0.75, 3.15, 3.75, 5.45, 2.6, {vidrio: OSC, marco: MARCO, nx: 3, ny: 1});
  caja(0.65, 3.25, 3.6, 3.75, 2.5, 2.6, 'ladrillo', B3);
  ventana('frente', 0.75, 3.15, 1.1, 2.9, 2.6, {vidrio: OSC, marco: MARCO, nx: 4, ny: 2});

  // ---------- right low block: garage door and terrace ----------
  const hg = 3.5;
  caja(X1, 17.9, 0, hg, 6.95, 15, 'ladrillo', B2);
  techo(X1, 17.9, 6.95, 15, hg + 0.015, 'ladrillo', PISO);
  caja(X1, 17.9, hg - 0.15, hg + 0.05, 6.92, 7.2, 'ladrillo', B3);
  pano('frente', 14.7, 17.7, 0.05, 2.8, 6.93, 'liso', MADERA);
  for (let i = 0; i <= 12; i++) {
    const x = 14.7 + i * 0.245;
    caja(x, x + 0.04, 0.05, 2.8, 6.9, 6.95, 'liso', 0x855728);
  }
  caja(14.6, 17.8, 2.8, 2.95, 6.9, 6.95, 'metal', NEGRO);
  baranda('frente', X1, 17.85, hg + 0.05, 7.0, {alto: 1.6, color: 0x5d3a2c, cada: 0.2});
  baranda('der', 7.05, 14.95, hg, 17.82, {alto: 1.6, color: 0x5d3a2c, cada: 0.35});
}
