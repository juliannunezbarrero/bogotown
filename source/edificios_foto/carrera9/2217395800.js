export const medidas = { ancho: 11.0, fondo: 26.7, alto: 33.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x858a87, GRIS2 = 0x7a7f7c, JUNTA = 0x5f6462;
  const LAD = 0xa8674a, AZUL = 0x22387c, MARCO = 0xc4c8c8, CONC = 0x9b9a92;
  const OSC = 0x35332f, BLANCO = 0xd8dcdc;
  const N = 12, B = 0.3, H = 2.55, T = B + N * H; // 30.9
  const fy = i => B + i * H;
  const tonos = [0x59666d, 0xb9c0c0, 0x46525a, 0x7d8a90, 0xcdd1cf, 0x505c63, 0x98a3a6];
  const vid = (i, j) => tonos[(i * 3 + j * 5 + ((i * j) % 4)) % tonos.length];

  // ---------- Main volumes ----------
  caja(1.7, 9.1, 0, T, 0.6, 22, 'ladrillo', LAD);
  caja(1.7, 9.0, 0, T, 22, 25.8, 'ladrillo', LAD);
  // left flank, split by the balcony recesses
  caja(0.3, 1.7, 0, T, 0.6, 9.2, 'ladrillo', LAD);
  caja(0.3, 1.7, 0, T, 12.7, 13.1, 'ladrillo', LAD);
  caja(0.3, 1.7, 0, T, 16.6, 25.8, 'ladrillo', LAD);
  // right flank
  caja(9.1, 10.5, 0, T, 0.6, 9.2, 'ladrillo', LAD);
  caja(9.1, 10.5, 0, T, 12.8, 22, 'ladrillo', LAD);

  // ---------- Grey front: projecting centre, set-back sides ----------
  caja(0.8, 1.5, 0, 31.4, 0.45, 0.7, 'liso', GRIS2);
  caja(1.5, 3.2, 0, 31.4, 0, 0.7, 'liso', GRIS);
  caja(3.2, 6.9, 0, 31.8, 0, 0.7, 'liso', GRIS);
  caja(6.9, 9.0, 0, 32.3, 0, 0.7, 'liso', GRIS);
  caja(9.0, 10.05, 0, 32.3, 0.45, 0.7, 'liso', GRIS2);

  // horizontal joints
  for (let i = 0; i < N; i++) {
    for (const d of [0.05, 0.4, 2.36]) {
      const y = fy(i) + d;
      pano('frente', 1.5, 9.0, y, y + 0.035, -0.01, 'liso', JUNTA);
      if (d !== 0.4) {
        pano('frente', 0.8, 1.5, y, y + 0.035, 0.44, 'liso', JUNTA);
        pano('frente', 9.0, 10.05, y, y + 0.035, 0.44, 'liso', JUNTA);
      }
    }
  }

  // blue vertical strips with the small windows
  const tiras = [[4.8, 5.2], [6.0, 6.4]];
  tiras.forEach(([a, b], j) => {
    pano('frente', a, b, 0.3, fy(10) + 2.25, -0.02, 'liso', AZUL);
    for (let i = 0; i < 11; i++) {
      ventana('frente', a, b, fy(i) + 1.2, fy(i) + 2.1, -0.02,
        { vidrio: vid(i, j + 1), marco: MARCO, grosor: 0.05 });
    }
  });
  // wider windows of the top storey
  ventana('frente', 4.5, 5.2, fy(11) + 0.75, fy(11) + 2.0, 0, { vidrio: 0x59666d, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 6.05, 6.85, fy(11) + 0.75, fy(11) + 2.0, 0, { vidrio: 0xcdd1cf, marco: MARCO, nx: 2, ny: 1 });

  // window columns of the front
  for (let i = 0; i < N; i++) {
    const y = fy(i);
    ventana('frente', 2.45, 3.1, y + 0.5, y + 2.2, 0, { vidrio: vid(i, 0), marco: MARCO, grosor: 0.05, nx: 2, ny: 2 });
    ventana('frente', 8.05, 8.72, y + 0.5, y + 2.2, 0, { vidrio: vid(i, 3), marco: MARCO, grosor: 0.05, nx: 2, ny: 2 });
    ventana('frente', 9.3, 9.98, y + 0.75, y + 2.1, 0.45, { vidrio: vid(i, 2), marco: MARCO, grosor: 0.05, nx: 2, ny: 1 });
  }

  // ---------- Side facades ----------
  const enPanel = i => i === 3 || i === 4 || i === 6 || i === 7 || i === 9 || i === 10;
  function lateral(cara, muro, saliente, L, balcones, interior) {
    const izq = cara === 'izq';
    const s = izq ? -1 : 1;
    const x0 = Math.min(muro, saliente), x1 = Math.max(muro, saliente);
    for (let m = 0; m < 2; m++) {
      const r = (a, b) => m ? [L - b, L - a] : [a, b];
      const [pa, pb] = r(0.95, 5.5);
      for (const i of [3, 6, 9]) {
        caja(x0, x1, fy(i) + 0.3, fy(i + 1) + 2.45, pa, pb, 'liso', AZUL);
      }
      const [ga, gb] = r(1.5, 2.9), [ca, cb] = r(4.1, 4.8), [ha, hb] = r(6.5, 8.2);
      for (let i = 0; i < N; i++) {
        const y = fy(i), p = enPanel(i) ? saliente : muro;
        ventana(cara, ga, gb, y + 0.75, y + 2.15, p, { vidrio: vid(i, m), marco: MARCO, nx: 2, ny: 1 });
        ventana(cara, ca, cb, y + 1.15, y + 2.1, p, { vidrio: vid(i, m + 2), marco: MARCO });
        ventana(cara, ha, hb, y + 0.65, y + 2.15, muro, { vidrio: vid(i, m + 4), marco: MARCO, nx: 2, ny: 1 });
        pano(cara, ha - 0.05, hb + 0.05, y + 2.16, y + 2.32, muro + s * 0.015, 'concreto', CONC);
        if (!enPanel(i)) {
          pano(cara, ga - 0.05, gb + 0.05, y + 2.16, y + 2.32, muro + s * 0.015, 'concreto', CONC);
        }
      }
    }
    // recessed balconies
    const bx0 = Math.min(muro, interior), bx1 = Math.max(muro, interior);
    const borde0 = izq ? muro : muro - 0.12, borde1 = borde0 + 0.12;
    for (const [a, b] of balcones) {
      for (let i = 0; i < N; i++) {
        const y = fy(i);
        const azul = i % 2 === 1;
        caja(bx0, bx1, i ? y - 0.18 : 0, y, a, b, 'concreto', CONC);
        pano(cara, a + 0.4, b - 0.4, y + 0.02, y + 2.2, interior + s * 0.02, 'vidrio', vid(i, 1));
        pano(cara, (a + b) / 2 - 0.04, (a + b) / 2 + 0.04, y + 0.02, y + 2.2, interior + s * 0.035, 'metal', MARCO);
        if (i === 0) {
          caja(borde0, borde1, 0, y + 0.9, a, b, 'ladrillo', LAD);
        } else {
          caja(borde0, borde1, y - 0.3, y + (azul ? 0.6 : 0.12), a, b, azul ? 'liso' : 'concreto', azul ? AZUL : CONC);
          const mid = borde0 + 0.04;
          caja(mid, mid + 0.04, y + 0.76, y + 0.8, a, b, 'metal', MARCO);
          caja(mid, mid + 0.04, y + 0.98, y + 1.03, a, b, 'metal', MARCO);
          if (!azul) caja(mid, mid + 0.04, y + 0.42, y + 0.46, a, b, 'metal', MARCO);
        }
      }
      caja(bx0, bx1, T - 0.2, T, a, b, 'concreto', CONC);
    }
    // concrete plinth
    pano(cara, 0.6, balcones[0][0], 0, 0.4, muro + s * 0.02, 'concreto', CONC);
    pano(cara, balcones[balcones.length - 1][1], L, 0, 0.4, muro + s * 0.02, 'concreto', CONC);
  }
  lateral('izq', 0.3, 0.12, 25.8, [[9.2, 12.7], [13.1, 16.6]], 1.7);
  lateral('der', 10.5, 10.68, 22.0, [[9.2, 12.8]], 9.1);

  // ---------- Back facade (inferred) ----------
  caja(1.5, 8.3, 0, 31.5, 25.6, 25.95, 'liso', GRIS);
  pano('fondo', 4.7, 5.1, 0.3, fy(11) + 2.2, 25.965, 'liso', AZUL);
  for (let i = 0; i < N; i++) {
    const y = fy(i);
    pano('fondo', 1.5, 4.7, y + 0.05, y + 0.085, 25.96, 'liso', JUNTA);
    pano('fondo', 5.1, 8.3, y + 0.05, y + 0.085, 25.96, 'liso', JUNTA);
    ventana('fondo', 2.4, 3.2, y + 0.6, y + 2.15, 25.95, { vidrio: vid(i, 2), marco: MARCO });
    ventana('fondo', 4.7, 5.1, y + 1.2, y + 2.1, 25.965, { vidrio: vid(i, 1), marco: MARCO, grosor: 0.05 });
    ventana('fondo', 6.8, 7.6, y + 0.6, y + 2.15, 25.95, { vidrio: vid(i, 5), marco: MARCO });
  }

  // ---------- Roof ----------
  techo(0.5, 10.3, 0.7, 21.8, T + 0.02, 'concreto', 0x85837c);
  techo(0.5, 8.8, 21.8, 25.6, T + 0.02, 'concreto', 0x85837c);
  // parapets
  caja(0.3, 0.8, T, 31.4, 0.6, 1.0, 'ladrillo', LAD);
  caja(10.05, 10.5, T, 32.3, 0.6, 1.3, 'ladrillo', LAD);
  caja(0.3, 0.5, T, 31.4, 1.0, 25.8, 'ladrillo', LAD);
  caja(10.3, 10.5, T, 31.5, 1.3, 22, 'ladrillo', LAD);
  caja(9.0, 10.3, T, 31.5, 21.8, 22, 'ladrillo', LAD);
  caja(8.8, 9.0, T, 31.5, 21.8, 25.8, 'ladrillo', LAD);
  caja(0.5, 1.5, T, 31.4, 25.6, 25.8, 'ladrillo', LAD);
  caja(8.3, 8.8, T, 31.5, 25.6, 25.8, 'ladrillo', LAD);

  // dark terrace canopy at the left corner
  for (const x of [0.55, 2.7]) for (const z of [0.9, 4.4]) {
    caja(x, x + 0.1, T, 32.6, z, z + 0.1, 'metal', OSC);
  }
  caja(0.32, 3.0, 32.6, 32.78, 0.62, 4.8, 'metal', 0x4a3b35);
  baranda('izq', 1.0, 4.8, 31.4, 0.4, { alto: 0.7, color: OSC, cada: 0.6 });

  // dark ventilator and lift/stair core
  caja(3.7, 4.2, T, 32.7, 1.2, 1.7, 'ladrillo', 0x5a4238);
  caja(3.6, 4.3, 32.7, 32.85, 1.1, 1.8, 'metal', OSC);
  caja(3.6, 7.2, T, 33.2, 10, 15.5, 'ladrillo', LAD);
  caja(3.45, 7.35, 33.2, 33.35, 9.85, 15.65, 'concreto', CONC);

  // white open metal frame at the right corner
  const e = 0.06, yt = 33.55;
  for (const z of [1.0, 3.2, 5.4]) {
    for (const x of [7.6, 8.9, 10.2]) caja(x, x + e, T, yt, z, z + e, 'metal', BLANCO);
    caja(7.6, 10.26, yt, yt + e, z, z + e, 'metal', BLANCO);
  }
  for (const x of [7.6, 8.9, 10.2]) caja(x, x + e, yt, yt + e, 1.0, 5.46, 'metal', BLANCO);
  caja(7.6, 10.26, 32.85, 32.85 + e, 1.0, 1.0 + e, 'metal', BLANCO);
  caja(10.2, 10.26, 32.85, 32.85 + e, 1.0, 5.46, 'metal', BLANCO);
}
