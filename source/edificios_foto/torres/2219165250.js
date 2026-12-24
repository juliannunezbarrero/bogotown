export const medidas = { ancho: 32.8, fondo: 52.3, alto: 47.6 };
export default function edificio({caja, pano, techo, cuad, ventana, baranda, aviso}){
  const R = 1, SAL = 0.6, HB = 0.7;
  const Y0 = 9, H = 2.7, N = 13, YT = Y0 + N * H, YP = YT + 0.9;   // 3 pisos de plataforma + 13
  const LAD = 0x9c5a42, LAD2 = 0x7d4636, BAL = 0xb5b2aa, VID = 0x55697a, MAR = 0x33363a, AZU = 0x272c40, CON = 0xa39d92, PISO = 0x88857d;
  // Cara por tiras verticales, en orden creciente de x o de z: [tipo, ancho, color, margen]
  // M muro; V columna de ventanas; S ventana pequena; B balcon hundido; J balcon en cajon saliente; C ventana con balconcito
  const cara = (c, a0, a1, P, s, tiras) => {
    const lado = c === 'izq' || c === 'der', D = P - s * R, f = d => P + s * d;
    const bloque = (a, b, y0, y1, p, q, mat, col) => {
      const u = Math.min(p, q), v = Math.max(p, q);
      if (lado) caja(u, v, y0, y1, a, b, mat, col); else caja(a, b, y0, y1, u, v, mat, col);
    };
    const losa = (a, b, y, p, q) => lado
      ? cuad([p, y, a], [q, y, a], [q, y, b], [p, y, b], 'concreto', BAL) : cuad([a, y, p], [a, y, q], [b, y, q], [b, y, p], 'concreto', BAL);
    const k = (a1 - a0) / tiras.reduce((t, q) => t + q[1], 0);
    let x = a0;
    tiras.forEach(([t, w, col, m = 0.4]) => {
      const a = x, b = x + w * k, mat = col === LAD ? 'ladrillo' : 'concreto'; x = b;
      if (t === 'B') {
        bloque(a, b, 0, Y0, P, D, mat, col);
        bloque(a, b, YT - 0.35, YP, P, D, mat, col);
        pano(c, a, b, Y0, YT - 0.35, D + s * 0.05, 'vidrio', VID);
        for (let i = 0; i < N; i++) {
          const y = Y0 + i * H;
          pano(c, a, b, y - 0.25, y + HB, f(-0.02), 'liso', BAL);
          if (i) losa(a, b, y - 0.2, D, f(-0.02));
        }
        return;
      }
      bloque(a, b, 0, YP, P, D, mat, col);
      if (t === 'M') return;
      const alto = t === 'S' ? 1.7 : 1, techo = t === 'J' || t === 'C' ? 0.3 : 0.45;
      pano(c, a + m, b - m, Y0, YT - techo, f(0.04), 'vidrio', VID);
      for (let i = 0; i < N; i++) {
        const y = Y0 + i * H;
        if (t === 'V' || t === 'S') pano(c, a + m, b - m, y - (i ? techo : 0), y + alto, f(0.12), mat, col);
        else bloque(a + (t === 'C' ? m - 0.25 : 0.1), b - (t === 'C' ? m - 0.25 : 0.1), y - 0.3, y + (t === 'C' ? 0.3 : HB), P, f(t === 'C' ? 0.5 : SAL), 'liso', BAL);
      }
    });
  };
  // Torre retirada sobre la plataforma: cuerpo delantero en dos volumenes y ala hacia atras
  caja(6.6, 26.5, 0, YP - 0.4, 10, 26.6, 'ladrillo', LAD);
  caja(6.6, 14.5, 0, YP - 0.4, 26.6, 50.5, 'ladrillo', LAD);
  caja(16.8, 18.6, 0, YP, 9.6, 11, 'ladrillo', LAD2);
  cara('frente', 5.6, 16.8, 9, -1, [['V', 3.6, LAD, 0.05], ['M', 1, LAD], ['V', 4.4, LAD, 0.3], ['M', 2.2, LAD]]);
  cara('frente', 18.6, 27.5, 7, -1, [['M', 0.8, LAD], ['V', 3.6, LAD, 0.1], ['M', 2.4, LAD], ['V', 2.1, LAD, 0.05]]);
  caja(18.6, 27.5, 0, YP, 8, 10, 'ladrillo', LAD);
  for (let i = 0; i < N; i++) pano('frente', 17, 18.4, Y0 + i * H + 1.3, Y0 + i * H + 2.1, 9.55, 'vidrio', VID);
  // Occidente: columnas de ventanas a todo el largo; los miradores van en las esquinas
  cara('izq', 9, 51.5, 5.6, -1, [['V', 2.1, LAD, 0.05], ['M', 3, LAD], ['V', 3, LAD], ['M', 2.6, LAD], ['V', 4, LAD], ['M', 2.2, LAD], ['S', 1.6, LAD], ['M', 2.2, LAD],
    ['V', 4, LAD], ['M', 2.6, LAD], ['V', 3, LAD], ['M', 2.6, LAD], ['V', 4, LAD], ['M', 3, LAD], ['V', 2.6, LAD]]);
  cara('der', 7, 27.6, 27.5, 1, [['V', 2.1, LAD, 0.05], ['M', 3.5, LAD], ['V', 3.4, LAD], ['M', 2.4, LAD], ['V', 3.4, LAD], ['M', 2, LAD], ['V', 3, LAD], ['M', 0.8, LAD]]);
  cara('der', 27.6, 51.5, 15.5, 1, [['M', 2, LAD], ['V', 3.6, LAD], ['M', 3, LAD], ['S', 1.6, LAD], ['M', 3, LAD], ['V', 3.6, LAD], ['M', 3, LAD], ['V', 3, LAD], ['M', 1, LAD]]);
  cara('fondo', 15.5, 27.5, 27.6, 1, [['M', 1.5, LAD], ['V', 3.6, LAD], ['M', 2, LAD], ['V', 3.6, LAD], ['M', 1.3, LAD]]);
  cara('fondo', 5.6, 15.5, 51.5, 1, [['M', 1, LAD], ['V', 3.2, LAD], ['M', 1.4, LAD], ['V', 3.2, LAD], ['M', 1, LAD]]);
  // Miradores salientes de las dos esquinas delanteras
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    caja(5.1, 7.6, y + 0.7, y + 1, 8.5, 11, 'liso', BAL);
    caja(5.2, 7.5, y + 1, y + 2.3, 8.6, 10.9, 'vidrio', VID);
    caja(25.6, 28, y + 0.7, y + 1, 6.5, 9, 'liso', BAL);
    caja(25.7, 27.9, y + 1, y + 2.3, 6.6, 8.9, 'vidrio', VID);
  }
  caja(9, 15, YP - 0.5, 47.6, 16, 22, 'ladrillo', LAD);
  caja(18, 23, YP - 0.5, 46.8, 13, 18, 'ladrillo', LAD2);
  // Plataforma comercial: locales, banda de vidrio hundida y alero azul oscuro
  caja(0, 32.6, 0, 8.4, 2, 20.2, 'ladrillo', LAD);
  caja(0, 32.6, 6.2, 8.8, 0, 2, 'metal', AZU);
  techo(0, 32.6, 2, 20.2, 8.43, 'concreto', PISO);
  pano('frente', 5, 32.2, 4.3, 6.1, 1.95, 'vidrio', VID);
  for (let i = 0; i <= 9; i++) pano('frente', 4.9 + i * 3, 5.1 + i * 3, 4.3, 6.1, 1.9, 'metal', CON);
  pano('frente', 0.3, 4.6, 0, 5.8, 1.95, 'liso', 0x3b2a24);
  [[5.4, 9.8], [15, 20], [20.6, 26], [26.6, 32]].forEach(([a, b]) => ventana('frente', a, b, 0.1, 2.9, 1.95, { vidrio: VID, marco: MAR, nx: 3 }));
  ventana('frente', 11, 13.8, 0.1, 2.9, 1.95, { vidrio: 0x3d4146, marco: 0x4a3a30, nx: 2 });
  aviso('frente', 5.6, 9.6, 3.1, 4, 1.9, 'PANADERIA', { fondo: 0x9a3a2c, tinta: 0xe8dcae });
  aviso('frente', 15.2, 20, 3.1, 4, 1.9, 'DROGUERIA', { fondo: 0xc9c9c6, tinta: 0xa82a2a });
  aviso('frente', 21, 25.8, 3.1, 4, 1.9, 'MERCADO', { fondo: 0xc3c8c0, tinta: 0x2c6b43 });
  pano('fondo', 17, 31, 4.6, 6, 20.25, 'vidrio', VID);
}
