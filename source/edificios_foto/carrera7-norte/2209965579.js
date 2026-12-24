export const medidas = { ancho: 30.5, fondo: 13.3, alto: 4.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MORTERO = 0xa39679, REVOQUE = 0xd8ccb0, MADERA = 0x5b4330, VIDRIO = 0x3d4a50;
  const ADOBE = [0xb8a988, 0xc2b391, 0xad9e7e, 0xbcab86, 0xa99a7c];
  const PIEDRA = [0xb7a27b, 0xc4b08a, 0xa8946f, 0xbd9f6c, 0xaea183, 0x9f8e6d];
  const BASE = [0x94825f, 0xa08c66, 0x877757, 0xa5926e];
  const TEJA = [0x9a6248, 0x87594a, 0xa66b4d, 0x7d6051, 0x93705c];

  // u = along the wall, d = across it
  const P = (eje, u, y, d) => eje === 'x' ? [u, y, d] : [d, y, u];
  const bloque = (eje, u0, u1, y0, y1, d0, d1, mat, col) => {
    if (eje === 'x') caja(u0, u1, y0, y1, d0, d1, mat, col);
    else caja(d0, d1, y0, y1, u0, u1, mat, col);
  };

  // Gabled clay-tile roof, also used for the wall coping
  function tejado(eje, u0, u1, d0, d1, ye, yr, paso, alto, dosLados, colorFin) {
    const m = (d0 + d1) / 2;
    cuad(P(eje, u0, ye, d0), P(eje, u1, ye, d0), P(eje, u1, yr, m), P(eje, u0, yr, m), 'liso', 0x70493a);
    cuad(P(eje, u0, ye, d1), P(eje, u1, ye, d1), P(eje, u1, yr, m), P(eje, u0, yr, m), 'liso', 0x80533f);
    for (const u of [u0 + 0.03, u1 - 0.03]) {
      cuad(P(eje, u, ye, d0), P(eje, u, ye, d1), P(eje, u, yr - 0.01, m + 0.02), P(eje, u, yr - 0.01, m - 0.02), 'liso', colorFin);
    }
    const n = Math.round((u1 - u0) / paso), w = (u1 - u0) / n;
    for (let i = 0; i < n; i++) {
      const a = u0 + i * w + w * 0.12, b = u0 + (i + 1) * w - w * 0.12, c = (a + b) / 2;
      const col = TEJA[(i * 7 + (i % 3) * 2) % 5];
      for (const d of (dosLados ? [d0, d1] : [d0])) {
        cuad(P(eje, a, ye, d), P(eje, c, ye + alto, d), P(eje, c, yr + alto, m), P(eje, a, yr, m), 'liso', col);
        cuad(P(eje, c, ye + alto, d), P(eje, b, ye, d), P(eje, b, yr, m), P(eje, c, yr + alto, m), 'liso', col);
      }
    }
    bloque(eje, u0, u1, yr - 0.05, yr + alto + 0.02, m - 0.08, m + 0.08, 'liso', 0x8a5d49);
  }

  // Masonry courses slightly proud of the wall
  function hiladas(eje, u0, u1, y0, y1, d, largo, filas, junta, paleta, s) {
    const h = (y1 - y0) / filas, n = Math.max(1, Math.round((u1 - u0) / largo)), w = (u1 - u0) / n;
    for (let j = 0; j < filas; j++) {
      const off = j % 2 ? w / 2 : 0;
      for (let i = 0; i <= n; i++) {
        const v = (((i * 5 + j * 3 + s) % 7) - 3) * 0.012;
        const a = Math.max(u0, u0 + i * w - off) + junta;
        const b = Math.min(u1, u0 + (i + 1) * w - off + v) - junta;
        if (b - a < 0.08) continue;
        const sal = 0.02 + ((i * 3 + j * 5) % 4) * 0.007;
        bloque(eje, a, b, y0 + j * h + junta, y0 + (j + 1) * h - junta, d - sal, d + 0.04,
          'concreto', paleta[(i * 7 + j * 11 + i * j + s) % paleta.length]);
      }
    }
  }

  // ---------- Courtyard floor ----------
  caja(16.0, 30.35, 0, 0.12, 0.15, 4.2, 'concreto', 0x8f8674);
  caja(0.1, 20.3, 0, 0.12, 8.95, 13.2, 'concreto', 0x8f8674);

  // ---------- Street wall: stone at far left, adobe on a stone base ----------
  const HM = 2.5;
  caja(0.05, 16.3, 0, HM + 0.05, 8.87, 9.22, 'concreto', MORTERO);
  caja(15.95, 30.4, 0, HM + 0.05, 0.1, 0.45, 'concreto', MORTERO);
  caja(15.95, 16.3, 0, HM + 0.05, 0.1, 9.22, 'concreto', MORTERO);

  hiladas('x', 0.05, 3.6, 0.45, 2.42, 8.87, 0.48, 5, 0.018, PIEDRA, 1);
  hiladas('x', 0.05, 15.9, 0, 0.45, 8.87, 0.52, 1, 0.018, BASE, 2);
  hiladas('x', 3.65, 15.9, 0.65, 2.42, 8.87, 0.66, 8, 0.018, ADOBE, 3);
  hiladas('x', 15.95, 30.4, 0, 0.45, 0.1, 0.52, 1, 0.018, BASE, 4);
  hiladas('x', 15.95, 30.4, 0.65, 2.42, 0.1, 0.66, 8, 0.018, ADOBE, 5);
  hiladas('z', 0.1, 8.85, 0, 0.45, 15.95, 0.55, 1, 0.018, BASE, 6);
  hiladas('z', 0.1, 8.85, 0.65, 2.42, 15.95, 0.8, 7, 0.018, ADOBE, 0);

  tejado('x', 0.03, 16.1, 8.68, 9.41, HM, 2.76, 0.27, 0.08, false, MORTERO);
  tejado('x', 15.92, 30.42, -0.09, 0.64, HM, 2.76, 0.27, 0.08, false, MORTERO);
  tejado('z', 0.2, 9.1, 15.83, 16.42, HM, 2.74, 0.27, 0.07, false, MORTERO);

  // Side closures between the street wall and the house
  caja(0.05, 0.3, 0, HM, 9.0, 10.4, 'concreto', MORTERO);
  caja(30.12, 30.38, 0, HM, 0.3, 1.4, 'concreto', MORTERO);

  // ---------- Weathered sign standing on the wall ----------
  caja(8.5, 8.58, 2.5, 3.0, 9.0, 9.07, 'metal', 0x4a4035);
  caja(10.12, 10.2, 2.5, 3.0, 9.0, 9.07, 'metal', 0x4a4035);
  caja(8.3, 10.4, 2.87, 4.02, 8.97, 9.04, 'liso', 0xb9a052);
  pano('frente', 8.42, 10.28, 2.98, 3.91, 8.96, 'liso', 0x8a6338);
  pano('frente', 8.56, 10.14, 3.1, 3.79, 8.95, 'liso', 0x4e3a30);
  for (let k = 0; k < 5; k++) {
    pano('frente', 8.75, 9.95 - (k % 2) * 0.12, 3.2 + k * 0.11, 3.23 + k * 0.11, 8.94, 'liso', 0x786451);
  }

  // ---------- Wire fence above the right-hand section ----------
  for (const x of [19.7, 23.2, 26.7, 30.2]) caja(x - 0.03, x + 0.03, 2.5, 4.3, 0.25, 0.31, 'metal', 0x4b4845);
  for (let k = 0; k < 6; k++) {
    const y = 3.0 + k * 0.23;
    caja(19.7, 30.2, y, y + 0.012, 0.265, 0.277, 'metal', 0x65625d);
  }
  caja(28.9, 29.4, 3.67, 3.95, 0.25, 0.28, 'liso', 0xc79a3a);

  // ---------- Single-storey house behind the wall ----------
  const YE = 3.6;
  caja(16.35, 30.2, 0, YE + 0.1, 1.2, 4.0, 'liso', REVOQUE);
  caja(16.35, 20.1, 0, YE + 0.1, 1.2, 13.0, 'liso', REVOQUE);
  caja(0.25, 20.1, 0, YE + 0.1, 10.2, 13.0, 'liso', REVOQUE);

  // Stone plinths
  caja(20.0, 30.24, 0, 0.5, 3.9, 4.05, 'concreto', 0x94825f);
  caja(0.2, 20.14, 0, 0.5, 12.9, 13.05, 'concreto', 0x94825f);
  caja(20.0, 20.15, 0, 0.5, 4.0, 13.05, 'concreto', 0x94825f);
  caja(30.1, 30.25, 0, 0.5, 1.2, 4.05, 'concreto', 0x94825f);
  caja(0.2, 0.35, 0, 0.5, 10.2, 13.05, 'concreto', 0x94825f);

  // Clay-tile roofs
  tejado('x', 16.3, 30.38, 0.95, 4.25, YE, 4.42, 0.4, 0.09, true, REVOQUE);
  tejado('x', 0.08, 20.2, 9.95, 13.25, YE, 4.42, 0.4, 0.09, true, REVOQUE);
  tejado('z', 0.95, 13.25, 16.08, 20.35, YE, 4.68, 0.4, 0.09, true, REVOQUE);

  const vent = (cara, a, b, y0, y1, p) => {
    ventana(cara, a, b, y0, y1, p, { vidrio: VIDRIO, marco: MADERA, grosor: 0.08, saliente: 0.07, nx: 2, ny: 2 });
  };

  // Front windows, facing the courtyards and rising above the wall
  for (let i = 0; i < 5; i++) {
    const a = 17.2 + i * 2.65;
    vent('frente', a, a + 1.6, 1.3, 3.4, 1.2);
  }
  for (let i = 0; i < 6; i++) {
    const a = 1.0 + i * 2.5;
    if (i === 3) {
      caja(a, a + 1.4, 0.1, 2.5, 10.12, 10.25, 'liso', MADERA);
      vent('frente', a, a + 1.4, 2.6, 3.4, 10.2);
    } else {
      vent('frente', a, a + 1.5, 1.3, 3.4, 10.2);
    }
  }

  // Left side of the central wing: high windows above the wall coping
  for (let i = 0; i < 3; i++) vent('izq', 2.2 + i * 2.3, 3.6 + i * 2.3, 2.88, 3.42, 16.35);
  vent('izq', 11.0, 12.2, 1.2, 2.8, 0.25);

  // Right side
  vent('der', 2.0, 3.2, 1.2, 2.8, 30.2);
  for (let i = 0; i < 3; i++) vent('der', 5.2 + i * 2.6, 6.6 + i * 2.6, 1.0, 2.8, 20.1);

  // Back
  for (let i = 0; i < 6; i++) vent('fondo', 1.4 + i * 3.1, 2.8 + i * 3.1, 1.1, 2.8, 13.0);
  caja(21.2, 22.3, 0, 2.4, 3.95, 4.09, 'liso', MADERA);
  for (let i = 0; i < 3; i++) vent('fondo', 23.2 + i * 2.3, 24.6 + i * 2.3, 1.1, 2.8, 4.0);
}
