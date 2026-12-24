export const medidas = { ancho: 21.5, fondo: 27.6, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9673f, BR2 = 0x9a5b38, CON = 0x8d8b84, MARCO = 0x74766f, ALU = 0xc9ccca;
  const NEG = 0x1b1b1e, OSC = 0x141417, GL = 0x9fb0b8, SOF = 0xb0aca2, GRIS = 0x85857f;
  const B = 2.9, R = 14.0, T = 14.7, FH = 2.7;

  // box / pane helpers working on either street face (d = depth axis)
  const box = (c, a0, a1, y0, y1, d0, d1, m, col) => {
    if (c === 'izq') caja(d0, d1, y0, y1, a0, a1, m, col);
    else caja(a0, a1, y0, y1, d0, d1, m, col);
  };
  const sof = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);

  // ---------- GROUND FLOOR ----------
  caja(1.5, 10.5, 0, B, 1.0, 23.9, 'ladrillo', BR);
  caja(10.5, 21.5, 0, B, 5.5, 8.4, 'ladrillo', BR);
  caja(10.5, 15.2, 0, B, 8.4, 12.8, 'ladrillo', BR);
  caja(10.5, 21.5, 0, B, 12.8, 23.9, 'ladrillo', BR);
  caja(1.5, 6.1, 0, B, 23.9, 27.6, 'ladrillo', BR);

  // ---------- UPPER MASSING ----------
  caja(2.2, 15.2, B, R, 1.6, 23.9, 'ladrillo', BR);
  caja(1.5, 6.4, B, R, 0, 5.0, 'ladrillo', BR);
  caja(0.75, 2.3, B, R, 5.0, 10.0, 'ladrillo', BR);
  caja(0.2, 2.3, B, R, 14.2, 18.0, 'ladrillo', BR);
  caja(0.45, 6.1, B, R, 21.6, 27.6, 'ladrillo', BR);
  caja(9.4, 11.6, B, R, 0, 1.7, 'ladrillo', BR);
  caja(15.0, 21.47, B, R, 0, 8.4, 'ladrillo', BR);
  caja(15.1, 21.47, B, R, 12.8, 23.9, 'ladrillo', BR);
  // rendered party wall on the right
  pano('der', 0.25, 8.4, B, R, 21.49, 'liso', GRIS);
  pano('der', 12.8, 23.9, B, R, 21.49, 'liso', GRIS);

  // soffits of the overhangs
  sof(1.5, 21.45, 0, 1.0, B - 0.01, SOF);
  sof(10.5, 21.45, 1.0, 5.5, B - 0.01, SOF);
  sof(0.75, 1.5, 5.0, 14.2, B - 0.01, SOF);
  sof(0.2, 1.5, 14.2, 18.0, B - 0.01, SOF);
  sof(0.45, 1.5, 18.0, 27.6, B - 0.01, SOF);
  // thin concrete edge under the brick
  caja(1.5, 21.45, B - 0.02, B + 0.08, -0.03, 0.1, 'concreto', CON);
  caja(0.72, 0.85, B - 0.02, B + 0.08, 5.0, 14.2, 'concreto', CON);
  caja(0.17, 0.3, B - 0.02, B + 0.08, 14.2, 18.0, 'concreto', CON);
  caja(0.42, 0.55, B - 0.02, B + 0.08, 18.0, 27.6, 'concreto', CON);

  // ---------- WINDOWS ----------
  // lado: 1 = narrow pane at the a1 end, 0 = at the a0 end
  const vent = (c, a0, a1, y0, y1, p, lado) => {
    ventana(c, a0, a1, y0, y1, p, { vidrio: GL, marco: ALU, grosor: 0.06, saliente: 0.05 });
    const m = lado ? a1 - (a1 - a0) * 0.2 : a0 + (a1 - a0) * 0.2;
    box(c, m - 0.025, m + 0.025, y0, y1, p - 0.05, p + 0.02, 'metal', ALU);
    box(c, a0, a1, y0 + 0.24, y0 + 0.29, p - 0.045, p + 0.02, 'metal', ALU);
  };
  const cuadro = (c, a0, a1, y0, y1, p) => {
    const g = 0.2, s = 0.25;
    box(c, a0 - g, a1 + g, y1, y1 + g, p - s, p + 0.05, 'concreto', MARCO);
    box(c, a0 - g, a1 + g, y0 - g, y0, p - s, p + 0.05, 'concreto', MARCO);
    box(c, a0 - g, a0, y0, y1, p - s, p + 0.05, 'concreto', MARCO);
    box(c, a1, a1 + g, y0, y1, p - s, p + 0.05, 'concreto', MARCO);
    cuad(...(c === 'izq'
      ? [[p - s, y0 - g, a0 - g], [p, y0 - g, a0 - g], [p, y0 - g, a1 + g], [p - s, y0 - g, a1 + g]]
      : [[a0 - g, y0 - g, p - s], [a0 - g, y0 - g, p], [a1 + g, y0 - g, p], [a1 + g, y0 - g, p - s]]),
      'concreto', MARCO);
  };

  for (let i = 0; i < 4; i++) {
    const y0 = 4.1 + FH * i, y1 = y0 + 1.6;
    // corner volume, main street
    vent('frente', 2.9, 5.0, y0, y1, 0, 0);
    // projecting volume, side street
    vent('izq', 6.2, 8.2, y0, y1, 0.75, 0);
    if (i === 0 || i === 3) {
      cuadro('frente', 2.9, 5.0, y0, y1, 0);
      cuadro('izq', 6.2, 8.2, y0, y1, 0.75);
    }
    // middle projecting volume, side street
    vent('izq', 15.3, 16.9, y0, y1, 0.2, 1);
    if (i > 0) box('izq', 15.95, 16.2, y0 - 0.55, y0 - 0.4, 0.17, 0.25, 'metal', 0x5b3a28);
    // far volume, side street
    ventana('izq', 23.0, 25.7, y0, y1, 0.45, { vidrio: GL, marco: ALU, nx: 3, ny: 1 });
    // narrow window of the central pier
    ventana('frente', 10.0, 11.0, y0, y1, 0, { vidrio: GL, marco: ALU, nx: 2, ny: 1 });
    // right volume: window + grey panel + window
    vent('frente', 16.3, 18.1, y0, y1, 0, 1);
    caja(18.1, 18.9, y0, y1, -0.03, 0.05, 'liso', 0x9b9c96);
    pano('frente', 18.1, 18.9, y0 + 0.78, y0 + 0.81, -0.035, 'liso', 0x6d6e69);
    vent('frente', 18.9, 20.6, y0, y1, 0, 0);
    caja(16.25, 20.65, y0 - 0.08, y0, -0.08, 0.05, 'concreto', 0xb5a797);
    // little wall spouts
    box('izq', 9.5, 9.58, y0 + 1.5, y0 + 1.58, 0.6, 0.8, 'metal', NEG);
    // light well
    ventana('der', 9.4, 11.8, y0, y1, 15.2, { vidrio: GL, marco: ALU, nx: 3 });
    ventana('fondo', 17.0, 19.0, y0, y1, 8.4, { vidrio: GL, marco: ALU, nx: 2 });
    ventana('frente', 17.0, 19.0, y0, y1, 12.8, { vidrio: GL, marco: ALU, nx: 2 });
    // back
    ventana('fondo', 2.2, 4.4, y0, y1, 27.6 - 0.06, { vidrio: GL, marco: ALU, nx: 2 });
    for (let k = 0; k < 4; k++) {
      const a = 7.6 + k * 3.5;
      ventana('fondo', a, a + 2.0, y0, y1, 23.9, { vidrio: GL, marco: ALU, nx: 2 });
    }
  }
  // tiny lamps at the lower corners
  caja(0.6, 0.76, 3.0, 3.25, 5.1, 5.25, 'metal', NEG);
  caja(1.75, 1.9, 3.0, 3.25, -0.14, 0.02, 'metal', NEG);

  // vertical grey strip with small windows (set-back wall next to the corner)
  caja(1.46, 1.55, 4.6, 14.1, 3.65, 4.4, 'liso', 0x7f7d76);
  for (let i = 0; i < 4; i++) {
    const y = 5.1 + FH * i;
    ventana('izq', 3.67, 4.38, y, y + 0.48, 1.46, { vidrio: 0x7f95a3, marco: ALU, grosor: 0.06, saliente: 0.08 });
    if (i < 3) for (let k = 1; k < 3; k++)
      pano('izq', 3.65, 4.4, y + 0.48 + k * 0.75, y + 0.51 + k * 0.75, 1.455, 'liso', 0x5c5b56);
  }

  // ---------- BALCONIES ----------
  const balcones = (c, a0, a1, p, q, viga) => {
    const suelo = (y, col) => {
      if (c === 'izq') sof(p, q, a0, a1, y, col); else sof(a0, a1, p, q, y, col);
    };
    for (let i = 0; i < 4; i++) {
      const f = 3.1 + FH * i;
      const alto = i === 0 ? 0.8 : 0.45;
      const mat = i === 0 ? 'ladrillo' : 'concreto', col = i === 0 ? BR : 0x96948c;
      box(c, a0, a1, f - 0.2, f, p + 0.02, q + 0.05, 'concreto', CON);
      box(c, a0, a1, f - 0.2, f + alto, p, p + 0.14, mat, col);
      if (i > 0) suelo(f - 0.205, SOF);
      // sliding doors
      ventana(c, a0 + 0.2, a1 - 0.2, f, f + 2.2, q, { vidrio: 0x8799a1, marco: ALU, nx: 4, ny: 1 });
      // black railing: horizontal bars on brackets outside the parapet
      const top = f + (i === 0 ? 1.12 : 1.15), n = i === 0 ? 2 : 4;
      for (let k = 0; k < n; k++) {
        const y = top - k * 0.16;
        box(c, a0 + 0.03, a1 - 0.03, y - 0.04, y, p - 0.07, p - 0.02, 'metal', NEG);
      }
      const np = 4;
      for (let k = 0; k <= np; k++) {
        const a = a0 + 0.2 + (a1 - a0 - 0.4) * k / np;
        box(c, a - 0.03, a + 0.03, f + 0.1, top, p - 0.1, p + 0.01, 'metal', NEG);
      }
    }
    // roof slab closing the recess
    box(c, a0, a1, 13.7, R, p, q + 0.05, viga === CON ? 'concreto' : 'ladrillo', viga);
    suelo(13.695, SOF);
  };
  balcones('izq', 10.0, 14.2, 0.75, 2.2, BR);
  balcones('izq', 18.0, 21.6, 0.45, 2.2, BR);
  balcones('frente', 6.4, 9.4, 0, 1.6, CON);
  balcones('frente', 11.6, 15.0, 0, 1.6, CON);

  // glazed enclosure on the upper front balconies
  for (let i = 2; i < 4; i++) {
    const f = 3.1 + FH * i;
    ventana('frente', 8.2, 9.38, f + 0.45, f + 2.3, 0.1, { vidrio: GL, marco: 0x8a8d8c, nx: 2, ny: 2 });
  }

  // ---------- GROUND FLOOR, SIDE STREET: garage louvres ----------
  const garaje = (z0, z1) => {
    pano('izq', z0, z1, 0.3, 2.7, 1.48, 'liso', OSC);
    for (let k = 0; k < 16; k++) {
      const y = 0.36 + k * 0.148;
      pano('izq', z0, z1, y, y + 0.04, 1.465, 'metal', 0x3a3a3e);
    }
    const n = Math.round((z1 - z0) / 1.6);
    for (let k = 0; k <= n; k++) {
      const z = z0 + (z1 - z0 - 0.05) * k / n;
      caja(1.45, 1.52, 0.3, 2.7, z, z + 0.05, 'metal', NEG);
    }
  };
  garaje(6.5, 12.6);
  garaje(15.0, 18.4);
  garaje(20.0, 23.6);

  // ---------- GROUND FLOOR, MAIN STREET ----------
  const hueco = (x0, x1, y0, y1) => {
    pano('frente', x0, x1, y0, y1, 0.98, 'liso', OSC);
    const n = Math.max(3, Math.round((y1 - y0) / 0.14));
    for (let k = 0; k < n; k++) {
      const y = y0 + (y1 - y0) * k / n;
      pano('frente', x0, x1, y, y + 0.035, 0.965, 'metal', 0x3c3a38);
    }
  };
  hueco(2.3, 3.0, 2.0, 2.55);
  hueco(3.6, 4.3, 2.0, 2.55);
  hueco(4.9, 5.5, 2.0, 2.55);
  hueco(6.3, 6.95, 0.8, 2.6);
  hueco(7.2, 7.8, 0.8, 2.6);
  hueco(8.3, 8.75, 2.05, 2.5);
  hueco(9.4, 9.85, 2.05, 2.5);
  hueco(8.3, 8.75, 0.9, 1.3);
  aviso('frente', 9.0, 10.3, 0.75, 1.4, 0.96, '106', { fondo: 0xb9b6a6, tinta: 0x1c1c1c });

  // vehicle ramp
  inclinado(10.5, 14.6, 0.02, 1.0, 0.7, 5.45, 'concreto', 0x77746d);
  pano('frente', 10.6, 14.6, 0.7, 2.7, 5.47, 'liso', OSC);
  // piers
  caja(14.6, 15.7, 0, B, 1.0, 2.3, 'ladrillo', BR);
  caja(14.6, 15.7, 0, 1.5, 2.3, 5.5, 'ladrillo', BR2);
  caja(20.7, 21.5, 0, B, 1.0, 5.5, 'ladrillo', BR);
  // planter at the foot of the pier
  caja(13.9, 15.7, 0, 0.45, 0.3, 1.0, 'ladrillo', BR);
  techo(14.0, 15.6, 0.4, 0.95, 0.47, 'liso', 0x4f6b2c);
  // lobby platform and entrance stairs
  caja(15.7, 20.7, 0, 1.2, 3.4, 5.5, 'ladrillo', BR2);
  for (let k = 0; k < 7; k++)
    caja(15.7, 17.6, 0, 1.2 * (k + 1) / 8, 1.0 + k * 0.34, 3.45, 'ladrillo', k % 2 ? 0x8f5a3e : 0x9c6749);
  caja(17.6, 17.95, 0, 1.0, 1.0, 2.2, 'ladrillo', BR);
  caja(17.6, 17.95, 0, 1.5, 2.2, 3.45, 'ladrillo', BR);
  // sloping handrails
  for (const x of [15.78, 17.7]) {
    cuad([x, 0.95, 1.0], [x, 1.01, 1.0], [x, 2.16, 3.45], [x, 2.1, 3.45], 'metal', NEG);
    for (let k = 0; k < 4; k++) {
      const z = 1.05 + k * 0.78;
      caja(x - 0.02, x + 0.02, 0, 0.98 + (z - 1.0) * 0.47, z, z + 0.04, 'metal', NEG);
    }
  }
  baranda('frente', 17.95, 20.7, 1.2, 3.45, { alto: 0.9, color: NEG, cada: 0.3 });
  // basement garage mouth under the lobby
  pano('frente', 18.05, 20.6, 0, 1.0, 3.38, 'liso', OSC);
  // lobby glass front
  ventana('frente', 15.9, 18.0, 1.2, 2.8, 5.5, { vidrio: 0x6f8087, marco: 0x4a4a48, nx: 3, ny: 1 });
  ventana('frente', 18.3, 20.5, 1.2, 2.8, 5.5, { vidrio: 0x6f8087, marco: 0x4a4a48, nx: 3, ny: 1 });

  // back doors and vents
  pano('fondo', 9.0, 10.0, 0, 2.2, 23.93, 'metal', 0x4a4a48);
  ventana('fondo', 12.0, 14.0, 1.2, 2.3, 23.9, { vidrio: GL, marco: ALU, nx: 2 });
  ventana('fondo', 16.5, 18.5, 1.2, 2.3, 23.9, { vidrio: GL, marco: ALU, nx: 2 });

  // ---------- ROOF ----------
  const TE = 0x8f8b83, yr = R + 0.02;
  techo(1.6, 21.4, 0.1, 8.3, yr, 'concreto', TE);
  techo(0.8, 1.6, 5.1, 8.3, yr, 'concreto', TE);
  techo(0.8, 15.1, 8.3, 12.9, yr, 'concreto', TE);
  techo(0.8, 21.4, 12.9, 23.8, yr, 'concreto', TE);
  techo(0.5, 6.0, 23.8, 27.5, yr, 'concreto', TE);

  const par = (x0, x1, z0, z1, m, col) => {
    caja(x0, x1, R, T - 0.06, z0, z1, m || 'ladrillo', col || BR);
    caja(x0, x1, T - 0.06, T, z0, z1, 'concreto', 0x77675a);
  };
  // main street
  par(1.5, 6.4, 0, 0.2);
  par(6.4, 9.4, 0, 0.2, 'concreto', CON);
  par(9.4, 11.6, 0, 0.2);
  par(11.6, 15.0, 0, 0.2, 'concreto', CON);
  par(15.0, 21.5, 0, 0.2);
  // side street
  par(1.5, 1.7, 0.2, 5.0);
  par(0.75, 1.7, 5.0, 5.2);
  par(0.75, 0.95, 5.2, 14.2);
  par(0.2, 0.95, 14.2, 14.4);
  par(0.2, 0.4, 14.4, 17.8);
  par(0.2, 0.65, 17.8, 18.0);
  par(0.45, 0.65, 18.0, 27.6);
  // back
  par(0.65, 6.1, 27.4, 27.6);
  par(5.9, 6.1, 23.7, 27.4);
  par(6.1, 21.5, 23.7, 23.9);
  // right side and light well
  par(21.3, 21.5, 13.0, 23.7);
  par(15.0, 21.5, 12.8, 13.0);
  par(15.0, 15.2, 8.4, 12.8);
  par(15.0, 21.5, 8.2, 8.4);
  par(21.3, 21.5, 0.2, 8.2);

  // low stair / lift head, set back from the street
  caja(9.0, 12.6, R, 15.5, 11.0, 15.0, 'ladrillo', BR2);
  caja(8.9, 12.7, 15.5, 15.6, 10.9, 15.1, 'concreto', CON);
  pano('frente', 10.2, 11.1, R + 0.02, 15.4, 10.98, 'metal', 0x55565a);
}
