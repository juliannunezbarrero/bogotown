export const medidas = { ancho: 32.8, fondo: 51.2, alto: 11.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb98a66, L2 = 0xb08160, COP = 0xa37452, OSC = 0x4a3a30;
  const TEJ = 0xa9adb0, FLUE = 0x6f6d58, VID = 0x5f6b72, MAR = 0xc9cac6, REJA = 0x4b4238, GRIS = 0x6a6660;

  // brick volume with a soldier-course parapet and flat roof
  const bloque = (x0, x1, y0, h, z0, z1, col = L) => {
    const t = 0.25, b = h - 0.32;
    caja(x0, x1, y0, b, z0, z1, 'ladrillo', col);
    caja(x0, x1, b, h, z0, z0 + t, 'ladrillo', COP);
    caja(x0, x1, b, h, z1 - t, z1, 'ladrillo', COP);
    caja(x0, x0 + t, b, h, z0 + t, z1 - t, 'ladrillo', COP);
    caja(x1 - t, x1, b, h, z0 + t, z1 - t, 'ladrillo', COP);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, b + 0.02, 'concreto', 0x8d8880);
  };
  // octagonal flue
  const ducto = (cx, cz, r, y0, y1) => {
    const p = (i, y, q) => [cx + q * Math.cos(i * Math.PI / 4 + 0.39), y, cz + q * Math.sin(i * Math.PI / 4 + 0.39)];
    const tubo = (q, a, b) => {
      for (let i = 0; i < 8; i++) cuad(p(i, a, q), p(i + 1, a, q), p(i + 1, b, q), p(i, b, q), 'metal', FLUE);
      cuad(p(0, b, q), p(1, b, q), p(2, b, q), p(3, b, q), 'metal', 0x45443a);
      cuad(p(0, b, q), p(3, b, q), p(4, b, q), p(7, b, q), 'metal', 0x45443a);
      cuad(p(4, b, q), p(5, b, q), p(6, b, q), p(7, b, q), 'metal', 0x45443a);
    };
    tubo(r, y0, y1 - 0.3);
    tubo(r * 1.13, y1 - 0.35, y1);
  };
  // window with one narrow casement and one wide pane
  const vent2 = (cara, a0, a1, y0, y1, p, f, vidrio = VID) => {
    const m = a0 + (a1 - a0) * f;
    ventana(cara, a0, m, y0, y1, p, { vidrio, marco: MAR, grosor: 0.05 });
    ventana(cara, m, a1, y0, y1, p, { vidrio, marco: MAR, grosor: 0.05 });
  };
  // tower with a rounded front-left corner
  const torre = (x0, x1, z0, z1, h, r, y0) => {
    const cx = x0 + r, cz = z0 + r, n = 8;
    caja(cx, x1, y0, h, z0, z1, 'ladrillo', L);
    caja(x0, cx, y0, h, cz, z1, 'ladrillo', L);
    const p = (i, y) => {
      const a = i / n * Math.PI / 2;
      return [cx - r * Math.cos(a), y, cz - r * Math.sin(a)];
    };
    for (let i = 0; i < n; i++) {
      cuad(p(i, y0), p(i + 1, y0), p(i + 1, h - 0.3), p(i, h - 0.3), 'ladrillo', L);
      cuad(p(i, h - 0.3), p(i + 1, h - 0.3), p(i + 1, h), p(i, h), 'ladrillo', COP);
    }
    for (let i = 0; i < n; i += 2) cuad([cx, h, cz], p(i, h), p(i + 1, h), p(i + 2, h), 'concreto', 0x8d8880);
  };

  // ===== 1. Low left volume =====
  bloque(0, 8, 0, 6.4, 0, 13);
  ventana('frente', 2.3, 3.5, 3.5, 5.6, 0, { vidrio: VID, marco: MAR, nx: 2 });
  baranda('frente', 2.3, 3.5, 3.5, -0.08, { alto: 2.05, color: REJA, cada: 0.2 });
  caja(3.7, 5.3, 0, 6.8, -0.18, 1.1, 'ladrillo', L2);
  ducto(4.15, 0.5, 0.33, 6.7, 8.5);
  ducto(4.85, 0.5, 0.33, 6.7, 8.5);
  ventana('frente', 5.4, 7.8, 3.3, 5.7, 0, { vidrio: 0x7b8384, marco: MAR, nx: 4, ny: 2 });
  baranda('frente', 5.4, 7.8, 3.3, -0.08, { alto: 2.35, color: 0x8d8a80, cada: 0.2 });

  // translucent dome over the low roof
  {
    const cx = 1.9, cz = 2.2, R = 1.25, n = 10;
    const q = (i, e) => {
      const a = i / n * Math.PI * 2;
      return [cx + R * Math.cos(e) * Math.cos(a), 6.08 + R * Math.sin(e), cz + R * Math.cos(e) * Math.sin(a)];
    };
    const es = [0, 0.45, 0.9, 1.5];
    for (let k = 0; k < 3; k++) for (let i = 0; i < n; i++)
      cuad(q(i, es[k]), q(i + 1, es[k]), q(i + 1, es[k + 1]), q(i, es[k + 1]), 'liso', 0xb9bdbd);
    techo(cx - 0.08, cx + 0.08, cz - 0.08, cz + 0.08, 6.08 + R, 'liso', 0xb9bdbd);
  }

  // rounded tower
  torre(1.5, 5.5, 4.5, 10, 11.5, 2.4, 6);
  ventana('izq', 8.1, 9.6, 6.5, 8.2, 1.5, { vidrio: 0x9fabb0, marco: MAR });
  ventana('izq', 8.1, 9.6, 8.9, 10.7, 1.5, { vidrio: VID, marco: MAR });
  // sloped translucent roof between tower and tall volume
  inclinado(5.5, 8, 6.15, 1.4, 8.5, 5.5, 'liso', TEJ);
  cuad([5.5, 6.08, 1.4], [5.5, 6.08, 4.5], [5.5, 7.93, 4.5], [5.5, 7.07, 3], 'ladrillo', L);
  for (let i = 1; i < 3; i++) {
    const x = 5.5 + i * 0.83;
    inclinado(x - 0.03, x + 0.03, 6.18, 1.4, 8.53, 5.5, 'metal', 0x7f8486);
  }
  bloque(5.5, 8, 6, 8.9, 5.5, 13);
  bloque(2.5, 5.5, 6, 8.9, 10, 13);
  ventana('izq', 10.7, 12.2, 6.5, 8, 2.5, { vidrio: VID, marco: MAR });
  // left side of the low volume
  ventana('izq', 6.5, 8, 3.6, 5.2, 0, { vidrio: VID, marco: MAR, nx: 2 });
  ventana('izq', 9.8, 11.3, 3.6, 5.2, 0, { vidrio: VID, marco: MAR, nx: 2 });

  // ===== 2. Tall central volume, with flue recess and niche =====
  bloque(8, 21.2, 0, 9, 0.7, 13);
  const H = 8.68;
  const muro = (a, b, y0, y1) => caja(a, b, y0, y1, 0, 0.7, 'ladrillo', L);
  muro(8, 14.8, 0, H);
  muro(14.8, 15.3, 0, 3.7);
  muro(14.8, 15.3, 5.1, H);
  muro(15.3, 15.9, 0, 3.7);
  muro(15.3, 15.9, 4.4, 7.4);
  muro(15.9, 16.7, 0, 3.7);
  muro(15.9, 16.7, 4.4, H);
  muro(16.7, 21.2, 0, H);
  caja(8, 11.6, H, 9.12, 0, 0.7, 'ladrillo', COP);
  caja(11.6, 15.3, H, 9, 0, 0.7, 'ladrillo', COP);
  caja(15.9, 21.2, H, 9, 0, 0.7, 'ladrillo', COP);
  ducto(15.6, 0.36, 0.23, 7.35, 10.1);
  // niche
  ventana('frente', 14.85, 15.28, 3.75, 5.05, 0.7, { vidrio: VID, marco: MAR, grosor: 0.05 });
  ventana('frente', 15.32, 16.65, 3.75, 4.36, 0.7, { vidrio: 0x3c4448, marco: MAR, grosor: 0.05, nx: 2 });
  baranda('frente', 15.4, 16.65, 3.7, 0.12, { alto: 0.68, color: 0x2e2a27, cada: 0.18 });
  ducto(15.02, -0.12, 0.09, 4.75, 5.5);
  caja(14.94, 15.1, 5.2, 5.34, -0.12, 0.05, 'metal', 0xb8b8b2);
  // slit
  pano('frente', 9.6, 9.95, 3.5, 4.9, -0.015, 'vidrio', 0x2c2a29);
  // upper windows
  vent2('frente', 12.8, 14.4, 6.45, 8.05, 0, 0.27);
  ventana('frente', 16.3, 18.7, 7.6, 8.15, 0, { vidrio: 0x8b979c, marco: MAR, nx: 2, grosor: 0.06 });
  ventana('frente', 16.3, 18.7, 5.98, 7.6, 0, { vidrio: 0x7f8b90, marco: MAR, grosor: 0.06 });
  caja(16.05, 18.95, 5.86, 5.94, -0.32, 0, 'metal', 0x37302c);
  baranda('frente', 16.05, 18.95, 5.94, -0.28, { alto: 0.55, color: 0x37302c, cada: 0.15 });
  vent2('frente', 19.55, 21.1, 6.5, 8.1, 0, 0.25, 0x4a555b);
  // lower windows
  ventana('frente', 13.15, 14.3, 3.35, 5.1, 0, { vidrio: 0x8a9698, marco: MAR, ny: 3 });
  ventana('frente', 18.6, 19.95, 3.4, 5.15, 0, { vidrio: 0xa3adab, marco: MAR, ny: 1 });
  ventana('frente', 19.95, 20.4, 3.4, 5.15, 0, { vidrio: 0x9aa5a4, marco: MAR, grosor: 0.05 });
  // sills
  for (const [a, b, y] of [[12.75, 14.45, 6.38], [19.5, 21.15, 6.43], [13.1, 14.35, 3.28], [18.55, 20.45, 3.33]])
    caja(a, b, y, y + 0.07, -0.1, 0, 'concreto', 0x8a7664);
  // floodlight
  caja(18.95, 19.2, 8.72, 8.9, -0.25, 0, 'metal', 0x2d2d2d);

  // ===== 3. Projecting box =====
  caja(21.2, 24.9, 0, 4.3, 0, 13, 'ladrillo', L);
  bloque(21.2, 24.9, 4.3, 10.75, -1, 5);
  bloque(21.2, 24.9, 4.3, 9, 5, 13);
  caja(21.2, 24.9, 4.22, 4.3, -0.97, 0, 'concreto', OSC);
  caja(23.1, 23.25, 10.4, 10.52, -1.06, -1, 'metal', 0xd8d8d4);

  // ===== 4. Recessed bay with sloped skylight =====
  caja(24.9, 27.5, 0, 6, 0.35, 13, 'ladrillo', L);
  caja(24.9, 27.5, 0, 2.9, 0, 0.35, 'ladrillo', L);
  caja(24.9, 27.5, 5.2, 5.75, 0, 0.35, 'ladrillo', L);
  caja(24.9, 27.5, 5.75, 6, -0.03, 0.35, 'ladrillo', COP);
  ventana('frente', 24.95, 25.5, 2.95, 5.15, 0.35, { vidrio: 0xa8aca8, marco: MAR });
  ventana('frente', 25.5, 27, 2.95, 5.15, 0.35, { vidrio: 0x3d4649, marco: MAR, nx: 2 });
  ventana('frente', 27, 27.45, 2.95, 5.15, 0.35, { vidrio: 0xa8aca8, marco: MAR });
  baranda('frente', 25.5, 27, 2.9, 0.2, { alto: 2.25, color: 0xd2d0c8, cada: 0.17 });
  for (let i = 1; i < 6; i++) caja(25.5, 27, 2.9 + i * 0.38, 2.93 + i * 0.38, 0.18, 0.22, 'metal', 0xd2d0c8);
  caja(24.9, 27.5, 6, 8, 2.2, 13, 'ladrillo', L);
  inclinado(24.9, 27.5, 6.02, 0.35, 7.7, 2.2, 'liso', TEJ);
  inclinado(24.9, 25, 6.05, 0.35, 7.73, 2.2, 'metal', 0x777c7e);
  inclinado(27.4, 27.5, 6.05, 0.35, 7.73, 2.2, 'metal', 0x777c7e);
  bloque(24.9, 27.5, 7.9, 9, 4, 13);
  pano('frente', 25.1, 26, 8.1, 8.45, 3.98, 'vidrio', 0xc5ced2);

  // ===== 5. Right volume with flue slot =====
  bloque(27.5, 32.8, 0, 9.3, 0.7, 13);
  caja(27.5, 29.8, 0, 8.98, 0, 0.7, 'ladrillo', L);
  caja(29.8, 30.5, 0, 6.35, 0, 0.7, 'ladrillo', L);
  caja(30.5, 32.8, 0, 8.98, 0, 0.7, 'ladrillo', L);
  caja(27.5, 29.8, 8.98, 9.3, 0, 0.7, 'ladrillo', COP);
  caja(30.5, 32.8, 8.98, 9.3, 0, 0.7, 'ladrillo', COP);
  pano('frente', 29.8, 30.5, 6.35, 9.3, 0.68, 'ladrillo', 0x7c5842);
  ducto(30.12, 0.36, 0.26, 6.3, 10.9);
  ducto(29.4, 1.6, 0.24, 8.9, 9.9);
  caja(31.3, 31.6, 9.02, 9.2, -0.25, 0, 'metal', 0x2d2d2d);

  // ===== 6. Ground floor on the street (behind the hedge) =====
  for (const [a, b] of [[1.2, 3.2], [5.6, 7.6], [11.8, 13.8], [18.4, 20.4], [22, 24], [28.4, 30.4]]) {
    ventana('frente', a, b, 0.9, 2.4, 0, { vidrio: VID, marco: MAR, nx: 3 });
    caja(a - 0.05, b + 0.05, 0.82, 0.89, -0.1, 0, 'concreto', 0x8a7664);
  }
  for (const a of [9.6, 16.2, 25.7]) {
    caja(a - 0.1, a + 1.1, 0, 2.35, -0.05, 0, 'metal', 0x3b342e);
    pano('frente', a, a + 1, 0.05, 2.25, -0.07, 'liso', 0x6b4a33);
  }

  // ===== 7. Rear wing: three stepped houses along the left side =====
  const D = (51.2 - 13) / 3;
  for (let k = 0; k < 3; k++) {
    const z = 13 + k * D, e = z + D;
    // terrace base facing the parking lot
    caja(0, 3, 0, 3.6, z, e, 'ladrillo', L2);
    techo(0, 3, z, e, 3.62, 'concreto', 0x94897c);
    caja(-0, 0.2, 3.6, 3.8, z, e, 'concreto', 0xa89c8c);
    baranda('izq', z + 5.2, e - 0.1, 3.8, 0.1, { alto: 1.4, color: 0x6b5540, cada: 0.22 });
    // main bodies, stepped
    bloque(3, 11, 0, 8.9, z, z + 7.6);
    bloque(4, 11, 0, 8.1, z + 7.6, e);
    // sloped translucent roof falling to the left
    const s0 = z + 0.4, s1 = z + 4.8;
    cuad([0.1, 3.95, s0], [0.1, 3.95, s1], [3, 7.1, s1], [3, 7.1, s0], 'liso', TEJ);
    for (const s of [s0, s1])
      cuad([0.1, 3.6, s], [3, 3.6, s], [3, 7.1, s], [0.1, 3.95, s], 'ladrillo', L);
    pano('izq', s0, s1, 3.6, 3.95, 0.1, 'ladrillo', L2);
    // rounded stair tower
    torre(2, 6, z + 7.2, z + 10.6, k === 1 ? 10.2 : 10.7, 1.4, 3.5);
    ventana('izq', z + 9, z + 10.2, 4.6, 6.2, 2, { vidrio: VID, marco: MAR });
    ventana('izq', z + 9, z + 10.2, 7.2, 9.2, 2, { vidrio: 0x9fabb0, marco: MAR, ny: 2 });
    // side windows
    ventana('izq', z + 5.2, z + 6.8, 3.9, 6, 3, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('izq', z + 5.2, z + 6.6, 6.7, 8.1, 3, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('izq', z + 1.5, z + 3.3, 7.3, 8.3, 3, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('izq', z + 11, z + 12.3, 4.2, 5.9, 4, { vidrio: VID, marco: MAR });
    ventana('izq', z + 11, z + 12.3, 6.3, 7.5, 4, { vidrio: VID, marco: MAR });
    // flues
    caja(7, 8.4, 8, 9.4, z + 5.8, z + 6.8, 'ladrillo', L2);
    ducto(7.4, z + 6.3, 0.24, 9.3, 10.6);
    ducto(8, z + 6.3, 0.24, 9.3, 10.6);
    // courtyard side
    for (const y of [0.9, 3.7, 6.4]) {
      ventana('der', z + 1.4, z + 3.4, y, y + 1.4, 11, { vidrio: VID, marco: MAR, nx: 2 });
      ventana('der', z + 8.8, z + 10.8, y, y + 1.4, 11, { vidrio: VID, marco: MAR, nx: 2 });
    }
    caja(11, 11.06, 0, 2.3, z + 5.4, z + 6.5, 'liso', 0x6b4a33);
  }
  // rear end
  for (const y of [0.9, 3.9, 6.2]) {
    ventana('fondo', 5, 6.8, y, y + 1.4, 51.2, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('fondo', 8.2, 10, y, y + 1.4, 51.2, { vidrio: VID, marco: MAR, nx: 2 });
  }

  // ===== 8. Back of the front wing =====
  for (const a of [12.4, 15.2, 18.2, 22, 25.2, 28, 30.4]) {
    for (const y of [3.6, 6.5])
      ventana('fondo', a, a + 1.7, y, y + 1.5, 13, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('fondo', a, a + 1.7, 0.3, 2.4, 13, { vidrio: VID, marco: MAR, nx: 2 });
  }

  // ===== 9. Right side: almost blank party wall =====
  ventana('der', 9, 10.2, 6.6, 7.9, 32.8, { vidrio: VID, marco: MAR, saliente: 0 });
  ventana('der', 9, 10.2, 3.7, 5, 32.8, { vidrio: VID, marco: MAR, saliente: 0 });

  // rooftop tanks and hatches
  caja(17, 19, 8.6, 9.7, 8, 10.2, 'ladrillo', L2);
  caja(29, 30.4, 8.9, 9.8, 8, 9.6, 'concreto', GRIS);
}
