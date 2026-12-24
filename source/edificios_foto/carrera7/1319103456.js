export const medidas = { ancho: 15.3, fondo: 22.3, alto: 15.9 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5f48, BR2 = 0x87503d, ROSA = 0x7d3f48, ROSA2 = 0x6a333c;
  const CON = 0x9b9484, OSC = 0x2b2a2b, PUERTA = 0x42342f, VID = 0x8b979d, VOSC = 0x56646e;
  const MARCO = 0x35302d, SUELO = 0x8d7566, GRAVA = 0x77726a;
  const P = 5.5; // podium top

  // ---------- main volumes ----------
  const T = 13.8, TOP = 14.2;
  caja(3.8, 10.7, 0, T, 2.65, 18.0, 'ladrillo', BR);
  caja(7.6, 10.7, 0, T, 18.0, 22.2, 'ladrillo', BR);
  caja(10.7, 15.25, 0, T, 3.8, 22.2, 'ladrillo', BR);
  caja(1.6, 3.8, 0, 13.2, 5.6, 14.4, 'ladrillo', BR);
  caja(0.2, 1.6, P, 12.5, 7.8, 12.0, 'ladrillo', BR);

  // ---------- podium / garage ----------
  caja(3.0, 10.7, 0, P, 2.0, 4.1, 'liso', ROSA2);
  caja(10.7, 15.25, 0, P, 2.0, 3.85, 'liso', ROSA2);
  caja(0, 3.8, 0, P, 4.0, 12.0, 'liso', ROSA2);
  caja(5.5, 15.25, 3.0, P, 0, 2.0, 'concreto', ROSA);
  caja(14.3, 15.25, 0, 3.0, 0, 2.0, 'concreto', ROSA);
  caja(10.25, 10.7, 0, 3.0, 0.3, 2.0, 'concreto', ROSA);
  caja(4.2, 4.65, 0, 3.0, 0.6, 2.0, 'concreto', ROSA);
  caja(5.5, 15.28, P, P + 0.12, -0.06, 0.22, 'concreto', CON);
  caja(15.0, 15.28, P, P + 0.12, 0.22, 3.8, 'concreto', CON);
  techo(5.5, 15.0, 0.22, 3.8, P + 0.02, 'liso', SUELO);
  // exposed right side: brick over concrete
  pano('der', 0, 3.8, 3.6, P, 15.28, 'ladrillo', BR);
  pano('der', 0, 3.8, 0, 3.6, 15.28, 'concreto', CON);

  // curved left end of the podium, with its bar railing
  const zc = x => 3.6 * Math.pow((5.5 - x) / 5.5, 2);
  const xs = [0, 0.6, 1.2, 1.8, 2.4, 3.0, 3.8, 4.6, 5.5];
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1], za = zc(a), zb = zc(b);
    const w = b <= 3.0 ? 4.0 : 2.0;
    cuad([a, 3, za], [b, 3, zb], [b, P, zb], [a, P, za], 'concreto', ROSA);
    cuad([a, P, za], [b, P, zb], [b, P + 0.12, zb], [a, P + 0.12, za], 'concreto', CON);
    cuad([a, P, za], [b, P, zb], [b, P, w], [a, P, w], 'liso', SUELO);
    cuad([a, 3, za], [b, 3, zb], [b, 3, w], [a, 3, w], 'liso', ROSA2);
    if (b <= 4.6) {
      for (const y of [P + 0.2, P + 1.05]) {
        cuad([a, y, za], [b, y, zb], [b, y + 0.05, zb], [a, y + 0.05, za], 'metal', OSC);
      }
      const n = 5;
      for (let k = 0; k < n; k++) {
        const x0 = a + (b - a) * k / n, x1 = x0 + 0.035;
        const f = x => za + (zb - za) * (x - a) / (b - a);
        cuad([x0, P + 0.1, f(x0)], [x1, P + 0.1, f(x1)], [x1, P + 1.1, f(x1)], [x0, P + 1.1, f(x0)], 'metal', OSC);
      }
    }
  }
  cuad([0, 3, 3.6], [0, 3, 4.0], [0, P, 4.0], [0, P, 3.6], 'concreto', ROSA);
  baranda('izq', 3.6, 7.8, P, 0.06, { alto: 1.1, color: OSC, cada: 0.2 });

  // slatted garage doors
  const porton = (a, b, z) => {
    pano('frente', a, b, 0, 2.7, z - 0.02, 'metal', PUERTA);
    const n = Math.round((b - a) / 0.28);
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.06) * i / n;
      caja(x, x + 0.06, 0, 2.7, z - 0.07, z, 'metal', 0x2e2422);
    }
    caja(a, b, 2.7, 2.8, z - 0.09, z, 'metal', OSC);
    // small no-parking plate
    const m = (a + b) / 2;
    pano('frente', m - 0.18, m + 0.18, 2.3, 2.75, z - 0.11, 'liso', 0xe4dfd5);
    pano('frente', m - 0.11, m + 0.11, 2.45, 2.67, z - 0.12, 'liso', 0xb8432f);
    caja(m - 0.18, m + 0.18, 2.3, 2.75, z - 0.1, z, 'liso', 0xe4dfd5);
  };
  porton(0.3, 2.85, 4.0);
  porton(4.75, 7.35, 2.0);
  porton(7.5, 10.15, 2.0);
  porton(10.85, 14.2, 2.0);

  // framed glass balustrade of the terrace
  const g0 = P + 0.12, g1 = P + 1.3;
  caja(4.6, 15.2, g0 - 0.12, g1, 0.09, 0.13, 'vidrio', VID);
  caja(4.6, 15.24, g1, g1 + 0.08, 0.05, 0.17, 'metal', 0x5a5652);
  caja(4.6, 15.24, g0, g0 + 0.07, 0.05, 0.17, 'metal', MARCO);
  for (let i = 0; i <= 9; i++) {
    const x = 4.6 + 10.56 * i / 9;
    caja(x, x + 0.08, P, g1, 0.05, 0.17, 'metal', MARCO);
  }
  caja(15.14, 15.18, g0 - 0.12, g1, 0.13, 3.8, 'vidrio', VID);
  caja(15.1, 15.24, g1, g1 + 0.08, 0.17, 3.8, 'metal', 0x5a5652);
  for (let i = 1; i <= 3; i++) {
    const z = 0.1 + 3.6 * i / 3;
    caja(15.1, 15.24, P, g1, z - 0.08, z, 'metal', MARCO);
  }

  // ---------- main bay: brick bands and long recessed windows ----------
  const filas = [[5.95, 7.85], [8.7, 10.4], [11.35, 13.4]];
  caja(3.8, 4.15, P, TOP, 2.4, 2.65, 'ladrillo', BR);
  let y = P;
  for (const [a, b] of filas) {
    caja(4.15, 10.78, y, a, 2.4, 2.65, 'ladrillo', BR);
    caja(4.15, 10.8, a - 0.1, a, 2.32, 2.66, 'ladrillo', BR2);
    y = b;
  }
  caja(4.15, 10.78, y, TOP, 2.4, 2.65, 'ladrillo', BR);
  caja(3.8, 10.82, TOP, TOP + 0.08, 2.34, 2.75, 'ladrillo', BR2);
  filas.forEach(([a, b], i) => {
    const v = i === 2 ? VOSC : VID;
    ventana('frente', 4.15, 10.7, a, b, 2.65, { vidrio: v, marco: MARCO, nx: 3, ny: 1, grosor: 0.08 });
    if (i === 2) caja(4.15, 10.7, 12.88, 12.94, 2.56, 2.65, 'metal', MARCO);
    ventana('der', 2.67, 3.48, a, b, 10.7, { vidrio: v, marco: MARCO, grosor: 0.08 });
  });

  // ---------- right bay: one recessed window per floor ----------
  const vd = [[6.15, 7.8], [8.85, 10.35], [11.55, 13.05]];
  caja(10.7, 11.45, P, TOP, 3.5, 3.8, 'ladrillo', BR);
  caja(13.9, 15.25, P, TOP, 3.5, 3.8, 'ladrillo', BR);
  y = P;
  for (const [a, b] of vd) {
    caja(11.45, 13.9, y, a, 3.5, 3.8, 'ladrillo', BR);
    caja(11.4, 13.95, a - 0.08, a, 3.44, 3.8, 'ladrillo', BR2);
    ventana('frente', 11.45, 13.9, a, b, 3.8, { vidrio: VID, marco: MARCO, grosor: 0.09 });
    y = b;
  }
  caja(11.45, 13.9, y, TOP, 3.5, 3.8, 'ladrillo', BR);
  caja(10.7, 15.28, TOP, TOP + 0.08, 3.45, 3.85, 'ladrillo', BR2);

  // ---------- chimney slab at the left corner of the main bay ----------
  caja(3.2, 3.8, P, 15.4, 2.6, 4.7, 'ladrillo', BR);
  caja(3.8, 4.2, T, 15.4, 2.8, 4.7, 'ladrillo', BR);
  for (let i = 0; i < 3; i++) {
    const z = 3.0 + i * 0.5;
    pano('izq', z, z + 0.3, 14.6, 15.1, 3.18, 'liso', 0x231d1b);
    pano('der', z, z + 0.3, 14.6, 15.1, 4.22, 'liso', 0x231d1b);
  }
  caja(3.15, 4.25, 15.4, 15.48, 2.55, 4.75, 'ladrillo', BR2);

  // ---------- stepped left wing: narrow corner windows ----------
  for (const [a, b] of [[6.3, 7.8], [8.9, 10.3], [11.3, 12.6]]) {
    ventana('frente', 1.68, 2.25, a, b, 5.6, { vidrio: VOSC, marco: MARCO });
    ventana('izq', 5.7, 7.2, a, b, 1.6, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 12.5, 13.9, a, b, 1.6, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 15.2, 17.2, a, b, 3.8, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', 4.5, 6.9, a, b, 18.0, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 19.0, 21.0, a, b, 7.6, { vidrio: VID, marco: MARCO, nx: 2 });
    const c = Math.min(b, 12.1);
    ventana('frente', 0.28, 0.8, a, c, 7.8, { vidrio: VOSC, marco: MARCO });
    ventana('izq', 8.0, 9.4, a, c, 0.2, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('izq', 10.2, 11.6, a, c, 0.2, { vidrio: VID, marco: MARCO, nx: 2 });
  }

  // ---------- back facade ----------
  rejilla(7.8, 15.0, 5.7, 13.6, 3, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.2, { vidrio: VID, marco: MARCO, nx: 2 });
  }, { margenX: 0.35, margenY: 0.55 });
  rejilla(7.8, 15.0, 2.8, 5.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.2, { vidrio: VOSC, marco: MARCO, nx: 2 });
  }, { margenX: 0.35, margenY: 0.5 });
  pano('fondo', 10.8, 11.9, 0, 2.2, 22.22, 'metal', PUERTA);

  // ---------- roofs and parapets ----------
  techo(3.8, 10.7, 2.65, 18.0, T + 0.02, 'concreto', GRAVA);
  techo(7.6, 10.7, 18.0, 22.2, T + 0.02, 'concreto', GRAVA);
  techo(10.7, 15.25, 3.8, 22.2, T + 0.02, 'concreto', GRAVA);
  techo(1.6, 3.8, 5.6, 14.4, 13.22, 'concreto', GRAVA);
  techo(0.2, 1.6, 7.8, 12.0, 12.52, 'concreto', GRAVA);
  caja(3.8, 4.0, T, TOP, 4.7, 18.0, 'ladrillo', BR);
  caja(4.0, 7.6, T, TOP, 17.8, 18.0, 'ladrillo', BR);
  caja(7.6, 7.8, T, TOP, 17.8, 22.2, 'ladrillo', BR);
  caja(7.8, 15.25, T, TOP, 22.0, 22.2, 'ladrillo', BR);
  caja(15.05, 15.25, T, TOP, 3.8, 22.0, 'ladrillo', BR);
  caja(10.5, 10.7, T, TOP, 2.65, 3.8, 'ladrillo', BR);
  caja(1.6, 3.8, 13.2, 13.5, 5.6, 5.8, 'ladrillo', BR);
  caja(1.6, 1.8, 13.2, 13.5, 5.8, 14.4, 'ladrillo', BR);
  caja(1.8, 3.8, 13.2, 13.5, 14.2, 14.4, 'ladrillo', BR);
  caja(0.2, 1.6, 12.5, 12.75, 7.8, 8.0, 'ladrillo', BR);
  caja(0.2, 0.4, 12.5, 12.75, 8.0, 12.0, 'ladrillo', BR);
  caja(0.4, 1.6, 12.5, 12.75, 11.8, 12.0, 'ladrillo', BR);

  // stair / tank housing, set back on the roof
  caja(6.6, 9.8, T, 15.8, 11.0, 14.6, 'ladrillo', BR);
  caja(6.5, 9.9, 15.8, 15.9, 10.9, 14.7, 'concreto', CON);
  pano('frente', 7.6, 8.5, T + 0.03, 15.6, 10.98, 'metal', PUERTA);
}
