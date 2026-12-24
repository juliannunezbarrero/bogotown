export const medidas = { ancho: 15.6, fondo: 23.8, alto: 14.72 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0704a, LAD2 = 0x9c5f3f, CON = 0x858478, CON2 = 0x74736a, VERDE = 0x1f4a45;
  const ROSA = 0xb9695c, MARCO = 0x23272a, VID = 0x7f929d, VIDOSC = 0x4d5c64, SOF = 0xc4c0b7;
  const S = 3.1, H = 2.7;

  // box with a visible underside
  const solido = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  const cilindro = (cx, cz, r, y0, y1, n, m, c) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], m, c);
    }
  };
  // strip of facade skin with recessed windows: huecos = [[y0, y1, opts], ...]
  const col = (cara, a0, a1, y0, y1, huecos, m, c) => {
    const banda = (ya, yb) => {
      if (yb - ya < 0.01) return;
      if (cara === 'frente') solido(a0, a1, ya, yb, 0, 0.35, m, c);
      else solido(0, 0.3, ya, yb, a0, a1, m, c);
    };
    let y = y0;
    for (const h of huecos) {
      banda(y, h[0]);
      ventana(cara, a0, a1, h[0], h[1], cara === 'frente' ? 0.35 : 0.3,
        Object.assign({ vidrio: VID, marco: MARCO, nx: 2, ny: 1 }, h[2] || {}));
      y = h[1];
    }
    banda(y, y1);
  };

  // ---------- GROUND FLOOR ----------
  caja(5.3, 15.5, 0, S, 1.2, 23.6, 'ladrillo', LAD2);
  caja(1.2, 5.3, 0, S, 7, 23.6, 'ladrillo', LAD2);
  cuad([0, S, 0], [15.6, S, 0], [15.6, S, 23.7], [0, S, 23.7], 'liso', SOF);
  // glazed corner premises
  ventana('frente', 5.35, 7.75, 0.4, 3.0, 1.2, { vidrio: 0x788489, marco: MARCO, nx: 2 });
  ventana('izq', 1.25, 5.6, 0.4, 3.0, 5.3, { vidrio: 0x788489, marco: MARCO, nx: 3 });
  // small window with concrete surround
  caja(9.15, 10.6, 1.0, 2.8, 1.08, 1.2, 'concreto', CON2);
  ventana('frente', 9.3, 10.4, 1.15, 2.65, 1.08, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
  ventana('frente', 12.5, 14.9, 0.5, 3.0, 1.2, { vidrio: 0x7d8a90, marco: MARCO, nx: 2 });
  // brick plinth and planter
  caja(5.3, 15.5, 0, 0.35, -0.45, 1.2, 'ladrillo', 0x8c4f3b);
  caja(6.2, 15.5, 0, 0.6, -1.4, -1.2, 'ladrillo', LAD);
  caja(6.2, 6.4, 0, 0.6, -1.2, -0.45, 'ladrillo', LAD);
  caja(15.3, 15.5, 0, 0.6, -1.2, -0.45, 'ladrillo', LAD);
  caja(6.4, 15.3, 0, 0.5, -1.2, -0.45, 'liso', 0x4a4a30);
  // columns of the open parking
  cilindro(3.7, 0.9, 0.33, 0, S, 14, 'concreto', 0x8f8b80);
  for (const z of [1.7, 4.6, 8.0, 11.6, 15.2, 18.8, 22.2])
    caja(0.45, 1.05, 0, S, z, z + 0.7, 'concreto', CON2);
  // back wall of the parking and side windows
  ventana('frente', 3.4, 4.5, 1.2, 2.7, 7, { vidrio: 0x56654a, marco: MARCO, nx: 2 });
  for (const z of [9.3, 13, 16.6, 20.2])
    ventana('izq', z, z + 1.6, 1.1, 2.6, 1.2, { vidrio: VIDOSC, marco: MARCO, nx: 2 });

  // ---------- UPPER CORES ----------
  caja(1.3, 12.6, S, 11.2, 0.35, 23.5, 'concreto', CON);
  caja(0.3, 1.3, S, 11.2, 0.35, 1.6, 'ladrillo', LAD);
  caja(0.3, 1.3, S, 11.2, 4.4, 23.5, 'concreto', CON);
  caja(12.6, 15.5, S, 11.2, 1.2, 23.5, 'concreto', CON);
  caja(4.6, 12.6, 11.2, 14.0, 0.35, 17, 'ladrillo', LAD);
  caja(0.3, 4.6, 11.2, 13.9, 5.4, 17, 'ladrillo', LAD);
  caja(12.6, 15.5, 11.2, 13.9, 1.2, 17, 'concreto', CON);
  caja(0.3, 15.5, 11.2, 13.1, 17, 23.5, 'ladrillo', LAD);

  // ---------- MAIN FACADE ----------
  // blind brick corner
  col('frente', 0, 2.55, S, 11.9, [], 'ladrillo', LAD);
  // left windows: brick on the 2nd floor, concrete above
  col('frente', 2.55, 4.6, S, 6.3, [[4.5, 5.85, { vidrio: 0xb4bdc2 }]], 'ladrillo', LAD);
  col('frente', 2.55, 4.6, 6.3, 11.9, [[7.2, 8.45], [9.9, 11.15]], 'concreto', CON);
  // pier
  col('frente', 4.6, 5.15, S, 6.3, [], 'ladrillo', LAD);
  col('frente', 4.6, 5.15, 6.3, 8.6, [], 'concreto', CON);
  col('frente', 4.6, 5.15, 8.6, 14.6, [], 'ladrillo', LAD);
  // large centre and right windows
  const grandes = (v2) => [
    [3.65, 5.75, { vidrio: v2 }],
    [6.35, 8.4, { ny: 1 }],
    [9.0, 11.1, {}],
    [11.7, 13.75, {}]
  ];
  col('frente', 5.15, 7.75, S, 14.6, grandes(0x98a3a6), 'ladrillo', LAD);
  col('frente', 9.65, 11.7, S, 14.6, grandes(0x7d8b92), 'ladrillo', LAD);
  // lower transoms of the large windows
  for (const y of [4.2, 6.9, 9.55, 12.25]) {
    caja(5.2, 7.7, y, y + 0.06, 0.28, 0.35, 'metal', MARCO);
    caja(9.7, 11.65, y, y + 0.06, 0.28, 0.35, 'metal', MARCO);
  }
  // security grilles on the 2nd floor
  for (let i = 1; i < 10; i++) {
    const x = 2.55 + 2.05 * i / 10;
    pano('frente', x - 0.012, x + 0.012, 4.5, 5.85, 0.28, 'metal', 0x3a4043);
  }
  for (let j = 1; j < 5; j++) {
    const y = 4.5 + 1.35 * j / 5;
    pano('frente', 2.55, 4.6, y - 0.012, y + 0.012, 0.28, 'metal', 0x3a4043);
  }
  for (let i = 1; i < 12; i++) {
    const x = 5.15 + 2.6 * i / 12;
    pano('frente', x - 0.012, x + 0.012, 3.65, 5.75, 0.27, 'metal', 0x2d3336);
  }
  for (let j = 1; j < 5; j++) {
    const y = 3.65 + 2.1 * j / 5;
    pano('frente', 5.15, 7.75, y - 0.012, y + 0.012, 0.27, 'metal', 0x2d3336);
  }
  // projecting brick bay, interrupted on the 3rd floor by twin green columns
  col('frente', 7.75, 9.65, S, 6.5, [], 'ladrillo', LAD);
  col('frente', 7.75, 9.65, 8.7, 14.6, [], 'ladrillo', LAD);
  solido(8.0, 9.5, 4.5, 6.5, -0.65, 0, 'ladrillo', LAD);
  solido(8.0, 9.5, 8.7, 14.6, -0.65, 0, 'ladrillo', LAD);
  ventana('frente', 8.2, 9.3, 6.55, 8.6, 0.35, { vidrio: VIDOSC, marco: MARCO });
  cilindro(8.35, -0.25, 0.14, 6.5, 8.7, 10, 'metal', VERDE);
  cilindro(9.12, -0.25, 0.14, 6.5, 8.7, 10, 'metal', VERDE);
  // pier beside the balconies
  col('frente', 11.7, 12.6, S, 6.3, [], 'ladrillo', LAD);
  col('frente', 11.7, 12.6, 6.3, 8.6, [], 'concreto', CON);
  col('frente', 11.7, 12.6, 8.6, 14.6, [], 'ladrillo', LAD);
  caja(12.3, 12.6, S, 14.0, 0.35, 1.2, 'ladrillo', LAD);
  // brick soldier courses
  pano('frente', 0, 12.6, S, 3.15, -0.012, 'liso', 0x7d352c);
  pano('frente', 0, 12.6, 3.15, 3.42, -0.01, 'ladrillo', 0xa8643f);
  pano('frente', 2.55, 5.15, 6.05, 6.3, -0.01, 'ladrillo', 0xa8643f);
  aviso('frente', 0.45, 1.25, 3.65, 4.0, -0.03, 'AV. CARRERA 9 CALLE 127 B', { fondo: 0x2f6355, tinta: 0xe8efe8 });

  // ---------- CONCRETE BALCONY BAY ----------
  caja(15.2, 15.6, S, 14.0, 0, 0.4, 'concreto', CON);
  caja(15.2, 15.5, S, 14.0, 0.4, 1.2, 'concreto', CON);
  for (let f = 0; f < 4; f++) {
    const y = S + f * H;
    solido(12.6, 15.2, y, y + 0.6, 0, 1.2, 'concreto', CON);
    ventana('frente', 12.75, 15.1, y + 0.62, y + 2.6, 1.2, { vidrio: f === 0 ? 0x7f8b90 : VIDOSC, marco: MARCO, nx: 2 });
    // curved green railing
    const n = 8;
    const P = (i) => [12.6 + 2.6 * i / n, 0.08 - 0.36 * Math.sin(Math.PI * i / n)];
    for (let i = 0; i < n; i++) {
      const a = P(i), b = P(i + 1);
      for (const h of [0.72, 0.98, 1.3]) {
        const t = h > 1.2 ? 0.07 : 0.045;
        cuad([a[0], y + h, a[1]], [b[0], y + h, b[1]], [b[0], y + h + t, b[1]], [a[0], y + h + t, a[1]], 'metal', VERDE);
        cuad([a[0], y + h + t, a[1]], [b[0], y + h + t, b[1]], [b[0], y + h + t, b[1] + 0.05], [a[0], y + h + t, a[1] + 0.05], 'metal', VERDE);
      }
      if (i > 0 && i % 2 === 0)
        caja(a[0] - 0.02, a[0] + 0.02, y + 0.68, y + 1.33, a[1] - 0.01, a[1] + 0.04, 'metal', VERDE);
    }
  }
  solido(12.6, 15.2, 13.7, 14.0, 0, 1.2, 'concreto', CON);
  caja(12.6, 15.6, 14.0, 14.07, -0.08, 1.4, 'metal', 0xc9c8c0);

  // ---------- LEFT SIDE FACADE ----------
  const ladoTop = (z) => z < 5.3 ? 11.9 : (z < 16.9 ? 14.2 : 13.4);
  const pisos = (z) => z < 5.3 ? 3 : 4;
  const macizo = (z0, z1) => col('izq', z0, z1, S, ladoTop(z0), [], 'ladrillo', LAD);
  const lado = (z0, z1, dy0, dy1, m, c, op) => {
    const hs = [];
    for (let f = 0; f < pisos(z0); f++) {
      const y = S + f * H;
      const tope = z0 > 16.9 && f === 3 ? Math.min(dy1, 1.85) : dy1;
      hs.push([y + dy0, y + tope, op]);
    }
    col('izq', z0, z1, S, ladoTop(z0), hs, m, c);
  };
  macizo(0.35, 1.6);
  // deep corner balconies
  for (let f = 0; f < 4; f++) {
    const y = S + f * H;
    solido(0, 1.3, y, y + 0.6, 1.6, 4.4, 'concreto', CON);
    if (f < 3) {
      ventana('izq', 1.8, 4.2, y + 0.62, y + 2.6, 1.3, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
      baranda('izq', 1.6, 4.4, y + 0.6, 0.1, { alto: 0.75, color: VERDE, cada: 0.35 });
    }
  }
  // flower boxes on the first balcony
  caja(0.02, 0.3, 3.7, 3.98, 2.0, 2.9, 'liso', 0x8a4030);
  caja(0.02, 0.3, 3.7, 3.98, 3.1, 4.0, 'liso', 0x8a4030);
  macizo(4.4, 5.4);
  lado(5.4, 7.2, 1.0, 2.4, 'concreto', CON, {});
  macizo(7.2, 8.4);
  // green column niche, as on the main facade
  col('izq', 8.4, 10.0, S, 6.5, [], 'ladrillo', LAD);
  col('izq', 8.4, 10.0, 8.7, 14.2, [], 'ladrillo', LAD);
  cilindro(0.15, 8.85, 0.13, 6.5, 8.7, 10, 'metal', VERDE);
  cilindro(0.15, 9.55, 0.13, 6.5, 8.7, 10, 'metal', VERDE);
  lado(10.0, 12.4, 0.55, 2.6, 'ladrillo', LAD, {});
  macizo(12.4, 13.4);
  lado(13.4, 15.4, 1.0, 2.4, 'concreto', CON, {});
  macizo(15.4, 17);
  lado(17, 19.4, 0.6, 2.6, 'concreto', CON, { vidrio: VIDOSC });
  for (let f = 0; f < 4; f++)
    baranda('izq', 17, 19.4, S + f * H + 0.6, 0.1, { alto: 0.75, color: VERDE, cada: 0.35 });
  macizo(19.4, 20.6);
  lado(20.6, 22.4, 1.0, 2.4, 'ladrillo', LAD, {});
  macizo(22.4, 23.5);

  // ---------- RIGHT PARTY WALL ----------
  caja(15.5, 15.6, S, 14.0, 0.4, 17, 'liso', ROSA);
  cuad([15.5, S, 0.4], [15.6, S, 0.4], [15.6, S, 17], [15.5, S, 17], 'liso', ROSA);
  caja(15.46, 15.6, 14.0, 14.07, 1.4, 17, 'metal', 0x55504b);
  pano('der', 17, 23.5, S, 13.1, 15.51, 'ladrillo', LAD);

  // ---------- BACK FACADE ----------
  caja(0, 15.5, S, 13.4, 23.5, 23.7, 'ladrillo', LAD);
  rejilla(0.8, 14.8, S, S + 4 * H, 5, 4, (a0, a1, y0, y1, i, j) => {
    const alto = y0 > 11 ? 1.9 : 2.35;
    ventana('fondo', a0 + 0.45, a1 - 0.45, y0 + 0.8, y0 + alto, 23.7, { vidrio: VID, marco: MARCO, nx: 2 });
  });
  ventana('fondo', 2, 4, 1.1, 2.5, 23.6, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
  ventana('fondo', 9, 11, 1.1, 2.5, 23.6, { vidrio: VIDOSC, marco: MARCO, nx: 2 });

  // ---------- CORNER TERRACE AND GLAZED ATTIC ----------
  techo(0.3, 4.6, 0.35, 5.4, 11.22, 'liso', 0x8a6a58);
  baranda('frente', 0.1, 4.6, 11.9, 0.15, { alto: 0.4, color: VERDE, cada: 0.6 });
  baranda('izq', 0.15, 1.6, 11.9, 0.15, { alto: 0.4, color: VERDE, cada: 0.6 });
  baranda('izq', 1.6, 4.4, 11.8, 0.15, { alto: 0.5, color: VERDE, cada: 0.6 });
  caja(1.85, 4.6, 11.2, 13.4, 1.6, 5.4, 'liso', 0x5b5d59);
  ventana('frente', 1.9, 4.55, 11.3, 13.3, 1.6, { vidrio: VIDOSC, marco: MARCO, nx: 3 });
  ventana('izq', 1.65, 5.35, 11.3, 13.3, 1.85, { vidrio: VIDOSC, marco: MARCO, nx: 4 });
  for (const x of [1.5, 2.95, 4.35]) caja(x, x + 0.25, 11.2, 13.35, 1.2, 1.45, 'concreto', CON);
  for (const z of [3.1, 5.1]) caja(1.5, 1.75, 11.2, 13.35, z, z + 0.25, 'concreto', CON);
  solido(1.4, 4.6, 13.35, 13.8, 1.1, 5.4, 'concreto', CON);
  inclinado(1.4, 4.6, 13.8, 1.1, 14.5, 3.6, 'concreto', CON2);
  techo(1.4, 4.6, 3.6, 5.4, 14.5, 'concreto', CON2);
  cuad([1.4, 13.8, 1.1], [1.4, 13.8, 5.4], [1.4, 14.5, 5.4], [1.4, 14.5, 3.6], 'concreto', CON);
  cuad([1.4, 13.8, 5.4], [4.6, 13.8, 5.4], [4.6, 14.5, 5.4], [1.4, 14.5, 5.4], 'concreto', CON);

  // ---------- ROOF AND PARAPETS ----------
  caja(4.6, 4.8, 14.0, 14.6, 0.35, 6.5, 'ladrillo', LAD);
  caja(12.4, 12.6, 14.0, 14.6, 0.35, 6.5, 'ladrillo', LAD);
  caja(4.8, 12.4, 14.0, 14.6, 6.3, 6.5, 'ladrillo', LAD);
  caja(4.55, 12.65, 14.6, 14.67, -0.04, 0.4, 'metal', 0x3b3835);
  caja(7.95, 9.55, 14.6, 14.67, -0.7, -0.04, 'metal', 0x3b3835);
  caja(4.55, 4.85, 14.6, 14.67, 0.4, 6.5, 'metal', 0x3b3835);
  caja(12.35, 12.65, 14.6, 14.67, 0.4, 6.5, 'metal', 0x3b3835);
  techo(4.8, 12.4, 0.35, 6.3, 14.02, 'liso', 0x77736b);
  techo(4.6, 12.6, 6.5, 17, 14.02, 'liso', 0x77736b);
  techo(0.3, 4.6, 5.4, 17, 13.92, 'liso', 0x77736b);
  techo(12.6, 15.46, 1.4, 17, 13.92, 'liso', 0x77736b);
  techo(0.3, 15.5, 17, 23.5, 13.12, 'liso', 0x77736b);
  // stair and lift head, skylight
  caja(7.2, 10.2, 14.0, 14.72, 9, 12.6, 'concreto', CON);
  caja(5.4, 6.6, 14.0, 14.25, 13, 15, 'vidrio', 0x8fa3ad);
}
