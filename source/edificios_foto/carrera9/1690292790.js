export const medidas = { ancho: 27.9, fondo: 17.1, alto: 15.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e8, W2 = 0xd6d8da, SOF = 0xc4c6c8, DARK = 0x3a3b3c;
  const G = 0x3d464d, MARCO = 0xf0f0ee, ROOF = 0x8f9090, TEJA = 0x37322f;

  // Upper volume and recessed ground floor
  const X0 = 0.7, X1 = 26.6, Z0 = 0, Z1 = 16.7;
  const gx0 = 1.3, gx1 = 25.6, gz0 = 0.7, gz1 = 16.7;
  const H1 = 3.0, HR = 12.2, HP = 12.9;

  caja(gx0 + 0.15, gx1 - 0.15, 0, 0.3, gz0 + 0.15, gz1 - 0.1, 'concreto', DARK);
  caja(gx0, gx1, 0.28, H1, gz0, gz1, 'liso', W);
  caja(X0, X1, H1, HR, Z0, Z1, 'liso', W);
  // Shaded soffit edge of the overhang
  caja(X0 + 0.05, X1 - 0.05, H1 - 0.05, H1, Z0 + 0.05, Z1 - 0.05, 'liso', SOF);

  // Parapet
  const t = 0.2;
  caja(X0, X1, HR, HP, Z0, Z0 + t, 'liso', W);
  caja(X0, X1, HR, HP, Z1 - t, Z1, 'liso', W);
  caja(X0, X0 + t, HR, HP, Z0 + t, Z1 - t, 'liso', W);
  caja(X1 - t, X1, HR, HP, Z0 + t, Z1 - t, 'liso', W);
  techo(X0 + t, X1 - t, Z0 + t, Z1 - t, HR + 0.02, 'concreto', ROOF);

  // Coping and thin moulding under the parapet
  for (const [ya, yb, s] of [[HP - 0.08, HP, 0.05], [HR - 0.03, HR + 0.04, 0.04]]) {
    caja(X0 - s, X1 + s, ya, yb, Z0 - s, Z0, 'liso', W2);
    caja(X0 - s, X1 + s, ya, yb, Z1, Z1 + s, 'liso', W2);
    caja(X0 - s, X0, ya, yb, Z0, Z1, 'liso', W2);
    caja(X1, X1 + s, ya, yb, Z0, Z1, 'liso', W2);
  }

  // Window pair (narrow + wide), with sill and white railing
  const repisa = (cara, a0, a1, y, p) => {
    const d = 0.14, h = 0.07;
    if (cara === 'frente') caja(a0, a1, y - h, y, p - d, p, 'liso', W2);
    else if (cara === 'fondo') caja(a0, a1, y - h, y, p, p + d, 'liso', W2);
    else if (cara === 'izq') caja(p - d, p, y - h, y, a0, a1, 'liso', W2);
    else caja(p, p + d, y - h, y, a0, a1, 'liso', W2);
  };
  const par = (cara, c, y0, y1, p, angostaPrimero, cada) => {
    const a0 = c - 1.65, a1 = c + 1.65;
    const corte = angostaPrimero ? a0 + 1.15 : a1 - 1.15;
    const op = { vidrio: G, marco: MARCO, grosor: 0.07, saliente: 0.05 };
    ventana(cara, a0, corte - 0.1, y0, y1, p, op);
    ventana(cara, corte + 0.1, a1, y0, y1, p, op);
    repisa(cara, a0 - 0.05, a1 + 0.05, y0, p);
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    baranda(cara, a0, a1, y0, p + s * 0.1, { alto: 0.65, color: 0xf4f4f2, cada: cada });
  };

  const pisos = [3.0, 6.1, 9.2];
  const frente = [3.7, 8.6, 13.65, 18.7, 23.6];
  const lados = [3.3, 8.4, 13.5];

  // Main facade
  frente.forEach((c, i) => {
    par('frente', c, 0.75, 2.6, gz0, i < 3, 0.22);
    for (const f of pisos) par('frente', c, f + 0.6, f + 2.55, Z0, i < 3, 0.22);
  });

  // Side facades
  lados.forEach((c, i) => {
    par('izq', c, 0.75, 2.6, gx0, i < 2, 0.35);
    if (i !== 1) par('der', c, 0.95, 2.6, gx1, i < 1, 0.35);
    for (const f of pisos) {
      par('izq', c, f + 0.6, f + 2.55, X0, i < 2, 0.35);
      par('der', c, f + 0.6, f + 2.55, X1, i < 2, 0.35);
    }
  });

  // Back: simpler windows
  frente.forEach((c) => {
    for (const f of [0, 3.0, 6.1, 9.2]) {
      ventana('fondo', c - 1.0, c + 1.0, f + 1.0, f + 2.5, Z1, { vidrio: G, marco: MARCO, nx: 2 });
    }
  });

  // Entrance on the right side, sheltered by the overhang
  caja(gx1 - 0.2, 27.2, 0, 0.15, 6.3, 10.6, 'concreto', 0xa9a7a2);
  caja(gx1 - 0.2, 26.85, 0.15, 0.3, 6.6, 10.3, 'concreto', 0xb4b2ad);
  ventana('der', 7.4, 9.5, 0.3, 2.65, gx1, { vidrio: 0x2f383e, marco: 0xd8dadb, nx: 2 });
  caja(gx1, 26.5, 2.72, 2.85, 7.1, 9.8, 'liso', W2);
  baranda('der', 6.6, 7.3, 0.3, 26.75, { alto: 0.9, color: 0xb9bdc0, cada: 0.35 });
  baranda('der', 9.6, 10.3, 0.3, 26.75, { alto: 0.9, color: 0xb9bdc0, cada: 0.35 });

  // Blue oval plaque beside the entrance
  {
    const x = gx1 + 0.03, cy = 2.05, cz = 6.15, col = 0x35506e;
    caja(gx1, gx1 + 0.02, cy - 0.15, cy + 0.15, cz - 0.3, cz + 0.3, 'liso', col);
    cuad([x, cy - 0.15, cz - 0.45], [x, cy - 0.15, cz + 0.45], [x, cy + 0.15, cz + 0.45], [x, cy + 0.15, cz - 0.45], 'liso', col);
    cuad([x, cy + 0.15, cz - 0.45], [x, cy + 0.15, cz + 0.45], [x, cy + 0.29, cz + 0.22], [x, cy + 0.29, cz - 0.22], 'liso', col);
    cuad([x, cy - 0.15, cz - 0.45], [x, cy - 0.15, cz + 0.45], [x, cy - 0.29, cz + 0.22], [x, cy - 0.29, cz - 0.22], 'liso', col);
  }

  // Low planter with ochre pots
  caja(gx1 - 0.2, 27.25, 0, 0.6, 1.5, 5.4, 'concreto', 0xc9c7c1);
  techo(gx1 + 0.02, 27.1, 1.65, 5.25, 0.62, 'concreto', 0x4a4534);
  for (let i = 0; i < 3; i++) {
    const z = 2.0 + i * 0.6;
    caja(26.6, 26.95, 0.6, 1.08, z, z + 0.35, 'concreto', 0xb39a6a);
  }

  // Downpipes near the left corner
  caja(gx0 + 0.3, gx0 + 0.4, 0.28, H1, gz0 - 0.1, gz0, 'metal', 0xdadcdd);
  caja(gx0 - 0.1, gx0, 0.28, H1, 1.0, 1.1, 'metal', 0xdadcdd);

  // Rooftop room with dark overhanging roof
  const px0 = 9.5, px1 = 18.0, pz0 = 3.2, pz1 = 10.5;
  caja(px0, px1, HR, 14.35, pz0, pz1, 'liso', 0xd9dadb);
  for (let i = 0; i < 4; i++) {
    const a = px0 + 0.35 + i * 2.0;
    ventana('frente', a, a + 1.8, 13.05, 14.15, pz0, { vidrio: 0x343c42, marco: 0x55585a });
  }
  ventana('izq', 4.2, 6.6, 13.05, 14.1, px0, { vidrio: 0x343c42, marco: 0x55585a, nx: 2 });
  ventana('der', 4.2, 6.6, 13.05, 14.1, px1, { vidrio: 0x343c42, marco: 0x55585a, nx: 2 });
  const rx0 = px0 - 0.5, rx1 = px1 + 0.5, rz0 = pz0 - 0.6, rz1 = pz1 + 0.3;
  caja(rx0, rx1, 14.35, 14.5, rz0, rz1, 'liso', TEJA);
  inclinado(rx0, rx1, 14.52, rz0, 15.05, rz1, 'concreto', TEJA);
  for (const x of [rx0, rx1]) {
    cuad([x, 14.49, rz0], [x, 14.49, rz1], [x, 15.05, rz1], [x, 14.52, rz0], 'liso', TEJA);
  }
  cuad([rx0, 14.49, rz1], [rx1, 14.49, rz1], [rx1, 15.05, rz1], [rx0, 15.05, rz1], 'liso', TEJA);

  // Lower white stair/lift housing next to it
  caja(6.7, px0, HR, 13.7, 4.2, 8.2, 'liso', W);
  caja(6.6, px0, 13.7, 13.8, 4.1, 8.3, 'liso', W2);

  // Satellite dish on a post
  caja(4.55, 4.63, HR, 13.3, 1.5, 1.58, 'metal', 0x6d7072);
  cuad([4.25, 13.0, 1.46], [4.9, 13.0, 1.46], [4.9, 13.55, 1.62], [4.25, 13.55, 1.62], 'metal', 0x54585b);

  // Small roof equipment
  caja(21.2, 22.6, HR, 13.1, 8.5, 9.7, 'metal', 0xa8acae);
  caja(21.2, 22.2, HR, 13.0, 11.0, 12.0, 'metal', 0xa8acae);
}
