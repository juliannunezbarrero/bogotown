export const medidas = { ancho: 10, fondo: 19.7, alto: 20.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10, D = 19.7;
  const blanco = 0xe8e9ea, liso = 0xf0f1f2, junta = 0xcfd2d5, sombra = 0xb4b8bd;
  const vid = 0x46525e, persiana = 0xd9dbdd, marco = 0xf3f4f5, sucio = 0xc6c5c0;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.2, 0.9, D, 'concreto', blanco);
  caja(0, W, 3.2, 16.9, 0.35, D, 'concreto', blanco);
  caja(0, W, 16.9, 19.2, 0.6, D, 'concreto', blanco);

  // window with an optional roller blind (b = fraction covered from the top)
  function vent(a0, a1, y0, y1, p, b, ny) {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vid, marco: marco, grosor: 0.08, saliente: 0.07, nx: 1, ny: ny || 1});
    if (b > 0) {
      const yb = y1 - 0.08 - (y1 - y0 - 0.16) * b;
      pano('frente', a0 + 0.08, a1 - 0.08, yb, y1 - 0.08, p - 0.05, 'liso', persiana);
      const n = Math.floor((y1 - 0.08 - yb) / 0.2);
      for (let k = 1; k <= n; k++) {
        const y = y1 - 0.08 - k * 0.2;
        if (y > yb + 0.03) pano('frente', a0 + 0.08, a1 - 0.08, y, y + 0.02, p - 0.06, 'liso', 0xbfc3c7);
      }
    }
  }

  // ---------- facade skin, floors 2 to 5 ----------
  caja(0, 1.6, 3.2, 16.9, 0, 0.35, 'concreto', blanco);
  caja(1.6, 3.0, 3.2, 4.9, 0, 0.35, 'concreto', blanco);
  caja(1.6, 3.0, 16.1, 16.9, 0, 0.35, 'concreto', blanco);

  // recessed stair column
  const esc = [[5.0, 6.5, 0], [8.5, 9.9, 0.4], [11.5, 12.9, 0], [14.5, 15.9, 0.45]];
  let prev = 4.9;
  for (const [y0, y1, b] of esc) {
    caja(1.6, 3.0, prev, y0, 0.18, 0.35, 'concreto', blanco);
    vent(1.65, 2.95, y0, y1, 0.35, b);
    prev = y1;
  }
  caja(1.6, 3.0, prev, 16.1, 0.18, 0.35, 'concreto', blanco);

  // projecting surround of the stair column
  caja(1.35, 1.6, 4.5, 16.4, -0.14, 0, 'concreto', liso);
  caja(3.0, 3.4, 4.5, 16.4, -0.14, 0, 'concreto', liso);
  caja(1.6, 3.0, 4.5, 4.9, -0.14, 0, 'concreto', liso);
  caja(1.6, 3.0, 16.1, 16.4, -0.14, 0, 'concreto', liso);

  // right part: horizontal bands, piers and windows
  const chicas = [[4.5, 5.05], [5.35, 5.9], [7.05, 7.55], [7.85, 8.35], [8.75, 9.2], [9.42, 9.87]];
  const grandes = [[4.05, 5.15], [5.6, 6.7], [7.2, 8.35], [8.75, 9.88]];
  const filas = [
    {y0: 5.55, y1: 6.8, c: chicas, b: [0, 0, 0, 0, 0, 0]},
    {y0: 8.4, y1: 9.95, c: grandes, b: [1, 0.68, 1, 0]},
    {y0: 11.4, y1: 12.95, c: grandes, b: [1, 0.7, 0, 0]},
    {y0: 14.4, y1: 15.95, c: grandes, b: [1, 0, 1, 1]}
  ];
  let yb = 3.2;
  for (const f of filas) {
    caja(3.0, W, yb, f.y0, 0, 0.35, 'concreto', blanco);
    let x = 3.0;
    f.c.forEach((c, i) => {
      caja(x, c[0], f.y0, f.y1, 0, 0.35, 'concreto', blanco);
      vent(c[0] + 0.03, c[1] - 0.03, f.y0 + 0.03, f.y1 - 0.05, 0.35, f.b[i]);
      x = c[1];
    });
    caja(x, W, f.y0, f.y1, 0, 0.35, 'concreto', blanco);
    yb = f.y1;
  }
  caja(3.0, W, yb, 16.9, 0, 0.35, 'concreto', blanco);

  // vertical step to the right of the stair column
  caja(3.4, 3.78, 3.2, 16.9, -0.07, 0, 'concreto', blanco);
  pano('frente', 3.78, 3.83, 3.2, 16.9, -0.012, 'liso', sombra);

  // panel joints
  for (const y of [4.1, 7.1, 8.15, 10.2, 11.15, 13.2, 14.15, 16.2]) {
    pano('frente', 0, 1.35, y, y + 0.03, -0.012, 'liso', junta);
    pano('frente', 3.83, W, y, y + 0.03, -0.012, 'liso', junta);
  }
  for (let i = 0; i < filas.length; i++) {
    const a = i === 0 ? 3.2 : filas[i - 1].y1, b = filas[i].y0;
    for (const x of [5.37, 6.95, 8.55])
      pano('frente', x, x + 0.03, a, b, -0.014, 'liso', junta);
  }

  // ---------- set-back top floor ----------
  const wb = [0, 1, 0, 0, 0.65, 0];
  let xp = 0.55;
  for (let i = 0; i < 6; i++) {
    const a = 1.25 + i * 1.42;
    caja(xp, a - 0.12, 17.0, 18.75, 0.35, 0.6, 'concreto', liso);
    vent(a, a + 0.95, 17.1, 18.6, 0.6, wb[i], 2);
    xp = a + 1.07;
  }
  caja(xp, W, 17.0, 18.75, 0.35, 0.6, 'concreto', liso);
  caja(0, W, 16.9, 17.0, 0.02, 0.6, 'concreto', liso);

  // cornice and weathered parapet
  caja(0, W, 18.75, 19.2, 0.1, 0.6, 'concreto', liso);
  caja(0, W, 19.2, 20.2, -0.15, 0.15, 'concreto', sucio);
  caja(0, W, 19.2, 19.3, 0.15, 0.6, 'concreto', sucio);
  for (let i = 0; i < 15; i++) {
    const x = 0.3 + i * 0.65, h = 0.25 + ((i * 7) % 5) * 0.11;
    pano('frente', x, x + 0.1 + (i % 3) * 0.06, 20.16 - h, 20.16, -0.162, 'liso', 0xaaa9a4);
  }
  // long slot with metal frames in the parapet
  pano('frente', 5.9, 9.9, 19.72, 20.02, -0.17, 'liso', 0x4a4e52);
  for (let i = 0; i < 4; i++)
    caja(5.9 + i * 1.3, 5.96 + i * 1.3, 19.7, 20.04, -0.2, -0.15, 'metal', 0xb9bcbe);
  caja(5.9, 9.9, 19.85, 19.89, -0.2, -0.15, 'metal', 0xb9bcbe);
  // spouts
  caja(3.2, 3.35, 19.3, 19.42, -0.35, -0.15, 'concreto', sucio);
  caja(7.7, 7.85, 19.3, 19.42, -0.35, -0.15, 'concreto', sucio);

  // ---------- roof ----------
  caja(0, 0.2, 19.2, 20.2, 0.15, D, 'concreto', sucio);
  caja(W - 0.2, W, 19.2, 20.0, 0.15, D, 'concreto', sucio);
  caja(0.2, W - 0.2, 19.2, 20.0, D - 0.2, D, 'concreto', sucio);
  techo(0.2, W - 0.2, 0.6, D - 0.2, 19.22, 'concreto', 0x9b9a96);
  caja(2.0, 3.4, 19.2, 20.0, 9.0, 10.4, 'metal', 0xa9adb0);
  caja(6.0, 8.2, 19.2, 20.1, 12.0, 15.0, 'concreto', 0xd4d4d1);

  // ---------- ground floor ----------
  const G = 0.9;
  caja(0, 0.6, 0, 3.2, 0.55, G, 'concreto', liso);
  caja(5.8, 6.15, 0, 3.2, 0.7, G, 'concreto', liso);
  // garage gate: white slats over a dark background
  pano('frente', 0.6, 5.8, 0, 3.2, G - 0.015, 'liso', 0x2c2e30);
  const crema = 0xe4e2db;
  for (let i = 0; i < 23; i++) {
    const x = 0.68 + i * 0.222;
    caja(x, x + 0.14, 0.12, 2.3, 0.8, G, 'liso', crema);
    if (i !== 2 && i !== 11) caja(x, x + 0.14, 2.48, 3.1, 0.8, G, 'liso', crema);
  }
  for (const [a, b] of [[0.08, 0.2], [2.24, 2.34], [2.44, 2.52], [3.08, 3.2]])
    caja(0.6, 5.8, a, b, 0.77, G, 'liso', crema);
  for (const x of [0.6, 3.1, 3.24, 5.72])
    caja(x, x + 0.08, 0.08, 2.34, 0.76, G, 'liso', crema);
  caja(3.14, 3.28, 1.2, 1.5, 0.72, 0.8, 'metal', 0x35383b);
  // painted end of the mural on the pier
  pano('frente', 5.81, 5.98, 0, 0.75, 0.688, 'liso', 0x3d78ad);
  pano('frente', 5.81, 5.98, 0.75, 1.15, 0.688, 'liso', 0xe0ac3c);
  // address plate
  pano('frente', 5.88, 6.1, 2.8, 2.92, 0.688, 'liso', 0x3a3c3e);

  // cafe windows
  const loc = [[6.22, 7.1], [7.4, 8.25], [8.55, 9.35]];
  loc.forEach((c, i) => {
    const y0 = i === 2 ? 0.45 : 0.5;
    ventana('frente', c[0], c[1], y0, 2.7, G, {vidrio: 0x4a4541, marco: marco, grosor: 0.07, saliente: 0.07});
    pano('frente', c[0] + 0.07, c[1] - 0.07, 2.22, 2.6, G - 0.035, 'liso', 0x8c4f3d);
    caja(c[0], c[1], 2.12, 2.2, 0.82, G, 'liso', marco);
    if (i < 2) {
      pano('frente', c[0] + 0.07, c[1] - 0.07, y0 + 0.08, 2.12, G - 0.035, 'liso', 0xd3d0be);
      pano('frente', c[0] + 0.07, c[1] - 0.07, 1.05, 1.09, G - 0.045, 'liso', 0x9d8463);
    } else {
      caja(c[0] + 0.4, c[0] + 0.45, y0, 2.12, 0.83, G, 'liso', marco);
    }
    aviso('frente', c[0] + 0.12, c[1] - 0.12, 1.4, 1.78, G - 0.06, 'Coffee', {fondo: 0xb9a468, tinta: 0x7a2420});
  });
  caja(7.12, 7.38, 0, 3.2, 0.6, G, 'concreto', liso);
  caja(8.27, 8.53, 0, 3.2, 0.6, G, 'concreto', liso);
  // ventilation grille
  pano('frente', 9.52, 9.92, 1.2, 1.85, G - 0.015, 'liso', 0x6c7073);
  for (let k = 0; k < 6; k++)
    caja(9.52, 9.92, 1.22 + k * 0.11, 1.27 + k * 0.11, 0.85, G, 'metal', 0xdadcdd);

  // low white planter
  caja(6.7, W, 0, 0.5, -0.5, -0.32, 'concreto', liso);
  caja(6.7, 6.88, 0, 0.5, -0.32, G, 'concreto', liso);
  caja(W - 0.18, W, 0, 0.5, -0.32, G, 'concreto', liso);
  caja(6.88, W - 0.18, 0, 0.4, -0.32, G, 'liso', 0x75694f);
  for (let i = 0; i < 7; i++) {
    const x = 7.0 + i * 0.4;
    caja(x, x + 0.25, 0.4, 0.52 + (i % 3) * 0.06, -0.2, 0.1 + (i % 2) * 0.15, 'liso', 0x7d8a4a);
  }

  // ---------- party walls: blank, with panel joints ----------
  for (const y of [3.2, 6.1, 7.1, 9.1, 10.2, 12.1, 13.2, 15.1, 16.2, 18.2]) {
    pano('izq', 0.9, D, y, y + 0.04, -0.012 + 0.012 - 0.01, 'liso', junta);
    pano('der', 0.9, D, y, y + 0.04, W + 0.01, 'liso', junta);
  }

  // ---------- back ----------
  for (let f = 0; f < 5; f++) {
    const y = 5.4 + f * 3 - (f === 4 ? 0.2 : 0);
    rejilla(0.8, 9.2, y, y + 1.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: vid, marco: marco, nx: 2, saliente: 0.06});
      pano('fondo', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, D - 0.005 + 0.005, 'vidrio', vid);
    }, {margenX: 0.35, margenY: 0});
  }
  pano('fondo', 4.3, 5.5, 0, 2.3, D, 'metal', 0x7c8186);
}
