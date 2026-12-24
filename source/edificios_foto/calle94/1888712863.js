export const medidas = { ancho: 36.1, fondo: 22.8, alto: 9.0 };

export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 36.1, D = 22.8;
  const BLANCO = 0xd6d3c8, GRIS = 0xa9a599, LOSA = 0x8f8b80, OSCURO = 0x4a4a46;
  const OLIVA = 0x74793a, OLIVA2 = 0x858a48, OLIVA3 = 0x5c612d;
  const VID = 0x53626a, MARCO = 0x8d8b84;
  const G0 = 5.4, G1 = 15.0;      // gate
  const H = 3.6;                  // street wall height

  // ---------- courtyard slab ties the whole compound together ----------
  caja(0, W, 0, 0.12, 0, D, 'concreto', 0x8c8980);

  // ---------- street wall: stone plinth, ivy, dry patch ----------
  const verdes = [0x3f5426, 0x4b622c, 0x364a22, 0x566b33, 0x445a2a];
  const secos = [0x65533c, 0x584833, 0x716047, 0x5f5138, 0x4f4430];
  const muro = (a, b) => {
    caja(a, b, 0, H - 0.08, 0.05, 0.4, 'concreto', 0x55573b);
    caja(a, b, 0, 0.65, -0.08, 0.05, 'concreto', 0x5a5148);
    // rough stones of the plinth
    const ns = Math.round((b - a) / 0.75), ws = (b - a) / ns;
    for (let i = 0; i < ns; i++) {
      const h = 0.42 + ((i * 7) % 4) * 0.05;
      caja(a + i * ws + 0.04, a + (i + 1) * ws - 0.04, 0.05, h, -0.13, -0.06,
        'concreto', [0x6b6055, 0x5c534a, 0x74695c][i % 3]);
    }
    // foliage, in uneven clumps
    const n = Math.round((b - a) / 0.65), w = (b - a) / n;
    const filas = 5, y0 = 0.6, hy = (H - 0.1 - y0) / filas;
    for (let i = 0; i < n; i++) {
      const xc = a + (i + 0.5) * w;
      const seco = xc > 18.8 && xc < 22.2;
      for (let j = 0; j < filas; j++) {
        const k = (i * 7 + j * 13 + ((i * j) % 3)) % 5;
        const sal = seco ? 0.03 + k * 0.012 : 0.09 + k * 0.035;
        const top = y0 + (j + 1) * hy + (j === filas - 1 ? k * 0.03 : 0);
        caja(a + i * w, a + (i + 1) * w, y0 + j * hy, top, -sal, 0.1,
          'concreto', (seco ? secos : verdes)[k]);
      }
    }
    // ivy hanging over the inner side
    pano('fondo', a, b, 0.6, H - 0.1, 0.42, 'concreto', 0x465a2b);
    // small pickets along the top
    const np = Math.round((b - a) / 0.4);
    for (let i = 0; i < np; i++) {
      const x = a + (i + 0.5) * (b - a) / np;
      caja(x - 0.02, x + 0.02, H - 0.15, H + 0.22, 0.26, 0.3, 'metal', 0xb9b8ae);
    }
  };
  muro(0, G0);
  muro(G1, W);

  // ---------- olive corrugated steel gate ----------
  caja(G0 - 0.12, G0 + 0.1, 0, H + 0.08, -0.04, 0.42, 'concreto', 0x85806f);
  caja(G1 - 0.1, G1 + 0.12, 0, H + 0.08, -0.04, 0.42, 'concreto', 0x85806f);
  caja(G0, G1, 0.06, H, 0.12, 0.2, 'metal', OLIVA);
  caja(G0, G1, H - 0.1, H + 0.02, 0.06, 0.26, 'metal', OLIVA3);
  caja(G0, G1, 0.02, 0.14, 0.06, 0.26, 'metal', OLIVA3);
  const nr = 40, wr = (G1 - G0 - 0.2) / nr;
  for (let i = 0; i < nr; i++) {
    const x = G0 + 0.1 + i * wr;
    caja(x + 0.05, x + wr - 0.05, 0.14, H - 0.1, 0.07, 0.13, 'metal', i % 2 ? OLIVA : OLIVA2);
  }
  const hoja = G0 + (G1 - G0) * 0.73;
  for (const x of [hoja, hoja + 1.25]) {
    caja(x - 0.05, x + 0.05, 0.1, H, 0.03, 0.14, 'metal', OLIVA3);
  }
  caja(hoja + 0.12, hoja + 0.2, 1.05, 1.35, 0.0, 0.1, 'metal', 0x2d2e22);

  // ---------- side and rear boundary walls ----------
  caja(0, 0.2, 0, 3.2, 0.4, D, 'ladrillo', 0x9a6a50);
  caja(W - 0.2, W, 0, 3.2, 0.4, D, 'ladrillo', 0x9a6a50);
  caja(0.2, W - 0.2, 0, 3.2, D - 0.2, D, 'ladrillo', 0x9a6a50);

  // ---------- right: two-storey pale concrete house ----------
  const hx0 = 29.7, hx1 = 35.9, hz0 = 3.6, hz1 = 20.2, hT = 7.0;
  caja(hx0, hx1, 0, hT, hz0, hz1, 'concreto', BLANCO);
  // deep fascia with a thin coping
  caja(hx0 - 0.25, W, 6.35, 7.25, hz0 - 0.35, hz1 + 0.2, 'concreto', 0xc9c6ba);
  caja(hx0 - 0.32, W, 7.25, 7.38, hz0 - 0.42, hz1 + 0.27, 'concreto', LOSA);
  techo(hx0, hx1, hz0, hz1, 7.39, 'concreto', 0x7f7c73);
  // end piers framing the large upper window
  caja(hx0, hx0 + 0.4, 0, 6.35, hz0 - 0.2, hz0, 'concreto', GRIS);
  caja(hx1 - 0.4, hx1, 0, 6.35, hz0 - 0.2, hz0, 'concreto', GRIS);
  caja(hx0 + 0.4, hx1 - 0.4, 3.55, 3.95, hz0 - 0.15, hz0, 'concreto', GRIS);
  ventana('frente', hx0 + 0.55, hx1 - 0.55, 4.0, 6.25, hz0,
    {vidrio: VID, marco: 0x9b958a, grosor: 0.1, nx: 4, ny: 2});
  ventana('frente', hx0 + 0.6, hx0 + 3.5, 1.0, 3.1, hz0,
    {vidrio: VID, marco: MARCO, nx: 3});
  caja(hx0 + 4.1, hx0 + 5.1, 0.12, 2.5, hz0 - 0.06, hz0, 'liso', 0x5b4736);
  // visible left flank, mostly blank
  for (let i = 0; i < 4; i++) {
    const z = 8.6 + i * 2.9;
    ventana('izq', z, z + 1.5, 5.3, 6.2, hx0, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // rear
  rejilla(hx0 + 0.3, hx1 - 0.3, 0.4, 6.2, 2, 2, (a, b, c, d) => {
    ventana('fondo', a, b, c + 0.2, d, hz1, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.45, margenY: 0.5});
  // roof equipment
  caja(32.0, 34.0, 7.35, 7.75, 9, 11.5, 'liso', 0xb9b7ae);
  techo(32.15, 33.85, 9.15, 11.35, 7.77, 'vidrio', 0x6e8088);
  caja(31.0, 32.0, 7.35, 8.05, 15, 16, 'metal', 0x9a9b98);

  // ---------- centre: long low wing with projecting flat slab ----------
  const cx0 = 17.0, cx1 = hx0, cz0 = 7.2, cz1 = 20.2;
  caja(cx0, cx1, 0, 4.75, cz0, cz1, 'concreto', 0xb9b5a8);
  caja(cx0 - 0.4, cx1, 4.75, 5.15, cz0 - 1.1, cz1 + 0.3, 'concreto', LOSA);
  caja(cx0 - 0.45, cx1, 5.15, 5.23, cz0 - 1.15, cz1 + 0.35, 'concreto', 0x6f6c63);
  techo(cx0, cx1, cz0, cz1, 5.24, 'concreto', 0x77746b);
  const nb = 5, wb = (cx1 - cx0) / nb;
  for (let i = 0; i < nb; i++) {
    const a = cx0 + i * wb;
    caja(a, a + 0.22, 0.12, 4.75, cz0 - 0.9, cz0 - 0.68, 'concreto', GRIS);
    ventana('frente', a + 0.3, a + wb - 0.15, 3.35, 4.6, cz0,
      {vidrio: VID, marco: MARCO, nx: 3});
    if (i === 2) {
      caja(a + 0.5, a + wb - 0.5, 0.12, 2.6, cz0 - 0.07, cz0, 'liso', 0x5b4736);
    } else {
      ventana('frente', a + 0.3, a + wb - 0.15, 1.0, 2.9, cz0,
        {vidrio: VID, marco: MARCO, nx: 2});
    }
    ventana('fondo', a + 0.5, a + wb - 0.4, 1.3, 3.3, cz1,
      {vidrio: VID, marco: MARCO, nx: 2});
  }
  // beige tank and roof box beside the house
  caja(27.6, 29.0, 5.2, 6.15, 7.6, 8.8, 'liso', 0xc3b596);
  caja(27.5, 29.1, 6.15, 6.23, 7.5, 8.9, 'liso', 0xa99c80);
  caja(21.0, 22.2, 5.2, 5.75, 13, 14.2, 'metal', 0x9a9b98);

  // ---------- behind the gate: white service block ----------
  const bx0 = 9.0, bx1 = 17.0, bz0 = 13.6, bz1 = 20.8;
  caja(bx0, bx1, 0, 6.3, bz0, bz1, 'liso', 0xdcdcd6);
  caja(bx0 - 0.15, bx1 + 0.15, 6.3, 6.6, bz0 - 0.2, bz1 + 0.15, 'concreto', 0xb5b2a8);
  techo(bx0, bx1, bz0, bz1, 6.61, 'concreto', 0x85827a);
  rejilla(bx0 + 0.2, bx1 - 0.2, 3.5, 6.2, 3, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, bz0, {vidrio: VID, marco: 0xe4e4de, nx: 3});
    ventana('fondo', a, b, c, d, bz1, {vidrio: VID, marco: 0xe4e4de, nx: 2});
  }, {margenX: 0.2, margenY: 0.45});
  caja(bx0 + 0.6, bx0 + 3.8, 0.12, 2.8, bz0 - 0.06, bz0, 'metal', 0x77786f);
  ventana('frente', bx0 + 4.6, bx1 - 0.6, 1.0, 2.8, bz0,
    {vidrio: VID, marco: 0xe4e4de, nx: 3});
  ventana('izq', bz0 + 2, bz0 + 5, 3.9, 5.7, bx0, {vidrio: VID, marco: 0xe4e4de, nx: 3});
  caja(10.2, 11.6, 6.6, 7.3, 16, 17.4, 'metal', 0xa7a8a4);

  // ---------- left: low pavilion with dark overhanging roof ----------
  caja(1.0, 7.2, 0, 4.15, 6.6, 10.4, 'liso', 0xc9c7bc);
  caja(0.5, 7.8, 4.15, 4.4, 5.6, 10.8, 'concreto', OSCURO);
  inclinado(0.5, 7.8, 4.42, 5.6, 4.8, 8.2, 'metal', 0x5d5c55);
  inclinado(0.5, 7.8, 4.8, 8.2, 4.42, 10.8, 'metal', 0x55544e);
  for (const x of [0.5, 7.8]) {
    cuad([x, 4.4, 5.6], [x, 4.4, 10.8], [x, 4.8, 8.2], [x, 4.8, 8.2], 'metal', OSCURO);
  }
  for (const x of [0.7, 4.1, 7.5]) {
    caja(x - 0.07, x + 0.07, 0.12, 4.15, 5.75, 5.89, 'metal', 0x55544e);
  }
  rejilla(1.1, 7.1, 1.0, 4.0, 3, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 6.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.15, margenY: 0.12});

  // ---------- large white satellite dish ----------
  const V = [5.7, 6.15, 13.6];
  const A = [-0.75, 0.5, -0.433], U = [0.5, 0, -0.866], T = [0.433, 0.866, 0.25];
  const R = 2.6, anillos = 4, seg = 24;
  const punto = (r, t, off) => {
    const h = r * r / 8 + (off || 0), c = r * Math.cos(t), s = r * Math.sin(t);
    return [0, 1, 2].map(k => V[k] + A[k] * h + U[k] * c + T[k] * s);
  };
  caja(4.7, 6.7, 0, 0.5, 12.6, 14.6, 'concreto', GRIS);
  caja(5.48, 5.92, 0.4, 6.2, 13.38, 13.82, 'metal', 0xc4c4be);
  caja(5.35, 6.05, 5.6, 6.2, 13.25, 13.95, 'metal', 0xa6a6a0);
  for (let i = 0; i < anillos; i++) {
    const r0 = R * i / anillos, r1 = R * (i + 1) / anillos;
    for (let j = 0; j < seg; j++) {
      const t0 = j * 2 * Math.PI / seg, t1 = (j + 1) * 2 * Math.PI / seg;
      cuad(punto(r0, t0), punto(r1, t0), punto(r1, t1), punto(r0, t1),
        'liso', j % 6 === 0 ? 0xd3d3cc : 0xe3e3dd);
    }
  }
  // rim
  for (let j = 0; j < seg; j++) {
    const t0 = j * 2 * Math.PI / seg, t1 = (j + 1) * 2 * Math.PI / seg;
    cuad(punto(R, t0, -0.1), punto(R, t1, -0.1), punto(R, t1), punto(R, t0), 'metal', 0xb4b4ad);
  }
  // feed horn on three struts
  const F = [0, 1, 2].map(k => V[k] + A[k] * 2);
  for (let j = 0; j < 3; j++) {
    const t = Math.PI / 2 + j * 2 * Math.PI / 3;
    const p = punto(R * 0.8, t - 0.02), q = punto(R * 0.8, t + 0.02);
    cuad(p, q, [F[0], F[1] + 0.04, F[2]], [F[0], F[1] - 0.04, F[2]], 'metal', 0x8f908c);
  }
  caja(F[0] - 0.14, F[0] + 0.14, F[1] - 0.14, F[1] + 0.14, F[2] - 0.14, F[2] + 0.14,
    'metal', 0x9a9b97);
}
