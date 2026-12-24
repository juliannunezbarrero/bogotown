export const medidas = { ancho: 38.1, fondo: 25.6, alto: 43 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 38.05, D = 25.6;
  const BR = 0xa1866e, BR2 = 0x977d66, OSC = 0x2f3236, LOSA = 0x4b4d4f, BLANCO = 0xd2cec4;
  const MARCO = 0x3b3a38, BAR = 0x9fb0b4;
  const N = 14, Y1 = 3.4, HF = 2.65, YB = 2.9;
  const H = Y1 + N * HF;      // roof slab level
  const HP = H + 0.95;        // parapet
  const HM = H + 1.35;        // taller balcony frame
  const vid = (i, j) => {
    const k = (i * 7 + j * 5 + ((i * j) % 3)) % 7;
    return k === 0 || k === 3 ? 0xc3c8c6 : (k === 5 ? 0x8b949a : 0x434c55);
  };

  // box with optional mirroring in x and z
  const box = (mx, mz, x0, x1, y0, y1, z0, z1, mat, col) => {
    const a = mx ? W - x1 : x0, b = mx ? W - x0 : x1;
    const c = mz ? D - z1 : z0, d = mz ? D - z0 : z1;
    caja(a, b, y0, y1, c, d, mat, col);
  };
  const P = (mx, mz, x, y, z) => [mx ? W - x : x, y, mz ? D - z : z];

  // ---------- main bodies ----------
  caja(0.1, 15.2, YB, H, 2.8, 22.8, 'ladrillo', BR);
  caja(22.85, 31.3, YB, H, 2.8, 22.8, 'ladrillo', BR);
  caja(31.3, 37.95, YB, H, 2.8, 7.7, 'ladrillo', BR);
  caja(31.3, 37.95, YB, H, 17.9, 22.8, 'ladrillo', BR);
  // dark central core, down to the ground
  caja(15.2, 22.85, 0, H, 3.6, 22.0, 'liso', OSC);

  // ---------- one block facade (mirrored 4 times) ----------
  const fachada = (mx, mz) => {
    const cara = mz ? 'fondo' : 'frente';
    const pl = z => mz ? D - z : z;
    const xs = (a, b) => mx ? [W - b, W - a] : [a, b];
    // window strips either side of the balcony frame
    box(mx, mz, 0.1, 4.4, YB, H, 1.2, 2.8, 'ladrillo', BR);
    box(mx, mz, 12.8, 15.2, YB, H, 1.2, 2.8, 'ladrillo', BR);
    // projecting frame: piers, top and bottom beams
    box(mx, mz, 4.4, 5.0, YB, H, 0.7, 2.8, 'ladrillo', BR);
    box(mx, mz, 9.0, 9.8, YB, H, 0.7, 2.8, 'ladrillo', BR);
    box(mx, mz, 12.0, 12.8, YB, H, 0.7, 2.8, 'ladrillo', BR);
    box(mx, mz, 5.0, 12.0, YB, Y1, 0.72, 2.8, 'ladrillo', BR);
    box(mx, mz, 5.0, 12.0, H - 0.3, H, 0.72, 2.8, 'ladrillo', BR);
    // parapets
    box(mx, mz, 0.1, 4.4, H, HP, 1.2, 1.5, 'ladrillo', BR);
    box(mx, mz, 12.8, 15.2, H, HP, 1.2, 1.5, 'ladrillo', BR);
    box(mx, mz, 4.4, 12.8, H, HM, 0.7, 1.0, 'ladrillo', BR);
    box(mx, mz, 4.4, 4.7, H, HM, 1.0, 2.8, 'ladrillo', BR);
    box(mx, mz, 12.5, 12.8, H, HM, 1.0, 2.8, 'ladrillo', BR);

    // windows
    const cols = [[0.6, 2.1], [2.85, 3.85], [13.25, 14.75]];
    for (let j = 0; j < N; j++) {
      const y = Y1 + j * HF;
      for (let i = 0; i < 3; i++) {
        const [a, b] = xs(cols[i][0], cols[i][1]);
        const c = vid(i + (mx ? 4 : 0), j);
        if (!mz) {
          ventana(cara, a, b, y + 0.65, y + 2.25, 1.2, { vidrio: c, marco: MARCO, grosor: 0.06, saliente: 0.05 });
        } else {
          pano(cara, a, b, y + 0.65, y + 2.25, pl(1.18), 'liso', MARCO);
          pano(cara, a + 0.07, b - 0.07, y + 0.72, y + 2.18, pl(1.15), 'vidrio', c);
        }
      }
      // balcony slab with dark edge
      if (j > 0) box(mx, mz, 5.0, 12.0, y - 0.3, y, 0.95, 2.8, 'liso', LOSA);
      const bal = [[5.0, 9.0, 3], [9.8, 12.0, 1]];
      for (let i = 0; i < 2; i++) {
        const [a, b] = xs(bal[i][0], bal[i][1]);
        const n = bal[i][2];
        pano(cara, a, b, y, y + 2.35, pl(2.76), 'vidrio', (i + j * 3) % 5 === 0 ? 0x747b7e : 0x343b42);
        if (!mz) {
          for (let k = 1; k <= n; k++) {
            const xm = a + (b - a) * k / (n + 1);
            pano(cara, xm - 0.04, xm + 0.04, y, y + 2.35, 2.72, 'metal', 0x26282a);
          }
        }
        // glass balustrade
        pano(cara, a, b, y, y + 0.95, pl(1.02), 'vidrio', BAR);
        if (!mz) caja(a, b, y + 0.95, y + 1.02, 0.99, 1.06, 'metal', 0x5b5f61);
      }
    }

    // oblique wall into the central notch
    cuad(P(mx, mz, 15.2, YB, 1.2), P(mx, mz, 17.8, YB, 3.6), P(mx, mz, 17.8, HP, 3.6), P(mx, mz, 15.2, HP, 1.2), 'ladrillo', BR2);
    for (const y of [H, YB]) {
      cuad(P(mx, mz, 15.2, y, 1.2), P(mx, mz, 16.5, y, 2.4), P(mx, mz, 17.8, y, 3.6), P(mx, mz, 15.2, y, 3.6), 'concreto', 0x8d8a84);
    }
    // soffit over the open ground floor
    cuad(P(mx, mz, 0.1, YB, 1.2), P(mx, mz, 15.2, YB, 1.2), P(mx, mz, 15.2, YB, 7.7), P(mx, mz, 0.1, YB, 7.7), 'concreto', 0xa9a69e);
    cuad(P(mx, mz, 4.4, YB, 0.7), P(mx, mz, 12.8, YB, 0.7), P(mx, mz, 12.8, YB, 1.2), P(mx, mz, 4.4, YB, 1.2), 'concreto', 0xa9a69e);

    // ground floor columns / wall piers
    for (const [a, b] of [[0.1, 0.6], [4.5, 4.9], [9.0, 9.7], [12.2, 12.7], [14.7, 15.2]]) {
      box(mx, mz, a, b, 0, YB, 1.6, 2.8, 'liso', BLANCO);
    }
  };
  fachada(false, false);
  fachada(true, false);
  fachada(false, true);
  fachada(true, true);

  // ---------- central notch: dark strip with small windows ----------
  for (let j = 0; j < N; j++) {
    const y = Y1 + j * HF;
    const c = j % 3 === 0 ? 0xbfc6c6 : 0x59636b;
    pano('frente', 17.85, 20.2, y - 0.2, y, 3.57, 'liso', 0x45484b);
    pano('frente', 18.3, 19.7, y + 0.8, y + 2.1, 3.56, 'vidrio', c);
    pano('fondo', 18.3, 19.7, y + 0.8, y + 2.1, 22.04, 'vidrio', c);
  }
  caja(17.8, 20.25, H, HP - 0.2, 3.6, 3.85, 'liso', OSC);
  caja(17.8, 20.25, H, HP - 0.2, 21.75, 22.0, 'liso', OSC);

  // ---------- left side: six window columns ----------
  const izq = [[5.9, 1.6], [9.1, 1.5], [11.6, 0.8], [13.9, 2.2], [18.1, 1.5], [20.8, 0.8]];
  for (let j = 0; j < N; j++) {
    const y = Y1 + j * HF;
    for (let i = 0; i < izq.length; i++) {
      const [c, w] = izq[i];
      ventana('izq', c - w / 2, c + w / 2, y + 0.65, y + 2.25, 0.1,
        { vidrio: vid(i + 2, j), marco: MARCO, grosor: 0.06, saliente: 0.05 });
    }
  }
  caja(0.1, 0.4, H, HP, 1.5, 24.1, 'ladrillo', BR);

  // ---------- right side: two wings and a deep splayed notch ----------
  const der = [[2.9, 4.4], [5.6, 6.5], [19.1, 20.0], [21.2, 22.7]];
  for (let j = 0; j < N; j++) {
    const y = Y1 + j * HF;
    for (let i = 0; i < der.length; i++) {
      ventana('der', der[i][0], der[i][1], y + 0.65, y + 2.25, 37.95,
        { vidrio: vid(i + 1, j), marco: MARCO, grosor: 0.06, saliente: 0.05 });
    }
    pano('der', 11.9, 13.7, y + 0.7, y + 2.15, 31.34, 'vidrio', vid(5, j));
  }
  caja(37.65, 37.95, H, HP, 1.5, 7.7, 'ladrillo', BR);
  caja(37.65, 37.95, H, HP, 17.9, 24.1, 'ladrillo', BR);
  caja(31.0, 31.3, H, HP, 11.2, 14.4, 'ladrillo', BR);
  for (const m of [false, true]) {
    const z = v => m ? D - v : v;
    cuad([37.95, YB, z(7.7)], [31.3, YB, z(11.2)], [31.3, HP, z(11.2)], [37.95, HP, z(7.7)], 'ladrillo', BR2);
    for (const y of [H, YB]) {
      cuad([31.3, y, z(7.7)], [37.95, y, z(7.7)], [34.625, y, z(9.45)], [31.3, y, z(11.2)], 'concreto', 0x8d8a84);
    }
  }

  // ---------- roof ----------
  techo(0.4, 15.2, 2.8, 22.8, H + 0.03, 'concreto', 0x8d8a84);
  techo(15.2, 22.85, 3.85, 21.75, H + 0.03, 'concreto', 0x85837e);
  techo(22.85, 31.0, 2.8, 22.8, H + 0.03, 'concreto', 0x8d8a84);
  techo(31.3, 37.65, 2.8, 7.7, H + 0.03, 'concreto', 0x8d8a84);
  techo(31.3, 37.65, 17.9, 22.8, H + 0.03, 'concreto', 0x8d8a84);
  // lift and stair head, set well back
  caja(16.2, 21.8, H, 42.9, 9.6, 16.0, 'ladrillo', BR2);
  pano('frente', 18.4, 19.4, H + 0.05, H + 2.1, 9.57, 'metal', 0x55585a);

  // ---------- ground floor: recessed parking level and lobby ----------
  cuad([0.1, YB, 7.7], [15.2, YB, 7.7], [15.2, YB, 17.9], [0.1, YB, 17.9], 'concreto', 0xa9a69e);
  cuad([22.85, YB, 7.7], [31.3, YB, 7.7], [31.3, YB, 17.9], [22.85, YB, 17.9], 'concreto', 0xa9a69e);
  caja(0.4, 15.2, 0, YB, 5.2, 20.4, 'concreto', 0x55534f);
  caja(22.85, 31.0, 0, YB, 5.2, 20.4, 'concreto', 0x55534f);
  caja(31.0, 37.6, 0, YB, 5.2, 7.6, 'concreto', 0x55534f);
  caja(31.0, 37.6, 0, YB, 18.0, 20.4, 'concreto', 0x55534f);
  // side walls reaching the ground
  caja(0.1, 0.4, 0, YB, 2.8, 22.8, 'ladrillo', BR);
  caja(37.65, 37.95, 0, YB, 2.8, 7.7, 'ladrillo', BR);
  caja(37.65, 37.95, 0, YB, 17.9, 22.8, 'ladrillo', BR);
  // white partitions between parking bays
  for (const x of [4.6, 9.2, 28.5, 33.1]) {
    caja(x, x + 0.25, 0, YB, 2.8, 5.2, 'liso', BLANCO);
  }
  pano('frente', 5.2, 8.9, 0, 2.6, 5.16, 'liso', 0x8f8c84);
  pano('frente', 29.1, 32.8, 0, 2.6, 5.16, 'liso', 0x8f8c84);
  // illuminated strip above the parking entrance
  pano('frente', 6.0, 8.2, 2.55, 2.7, 5.12, 'liso', 0xfff3cf);
  // lobby
  caja(12.7, 15.2, 0, YB, 3.2, 5.2, 'liso', BLANCO);
  caja(22.85, 25.3, 0, YB, 3.2, 5.2, 'liso', BLANCO);
  ventana('frente', 13.0, 14.6, 0.05, 2.45, 3.2, { vidrio: 0x5b666c, marco: 0x2c2e30, nx: 2 });
  ventana('frente', 23.4, 25.0, 0.05, 2.45, 3.2, { vidrio: 0x5b666c, marco: 0x2c2e30, nx: 2 });
  ventana('frente', 16.0, 18.4, 0.05, 2.5, 3.6, { vidrio: 0x6a757a, marco: 0xc9c6be, nx: 3 });
  ventana('frente', 19.0, 21.8, 0.05, 2.5, 3.6, { vidrio: 0x6a757a, marco: 0xc9c6be, nx: 3 });
}
