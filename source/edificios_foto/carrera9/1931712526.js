export const medidas = { ancho: 13.3, fondo: 16.8, alto: 11.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xb9b4a2, GRIS = 0x99968a, PIEDRA = 0xaaa28f, MORADO = 0x64586a, MORADO2 = 0x594e5e;
  const JUNTA = 0x3b333f, OSCURO = 0x2a211d, PUERTA = 0x593726, VID = 0x7fa79c, MARCO = 0x8b8578;
  const ALF = 0x8f8c82, METAL = 0x77706a;
  const MAD = [0x7a5236, 0x8a6040, 0x694429, 0x94694a, 0x5d3d29];

  // ---------- main volumes ----------
  caja(0, 5.2, 0, 9.1, 1.6, 13, 'concreto', CREMA);
  caja(5.2, 13.3, 0, 9.1, 1.6, 16.6, 'concreto', CREMA);
  // penthouse, right half
  caja(8.8, 13.3, 9.1, 11.7, 1.5, 13.5, 'concreto', CREMA);
  caja(8.75, 13.3, 11.7, 11.8, 1.42, 13.55, 'concreto', 0xa6a294);
  techo(8.95, 13.1, 1.7, 13.3, 11.82, 'concreto', 0x7d7b74);

  // ---------- left bay: garage, stone wall, niche, pier ----------
  caja(0, 3.2, 2.3, 5.35, 1.0, 1.6, 'liso', PIEDRA);
  for (const y of [2.8, 3.3, 3.95, 4.6]) {
    pano('frente', 2.72, 3.2, y, y + 0.025, 0.99, 'liso', 0x7d7566);
    pano('der', 1.0, 1.6, y, y + 0.025, 3.21, 'liso', 0x7d7566);
  }
  for (const y of [2.8, 3.3]) pano('frente', 0, 2.72, y, y + 0.025, 0.99, 'liso', 0x7d7566);
  ventana('frente', 0.25, 2.65, 3.5, 5.25, 1.0, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  caja(0.3, 2.6, 3.95, 4.01, 0.93, 1.0, 'metal', MARCO);
  caja(1.42, 1.48, 3.5, 3.95, 0.93, 1.0, 'metal', MARCO);
  caja(0.15, 2.75, 3.4, 3.5, 0.86, 1.02, 'concreto', ALF);
  // garage door 1
  caja(0.05, 2.75, 0, 2.3, 1.5, 1.6, 'liso', PUERTA);
  for (let k = 1; k < 4; k++) pano('frente', 0.05, 2.65, k * 0.57, k * 0.57 + 0.04, 1.49, 'liso', OSCURO);
  caja(2.65, 2.8, 0, 2.3, 1.42, 1.6, 'metal', 0x3a2a22);
  // niche and pier
  caja(3.2, 4.2, 0, 5.35, 1.25, 1.6, 'concreto', GRIS);
  caja(4.2, 5.2, 0, 5.2, 0.8, 1.6, 'concreto', 0xa5a192);
  caja(4.2, 5.2, 5.2, 9.35, 0.8, 1.6, 'concreto', CREMA);

  // ---------- timber slat cladding ----------
  function listones(x0, x1, y0, y1, h, zf) {
    const zb = zf + 0.12, paso = 0.125, n = Math.floor((x1 - x0) / paso), w = (x1 - x0) / n;
    caja(x0, x1, y0, y1, zb, 1.6, 'liso', OSCURO);
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + 0.018, b = x0 + (i + 1) * w - 0.018, c = (a + b) / 2;
      const base = y0 - ((i * 5) % 3) * 0.035, tope = y1 + ((i * 7) % 4) * 0.03;
      const tramos = (c > h[0] && c < h[1]) ? [[base, h[2]], [h[3], tope]] : [[base, tope]];
      for (let t = 0; t < tramos.length; t++) {
        let y = tramos[t][0], j = 0;
        const fin = tramos[t][1];
        while (y < fin - 0.05 && j < 12) {
          let e = y + 0.55 + ((i * 7 + j * 5 + t * 3) % 7) * 0.13;
          if (fin - e < 0.35) e = fin;
          const s = ((i * 3 + j * 2 + t) % 3) * 0.035;
          caja(a, b, y, e, zf + s, zb + 0.01, 'liso', MAD[(i * 3 + j * 7 + t * 2) % 5]);
          y = e + 0.08;
          j++;
        }
      }
    }
    // window inside the timber
    ventana('frente', h[0], h[1], h[2] + 0.05, h[3], zb, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
    const m = (h[0] + h[1]) / 2, yt = h[2] + 0.45;
    caja(h[0] + 0.05, h[1] - 0.05, yt, yt + 0.06, zb - 0.07, zb, 'metal', MARCO);
    caja(m - 0.03, m + 0.03, h[2] + 0.05, yt, zb - 0.07, zb, 'metal', MARCO);
    caja(h[0] - 0.05, h[1] + 0.05, h[2] - 0.03, h[2] + 0.05, zf - 0.04, zb + 0.02, 'concreto', ALF);
  }
  // slats on the return faces
  function retorno(xa, xb, y0, y1, z0, z1) {
    const n = Math.max(1, Math.round((z1 - z0) / 0.13)), w = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      let y = y0, j = 0;
      while (y < y1 - 0.05 && j < 10) {
        let e = y + 0.7 + ((i * 5 + j * 3) % 5) * 0.16;
        if (y1 - e < 0.35) e = y1;
        caja(xa, xb, y, e, z0 + i * w + 0.018, z0 + (i + 1) * w - 0.018, 'liso', MAD[(i * 2 + j * 3) % 5]);
        y = e + 0.08;
        j++;
      }
    }
  }
  listones(0, 4.2, 5.3, 9.4, [0.7, 2.95, 6.7, 8.45], 0.25);
  retorno(4.19, 4.25, 5.3, 9.4, 0.37, 0.8);
  listones(10.4, 13.3, 5.2, 9.55, [11.3, 12.65, 6.55, 8.35], 0.15);
  retorno(10.35, 10.41, 5.2, 9.55, 0.27, 0.45);

  // ---------- purple projecting bay ----------
  caja(5.2, 8.8, 2.6, 9.2, 0.16, 1.6, 'liso', MORADO2);
  caja(5.2, 5.62, 2.6, 9.2, 0, 0.16, 'liso', MORADO);
  caja(8.48, 8.8, 2.6, 9.2, 0, 0.16, 'liso', MORADO);
  caja(5.62, 8.48, 2.6, 3.6, 0, 0.16, 'liso', MORADO);
  caja(5.62, 8.48, 8.4, 9.2, 0, 0.16, 'liso', MORADO);
  caja(5.12, 8.88, 9.2, 9.34, -0.1, 1.6, 'concreto', 0x6d6963);
  for (const y of [3.0, 3.6, 4.25, 4.9, 5.55, 6.1, 6.75, 7.4, 7.95, 8.4, 8.7, 8.95]) {
    pano('izq', 0, 0.8, y, y + 0.025, 5.19, 'liso', JUNTA);
    pano('der', 0, 0.9, y, y + 0.025, 8.81, 'liso', JUNTA);
    if (y > 3.5 && y < 8.4) {
      pano('frente', 5.2, 5.62, y, y + 0.025, -0.01, 'liso', JUNTA);
      pano('frente', 8.48, 8.8, y, y + 0.025, -0.01, 'liso', JUNTA);
    } else {
      pano('frente', 5.2, 8.8, y, y + 0.025, -0.01, 'liso', JUNTA);
    }
  }
  for (const v of [[3.7, 5.5], [6.55, 8.36]]) {
    ventana('frente', 5.66, 8.44, v[0], v[1], 0.16, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
    caja(5.7, 8.4, v[0] + 0.42, v[0] + 0.48, 0.09, 0.16, 'metal', MARCO);
    caja(7.02, 7.08, v[0], v[0] + 0.42, 0.09, 0.16, 'metal', MARCO);
    caja(5.56, 8.54, v[0] - 0.1, v[0], -0.08, 0.18, 'concreto', 0x77736c);
  }
  // garage door 2, recessed below the bay
  caja(5.2, 8.25, 0, 2.6, 1.48, 1.6, 'liso', PUERTA);
  for (let k = 1; k < 4; k++) pano('frente', 5.25, 8.1, k * 0.64, k * 0.64 + 0.045, 1.47, 'liso', OSCURO);
  pano('frente', 6.75, 6.78, 0, 1.92, 1.47, 'liso', OSCURO);
  caja(8.1, 8.25, 0, 2.6, 1.4, 1.6, 'metal', 0x3a2a22);
  caja(8.25, 8.8, 0, 2.6, 1.1, 1.6, 'concreto', GRIS);

  // ---------- right part: concrete walls and pier ----------
  caja(8.8, 13.3, 0, 2.9, 0.9, 1.6, 'concreto', GRIS);
  caja(8.8, 13.3, 2.9, 9.1, 0.9, 1.6, 'concreto', CREMA);
  caja(8.95, 10.4, 0, 2.85, 0.4, 0.9, 'concreto', GRIS);
  caja(9.45, 10.4, 2.85, 9.3, 0.45, 0.95, 'concreto', 0xb2ad9b);
  caja(9.4, 10.42, 2.82, 2.89, 0.37, 0.9, 'concreto', 0xc2bdac);
  // first-floor window under the timber
  ventana('frente', 10.85, 13.0, 3.4, 5.1, 0.9, {vidrio: VID, marco: 0x5d5a54, nx: 1, ny: 1});
  caja(10.9, 12.95, 3.8, 3.86, 0.83, 0.9, 'metal', 0x5d5a54);
  caja(11.9, 11.96, 3.4, 3.8, 0.83, 0.9, 'metal', 0x5d5a54);
  caja(10.75, 13.1, 3.3, 3.4, 0.76, 0.92, 'concreto', 0xbdb8a8);
  // ground-floor window
  ventana('frente', 10.5, 13.15, 0.5, 2.4, 0.9, {vidrio: 0x5e746c, marco: 0x4a4842, nx: 4, ny: 1});
  caja(10.55, 13.1, 1.82, 1.88, 0.83, 0.9, 'metal', 0x4a4842);
  // penthouse window above the timber
  ventana('frente', 9.85, 12.9, 9.75, 10.95, 1.5, {vidrio: 0x6f8f8c, marco: MARCO, nx: 3, ny: 1});

  // ---------- low brick planters ----------
  caja(3.9, 5.15, 0, 0.75, -0.9, 0.8, 'ladrillo', 0xa09078);
  caja(3.82, 5.23, 0.75, 0.87, -0.98, 0.8, 'concreto', 0xb3ada0);
  caja(10.45, 13.3, 0, 0.36, -0.2, 0.9, 'ladrillo', 0xa09078);
  caja(10.4, 13.3, 0.36, 0.45, -0.27, 0.9, 'concreto', 0xa9a396);
  techo(10.65, 13.15, 0, 0.8, 0.47, 'liso', 0x4b3d2d);

  // ---------- glazed roof terrace, left half ----------
  techo(0.05, 8.75, 1.7, 12.9, 9.12, 'concreto', 0x8b8274);
  const N = 7, X1 = 8.7, ZT = 1.65, YT = 10.85;
  for (let i = 0; i < N; i++) {
    const a = 0.05 + (X1 - 0.05) * i / N, b = 0.05 + (X1 - 0.05) * (i + 1) / N;
    pano('frente', a, b, 9.1, YT, ZT, 'vidrio', 0xa9bcc0);
  }
  for (let i = 0; i <= N; i++) {
    const x = 0.05 + (X1 - 0.05) * i / N;
    const col = i === 4 ? 0x6a4030 : 0x9a968f, g = i === 4 ? 0.07 : 0.03;
    const xa = Math.max(0, x - g), xb = Math.min(8.8, x + g);
    caja(xa, xb, 9.1, YT, ZT - 0.05, ZT + 0.05, 'metal', col);
    // rafters of the glass roof
    caja(xa, xb, YT - 0.02, YT + 0.08, ZT, 4.6, 'metal', col);
    caja(xa, xb, 9.1, YT, 4.5, 4.6, 'metal', col);
  }
  caja(0, 8.8, YT, YT + 0.1, ZT - 0.1, ZT + 0.06, 'metal', METAL);
  caja(0, 8.8, YT, YT + 0.1, 4.5, 4.62, 'metal', METAL);
  caja(0, 8.8, 9.95, 9.99, ZT - 0.04, ZT + 0.04, 'metal', 0x9a968f);
  techo(0.05, 8.75, ZT, 4.55, YT + 0.05, 'vidrio', 0xa9bcc0);
  pano('izq', ZT, 4.55, 9.1, YT, 0.03, 'vidrio', 0xa9bcc0);

  // rear terrace parapets
  caja(0, 0.15, 9.1, 10, 4.6, 13, 'concreto', CREMA);
  caja(0, 5.2, 9.1, 10, 12.85, 13, 'concreto', CREMA);
  caja(5.2, 5.35, 9.1, 10, 12.85, 16.6, 'concreto', CREMA);
  caja(5.2, 13.3, 9.1, 10, 16.45, 16.6, 'concreto', CREMA);
  caja(13.15, 13.3, 9.1, 10, 13.5, 16.6, 'concreto', CREMA);
  techo(5.35, 13.15, 12.9, 16.45, 9.13, 'concreto', 0x858279);
  // stair head and rooftop tank
  caja(5.8, 8.8, 9.1, 11.3, 8.5, 12, 'concreto', 0xa8a495);
  ventana('izq', 9.4, 10.3, 9.15, 11.1, 5.8, {vidrio: 0x5e746c, marco: METAL});
  caja(10.2, 11.8, 11.75, 11.85, 6, 8, 'metal', 0x8c8c88);

  // ---------- rear facade ----------
  for (let f = 0; f < 3; f++) {
    const y = 0.9 + f * 2.95;
    rejilla(5.6, 12.9, y, y + 1.65, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 16.6, {vidrio: VID, marco: MARCO, nx: 2});
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, 16.58, 16.72, 'concreto', ALF);
    }, {margenX: 0.35, margenY: 0});
    ventana('fondo', 0.9, 2.4, y, y + 1.65, 13, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 3.1, 4.6, y, y + 1.65, 13, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('fondo', 9.6, 12.5, 9.3, 11.2, 13.5, {vidrio: VID, marco: MARCO, nx: 3});

  // floor lines on the blank party walls
  for (const y of [2.95, 5.95, 9.0]) {
    pano('der', 1.7, 16.5, y, y + 0.04, 13.3, 'liso', 0x8f8b7e);
    pano('izq', 1.7, 12.9, y, y + 0.04, 0, 'liso', 0x8f8b7e);
  }
}
