export const medidas = { ancho: 11.7, fondo: 142.0, alto: 5.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedbd2, CREMA = 0xcdc8bc, GRIS = 0xa9a9a4, LADR = 0xa5674c;
  const EAVE = 3.0, FR = 3.6;

  function lerpTab(t, z){
    for (let i = 0; i < t.length - 1; i++){
      if (z <= t[i + 1][0]){
        const k = (z - t[i][0]) / (t[i + 1][0] - t[i][0]);
        return t[i][1] + (t[i + 1][1] - t[i][1]) * k;
      }
    }
    return t[t.length - 1][1];
  }
  // left wall line, set back so that the awnings stay inside the lot
  const L = z => lerpTab([[0, 4.6], [3.6, 4.955], [26.4, 1.5], [53.8, 0.9], [141.7, 1.8]], z);

  // quad on the left wall, "off" metres in front of it
  const izq = (z0, z1, y0, y1, off, mat, col) =>
    cuad([L(z0) - off, y0, z0], [L(z1) - off, y0, z1], [L(z1) - off, y1, z1], [L(z0) - off, y1, z0], mat, col);

  // ---------- oblique main front ----------
  const f = (x0, x1, y0, y1, off, mat, col) => {
    const p = (x, y) => [x + 0.56 * off, y, (x - 4.6) * 0.675 - 0.83 * off];
    cuad(p(x0, y0), p(x1, y0), p(x1, y1), p(x0, y1), mat, col);
  };
  f(4.6, 5.4, 0, FR, 0, 'liso', BLANCO);
  f(7.2, 8.5, 0, FR, 0, 'liso', BLANCO);
  f(5.4, 7.2, 2.5, FR, 0, 'liso', BLANCO);
  // recessed shopfront
  pano('frente', 5.4, 7.2, 0, 2.5, 1.9, 'liso', CREMA);
  cuad([5.4, 0, 0.54], [5.4, 0, 1.9], [5.4, 2.5, 1.9], [5.4, 2.5, 0.54], 'liso', CREMA);
  cuad([7.2, 0, 1.755], [7.2, 0, 1.9], [7.2, 2.5, 1.9], [7.2, 2.5, 1.755], 'liso', CREMA);
  cuad([5.4, 2.5, 0.54], [7.2, 2.5, 1.755], [7.2, 2.5, 1.9], [5.4, 2.5, 1.9], 'liso', GRIS);
  ventana('frente', 5.48, 6.28, 0.8, 2.35, 1.9, {vidrio: 0x3d4a50, marco: 0x6b6f6d, nx: 2, ny: 2});
  ventana('frente', 6.36, 7.12, 0.05, 2.35, 1.9, {vidrio: 0x3d4a50, marco: 0x4c514f, nx: 1, ny: 2});
  // oblique side window
  f(7.45, 8.25, 0.95, 2.25, 0.02, 'metal', 0x6b6f6d);
  f(7.52, 8.18, 1.02, 2.18, 0.04, 'vidrio', 0x3d4a50);
  f(7.83, 7.87, 1.02, 2.18, 0.05, 'metal', 0x6b6f6d);
  // painted base and cornice
  f(4.6, 5.4, 0, 0.45, 0.015, 'liso', 0x8d8a83);
  f(7.2, 8.5, 0, 0.45, 0.015, 'liso', 0x8d8a83);
  f(4.6, 8.5, FR - 0.14, FR, 0.02, 'concreto', 0x9d9a92);
  f(4.75, 5.25, 0.7, 2.0, 0.025, 'liso', 0xb86a8f);
  f(4.88, 5.12, 0.9, 1.75, 0.035, 'liso', 0xd9a24a);
  // front corrugated awning
  for (let i = 0; i < 12; i++){
    const a = 4.75 + i * 0.3, b = a + 0.3;
    const za = (a - 4.6) * 0.675, zb = (b - 4.6) * 0.675;
    cuad([a, 2.95, za], [b, 2.95, zb], [b + 0.2, 2.65, zb - 0.3], [a + 0.2, 2.65, za - 0.3],
      'metal', i % 2 ? 0x8f9791 : 0xa4aca6);
  }
  // sides, back and roof of the front block
  izq(0, 2.7, 0, FR, 0, 'liso', BLANCO);
  izq(2.7, 3.6, 0, EAVE, 0, 'liso', BLANCO);
  pano('der', 2.6325, 2.7, 0, FR, 8.5, 'liso', BLANCO);
  pano('fondo', L(2.7), 8.5, 0, FR, 2.7, 'liso', CREMA);
  cuad([6.6, FR, 1.35], [8.5, FR, 2.6325], [L(2.7), FR, 2.7], [4.6, FR, 0], 'concreto', 0x8f8c85);

  // ---------- long body: right wall and pitched roofs ----------
  // z0, z1, right x at z0, right x at z1, ridge heights, tiled?, wall material, wall colour
  const seg = [
    [2.7, 3.6, 8.5, 8.434, 3.9, 3.9, 0, 'liso', BLANCO],
    [3.6, 26.4, 8.434, 6.755, 3.9, 3.9, 1, 'liso', BLANCO],
    [26.4, 35.3, 6.755, 6.1, 3.9, 3.9, 1, 'ladrillo', LADR],
    [35.3, 53.8, 4.1, 4.1, 3.7, 3.7, 0, 'ladrillo', 0x9a624b],
    [53.8, 61.4, 4.1, 4.1, 3.7, 3.7, 0, 'liso', CREMA],
    [61.4, 83.8, 6.0, 4.6, 3.9, 3.9, 1, 'ladrillo', LADR],
    [83.8, 108.5, 4.6, 4.9, 3.9, 3.9, 0, 'liso', CREMA],
    [108.5, 117.2, 4.9, 11.2, 3.9, 4.7, 1, 'ladrillo', LADR],
    [117.2, 134.1, 11.2, 11.2, 4.7, 4.7, 1, 'ladrillo', 0x9a624b],
    [134.1, 141.7, 11.2, 6.486, 4.7, 4.1, 0, 'liso', CREMA]
  ];
  const teja = [0xa86a4c, 0x9c6047, 0xb07455, 0x94604a];
  const lata = [0x969b97, 0x858b87, 0xa7aaa4, 0x8b7f73];
  seg.forEach((s, si) => {
    const [z0, z1, r0, r1, h0, h1, tiled, mat, col] = s;
    const R = z => r0 + (r1 - r0) * (z - z0) / (z1 - z0);
    const H = z => h0 + (h1 - h0) * (z - z0) / (z1 - z0);
    const der = (a, b, y0, y1, off, m, c) =>
      cuad([R(a) + off, y0, a], [R(b) + off, y0, b], [R(b) + off, y1, b], [R(a) + off, y1, a], m, c);
    der(z0, z1, 0, EAVE, 0, mat, col);
    der(z0, z1, 0, 0.35, 0.02, 'concreto', 0x89857c);
    der(z0, z1, EAVE - 0.12, EAVE, 0.03, 'concreto', 0x7f7a72);
    // roof strips
    const n = Math.max(1, Math.round((z1 - z0) / 2.3));
    for (let i = 0; i < n; i++){
      const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n;
      const ma = (L(a) + R(a)) / 2, mb = (L(b) + R(b)) / 2;
      const pal = tiled ? teja : lata, m = tiled ? 'ladrillo' : 'metal';
      cuad([L(a), EAVE, a], [L(b), EAVE, b], [mb, H(b), b], [ma, H(a), a], m, pal[(i * 3 + si) % 4]);
      cuad([ma, H(a), a], [mb, H(b), b], [R(b), EAVE, b], [R(a), EAVE, a], m, pal[(i + si) % 4]);
    }
    // pilasters and small high windows on the rear side
    const k = Math.floor((z1 - z0) / 4.4);
    for (let i = 0; i < k; i++){
      const c = z0 + (z1 - z0) * (i + 0.5) / k, e = z0 + (z1 - z0) * i / k;
      der(e + 0.05, e + 0.35, 0, EAVE, 0.04, 'concreto', 0xb5b0a5);
      if (si !== 1 && i % 2 === 0){
        der(c - 0.65, c + 0.65, 1.45, 2.4, 0.03, 'metal', 0x5c5f5d);
        der(c - 0.57, c + 0.57, 1.53, 2.32, 0.05, 'vidrio', 0x3a464b);
        der(c - 0.03, c + 0.03, 1.53, 2.32, 0.06, 'metal', 0x5c5f5d);
      }
    }
    // murals near the front corner
    if (si === 1){
      const cols = [0x8b4f98, 0xe3dccb, 0xc85f3c, 0x57534f, 0xd8b04a];
      for (let i = 0; i < 5; i++){
        const a = 4.2 + i * 4.4;
        der(a, a + 3.7, 0.4, 2.5, 0.05, 'liso', cols[i]);
        for (let j = 0; j < 4; j++){
          const p = a + 0.3 + j * 0.75, o = 0.065 + j * 0.004;
          const u = p + 0.35, v = p + 0.9;
          cuad([R(p) + o, 0.6, p], [R(u) + o, 0.6, u], [R(v) + o, 2.25, v], [R(p + 0.5) + o, 2.25, p + 0.5],
            'liso', cols[(i + j + 1) % 5]);
        }
      }
    }
  });

  // gable end walls at the ends and at the steps in plan
  const hastial = (z, r, h, cara, mat, col) => {
    const l = L(z), m = (l + r) / 2;
    pano(cara, l, r, 0, EAVE, z, mat, col);
    cuad([l, EAVE, z], [m, EAVE, z], [r, EAVE, z], [m, h, z], mat, col);
  };
  hastial(2.71, 8.49, 3.9, 'frente', 'liso', CREMA);
  hastial(35.3, 6.1, 3.9, 'fondo', 'ladrillo', LADR);
  hastial(35.31, 4.1, 3.7, 'frente', 'ladrillo', LADR);
  hastial(61.4, 6.0, 3.9, 'frente', 'ladrillo', LADR);
  hastial(61.39, 4.1, 3.7, 'fondo', 'ladrillo', LADR);
  hastial(141.7, 6.486, 4.1, 'fondo', 'liso', CREMA);
  ventana('fondo', 2.5, 3.7, 1.2, 2.3, 141.7, {vidrio: 0x3a464b, marco: 0x5c5f5d, nx: 2});
  pano('fondo', 4.5, 5.5, 0, 2.2, 141.73, 'metal', 0x6b716d);

  // ---------- row of stalls along the left side ----------
  const edges = [];
  const add = (a, b, n) => { for (let i = 0; i < n; i++) edges.push([a + (b - a) * i / n, a + (b - a) * (i + 1) / n]); };
  add(3.6, 26.4, 5);
  add(26.4, 53.8, 6);
  add(53.8, 141.7, 19);

  const shutter = (a, b, col) => {
    izq(a - 0.07, b + 0.07, 0, 2.42, 0.025, 'metal', 0x77786f);
    izq(a, b, 0.03, 2.35, 0.045, 'metal', col);
    for (let j = 1; j < 8; j++) izq(a, b, j * 0.29, j * 0.29 + 0.035, 0.055, 'metal', 0x606961);
  };
  const mural = (a, b, base, cols, seed) => {
    izq(a, b, 0.3, 2.4, 0.03, 'liso', base);
    const n = 6, w = (b - a) / n;
    for (let j = 0; j < n; j++){
      const p = a + j * w + 0.05, t = 0.55 + ((j * 3 + seed) % 4) * 0.17;
      const top = 1.5 + ((j * 5 + seed) % 4) * 0.23, o = 0.045 + (j % 3) * 0.006;
      const q0 = p + w * 0.6, q1 = p + w * 0.8, m = p + w * 0.15;
      cuad([L(p) - o, t, p], [L(q0) - o, t - 0.15, q0], [L(q1) - o, top, q1], [L(m) - o, top + 0.12, m],
        'liso', cols[j % cols.length]);
    }
  };
  const toldos = [
    [0x8d7569, 0xa38f83], [0x7f918b, 0x98a8a1], [0x81938d, 0x9aaaa2],
    [0x8c908d, 0xa5a9a5], [0x8b9b90, 0xa3b0a6], [0x9b9c98, 0xb4b5b0], [0xb9bab6, 0xd0d0cb]
  ];
  const muros = [CREMA, 0xb7b8b4, BLANCO, 0xd4d0c6, BLANCO, 0xc4c2ba, 0xe5e3dd];

  edges.forEach((e, i) => {
    const a = e[0], b = e[1], w = b - a, t = i % 7;
    izq(a, b, 0, EAVE, 0, 'liso', muros[t]);
    izq(a, b, 0, 0.28, 0.015, 'concreto', 0x96938b);
    // dividing pier
    izq(a, a + 0.22, 0, EAVE, 0.06, 'liso', 0xe0ddd5);

    if (t === 0){
      mural(a + 0.4, a + 2.7, 0xb9b3a9, [0xc77a45, 0xd9a08c, 0x4b4a4c, 0xe2d5c2], 1);
      shutter(a + 3.1, b - 0.35, 0x8b908b);
    } else if (t === 1){
      mural(a + 0.35, a + 2.2, 0x9aa4a9, [0x5e87a8, 0xc6cfd2, 0x46647f], 2);
      mural(a + 2.45, b - 0.2, 0x8f989c, [0x7da3ba, 0x3f4d59, 0xb9c4c8], 3);
    } else if (t === 2){
      mural(a + 0.5, a + 3.2, 0xd2cdbf, [0xd5a928, 0x57503c, 0xe0bd4a], 0);
      izq(a + 3.45, b - 0.15, 0, 2.2, 0.035, 'metal', 0x3b3d3c);
    } else if (t === 3){
      izq(a + 0.4, a + 1.6, 0, 2.3, 0.035, 'metal', 0x2f3231);
      mural(a + 1.9, b - 0.2, 0xdad7ce, [0x77736e, 0xb4a9a0, 0x4a4846], 2);
    } else if (t === 4){
      shutter(a + 0.5, a + 1.9, 0x7f8a82);
      shutter(a + 2.4, b - 0.4, 0x74857b);
    } else if (t === 5){
      shutter(a + 0.5, a + 2.6, 0x80887f);
      izq(a + 2.95, b - 0.3, 0.95, 2.2, 0.03, 'metal', 0x6b6f6d);
      izq(a + 3.02, b - 0.37, 1.02, 2.13, 0.045, 'vidrio', 0x3d4a50);
      const c = (a + 2.95 + b - 0.3) / 2;
      izq(c - 0.025, c + 0.025, 1.02, 2.13, 0.055, 'metal', 0x6b6f6d);
    } else {
      izq(a + 0.5, a + 1.5, 0, 2.15, 0.035, 'metal', 0x9b9e9a);
      izq(a + 1.9, b - 0.3, 0.3, 2.35, 0.03, 'liso', 0xf0eee9);
    }

    // corrugated awning, each stall with its own tone and pitch
    const col = toldos[t], n = 10;
    const yb = 2.5 + ((i * 3) % 4) * 0.05, yt = 2.95, d = 0.84;
    for (let j = 0; j < n; j++){
      const p = a + w * j / n, q = a + w * (j + 1) / n;
      const c = (i + j) % 9 === 4 ? 0x8a6a58 : col[j % 2];
      cuad([L(p), yt, p], [L(q), yt, q], [L(q) - d, yb, q], [L(p) - d, yb, p], 'metal', c);
    }
    izq(a, b, yb - 0.07, yb + 0.01, d, 'metal', 0x73736e);
    // side brackets
    const s = a + 0.03;
    cuad([L(s), yt, s], [L(s) - d, yb, s], [L(s) - d, yb - 0.07, s], [L(s), yt - 0.3, s], 'metal', 0x6d6e69);
  });

  // white vent pipe rising above the roof
  caja(6.1, 6.26, 3.0, 5.6, 8.0, 8.16, 'liso', 0xe6e6e2);
}
