export const medidas = { ancho: 9.8, fondo: 14.6, alto: 13.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d6d2, SUCIO = 0xc4c4bf, GRIS = 0x8d9092, OSC = 0x2b2e32;
  const LADR = 0x80604f, TINTA = 0x1b2132, AZUL = 0x2f66b0, VID = 0x3b4a54;

  // ---- oblique main facade: u along the wall, d outwards ----
  const X0 = 0.1, Z0 = 4.43, DX = 0.874, DZ = -0.4856, L = 8.58;
  const P = (u, y, d) => [X0 + u * DX + d * DZ, y, Z0 + u * DZ - d * DX];
  const face = (u0, u1, y0, y1, d, m, c) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
  const ob = (u0, u1, y0, y1, d0, d1, m, c) => {
    face(u0, u1, y0, y1, d1, m, c);
    cuad(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), m, c);
    cuad(P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1), m, c);
    cuad(P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0), m, c);
    cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), m, c);
  };
  const vent = (u0, u1, y0, y1, d, n) => {
    const g = 0.07, c = 0xb9bcbd;
    face(u0, u1, y0, y1, d + 0.02, 'vidrio', VID);
    ob(u0, u1, y0, y0 + g, d, d + 0.06, 'metal', c);
    ob(u0, u1, y1 - g, y1, d, d + 0.06, 'metal', c);
    for (let i = 0; i <= n; i++) {
      const u = u0 + (u1 - u0 - g) * i / n;
      ob(u, u + g, y0, y1, d, d + 0.06, 'metal', c);
    }
  };

  // ---- front two-storey volume ----
  caja(0.1, 9.8, 0, 7.25, 4.43, 8.6, 'liso', BLANCO);
  face(0, L, 0, 7.25, 0, 'liso', BLANCO);
  pano('frente', 7.6, 9.8, 0, 7.25, 0.26, 'liso', BLANCO);
  pano('der', 0.26, 4.43, 0, 7.25, 9.8, 'liso', SUCIO);
  cuad([0.1, 7.25, 4.43], [7.6, 7.25, 0.26], [9.8, 7.25, 0.26], [9.8, 7.25, 4.43], 'concreto', 0x94948f);
  // side parapets
  caja(0.1, 0.25, 7.25, 7.7, 4.5, 8.6, 'liso', SUCIO);
  caja(9.65, 9.8, 7.25, 7.7, 0.26, 8.6, 'liso', SUCIO);

  // projecting upper facade
  ob(0, L, 3.05, 7.7, -0.1, 0.13, 'liso', BLANCO);
  caja(7.5, 9.8, 3.05, 7.7, 0.12, 0.36, 'liso', BLANCO);
  // sign fascia and lower ledge
  ob(0.35, L, 6.0, 7.75, 0.1, 0.19, 'liso', 0xe0e0dc);
  caja(7.5, 9.8, 6.0, 7.75, 0.06, 0.2, 'liso', 0xe0e0dc);
  ob(0.35, L, 3.0, 3.35, 0.1, 0.2, 'liso', 0xe0e0dc);
  caja(7.5, 9.8, 3.0, 3.35, 0.05, 0.2, 'liso', 0xe0e0dc);
  // brick pier at the left end
  ob(0, 0.35, 0, 7.6, 0, 0.18, 'ladrillo', LADR);

  // grey display panels
  const panel = (u0, u1) => {
    ob(u0, u1, 3.5, 5.88, 0.12, 0.15, 'liso', GRIS);
    ob(u0, u1, 3.5, 3.56, 0.12, 0.18, 'metal', 0x55585b);
    ob(u0, u1, 5.82, 5.88, 0.12, 0.18, 'metal', 0x55585b);
    ob(u0, u0 + 0.06, 3.5, 5.88, 0.12, 0.18, 'metal', 0x55585b);
    ob(u1 - 0.06, u1, 3.5, 5.88, 0.12, 0.18, 'metal', 0x55585b);
  };
  panel(0.5, 2.3);
  panel(2.5, 4.8);
  caja(7.65, 9.6, 3.5, 5.88, 0.09, 0.14, 'liso', GRIS);
  caja(7.65, 9.6, 3.5, 3.56, 0.06, 0.14, 'metal', 0x55585b);
  caja(7.65, 9.6, 5.82, 5.88, 0.06, 0.14, 'metal', 0x55585b);
  caja(7.65, 7.71, 3.5, 5.88, 0.06, 0.14, 'metal', 0x55585b);
  caja(9.54, 9.6, 3.5, 5.88, 0.06, 0.14, 'metal', 0x55585b);

  // dog silhouette, sitting
  const q = (a, c) => cuad(P(a[0], a[1], 0.165), P(a[2], a[3], 0.165), P(a[4], a[5], 0.165), P(a[6], a[7], 0.165), 'liso', c);
  q([3.35, 3.6, 4.25, 3.6, 4.05, 4.4, 3.65, 4.6], OSC);
  q([3.3, 3.6, 3.55, 3.6, 3.85, 4.9, 3.5, 4.9], OSC);
  q([3.42, 4.8, 3.9, 4.8, 3.92, 5.3, 3.5, 5.35], OSC);
  q([3.15, 4.92, 3.5, 4.88, 3.5, 5.15, 3.18, 5.08], OSC);
  q([3.78, 4.75, 3.98, 4.8, 3.95, 5.3, 3.78, 5.3], 0x17191c);
  q([4.15, 3.6, 4.6, 3.75, 4.58, 3.85, 4.1, 3.75], OSC);

  // cat silhouette
  const k = (a, c) => cuad([a[0], a[1], 0.075], [a[2], a[3], 0.075], [a[4], a[5], 0.075], [a[6], a[7], 0.075], 'liso', c);
  k([7.95, 3.6, 9.2, 3.6, 9.0, 4.3, 8.15, 4.45], OSC);
  k([8.0, 4.3, 8.65, 4.3, 8.6, 4.95, 8.02, 4.95], OSC);
  k([8.02, 4.9, 8.22, 4.95, 8.08, 5.22, 8.04, 5.22], OSC);
  k([8.4, 4.95, 8.6, 4.9, 8.58, 5.22, 8.54, 5.22], OSC);
  k([9.05, 3.6, 9.25, 3.6, 9.42, 4.6, 9.3, 4.65], OSC);

  // white light box in the centre
  ob(5.45, 6.95, 3.65, 5.0, 0.1, 0.2, 'liso', 0xf0f0ee);
  ob(5.62, 6.78, 4.72, 4.77, 0.19, 0.21, 'liso', 0xb03a34);
  ob(5.62, 6.78, 3.88, 3.93, 0.19, 0.21, 'liso', 0xb03a34);
  ob(5.62, 5.67, 3.88, 4.77, 0.19, 0.21, 'liso', 0xb03a34);
  ob(6.73, 6.78, 3.88, 4.77, 0.19, 0.21, 'liso', 0xb03a34);
  ob(5.85, 6.55, 4.38, 4.48, 0.19, 0.21, 'liso', 0x6d7074);
  ob(5.95, 6.45, 4.16, 4.24, 0.19, 0.21, 'liso', 0x6d7074);

  // ---- lettering on the oblique fascia, drawn with strokes ----
  const F = {
    G: [[0.95, 0.85, 0.75, 1, 0.2, 1, 0, 0.8, 0, 0.2, 0.2, 0, 0.8, 0, 0.95, 0.15, 0.95, 0.48, 0.55, 0.48]],
    P: [[0, 0, 0, 1, 0.75, 1, 0.95, 0.85, 0.95, 0.6, 0.75, 0.45, 0, 0.45]],
    M: [[0, 0, 0, 1, 0.5, 0.4, 1, 1, 1, 0]],
    V: [[0, 1, 0.5, 0, 1, 1]],
    a: [[0.1, 0.65, 0.7, 0.65, 0.85, 0.5, 0.85, 0], [0.85, 0.38, 0.15, 0.36, 0, 0.18, 0.15, 0, 0.85, 0.05]],
    t: [[0.4, 0.95, 0.4, 0.1, 0.55, 0, 0.8, 0], [0.1, 0.65, 0.8, 0.65]],
    o: [[0.2, 0, 0, 0.18, 0, 0.47, 0.2, 0.65, 0.65, 0.65, 0.85, 0.47, 0.85, 0.18, 0.65, 0, 0.2, 0]],
    s: [[0.8, 0.62, 0.15, 0.65, 0.05, 0.45, 0.75, 0.25, 0.7, 0.02, 0, 0.02]],
    y: [[0, 0.65, 0.45, 0.02], [0.88, 0.65, 0.3, -0.3]],
    e: [[0.05, 0.34, 0.85, 0.34, 0.8, 0.55, 0.62, 0.65, 0.2, 0.65, 0, 0.47, 0, 0.18, 0.2, 0, 0.8, 0.02]],
    r: [[0.15, 0, 0.15, 0.65], [0.15, 0.45, 0.4, 0.63, 0.75, 0.63]],
    d: [[0.85, 1, 0.85, 0, 0.2, 0, 0, 0.18, 0, 0.47, 0.2, 0.65, 0.85, 0.65]],
    i: [[0.4, 0, 0.4, 0.65], [0.4, 0.82, 0.4, 0.95]],
    c: [[0.8, 0.6, 0.2, 0.65, 0, 0.47, 0, 0.18, 0.2, 0, 0.8, 0.04]],
    n: [[0.05, 0, 0.05, 0.65], [0.05, 0.5, 0.3, 0.65, 0.65, 0.65, 0.82, 0.5, 0.82, 0]]
  };
  const texto = (s, u, y, paso, w, h, t, c) => {
    for (let n = 0; n < s.length; n++) {
      const g = F[s[n]];
      if (!g) continue;
      for (const l of g) {
        for (let i = 0; i + 3 < l.length; i += 2) {
          const ax = u + n * paso + l[i] * w, ay = y + l[i + 1] * h;
          const bx = u + n * paso + l[i + 2] * w, by = y + l[i + 3] * h;
          const len = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
          const ex = (bx - ax) / len * t / 2, ey = (by - ay) / len * t / 2;
          cuad(P(ax - ex - ey, ay - ey + ex, 0.205), P(ax - ex + ey, ay - ey - ex, 0.205),
               P(bx + ex + ey, by + ey - ex, 0.205), P(bx + ex - ey, by + ey + ex, 0.205), 'liso', c);
        }
      }
    }
  };
  texto('Gatos Gatos y Perros', 1.75, 6.75, 0.305, 0.235, 0.62, 0.085, TINTA);
  texto('Medicina Veterinaria', 3.7, 6.2, 0.16, 0.115, 0.26, 0.032, 0x3a3f48);
  // blue pet logo after the name
  const b = (a) => cuad(P(a[0], a[1], 0.205), P(a[2], a[3], 0.205), P(a[4], a[5], 0.205), P(a[6], a[7], 0.205), 'liso', AZUL);
  b([7.95, 6.7, 8.45, 6.7, 8.38, 7.12, 8.05, 7.12]);
  b([7.92, 7.05, 8.3, 7.05, 8.28, 7.38, 8.0, 7.38]);
  b([8.22, 7.0, 8.4, 7.02, 8.38, 7.34, 8.24, 7.36]);

  // ---- ground floor ----
  ob(0.35, L, 0, 0.22, 0, 0.08, 'concreto', 0x77787a);
  // roller shutter bay
  ob(0.55, 2.3, 0.22, 2.8, 0, 0.03, 'metal', 0x6f7376);
  for (let i = 0; i < 10; i++) ob(0.55, 2.3, 0.35 + i * 0.25, 0.39 + i * 0.25, 0.02, 0.05, 'metal', 0x555a5d);
  vent(2.6, 4.5, 0.5, 2.8, 0, 3);
  // entrance
  ob(4.8, 6.5, 0.05, 2.85, 0, 0.09, 'liso', OSC);
  vent(4.9, 6.4, 0.1, 2.75, 0.09, 2);
  ob(5.55, 5.59, 1.0, 1.5, 0.12, 0.19, 'metal', 0xd0d0d0);
  ob(5.72, 5.76, 1.0, 1.5, 0.12, 0.19, 'metal', 0xd0d0d0);
  vent(6.8, 8.4, 0.5, 2.8, 0, 2);
  // pilasters
  for (const u of [2.34, 4.54, 6.54]) ob(u, u + 0.2, 0, 3.05, 0, 0.12, 'liso', 0xb4b5b3);
  caja(7.55, 7.75, 0, 3.05, 0.14, 0.4, 'liso', 0xb4b5b3);
  caja(9.6, 9.8, 0, 3.05, 0.14, 0.4, 'liso', 0xb4b5b3);
  caja(7.75, 9.6, 0, 0.22, 0.18, 0.4, 'concreto', 0x77787a);
  ventana('frente', 7.85, 9.5, 0.5, 2.8, 0.26, {vidrio: VID, marco: 0xb9bcbd, nx: 2, ny: 1});

  // ---- taller rear volumes ----
  // left block with an unpainted masonry top
  caja(0.1, 3.5, 0, 8.4, 8.6, 14.1, 'liso', SUCIO);
  caja(0.1, 3.5, 8.4, 9.75, 8.6, 14.1, 'ladrillo', 0x92908a);
  caja(0.1, 3.5, 9.75, 9.87, 8.55, 14.1, 'concreto', 0xb5b4ae);
  caja(0.1, 3.5, 8.32, 8.44, 8.52, 8.62, 'concreto', 0xdededa);
  // main tower
  caja(3.5, 8.0, 0, 12.1, 7.4, 14.1, 'liso', 0xcbcbc7);
  caja(3.45, 8.05, 12.1, 12.25, 7.34, 14.15, 'concreto', 0xa3a39e);
  caja(3.5, 8.0, 10.75, 10.81, 7.36, 7.42, 'concreto', 0xaaa9a4);
  // stepped right side
  caja(8.0, 9.8, 0, 11.1, 8.0, 14.45, 'liso', SUCIO);
  caja(8.0, 9.8, 11.1, 11.22, 7.95, 14.45, 'concreto', 0xa3a39e);
  caja(8.0, 9.0, 11.22, 11.65, 8.0, 12.5, 'liso', SUCIO);
  // weathering streaks
  for (let i = 0; i < 6; i++) {
    const x = 3.85 + i * 0.7, h = 0.5 + ((i * 7) % 5) * 0.2;
    pano('frente', x, x + 0.16, 12.1 - h, 12.1, 7.385, 'liso', 0xb7b7b2);
  }

  // roof hatch and satellite dish
  caja(5.6, 7.0, 7.25, 8.05, 5.2, 6.4, 'concreto', 0x8c8d8b);
  caja(3.72, 3.77, 12.2, 12.75, 7.7, 7.75, 'metal', 0x777b7e);
  cuad([3.5, 12.5, 7.7], [3.9, 12.6, 7.68], [4.0, 12.98, 7.78], [3.6, 12.88, 7.8], 'metal', 0x8f9699);

  // ---- rear facade (inferred) ----
  for (let j = 0; j < 4; j++) {
    const y = 1.0 + j * 2.8;
    ventana('fondo', 4.1, 5.4, y, y + 1.3, 14.1, {vidrio: VID, marco: 0x8b8f92, nx: 2, ny: 1});
    ventana('fondo', 6.1, 7.4, y, y + 1.3, 14.1, {vidrio: VID, marco: 0x8b8f92, nx: 2, ny: 1});
    if (j < 3) ventana('fondo', 1.1, 2.5, y, y + 1.3, 14.1, {vidrio: VID, marco: 0x8b8f92, nx: 2, ny: 1});
  }
  caja(8.4, 9.3, 0, 2.2, 14.4, 14.5, 'metal', 0x5c6164);
}
