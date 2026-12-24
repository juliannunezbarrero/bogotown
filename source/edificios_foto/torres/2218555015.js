export const medidas = { ancho: 121.4, fondo: 32.6, alto: 82.5 };
export default function edificio({caja, pano, techo, cuad, ventana, baranda, aviso}){
  const ROSA = 0xc9a08e, OLIVA = 0xa39c80, OLIVA2 = 0x87816a, PANEL = 0xb9b49c, GRIS = 0xb7bbbd, CLARO = 0xc3c6c6;
  const OSC = 0x4a4843, VID = 0x587a94, VID2 = 0x3f5a6c, CON = 0xb5a88e, BL = 0xdcdcd6, MET = 0x34383b, PISO = 0x8d8a82;
  const X0 = 14, X1 = 118, XJ = 65, Z0 = 19.8, Z1 = 32.6;   // placa; XJ: junta
  const YB = 9, H = 2.6, N = 27, YT = YB + N * H, REC = 1.4;   // plataforma de 3 pisos + 27 de vivienda
  const BANDAS = [9, 18];   // pisos donde el marco rosado cruza la franja

  // Nucleo retrasado: contra el van las franjas salientes y los balcones hundidos
  caja(X0 + 0.3, XJ - 1.3, 0, YT, Z0 + REC, Z1 - REC, 'concreto', OLIVA2);
  caja(XJ + 1.3, X1 - 0.4, 0, YT, Z0 + REC, Z1 - REC, 'concreto', OLIVA2);
  caja(XJ - 1.3, XJ + 1.3, 0, YT - 0.6, Z0 + 5, Z1 - 1.8, 'liso', OSC);

  // c: 'frente' | 'fondo'
  const cara = (c, x, tiras) => {
    const s = c === 'frente' ? -1 : 1, P = c === 'frente' ? Z0 : Z1, D = P - s * REC;
    const f = d => P + s * d;
    tiras.forEach(([t, w, col, rem]) => {
      const a = x, b = x + w; x = b;
      const cor = YT + (rem ?? 1.1);
      if (t === 'G') { caja(a, b, 0, YB, Math.min(f(-0.03), D), Math.max(f(-0.03), D), 'concreto', OLIVA2); pano(c, a, b, 0, YT, D + s * 0.04, 'liso', OSC); return; }
      if (t === 'P' || t === 'V' || t === 'O') {
        caja(a, b, 0, cor, Math.min(P, D), Math.max(P, D), t === 'O' ? 'concreto' : 'liso', col);
        if (t === 'O') for (let i = 0; i < N; i++)      // placas claras prefabricadas entre juntas
          pano(c, a + 0.35, b - 0.35, YB + i * H + 0.45, YB + (i + 1) * H - 0.2, f(0.04), 'concreto', PANEL);
        if (t === 'V') for (let i = 0; i < N; i++) {
          const y = YB + i * H, m = (a + b) / 2;
          pano(c, m - 0.75, m + 0.75, y + 0.75, y + 2.3, f(0.04), 'metal', BL);
          pano(c, m - 0.67, m + 0.67, y + 0.83, y + 2.22, f(0.08), 'vidrio', VID);
        }
        return;
      }
      // B: balcones hundidos con aleta blanca; C: reticula de ventanas en marco
      caja(a, b, YT - 0.3, cor, Math.min(P, D), Math.max(P, D), 'liso', col);
      caja(a, b, 0, YB, Math.min(P, D), Math.max(P, D), 'liso', col);
      BANDAS.forEach(k => caja(a, b, YB + k * H - 0.45, YB + k * H + 0.45, Math.min(P, D), Math.max(P, D), 'liso', col));
      const m = (a + b) / 2;
      if (t === 'B') {
        pano(c, a, b, YB, YT - 0.3, D + s * 0.05, 'vidrio', VID);
        caja(m - 0.13, m + 0.13, YB, YT, Math.min(f(0.1), D), Math.max(f(0.1), D), 'liso', BL);
        for (let i = 0; i < N; i++) {
          const y = YB + i * H;
          if (i && !BANDAS.includes(i)) {
            pano(c, a, b, y - 0.15, y + 0.12, f(-0.05), 'concreto', OLIVA);
            techo(a, b, Math.min(D, f(-0.05)), Math.max(D, f(-0.05)), y + 0.12, 'concreto', PISO);
          }
          pano(c, a, b, y + 2.1, y + H - 0.15, D + s * 0.1, 'concreto', OLIVA);
          baranda(c, a, m - 0.13, y + 0.12, f(-0.1), { alto: 1, color: MET, cada: 0.95 });
          baranda(c, m + 0.13, b, y + 0.12, f(-0.1), { alto: 1, color: MET, cada: 0.95 });
        }
      } else {
        const Q = P - s * 0.35;
        pano(c, a, b, YB, YT - 0.3, Q, 'vidrio', VID);
        for (let i = 0; i < N; i++) pano(c, a, b, YB + i * H - 0.1, YB + i * H + 0.75, Q + s * 0.05, 'concreto', OLIVA);
        const n = Math.round(w / 1.6);
        for (let i = 0; i <= n; i++) {
          const u = Math.min(b - 0.2, Math.max(a + 0.2, a + w * i / n)), g = i % 2 ? 0.07 : 0.2;
          pano(c, u - g, u + g, YB, YT - 0.3, Q + s * 0.1, 'liso', i % 2 ? BL : OLIVA);
        }
      }
    });
  };

  // Cara occidental, de norte a sur
  cara('frente', X0, [
    ['P', 6.5, ROSA, 1.6], ['O', 6.5, OLIVA], ['V', 2.8, OLIVA2], ['O', 4.7, OLIVA, 1.5], ['V', 2.8, OLIVA], ['G', 1],
    ['V', 2.8, OLIVA], ['V', 3.2, GRIS, 1.6], ['V', 2.8, ROSA, 1.6], ['C', 9.6, ROSA, 1.6], ['P', 1.8, ROSA, 1.6], ['V', 5.2, GRIS]]);
  cara('frente', XJ + 1.3, [
    ['P', 3.8, GRIS, 1.8], ['V', 2.9, GRIS, 1.8], ['V', 2.9, ROSA], ['G', 1], ['V', 3.2, GRIS, 1.6], ['O', 2.8, OLIVA2], ['P', 1.2, ROSA],
    ['C', 12.6, ROSA], ['P', 1.2, ROSA], ['V', 2.8, OLIVA], ['G', 0.8], ['V', 2.8, OLIVA], ['G', 0.8], ['V', 2.8, OLIVA], ['P', 3, ROSA, 1.6],
    ['V', 3, OLIVA], ['O', 4.1, OLIVA]]);
  // Canto olivo del cuerpo sur, visible dentro de la junta
  caja(XJ + 1.22, XJ + 3.4, 0, YT + 1.75, Z0 + 0.1, Z0 + 5.2, 'concreto', OLIVA);
  for (let i = 0; i <= N; i++) pano('izq', Z0 + 0.15, Z0 + 5, YB + i * H - 0.09, YB + i * H + 0.09, XJ + 1.18, 'concreto', OLIVA2);

  // Cara oriental, de norte a sur: modulos con canales oscuros entre ellos
  cara('fondo', X0, [
    ['O', 4, OLIVA], ['V', 3, OLIVA], ['P', 1.1, ROSA], ['C', 9.6, ROSA], ['P', 1.1, ROSA], ['G', 1.1], ['V', 3, OLIVA], ['B', 6, ROSA], ['V', 3, ROSA],
    ['G', 1.1], ['V', 2.9, ROSA], ['C', 11.2, ROSA], ['O', 2.6, OLIVA]]);
  cara('fondo', XJ + 1.3, [
    ['O', 2.4, OLIVA], ['V', 3.1, ROSA], ['G', 1.1], ['V', 3, ROSA, 1.6], ['B', 6, ROSA, 1.6], ['V', 2.9, OLIVA, 1.6], ['G', 1.1],
    ['V', 2.9, OLIVA, 1.6], ['B', 6, ROSA, 1.6], ['V', 3, ROSA, 1.6], ['G', 1.1],
    ['V', 2.9, OLIVA, 1.6], ['B', 6, ROSA, 1.6], ['V', 3.1, ROSA, 1.6], ['G', 1.5], ['O', 5.6, OLIVA, 1.8]]);

  // Testero norte: muro ciego gris claro
  caja(X0 - 0.02, X0 + 0.4, 0, YT + 1.7, Z0 - 0.04, Z1 + 0.04, 'liso', CLARO);
  [4.3, 8.5].forEach(z => pano('izq', Z0 + z - 0.05, Z0 + z + 0.05, 0, YT + 1.7, X0 - 0.06, 'liso', 0xa4a8a9));

  // Testero sur: placas olivas, marco rosado escalonado y dos columnas de ventanas hundidas, columna de ventanas
  const XS = X1 + 0.35;
  caja(X1 - 0.5, XS, 0, YT + 1.8, Z0, Z0 + 3.6, 'concreto', OLIVA);
  caja(X1 - 0.5, XS + 0.1, 0, YT + 1.4, Z0 + 3.6, Z0 + 5, 'liso', ROSA);
  caja(X1 - 0.5, XS + 0.1, 0, YT + 1.4, Z0 + 8, Z0 + 9.4, 'liso', ROSA);
  caja(X1 - 0.5, XS, 0, YT + 1.8, Z0 + 9.4, Z1, 'concreto', OLIVA);
  caja(X1 - 0.5, X1, 0, YT + 1.1, Z0 + 5, Z0 + 8, 'concreto', OLIVA);
  [[0, YB], [YB + 16.1 * H, YB + 16.5 * H], [YB + 18.8 * H, YB + 19.2 * H], [YT - 0.3, YT + 1.4]].forEach(([a, b], i) =>
    caja(X1 - 0.5, XS + 0.1, a, b, Z0 + 5, Z0 + 8, 'liso', ROSA));
  for (let i = 0; i < N; i++) {
    const y = YB + i * H;
    pano('der', Z0 + 0.3, Z0 + 3.3, y + 0.45, y + H - 0.2, XS + 0.04, 'concreto', PANEL);
    if (i !== 16 && i !== 18) {
      pano('der', Z0 + 5.15, Z0 + 6.4, y + 0.5, y + 2.35, X1 + 0.05, 'vidrio', VID);
      pano('der', Z0 + 6.75, Z0 + 7.85, y + 0.85, y + 2.3, X1 + 0.05, 'vidrio', VID);
    }
    pano('der', Z0 + 10.05, Z0 + 11.75, y + 0.55, y + 2.4, XS + 0.04, 'metal', BL);
    pano('der', Z0 + 10.13, Z0 + 11.67, y + 0.63, y + 2.32, XS + 0.08, 'vidrio', VID);
  }

  // Cubierta
  caja(35, 38.4, YT, 82, 23, 28, 'concreto', CON);
  caja(39.2, 42.4, YT, 82.5, 23, 28, 'concreto', CON);
  caja(80, 87, YT, 81.6, 23.5, 29, 'concreto', CON);
  caja(104, 107, YT, 81.2, 24, 28, 'concreto', CON);
  caja(97, 97.15, YT, 85, 26, 26.15, 'metal', 0x8a8c8e);

  // ---------- plataforma baja, con el contorno del lote ----------
  const HP = 8.4;
  const borde = [[1, 31.6], [6.4, 17.2], [13.9, 16.7], [78.2, 5.8], [100.2, 0], [99, 20.5]];
  const tramo = (p, q, u0, u1, y0, y1, o, m, c) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.sqrt(dx * dx + dz * dz), nx = dz / l, nz = -dx / l;
    const g = (u, y) => [p[0] + dx * u / l + nx * o, y, p[1] + dz * u / l + nz * o];
    cuad(g(u0, y0), g(u1, y0), g(u1, y1), g(u0, y1), m, c);
  };
  for (let i = 0; i < borde.length - 1; i++) {
    const p = borde[i], q = borde[i + 1], l = Math.sqrt((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2);
    tramo(p, q, 0, l, 0, HP + 0.9, 0, 'concreto', CON);
    tramo(p, q, 0, l, HP + 0.7, HP + 0.9, 0.05, 'concreto', 0x968b76);
    tramo(p, q, 0, l, 0, 0.6, 0.05, 'concreto', 0x7d766a);
    const n = Math.max(1, Math.round(l / 7));
    for (let k = 1; k < n; k++) tramo(p, q, l * k / n - 0.05, l * k / n + 0.05, 0.6, HP + 0.7, 0.05, 'concreto', 0x9d927c);
  }
  const tapa = (a, b, c, d) => cuad([a[0], HP, a[1]], [b[0], HP, b[1]], [c[0], HP, c[1]], [d[0], HP, d[1]], 'concreto', PISO);
  tapa([13.9, 16.7], [78.2, 5.8], [78.2, 21.2], [13.9, 21.2]);
  tapa([78.2, 5.8], [100.2, 0], [99, 21.2], [78.2, 21.2]);
  tapa([1, 31.6], [6.4, 17.2], [13.9, 16.7], [14.1, 31.6]);
  pano('fondo', 1, X0 + 0.1, 0, HP + 0.9, 31.6, 'concreto', CON);
  // Entrada y rampa de parqueaderos sobre la esquina suroccidental
  const p = borde[3], q = borde[4];
  tramo(p, q, 3, 8.5, 0.05, 3.6, 0.1, 'metal', 0x5b6063);
  for (let i = 1; i < 6; i++) tramo(p, q, 3, 8.5, 0.6 * i, 0.6 * i + 0.05, 0.14, 'metal', 0x44484b);
  tramo(p, q, 11.5, 19, 0.15, 3.6, 0.1, 'vidrio', VID2);
  for (let i = 0; i <= 5; i++) tramo(p, q, 11.5 + 1.5 * i - 0.05, 11.5 + 1.5 * i + 0.05, 0.1, 3.6, 0.15, 'metal', MET);
  tramo(p, q, 11.2, 19.3, 3.6, 4.1, 0.15, 'liso', ROSA);

  // Base de la cara oriental: ventanas altas, porteria y rejas
  for (let i = 0; i < 17; i++) {
    const x = 16.2 + i * 6;
    if (Math.abs(x + 1.6 - XJ) < 3) continue;
    pano('fondo', x, x + 3.2, 5.6, 7.4, Z1 + 0.05, 'vidrio', VID2);
    if (i === 12) {
      ventana('fondo', x - 0.6, x + 3.8, 0.1, 3.2, Z1 + 0.05, { vidrio: VID2, marco: MET, nx: 4 });
      caja(x - 1, x + 4.2, 3.3, 3.55, Z1, Z1 + 0.9, 'concreto', BL);
    } else pano('fondo', x, x + 3.2, 0.3, 3, Z1 + 0.05, 'metal', i % 3 ? 0x7a7d7c : 0x5b6063);
  }
  ventana('der', Z0 + 5.3, Z0 + 7.7, 0.1, 2.8, XS + 0.12, { vidrio: VID2, marco: MET, nx: 2 });
}
