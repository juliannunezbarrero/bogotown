export const medidas = { ancho: 18.9, fondo: 16.8, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5b43, BR2 = 0x84493a, OSC = 0x2c2e34, TEJA = 0x9a5a42;
  const VID = 0x8fa0a8, CLARO = 0xc3c9c8, MARCO = 0x25272b, CON = 0xa39a8c;
  const op = (nx, ny, vidrio) => ({ vidrio: vidrio || VID, marco: MARCO, nx: nx, ny: ny });

  // ---------- Massing ----------
  caja(0, 18.9, 0, 6.4, 1.7, 16.8, 'ladrillo', BR);
  caja(0, 4.8, 0, 7.9, 0, 1.7, 'ladrillo', BR);
  caja(0, 4.8, 6.4, 7.9, 1.7, 5, 'ladrillo', BR);
  caja(14.9, 18.9, 0, 8.6, 0, 1.7, 'ladrillo', BR);
  caja(14.9, 18.9, 6.4, 8.6, 1.7, 5.6, 'ladrillo', BR);

  // ---------- Pitched tile roof ----------
  const zc = 9.25, yr = 8.9;
  inclinado(0.1, 18.8, 6.42, 1.7, yr, zc, 'ladrillo', TEJA);
  inclinado(0.1, 18.8, 6.42, 16.8, yr, zc, 'ladrillo', TEJA);
  caja(0.2, 18.7, yr - 0.12, yr + 0.08, zc - 0.15, zc + 0.15, 'ladrillo', BR2);

  // Stepped brick gables on both ends and on the party line
  const xs = [0, 9.7, 18.6];
  for (let g = 0; g < 3; g++) {
    for (let k = 0; k < 5; k++) {
      const d = k * 1.51;
      const y0 = k === 0 ? 6.4 : 6.65 + k * 0.5;
      const y1 = 7.15 + k * 0.5;
      caja(xs[g], xs[g] + 0.3, y0, y1, 1.7 + d, 16.8 - d, 'ladrillo', BR);
    }
  }

  // Stepped parapets crowning the front wings
  caja(0, 3.4, 7.9, 8.4, 0, 0.35, 'ladrillo', BR);
  caja(0, 2.0, 8.4, 8.9, 0, 0.35, 'ladrillo', BR);
  caja(15.9, 18.9, 8.6, 9.1, 0, 0.35, 'ladrillo', BR);
  caja(17.1, 18.9, 9.1, 9.6, 0, 0.35, 'ladrillo', BR);
  techo(0.05, 4.75, 0.35, 4.95, 7.92, 'concreto', 0x7d756b);
  techo(14.95, 18.85, 0.35, 5.55, 8.62, 'concreto', 0x7d756b);

  // Chimneys
  const ch = [[6.0, 6.8], [12.7, 11.2]];
  for (let i = 0; i < 2; i++) {
    const x = ch[i][0], z = ch[i][1];
    caja(x, x + 1.1, 7.4, 9.9, z, z + 0.8, 'ladrillo', BR);
    caja(x - 0.08, x + 1.18, 9.9, 10.1, z - 0.08, z + 0.88, 'concreto', CON);
  }

  // ---------- Front wings: vertical dark strip with glass ----------
  const alas = [[1.1, 3.7, 7.35], [15.6, 18.2, 7.9]];
  for (let i = 0; i < 2; i++) {
    const a = alas[i][0], b = alas[i][1], t = alas[i][2];
    pano('frente', a - 0.1, b + 0.1, 0.3, t + 0.1, -0.02, 'liso', OSC);
    // Projecting glazed bay with sloped glass top
    caja(a, b, 0.3, 0.6, -0.5, 0, 'ladrillo', BR2);
    caja(a, b, 0.6, 2.3, -0.45, 0, 'vidrio', CLARO);
    inclinado(a, b, 2.3, -0.45, 3.0, -0.02, 'vidrio', CLARO);
    for (let k = 0; k <= 4; k++) {
      const x = a + (b - a - 0.07) * k / 4;
      caja(x, x + 0.07, 0.6, 2.33, -0.5, -0.43, 'metal', MARCO);
      cuad([x, 2.33, -0.48], [x + 0.07, 2.33, -0.48], [x + 0.07, 3.04, -0.03], [x, 3.04, -0.03], 'metal', MARCO);
    }
    caja(a, b, 2.26, 2.34, -0.5, -0.42, 'metal', MARCO);
    // Tall main-floor window and upper strip window
    ventana('frente', a, b, 3.5, 5.6, -0.02, op(3, 2, CLARO));
    ventana('frente', a, b, 6.25, t, -0.02, op(3, 1));
    caja(a - 0.1, b + 0.1, 5.7, 6.1, -0.12, 0, 'liso', OSC);
  }

  // ---------- Recessed central facade ----------
  const P = 1.7;
  const mod = [[5.2, 0], [10.2, 1]];
  for (let i = 0; i < 2; i++) {
    const x = mod[i][0];
    const dx = i === 0 ? x + 0.1 : x + 3.0;
    const wx = i === 0 ? x + 1.6 : x + 0.2;
    // Entrance
    caja(dx - 0.1, dx + 1.2, 0, 2.45, P - 0.08, P, 'liso', OSC);
    pano('frente', dx, dx + 1.1, 0.05, 2.35, P - 0.1, 'liso', 0x4a3024);
    caja(dx + 0.92, dx + 0.98, 0.9, 1.4, P - 0.15, P - 0.08, 'metal', 0xb0b0b0);
    caja(dx - 0.2, dx + 1.3, 2.45, 2.62, P - 0.8, P, 'concreto', CON);
    caja(dx - 0.1, dx + 1.2, 0, 0.12, P - 0.5, P, 'concreto', CON);
    // Ground and first floor windows
    ventana('frente', wx, wx + 2.6, 0.7, 2.4, P, op(3, 1));
    pano('frente', wx - 0.1, wx + 2.7, 2.75, 5.85, P - 0.02, 'liso', OSC);
    ventana('frente', wx, wx + 2.6, 3.4, 5.7, P - 0.02, op(3, 2, CLARO));
    ventana('frente', dx + 0.05, dx + 1.05, 3.6, 5.5, P, op(1, 2));
    // Dark roof dormer
    caja(wx + 0.1, wx + 2.5, 6.4, 8.2, 2.7, 6.9, 'liso', OSC);
    caja(wx, wx + 2.6, 8.2, 8.32, 2.55, 7.1, 'metal', 0x45474c);
    ventana('frente', wx + 0.25, wx + 2.35, 7.05, 8.05, 2.7, op(3, 1));
  }
  // Brick pier marking the party line
  caja(9.6, 10.1, 0, 7.15, P - 0.2, P + 0.1, 'ladrillo', BR);
  caja(4.8, 14.9, 6.25, 6.45, P - 0.12, P + 0.05, 'concreto', CON);
  caja(4.8, 14.9, 2.95, 3.08, P - 0.04, P, 'ladrillo', BR2);

  // ---------- Coping and wing returns ----------
  caja(3.4, 4.8, 7.9, 8.0, 0, 0.35, 'concreto', CON);
  caja(14.9, 15.9, 8.6, 8.7, 0, 0.35, 'concreto', CON);
  caja(0, 2.0, 8.9, 8.98, 0, 0.35, 'concreto', CON);
  caja(17.1, 18.9, 9.6, 9.68, 0, 0.35, 'concreto', CON);

  // ---------- Side facades ----------
  const lados = [['izq', 0], ['der', 18.9]];
  for (let s = 0; s < 2; s++) {
    const c = lados[s][0], p = lados[s][1];
    const zs = [2.2, 6.2, 10.0, 13.6];
    for (let k = 0; k < 4; k++) {
      const w = k % 2 === 0 ? 1.8 : 1.1;
      ventana(c, zs[k], zs[k] + w, 0.9, 2.3, p, op(k % 2 === 0 ? 2 : 1, 1));
      ventana(c, zs[k], zs[k] + w, 3.6, 5.4, p, op(k % 2 === 0 ? 2 : 1, 2));
    }
    ventana(c, 8.6, 9.9, 6.7, 8.0, p, op(2, 1));
  }

  // ---------- Back facade ----------
  rejilla(0.6, 18.3, 0, 6.2, 4, 2, function (a0, a1, y0, y1, i, j) {
    const m = (a0 + a1) / 2;
    if (j === 0) {
      ventana('fondo', m - 1.3, m + 1.3, 0.1, 2.4, 16.8, op(3, 1));
    } else {
      ventana('fondo', m - 1.1, m + 1.1, 3.7, 5.5, 16.8, op(2, 2));
    }
  }, { margenX: 0.3, margenY: 0.3 });
  caja(0, 18.9, 6.25, 6.45, 16.65, 16.8, 'concreto', CON);

  // Skylights set on the rear slope
  for (let i = 0; i < 4; i++) {
    const x = 2.3 + i * 4.3;
    const h = function (z) { return 6.42 + (yr - 6.42) * (16.8 - z) / (16.8 - zc) + 0.06; };
    inclinado(x, x + 1.2, h(13.6), 13.6, h(12.0), 12.0, 'vidrio', VID);
  }
}
