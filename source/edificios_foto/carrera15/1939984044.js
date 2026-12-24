export const medidas = { ancho: 19.1, fondo: 34.4, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe3e3df, BLANCO2 = 0xd6d6d1, MARCO = 0x3b2c25, VID = 0x55616a, CORTINA = 0xa9aca8;
  const NEGRO = 0x1f2023, GRIS = 0x3a3c42, LAD = 0xa88b6b, NARANJA = 0xe8642a, MADERA = 0x8a5f3a;
  const X0 = 0.1, X1 = 19.0, H = 13.2, HP = 13.6;

  // ---------- Massing ----------
  caja(X0, X1, 0, 3.1, 0.5, 12.2, 'concreto', BLANCO);
  caja(X0, X1, 3.1, H, 0, 12.2, 'concreto', BLANCO);
  caja(15.6, 18.9, 0, H, 12.2, 13.2, 'concreto', BLANCO);
  caja(8.6, 15.6, 0, H, 12.2, 18.2, 'concreto', BLANCO);
  caja(0.2, 18.9, 0, H, 18.1, 34.2, 'concreto', BLANCO);

  // ---------- Roof ----------
  techo(X0 + 0.15, X1 - 0.15, 0.2, 12.05, H + 0.02, 'concreto', 0x77756f);
  techo(8.75, 15.45, 12.05, 18.3, H + 0.03, 'concreto', 0x77756f);
  techo(0.35, 18.75, 18.25, 34.05, H + 0.02, 'concreto', 0x77756f);
  const par = (a, b, c, d) => {
    caja(a, b, H, HP, c, d, 'concreto', BLANCO2);
    caja(a, b, HP, HP + 0.06, c, d, 'liso', 0x55534f);
  };
  par(X0, X0 + 0.15, 0.25, 12.2);
  par(X1 - 0.15, X1, 0.25, 12.2);
  par(18.75, 18.9, 12.2, 13.2);
  par(X0, 8.6, 12.05, 12.2);
  par(15.6, 18.75, 13.05, 13.2);
  par(8.6, 8.75, 12.05, 18.25);
  par(15.45, 15.6, 13.05, 18.25);
  par(0.2, 8.6, 18.1, 18.25);
  par(15.6, 18.9, 18.1, 18.25);
  par(0.2, 0.35, 18.25, 34.2);
  par(18.75, 18.9, 18.25, 34.2);
  par(0.35, 18.75, 34.05, 34.2);
  // stair head, set well back from the street
  caja(10.2, 13.6, H, 14.8, 13.2, 17.2, 'concreto', BLANCO2);
  caja(10.1, 13.7, 14.8, 14.9, 13.1, 17.3, 'concreto', 0x7d7a74);
  pano('frente', 11.3, 12.2, H + 0.05, 14.6, 13.18, 'metal', 0x54565a);

  // ---------- Deep front cornice ----------
  caja(X0, X1, 12.55, HP, -0.6, 0.25, 'concreto', 0xdadad5);
  caja(X0, X1, HP, HP + 0.1, -0.65, 0.25, 'liso', 0x4b4a48);

  // ---------- Main facade windows ----------
  const cols = [[1.65, 4.1], [5.3, 8.45], [9.15, 12.95], [14.25, 17.1]];
  const sills = [4.65, 7.5, 10.4];
  for (let f = 0; f < 3; f++) {
    const y0 = sills[f], y1 = y0 + 1.62;
    for (let c = 0; c < 4; c++) {
      const a = cols[c][0], b = cols[c][1], w = b - a;
      const central = c === 1 || c === 2;
      const vid = f === 2 ? (c === 1 ? 0x78807f : CORTINA) : (f === 1 ? VID : 0x3f484e);
      ventana('frente', a, b, y0, y1, 0, { vidrio: vid, marco: MARCO, grosor: 0.09, saliente: 0.07 });
      const cortes = central ? [0.2, 0.78] : [0.3, 0.93];
      for (const t of cortes) {
        const m = a + w * t;
        caja(m - 0.035, m + 0.035, y0 + 0.05, y1 - 0.05, -0.06, 0, 'liso', MARCO);
      }
      // curtain folds on the top floor
      if (f === 2 && c !== 1) {
        const n = Math.floor(w / 0.28);
        for (let i = 1; i < n; i++) {
          const x = a + w * i / n;
          pano('frente', x - 0.025, x + 0.025, y0 + 0.1, y1 - 0.1, -0.035, 'liso', 0x8d908d);
        }
      }
      // sill
      if (!(central && f > 0)) caja(a - 0.06, b + 0.06, y0 - 0.08, y0, -0.12, 0, 'concreto', 0x77736d);
      // security bars on the first upper floor
      if (f === 0) {
        const n = Math.round(w / 0.22);
        for (let i = 1; i < n; i++) {
          const x = a + w * i / n;
          caja(x - 0.012, x + 0.012, y0 + 0.05, y1 - 0.05, -0.095, 0, 'metal', 0xb5b7b5);
        }
        for (const yy of [y0 + 0.3, y1 - 0.3])
          caja(a + 0.05, b - 0.05, yy - 0.012, yy + 0.012, -0.09, 0, 'metal', 0xb5b7b5);
      }
    }
  }
  // open casements on the middle floor
  const hoja = (xa, xb) => {
    const ya = 7.68, yb = 9.05, za = -0.05, zb = -0.62;
    cuad([xa, ya, za], [xb, ya, zb], [xb, yb, zb], [xa, yb, za], 'vidrio', 0x7d8a90);
    caja(xb - 0.03, xb + 0.03, ya - 0.04, yb + 0.04, zb - 0.03, zb + 0.03, 'liso', MARCO);
    cuad([xa, ya - 0.05, za], [xb, ya - 0.05, zb], [xb, ya + 0.03, zb], [xa, ya + 0.03, za], 'liso', MARCO);
    cuad([xa, yb - 0.03, za], [xb, yb - 0.03, zb], [xb, yb + 0.05, zb], [xa, yb + 0.05, za], 'liso', MARCO);
  };
  hoja(9.2, 8.95);
  hoja(12.9, 13.2);

  // letting signs
  const arr = (a, b, y) => {
    caja(a, b, y, y + 0.85, -0.13, 0, 'liso', 0xf0f0ee);
    aviso('frente', a + 0.03, b - 0.03, y + 0.29, y + 0.62, -0.14, 'ARRIENDA', { fondo: 0xf0f0ee, tinta: 0xc8202a });
    pano('frente', a + 0.1, b - 0.1, y + 0.7, y + 0.76, -0.14, 'liso', 0x444444);
    pano('frente', a + 0.1, b - 0.1, y + 0.1, y + 0.21, -0.14, 'liso', 0xc8202a);
  };
  arr(2.6, 3.95, 5.1);
  arr(10.3, 11.75, 5.1);

  // ---------- Two long brick-faced balconies ----------
  for (const yb of [6.3, 9.15]) {
    const yt = yb + 1.3, a = 4.4, b = 14.4, z = -0.85;
    caja(a, b, yb, yt, z, 0, 'ladrillo', LAD);
    caja(a - 0.03, b + 0.03, yt, yt + 0.06, z - 0.04, 0, 'concreto', 0x57483c);
    caja(a - 0.02, b + 0.02, yb - 0.06, yb, z - 0.02, 0, 'concreto', 0x8c8780);
    for (let i = 1; i < 9; i++) {
      const y = yb + i * 1.3 / 9;
      pano('frente', a, b, y - 0.012, y + 0.012, z - 0.01, 'liso', 0x7c6249);
      pano('izq', z, 0, y - 0.012, y + 0.012, a - 0.01, 'liso', 0x7c6249);
      pano('der', z, 0, y - 0.012, y + 0.012, b + 0.01, 'liso', 0x7c6249);
    }
    for (const x of [6.7, 11.7]) {
      caja(x - 0.17, x + 0.17, yb + 0.42, yb + 0.52, z - 0.2, z, 'metal', 0x24211f);
      caja(x - 0.07, x + 0.07, yb + 0.34, yb + 0.42, z - 0.16, z, 'metal', 0x24211f);
    }
  }

  // ---------- Ground floor: left black shopfront ----------
  caja(X0, 4.1, 0, 4.35, -0.15, 0.5, 'liso', NEGRO);
  caja(X0, 4.1, 3.0, 4.4, -0.27, -0.15, 'liso', 0x292a2e);
  for (let i = 1; i < 4; i++) pano('frente', X0, 4.1, 3 + i * 0.34, 3.02 + i * 0.34, -0.28, 'liso', 0x15161a);
  // greyscale portrait mural
  pano('frente', 0.2, 2.9, 0.7, 2.9, -0.16, 'liso', 0x303136);
  const poli = (p, col, z) => cuad([p[0], p[1], z], [p[2], p[3], z], [p[4], p[5], z], [p[6], p[7], z], 'liso', col);
  poli([0.8, 0.75, 2.4, 0.75, 2.1, 1.5, 1.0, 1.4], 0x55575c, -0.17);
  poli([1.05, 1.1, 1.8, 1.0, 2.1, 2.1, 1.1, 2.2], 0x96989b, -0.18);
  poli([0.75, 2.0, 2.3, 1.85, 2.0, 2.65, 1.1, 2.7], 0x1a1b1e, -0.19);
  poli([1.2, 1.75, 1.95, 1.7, 1.95, 1.82, 1.2, 1.87], 0x3a3b3f, -0.19);
  poli([1.35, 1.25, 1.75, 1.22, 1.75, 1.32, 1.35, 1.35], 0x4a4b4f, -0.19);
  poli([2.3, 0.8, 2.85, 0.8, 2.8, 1.9, 2.5, 1.6], 0x6c6e72, -0.17);
  for (const x of [2.95, 3.5]) pano('frente', x, x + 0.03, 0.1, 2.95, -0.16, 'liso', 0x3a3b40);

  // ---------- White bay with slatted timber gate ----------
  caja(4.1, 4.6, 0, 3.1, 0, 0.5, 'concreto', BLANCO2);
  pano('frente', 4.2, 4.5, 0.9, 2.5, -0.01, 'liso', 0xb9b9b5);
  for (let i = 0; i < 5; i++)
    pano('frente', 4.24 + (i % 2) * 0.05, 4.4 + (i % 2) * 0.05, 1.0 + i * 0.29, 1.12 + i * 0.29, -0.02, 'liso', 0x3c3c40);
  pano('frente', 4.6, 9.0, 0, 3.1, 0.48, 'liso', 0x2a1e16);
  caja(4.6, 9.0, 2.95, 3.1, 0.15, 0.5, 'liso', 0x5b3d26);
  for (let i = 0; i < 22; i++) {
    const x = 4.62 + i * 0.2;
    caja(x, x + 0.12, 0, 2.97, 0.2, 0.5, 'liso', i % 3 === 1 ? 0x7b5231 : MADERA);
  }
  pano('frente', 6.6, 7.0, 3.17, 3.32, -0.01, 'liso', 0x77777a);
  caja(8.45, 8.85, 3.2, 3.6, -0.06, 0, 'metal', 0xb8b8b4);

  // ---------- QBANO shopfront ----------
  caja(9.0, X1, 3.05, 4.5, -0.12, 0.5, 'liso', GRIS);
  caja(9.0, 9.6, 0, 3.05, -0.12, 0.5, 'liso', GRIS);
  caja(18.6, X1, 0, 3.05, -0.12, 0.5, 'liso', GRIS);
  caja(9.2, 18.0, 3.3, 4.35, -0.26, -0.12, 'liso', NARANJA);
  const letras = [['Q', 0xf7c81e, 0.78], ['B', 0x3b2a2a, 0.48], ['A', 0xc4215c, 0.48], ['N', 0x5b2d7a, 0.48], ['O', 0x5f9e35, 0.48]];
  let lx = 12.85;
  for (let i = 0; i < letras.length; i++) {
    const w = letras[i][2];
    aviso('frente', lx, lx + w, i ? 3.68 : 3.36, i ? 4.2 : 4.29, -0.27, letras[i][0], { fondo: NARANJA, tinta: letras[i][1] });
    lx += w;
  }
  // recessed glazing
  const pz = 0.48, gl = { vidrio: 0x46525a, marco: 0x2b2c30, grosor: 0.07 };
  caja(9.6, 12.7, 0, 0.95, 0.3, 0.5, 'liso', 0xa78359);
  ventana('frente', 9.6, 12.7, 0.95, 3.0, pz, { ...gl, nx: 3 });
  caja(12.7, 12.95, 0, 3.05, 0.1, 0.5, 'liso', GRIS);
  ventana('frente', 12.95, 14.1, 0.05, 3.0, pz, { ...gl, marco: 0xd8d8d6 });
  caja(14.1, 14.5, 0, 3.05, 0.05, 0.5, 'liso', 0xd9d9d6);
  ventana('frente', 14.5, 16.1, 0.05, 3.0, pz, { ...gl, marco: 0xd8d8d6, nx: 2 });
  ventana('frente', 16.1, 17.6, 0.05, 3.0, pz, { ...gl, nx: 2 });
  for (const x of [14.95, 15.65]) caja(x, x + 0.04, 0.9, 1.5, 0.36, 0.5, 'metal', 0xc5c7c8);
  // lit menu boards above the counter
  for (let i = 0; i < 4; i++)
    pano('frente', 14.62 + i * 0.73, 15.22 + i * 0.73, 2.35, 2.8, 0.4, 'liso', i % 2 ? 0xd7dfe0 : 0xe9e4d2);
  // louvred shutter at the right end
  caja(17.6, 18.6, 0, 3.05, 0.1, 0.5, 'metal', 0x6d7074);
  for (let i = 0; i < 18; i++)
    pano('frente', 17.68, 18.52, 0.15 + i * 0.16, 0.21 + i * 0.16, 0.09, 'liso', 0x3b3d41);
  // black awning
  inclinado(10.3, 15.4, 2.7, -1.45, 3.2, -0.12, 'liso', 0x17181b);
  cuad([10.3, 2.69, -1.45], [15.4, 2.69, -1.45], [15.4, 3.18, -0.12], [10.3, 3.18, -0.12], 'liso', 0x17181b);
  caja(10.3, 15.4, 2.45, 2.72, -1.48, -1.44, 'liso', 0x1c1d20);
  for (const x of [10.3, 15.4])
    cuad([x, 2.45, -1.45], [x, 2.7, -1.45], [x, 3.2, -0.12], [x, 2.95, -0.12], 'liso', 0x1c1d20);

  // ---------- Courtyards, sides and back ----------
  const op = { vidrio: VID, marco: MARCO, grosor: 0.08, nx: 2 };
  for (let f = 0; f < 4; f++) {
    const y0 = f === 0 ? 1.2 : sills[f - 1], y1 = y0 + 1.5;
    // left light well
    ventana('fondo', 1.5, 3.6, y0, y1, 12.2, op);
    ventana('fondo', 5.2, 7.3, y0, y1, 12.2, op);
    ventana('izq', 14.1, 16.2, y0, y1, 8.6, op);
    ventana('frente', 1.5, 3.6, y0, y1, 18.1, op);
    ventana('frente', 5.2, 7.3, y0, y1, 18.1, op);
    // right light well
    ventana('der', 14.5, 16.8, y0, y1, 15.6, op);
    ventana('fondo', 16.4, 18.0, y0, y1, 13.2, op);
    ventana('frente', 16.4, 18.0, y0, y1, 18.1, op);
    // back facade, same four-bay rhythm
    for (const c of cols) {
      ventana('fondo', c[0], c[1], y0, y1, 34.2, { ...op, nx: 3 });
      caja(c[0] - 0.05, c[1] + 0.05, y0 - 0.08, y0, 34.2, 34.3, 'concreto', 0x77736d);
    }
  }
  // floor lines on the blank party walls
  for (const y of [4.45, 7.3, 10.2]) {
    pano('izq', 0.3, 12.2, y, y + 0.04, X0 - 0.01, 'liso', 0xc4c4bf);
    pano('der', 0.3, 12.2, y, y + 0.04, X1 + 0.01, 'liso', 0xc4c4bf);
    pano('izq', 18.1, 34.2, y, y + 0.04, 0.19, 'liso', 0xc4c4bf);
    pano('der', 18.1, 34.2, y, y + 0.04, 18.91, 'liso', 0xc4c4bf);
  }
}
