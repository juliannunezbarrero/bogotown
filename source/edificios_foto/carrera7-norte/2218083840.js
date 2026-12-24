export const medidas = { ancho: 73.2, fondo: 87.0, alto: 31.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8623f, BR2 = 0x9c5838, CO = 0xb3aa98, CO2 = 0x8f897d, GL = 0x4e5a62, GL2 = 0x6f8088;
  const FR = 0xd8d6cd, DK = 0x3d3b38, RF = 0x8d8a84, WH = 0xe4e4e0;
  const L = k => k === 0 ? 0 : 3.4 + 3.1 * (k - 1);

  // ---------- helpers ----------
  function bloque(x0, x1, z0, z1, h, roof) {
    const t = 0.25;
    caja(x0, x1, 0, h - 0.7, z0, z1, 'ladrillo', BR);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, h - 0.66, 'concreto', roof || RF);
    caja(x0, x1, h - 0.7, h, z0, z0 + t, 'ladrillo', BR);
    caja(x0, x1, h - 0.7, h, z1 - t, z1, 'ladrillo', BR);
    caja(x0, x0 + t, h - 0.7, h, z0 + t, z1 - t, 'ladrillo', BR);
    caja(x1 - t, x1, h - 0.7, h, z0 + t, z1 - t, 'ladrillo', BR);
  }
  function fila(cara, a0, a1, p, n, y0, y1, gap, nx) {
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      ventana(cara, a0 + i * w + gap / 2, a0 + (i + 1) * w - gap / 2, y0, y1, p, { vidrio: GL, marco: FR, nx: nx || 2 });
    }
  }

  // ---------- main tower ----------
  const X0 = 3, X1 = 29, Z0 = 4, Z1 = 27;
  const sill = L(7) + 0.85, head = L(7) + 2.55, roofY = L(8), top = 26.5;
  caja(X0, X1, 0, sill, Z0, Z1, 'ladrillo', BR);
  // recessed top storey
  caja(X0 + 0.45, X1 - 0.45, sill, head, Z0 + 0.45, Z1 - 0.45, 'concreto', CO);
  // brick crown
  caja(X0, X1, head, roofY, Z0, Z1, 'ladrillo', BR);
  cuad([X0, head, Z0], [X1, head, Z0], [X1, head, Z1], [X0, head, Z1], 'concreto', CO);
  techo(X0 + 0.3, X1 - 0.3, Z0 + 0.3, Z1 - 0.3, roofY + 0.03, 'concreto', RF);
  caja(X0, X1, roofY, top, Z0, Z0 + 0.3, 'ladrillo', BR);
  caja(X0, X1, roofY, top, Z1 - 0.3, Z1, 'ladrillo', BR);
  caja(X0, X0 + 0.3, roofY, top, Z0 + 0.3, Z1 - 0.3, 'ladrillo', BR);
  caja(X1 - 0.3, X1, roofY, top, Z0 + 0.3, Z1 - 0.3, 'ladrillo', BR);
  // dark coping
  caja(X0 - 0.05, X1 + 0.05, top, top + 0.1, Z0 - 0.05, Z0 + 0.35, 'metal', 0x5b4a40);
  caja(X0 - 0.05, X0 + 0.35, top, top + 0.1, Z0 + 0.35, Z1, 'metal', 0x5b4a40);
  caja(X1 - 0.35, X1 + 0.05, top, top + 0.1, Z0 + 0.35, Z1, 'metal', 0x5b4a40);

  // top storey ribbon glazing and concrete piers
  const bw = (X1 - X0) / 4, bz = (Z1 - Z0) / 5;
  for (let i = 0; i < 4; i++) {
    const a = X0 + i * bw;
    ventana('frente', a + 0.6, a + bw - 0.25, sill + 0.05, head - 0.1, Z0 + 0.45, { vidrio: GL2, marco: DK, nx: 2 });
    ventana('fondo', a + 0.6, a + bw - 0.6, sill + 0.05, head - 0.1, Z1 - 0.45, { vidrio: GL2, marco: DK, nx: 2 });
  }
  for (let i = 0; i < 5; i++) {
    const a = Z0 + i * bz;
    ventana('izq', a + 0.6, a + bz - 0.5, sill + 0.05, head - 0.1, X0 + 0.45, { vidrio: GL2, marco: DK, nx: 2 });
    ventana('der', a + 0.6, a + bz - 0.5, sill + 0.05, head - 0.1, X1 - 0.45, { vidrio: GL2, marco: DK, nx: 2 });
    if (i > 0) {
      caja(X0 + 0.05, X0 + 0.5, sill, head, a - 0.2, a + 0.2, 'concreto', CO);
      caja(X1 - 0.5, X1 - 0.05, sill, head, a - 0.2, a + 0.2, 'concreto', CO);
    }
  }

  // full-height concrete strips on the front and back
  for (let i = 0; i <= 4; i++) {
    const c = i === 0 ? X0 + 0.3 : (i === 4 ? X1 - 0.3 : X0 + i * bw);
    caja(c - 0.2, c + 0.2, 0, head, Z0 - 0.1, Z0 + 0.5, 'concreto', CO);
    caja(c - 0.2, c + 0.2, 0, head, Z1 - 0.5, Z1 + 0.1, 'concreto', CO);
  }
  // front windows: one wide window per bay and floor
  for (let k = 1; k <= 6; k++) {
    for (let i = 0; i < 4; i++) {
      const a = X0 + i * bw;
      if (k > 1) {
        ventana('frente', a + 1.55, a + 5.15, L(k) + 1.0, L(k) + 2.4, Z0, { vidrio: k % 2 ? GL : GL2, marco: FR, nx: 2 });
      } else {
        ventana('frente', a + 1.2, a + 5.5, L(1) + 1.45, L(1) + 2.6, Z0, { vidrio: GL, marco: FR, nx: 3 });
      }
      ventana('fondo', a + 1.4, a + 5.1, L(k) + 1.0, L(k) + 2.4, Z1, { vidrio: GL, marco: FR, nx: 2 });
    }
  }
  // right side: mostly blank brick, one column of windows
  caja(X1 - 0.1, X1 + 0.1, 0, head, 13.0, 13.4, 'concreto', CO);
  for (let k = 3; k <= 6; k++) {
    ventana('der', 14.4, 17.0, L(k) + 1.0, L(k) + 2.4, X1, { vidrio: GL, marco: FR, nx: 2 });
  }

  // ---------- projecting bay on the left side, five ribbon floors ----------
  const B0 = 0.35, BZ0 = 10.5, BZ1 = 26.6;
  caja(B0 + 0.25, X0, L(2) - 0.4, L(7) + 0.5, BZ0 + 0.25, BZ1 - 0.25, 'concreto', CO2);
  for (let k = 2; k <= 7; k++) {
    const y0 = L(k) - 0.5, y1 = k === 7 ? L(7) + 0.8 : L(k) + 1.05;
    caja(B0, X0, y0, y1, BZ0, BZ1, 'ladrillo', BR);
    cuad([B0, y0, BZ0], [X0, y0, BZ0], [X0, y0, BZ1], [B0, y0, BZ1], 'concreto', CO2);
    if (k < 7) {
      const n = 5, w = (BZ1 - BZ0 - 0.5) / n;
      for (let i = 0; i < n; i++) {
        ventana('izq', BZ0 + 0.25 + i * w, BZ0 + 0.25 + (i + 1) * w, L(k) + 1.05, L(k + 1) - 0.5, B0 + 0.25, { vidrio: GL, marco: DK, nx: 3 });
      }
      ventana('frente', B0 + 0.3, X0 - 0.1, L(k) + 1.05, L(k + 1) - 0.5, BZ0 + 0.25, { vidrio: GL, marco: DK, nx: 2 });
    }
  }
  techo(B0 + 0.2, X0, BZ0 + 0.2, BZ1 - 0.2, L(7) + 0.83, 'concreto', RF);

  // recessed second floor below the bay
  fila('izq', 11, 26, X0, 4, L(1) + 0.95, L(1) + 2.3, 0.7, 2);
  // ground-floor bay with a brick parapet
  caja(0.7, X0, 0, 1.0, 11.5, 19, 'ladrillo', BR);
  caja(0.9, X0, 1.0, 2.7, 11.7, 18.8, 'concreto', CO2);
  caja(0.7, X0, 2.7, 3.9, 11.5, 19, 'ladrillo', BR);
  fila('izq', 11.7, 18.8, 0.9, 3, 1.0, 2.7, 0.05, 2);
  ventana('frente', 1.0, 2.9, 1.0, 2.7, 11.7, { vidrio: GL, marco: DK, nx: 2 });
  fila('izq', 20, 26.4, X0, 2, 1.0, 2.5, 0.6, 2);

  // ---------- entrance: concrete portico and pale canopy ----------
  caja(7.5, 23, 3.0, 3.75, 0.6, Z0, 'concreto', CO);
  cuad([7.5, 3.0, 0.6], [23, 3.0, 0.6], [23, 3.0, Z0], [7.5, 3.0, Z0], 'concreto', CO2);
  for (let i = 0; i < 4; i++) {
    const x = 7.5 + i * 5.03;
    caja(x, x + 0.4, 0, 3.0, 0.7, 1.3, 'concreto', CO);
  }
  inclinado(7.2, 16, 3.8, 0.4, 4.7, Z0, 'metal', WH);
  cuad([7.2, 3.8, 0.4], [7.2, 4.7, Z0], [7.2, 3.7, Z0], [7.2, 3.7, 0.4], 'metal', WH);
  cuad([16, 3.8, 0.4], [16, 4.7, Z0], [16, 3.7, Z0], [16, 3.7, 0.4], 'metal', WH);
  caja(7.2, 16, 3.65, 3.8, 0.4, 0.65, 'metal', WH);
  ventana('frente', 10.0, 12.6, 0.1, 2.8, Z0, { vidrio: GL, marco: DK, nx: 2 });
  ventana('frente', 12.6, 15.5, 0.05, 2.8, Z0, { vidrio: GL2, marco: DK, nx: 2 });
  ventana('frente', 16.6, 21.6, 0.5, 2.8, Z0, { vidrio: GL, marco: DK, nx: 4 });
  ventana('frente', 23.4, 28.0, 0.9, 2.6, Z0, { vidrio: GL, marco: FR, nx: 3 });
  // low pale service terrace at the corner
  caja(3.6, 7.2, 0, 1.0, 1.0, Z0, 'liso', WH);
  baranda('frente', 3.6, 7.2, 1.0, 1.05, { alto: 0.9, color: 0x6c7470, cada: 0.3 });

  // ---------- tower roof ----------
  caja(7, 13, roofY, 28.4, 6, 14, 'ladrillo', BR2);
  techo(7.2, 12.8, 6.2, 13.8, 28.43, 'concreto', RF);
  caja(13, 26, roofY, 27.4, 8, 14, 'concreto', CO2);
  for (let i = 0; i < 22; i++) {
    const x = 13.1 + i * 0.6;
    caja(x, x + 0.16, roofY, 28.0, 7.3, 7.7, 'metal', 0x5a5149);
  }
  caja(13, 26, 27.7, 27.85, 7.4, 8.0, 'metal', 0x5a5149);
  caja(22, 25, roofY, 27.8, 17, 21, 'metal', 0xb9bdbd);
  caja(17, 20, roofY, 27.3, 18, 21, 'metal', 0xa9adad);
  caja(5.0, 5.12, roofY, 31.4, 7.5, 7.62, 'metal', 0xb8b8b8);
  caja(4.7, 5.42, 30.6, 30.7, 7.5, 7.62, 'metal', 0xb8b8b8);
  caja(4.8, 5.32, 29.8, 29.9, 7.5, 7.62, 'metal', 0xb8b8b8);

  // ---------- long low wing running back on the left ----------
  bloque(3.1, 13.3, 27, 40, 9.6);
  bloque(3.1, 13.3, 40, 86, 6.9);
  for (let k = 0; k < 2; k++) {
    fila('izq', 28, 85, 3.1, 14, L(k) + 1.1, L(k) + 2.5, 0.7, 3);
    fila('fondo', 4, 12.6, 86, 2, L(k) + 1.1, L(k) + 2.5, 1.0, 3);
  }
  fila('izq', 28, 39, 3.1, 3, L(2) + 0.7, L(2) + 1.9, 1.0, 2);
  // continuous concrete lintel above the ground floor
  caja(2.95, 3.1, 2.65, 2.9, 27.2, 86, 'concreto', CO);
  fila('der', 64, 85, 13.3, 5, L(1) + 1.0, L(1) + 2.4, 1.2, 2);

  // ---------- low wings to the right and behind, around courtyards ----------
  bloque(29, 69.4, 8, 20, 6.9);
  bloque(57, 73.0, 20, 52.3, 6.9);
  bloque(29, 42, 20, 50, 6.9);
  bloque(13.3, 69.4, 50, 62.2, 6.9);
  for (let k = 0; k < 2; k++) {
    const y0 = L(k) + 1.0, y1 = L(k) + 2.5;
    fila('frente', 30, 68.6, 8, 9, y0, y1, 1.0, 3);
    fila('der', 21, 51.5, 73.0, 7, y0, y1, 1.1, 2);
    fila('der', 9, 17, 69.4, 2, y0, y1, 1.2, 2);
    fila('fondo', 14.5, 68.5, 62.2, 11, y0, y1, 1.3, 2);
  }
  caja(29, 69.4, 2.75, 3.0, 7.88, 8, 'concreto', CO);
  // courtyard windows, upper floor
  fila('der', 21, 49, 42, 4, L(1) + 1.0, L(1) + 2.4, 2, 2);
  fila('izq', 21, 49, 57, 4, L(1) + 1.0, L(1) + 2.4, 2, 2);
  // pale sheet roofs above the low wings
  inclinado(32, 55, 6.3, 9, 7.6, 14, 'metal', 0xc9cac6);
  inclinado(32, 55, 7.6, 14, 6.3, 19, 'metal', 0xc9cac6);
  cuad([32, 6.2, 9], [32, 7.6, 14], [32, 6.2, 19], [32, 6.2, 14], 'ladrillo', BR2);
  cuad([55, 6.2, 9], [55, 7.6, 14], [55, 6.2, 19], [55, 6.2, 14], 'ladrillo', BR2);
  caja(61, 67, 6.2, 8.2, 30, 38, 'ladrillo', BR2);
  caja(33, 37, 6.2, 7.6, 32, 37, 'metal', 0xb4b7b5);
}
