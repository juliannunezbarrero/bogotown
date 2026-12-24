export const medidas = { ancho: 27.7, fondo: 28.8, alto: 17 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4dd, CREMA = 0xd3cbb5, NEGRO = 0x24242a, BRONCE = 0x746a5c;
  const VIDRIO = { b: 0xaaa696, g: 0x626b70, d: 0x30353a, l: 0x8c8e8a };

  // ---------- Main volumes ----------
  const X1 = 22.9, Z1 = 28.55, SOF = 5.3, TOP = 14.92;
  caja(4.4, X1, 0, 5.22, 1.7, Z1, 'liso', CREMA);          // recessed lower two storeys
  caja(2.6, 4.4, 0, 5.22, 6.5, Z1, 'liso', CREMA);
  caja(0.1, X1, 5.22, SOF, 0.1, Z1, 'liso', BLANCO);       // soffit
  caja(0.1, X1, SOF, TOP, 0.1, Z1, 'liso', 0x211a22);      // three office floors
  techo(0.15, X1 - 0.05, 0.15, Z1 - 0.05, TOP + 0.02, 'concreto', 0x85827b);

  // set-back white wing on the right
  caja(X1, 27.65, 0, 14.2, 4.3, 24.8, 'liso', 0xe2e3e1);
  techo(X1 + 0.1, 27.6, 4.35, 24.75, 14.22, 'concreto', 0x96948d);

  // ---------- Curtain wall ----------
  const niveles = [
    [5.3, 6.4, 0], [6.4, 8.1, 1], [8.1, 9.15, 0], [9.15, 10.8, 2],
    [10.8, 11.85, 0], [11.85, 13.5, 3], [13.5, 15.0, 0]
  ];
  function perfil(cara, a0, a1, y0, y1) {
    if (cara === 'frente') caja(a0, a1, y0, y1, 0.0, 0.12, 'metal', BRONCE);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, Z1 - 0.02, Z1 + 0.1, 'metal', BRONCE);
    else if (cara === 'izq') caja(0.0, 0.12, y0, y1, a0, a1, 'metal', BRONCE);
    else caja(X1 - 0.02, X1 + 0.08, y0, y1, a0, a1, 'metal', BRONCE);
  }
  function muro(cara, a0, a1, p, n, codigos) {
    const w = (a1 - a0) / n;
    const fuera = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    for (let k = 0; k < niveles.length; k++) {
      const y0 = niveles[k][0], y1 = niveles[k][1], f = niveles[k][2];
      for (let i = 0; i < n; i++) {
        const b0 = a0 + i * w, b1 = b0 + w;
        if (f === 0) {
          const tono = k === 0 ? (i % 3 ? 0x35191e : 0x2e161b) : (i % 3 ? 0x2a2030 : 0x241b29);
          pano(cara, b0, b1, y0, Math.min(y1, 14.98), p, 'vidrio', tono);
        } else {
          const s = codigos[f - 1], c = s[i % s.length];
          pano(cara, b0, b1, y0, y1, p, 'vidrio', VIDRIO[c]);
          if (c === 'l') {
            for (let q = 1; q < 7; q++) {
              const yy = y1 - q * 0.12;
              pano(cara, b0 + 0.04, b1 - 0.04, yy, yy + 0.035, p + fuera * 0.012, 'metal', 0xb9b8b0);
            }
          }
        }
      }
      perfil(cara, a0, a1, y0 === 5.3 ? 5.3 : y0 - 0.025, y0 + 0.03);
    }
    perfil(cara, a0, a1, 14.94, 15.0);
    for (let i = 0; i <= n; i++) {
      const c = a0 + i * w;
      perfil(cara, Math.max(a0, c - 0.025), Math.min(a1, c + 0.025), 5.3, 15.0);
    }
  }
  const F1 = 'bbbbdddlglgdddbgdddddbgggggg';
  const F2 = 'bgggddbbbbbbbgggbbbbbbbddbbb';
  const F3 = 'ggggblbblbbbblgggbbbbbbbbggg';
  muro('frente', 0.05, 22.95, 0.06, 28, [F1, F2, F3]);
  muro('izq', 0.05, 28.6, 0.06, 35, ['gggdggbgggdgg', 'ggdgggglggd', 'gggggdgggbg']);
  muro('fondo', 0.05, 22.95, Z1 + 0.05, 28, ['ggbbgdgggbg', 'bbgggdgbg', 'gdggbbggg']);
  muro('der', 0.05, 4.3, X1 + 0.05, 5, ['ggbgg', 'gbbgg', 'ggggb']);
  muro('der', 24.8, 28.6, X1 + 0.05, 5, ['ggbgg', 'gbbgg', 'ggggb']);

  // notices stuck to the office windows
  const W = 22.9 / 28;
  const cartel = (i, n, y0, y1, t, fondo, tinta) =>
    aviso('frente', 0.05 + i * W + 0.05, 0.05 + (i + n) * W - 0.05, y0, y1, 0.035, t, { fondo: fondo, tinta: tinta });
  cartel(1, 1, 10.35, 10.6, 'VENDE', 0xe8e8e4, 0x222222);
  cartel(2, 1, 10.2, 10.65, 'SE VENDE', 0xe9e4e0, 0xb62a2a);
  cartel(22, 1, 9.4, 9.9, 'VENDO', 0xeeeeea, 0xa03038);
  cartel(14, 1, 7.4, 7.9, 'SE VENDE', 0xeeeeea, 0x333333);
  cartel(20, 1, 6.95, 7.5, 'ARRIENDO', 0xd8bd2c, 0x2c2a20);
  cartel(26, 1, 7.0, 7.6, 'SE VENDE', 0xeeeeea, 0x9a3338);
  pano('frente', 0.05 + 13 * W + 0.04, 0.05 + 14 * W - 0.04, 5.38, 6.35, 0.035, 'vidrio', 0x526879);

  // ---------- Columns ----------
  const cz = [0.2, 4.9, 9.6, 14.3, 19.0, 23.7, 27.95];
  for (const z of cz) caja(0.2, 0.65, 0, 5.22, z, z + 0.5, 'liso', BLANCO);
  caja(3.1, 3.55, 0, 5.22, 0.2, 0.65, 'liso', BLANCO);
  for (const x of [8.0, 12.8, 17.45, 22.2]) caja(x, x + 0.45, 0, 5.22, 1.2, 1.72, 'liso', BLANCO);
  // brown beams below the soffit of the entrance porch
  for (let i = 0; i < 5; i++) caja(0.65, 4.4, 5.08, 5.22, 1.0 + i * 1.1, 1.12 + i * 1.1, 'metal', 0x65503f);

  // ---------- Balcony, canopy and awning ----------
  caja(3.1, X1, 2.45, 2.75, 0.02, 1.7, 'liso', BLANCO);
  baranda('frente', 3.6, X1, 2.75, 0.1, { alto: 0.9, color: NEGRO, cada: 0.28 });
  aviso('frente', 3.1, 4.25, 2.33, 2.77, 0.0, '119-11', { fondo: 0xf1f0eb, tinta: 0x1c1c1c });
  caja(4.25, X1, 2.46, 2.56, -1.45, 0.04, 'metal', 0x34343a);
  caja(4.25, X1, 2.38, 2.5, -1.48, -1.38, 'metal', NEGRO);
  inclinado(4.3, X1 - 0.05, 2.22, -1.25, 2.45, 0.03, 'liso', 0xcfc6aa);
  pano('frente', 4.3, X1 - 0.05, 2.14, 2.47, -1.25, 'liso', 0xd8d0b8);
  for (const x of [4.3, 10.3, 16.4, 22.6]) caja(x, x + 0.1, 0, 2.46, -1.45, -1.35, 'metal', NEGRO);

  // ---------- Entrance porch, stair and left gallery ----------
  for (let i = 0; i < 14; i++) {
    const z = 1.7 + i * 0.25;
    caja(1.9, 3.2, 0, (i + 1) * 0.193, z, z + 0.25, 'concreto', 0x9a7a63);
  }
  caja(0.65, 4.4, 2.45, 2.75, 5.2, 6.55, 'liso', BLANCO);
  caja(0.65, 2.62, 2.45, 2.75, 6.5, 28.45, 'liso', BLANCO);
  baranda('izq', 5.25, 28.4, 2.75, 0.72, { alto: 0.95, color: NEGRO, cada: 0.4 });
  baranda('frente', 0.7, 1.9, 2.75, 5.25, { alto: 0.95, color: NEGRO, cada: 0.2 });
  baranda('frente', 3.25, 4.4, 0, 1.75, { alto: 2.35, color: NEGRO, cada: 0.14 });
  baranda('frente', 3.25, 4.4, 2.75, 1.65, { alto: 2.2, color: NEGRO, cada: 0.14 });
  ventana('izq', 2.2, 6.2, 0.3, 2.3, 4.4, { vidrio: 0x34393b, marco: NEGRO, nx: 3 });
  ventana('izq', 2.2, 6.2, 3.0, 5.0, 4.4, { vidrio: 0x454c4e, marco: NEGRO, nx: 3 });
  for (let i = 1; i < 6; i++) {
    const a = i === 1 ? 6.8 : cz[i] + 0.35, b = i === 5 ? 28.2 : cz[i + 1] + 0.1;
    ventana('izq', a, b, 0.15, 2.3, 2.6, { vidrio: 0x353b3e, marco: NEGRO, nx: 4 });
    ventana('izq', a, b, 2.85, 4.95, 2.6, { vidrio: 0x4d5658, marco: NEGRO, nx: 4 });
  }

  // ---------- Front shops ----------
  const P = 1.7;
  const bajos = [[4.55, 7.9], [8.55, 12.7], [13.35, 17.35], [18.0, 22.1]];
  bajos.forEach((v, i) => {
    ventana('frente', v[0], v[1], 0.12, 2.3, P, { vidrio: i % 2 ? 0x2c3130 : 0x3b3d3a, marco: 0x2c2926, nx: 5 });
  });
  const locales = [
    [4.55, 7.9, 4, 0x59676a, '& Lentes & Lentes &', 0x26736f, 0xf0efe3],
    [8.5, 10.45, 2, 0x55504f, 'LAI', 0xb9ad9b, 0x4d4037],
    [10.6, 12.75, 3, 0x242a29, 'CUARZOS', 0x171a19, 0xe6e5da],
    [13.3, 15.3, 3, 0x303735, 'árbol de vida', 0x171b18, 0xc6d4b6],
    [15.4, 17.4, 2, 0x4c5b51, '', 0x9eaa83, 0],
    [17.95, 20.0, 3, 0x676c6b, '', 0, 0],
    [20.15, 22.15, 3, 0x596163, '', 0xa79d92, 0]
  ];
  for (const l of locales) {
    const rotulo = l[5] !== 0;
    ventana('frente', l[0], l[1], 2.8, rotulo ? 4.6 : 5.1, P, { vidrio: l[3], marco: l[6] === 0 ? 0x77736b : 0x2b2b2b, nx: l[2] });
    if (rotulo) {
      caja(l[0], l[1], 4.64, 5.18, P - 0.12, P + 0.02, 'liso', l[5]);
      if (l[4]) aviso('frente', l[0] + 0.03, l[1] - 0.03, 4.66, 5.16, P - 0.14, l[4], { fondo: l[5], tinta: l[6] });
    }
  }
  // green garland on the two black signs
  for (let i = 0; i < 7; i++) {
    const h = i % 2 ? 0.08 : 0.15;
    pano('frente', 10.62 + i * 0.3, 10.88 + i * 0.3, 5.17 - h, 5.17, P - 0.16, 'liso', 0x53684a);
    pano('frente', 13.32 + i * 0.28, 13.56 + i * 0.28, 5.17 - h, 5.17, P - 0.16, 'liso', 0x53684a);
  }
  aviso('frente', 18.75, 20.0, 3.65, 4.3, P - 0.09, 'SE ARRIENDA', { fondo: 0xe8e4df, tinta: 0xa93b3b });

  // ---------- Right wing shopfront ----------
  ventana('frente', 23.3, 27.3, 0.12, 2.25, 4.3, { vidrio: 0x343b3d, marco: NEGRO, nx: 4 });
  ventana('frente', 23.3, 27.3, 2.9, 4.95, 4.3, { vidrio: 0x687174, marco: 0x303034, nx: 3 });
  caja(23.1, 27.6, 2.4, 2.65, 4.14, 4.32, 'liso', 0x3d4847);
  aviso('frente', 24.8, 25.85, 3.25, 4.25, 4.21, 'PIERDA PESO', { fondo: 0xb54a42, tinta: 0xf3e9e2 });

  // ---------- Rear and exposed right side, lower storeys ----------
  rejilla(3.0, 22.5, 0.2, 5.1, 6, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z1, { vidrio: 0x485154, marco: 0x393735, nx: 3 });
  }, { margenX: 0.35, margenY: 0.3 });
  ventana('der', 2.1, 4.0, 2.9, 4.8, X1, { vidrio: 0x4d5658, marco: NEGRO, nx: 2 });

  // ---------- Roof ----------
  // glazed rooftop room with a dark slab
  caja(3.6, 6.0, TOP, 16.0, 1.0, 4.0, 'liso', 0xaaa9a1);
  caja(3.4, 6.2, 16.0, 16.14, 0.8, 4.2, 'metal', 0x37373a);
  ventana('frente', 3.7, 5.9, 15.1, 15.94, 1.0, { vidrio: 0x7e898d, marco: NEGRO, nx: 4 });
  ventana('izq', 1.2, 3.8, 15.1, 15.94, 3.6, { vidrio: 0x7e898d, marco: NEGRO, nx: 4 });
  // white water tank / lift housing
  caja(6.5, 8.5, TOP, 16.75, 2.5, 5.0, 'concreto', 0xd7d6cf);
  caja(6.8, 8.2, 16.75, 16.98, 2.8, 4.7, 'concreto', 0xc9c8c1);
  // light metal roof and railings along the front edge
  caja(6.3, 19.4, TOP, 15.2, 0.9, 3.2, 'metal', 0xa6a69f);
  baranda('frente', 10.4, 13.0, 15.2, 1.0, { alto: 0.65, color: 0x5a5a5a, cada: 0.25 });
  baranda('der', 1.0, 3.1, 15.2, 13.0, { alto: 0.65, color: 0x5a5a5a, cada: 0.3 });
  // rear plant room
  caja(9.0, 14.0, TOP, 16.8, 13.0, 18.0, 'concreto', 0xbfbcb3);
  techo(9.05, 13.95, 13.05, 17.95, 16.82, 'concreto', 0x8b8982);
  // satellite dish
  const dx = 21.0, dz = 1.7;
  caja(dx - 0.14, dx + 0.14, TOP, 15.55, dz - 0.14, dz + 0.14, 'metal', 0x77716a);
  const punto = (r, y, i) => {
    const t = i * Math.PI / 6;
    return [dx + r * Math.cos(t), y + 0.22 * r * Math.sin(t), dz + r * Math.sin(t)];
  };
  for (let i = 0; i < 12; i++) {
    cuad(punto(0.12, 15.5, i), punto(1.2, 16.0, i), punto(1.2, 16.0, i + 1), punto(0.12, 15.5, i + 1),
      'metal', i % 2 ? 0xa18e7e : 0x927f70);
  }
}
