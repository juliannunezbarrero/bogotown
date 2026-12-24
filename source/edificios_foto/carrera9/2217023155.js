export const medidas = { ancho: 18.5, fondo: 41.5, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xc9aa7c, BROWN = 0x7a5e4b, WHITE = 0xe4e2dd, GREY = 0x75838f, METAL = 0x8b9095;
  const GLASS = 0x6d7a82, DARK = 0x3d464c, FRAME = 0xc9ccce, ROOF = 0x8d8a85, JOINT = 0xbab8b3;
  const FL = [2.3, 4.85, 7.4, 9.95];

  // railing between two plan points, standing on height y
  const rail = (x0, z0, x1, z1, y, h) => {
    for (let k = 1; k <= 3; k++) {
      const t = y + h * k / 3;
      cuad([x0, t - 0.045, z0], [x1, t - 0.045, z1], [x1, t, z1], [x0, t, z0], 'metal', METAL);
    }
    const len = Math.hypot(x1 - x0, z1 - z0);
    const n = Math.max(1, Math.round(len / 1.3));
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n;
      caja(x - 0.02, x + 0.02, y - 0.03, y + h, z - 0.02, z + 0.02, 'metal', METAL);
    }
  };

  // ---------- main massing ----------
  caja(1.7, 16.8, 0, 12.5, 4.5, 23.2, 'ladrillo', BROWN);
  caja(2.8, 15.6, 0, 13.2, 1.6, 5.1, 'ladrillo', BROWN);
  caja(5.9, 12.6, 0, 13.4, 0.45, 4.6, 'ladrillo', TAN);
  // copings of the front volumes
  caja(5.88, 12.62, 13.4, 13.45, 0.43, 4.62, 'concreto', 0xa58c6b);
  caja(2.8, 5.88, 13.2, 13.25, 1.58, 5.1, 'concreto', 0x66564b);
  caja(12.62, 15.6, 13.2, 13.25, 1.58, 5.1, 'concreto', 0x66564b);

  for (let s = 0; s < 2; s++) {
    const X = x => s ? 18.5 - x : x;
    const B = (x0, x1, y0, y1, z0, z1, m, c) =>
      caja(Math.min(X(x0), X(x1)), Math.max(X(x0), X(x1)), y0, y1, z0, z1, m, c);
    const VF = (x0, x1, y0, y1, p, o) =>
      ventana('frente', Math.min(X(x0), X(x1)), Math.max(X(x0), X(x1)), y0, y1, p, o);
    const side = s ? 'der' : 'izq';
    const VS = (z0, z1, y0, y1, x, o) => ventana(side, z0, z1, y0, y1, X(x), o);
    const C = (a, b, y0, y1, col) =>
      cuad([X(a[0]), y0, a[1]], [X(b[0]), y0, b[1]], [X(b[0]), y1, b[1]], [X(a[0]), y1, a[1]], 'liso', col);

    const w = 0.45;               // side wall plane, front half
    const w2 = s ? 0.75 : 0.45;   // side wall plane, rear half
    const o1 = s ? 0.22 : 0.1;    // outer face of first balcony stack
    const o2 = s ? 0.42 : 0.12;   // outer face of second balcony stack

    // ---------- side wall segments ----------
    B(w, 1.35, 0, 13.3, 3.7, 5.1, 'ladrillo', BROWN);
    B(1.35, 2.8, 0, 12.75, 4.0, 5.1, 'liso', WHITE);
    B(w, 1.7, 0, 12.5, 5.1, 8.2, 'ladrillo', TAN);
    B(w, 1.7, 12.5, 13.3, 5.1, 9.5, 'ladrillo', BROWN);
    B(w, 1.7, 0, 12.5, 8.2, 9.5, 'ladrillo', BROWN);
    B(w, 1.7, 0, 13.0, 12.5, 16.8, 'ladrillo', TAN);
    B(w2, 1.7, 0, 13.0, 16.8, 17.5, 'ladrillo', TAN);
    B(w2, 1.7, 0, 13.0, 20.0, 22.0, 'ladrillo', TAN);
    B(w2, 1.7, 0, 13.2, 22.0, 23.2, 'ladrillo', BROWN);
    // lids over the balcony stacks
    B(w, 1.7, 12.3, 13.0, 9.5, 12.5, 'ladrillo', TAN);
    B(w2, 1.7, 12.3, 13.0, 17.5, 20.0, 'ladrillo', TAN);

    // blue-grey cornices and vertical fin
    B(0.15, 2.8, 12.2, 12.72, 3.1, 4.05, 'liso', GREY);
    B(s ? 0.2 : 0.15, 0.5, 12.2, 12.72, 4.05, 9.5, 'liso', GREY);
    B(s ? 0.48 : 0.15, 0.8, 12.2, 12.72, 21.4, 23.2, 'liso', GREY);
    B(o2, 1.0, 0, 13.15, 16.85, 17.35, 'liso', GREY);

    // ---------- ground floor ----------
    VS(5.5, 7.9, 0.5, 1.85, w, { vidrio: GLASS, marco: FRAME, nx: 2 });
    VS(13.0, 16.4, 0.5, 1.85, w, { vidrio: GLASS, marco: FRAME, nx: 3 });
    VS(20.2, 21.8, 0.5, 1.85, w2, { vidrio: GLASS, marco: FRAME, nx: 2 });
    VS(9.7, 12.3, 0.15, 2.1, 1.7, { vidrio: DARK, marco: FRAME, nx: 3 });
    VS(17.7, 19.8, 0.15, 2.1, 1.7, { vidrio: DARK, marco: FRAME, nx: 2 });
    VS(2.65, 3.85, 0.15, 2.05, 2.8, { vidrio: DARK, marco: FRAME });

    for (let f = 0; f < 4; f++) {
      const y = FL[f], t = y + 0.9;

      // ---------- tan volume: corner window ----------
      VF(6.0, 7.95, y + 1.15, y + 2.42, 0.45,
        { vidrio: (f + s) % 2 ? GLASS : 0x829097, marco: FRAME, nx: f === 0 ? 1 : 2 });
      VS(0.55, 1.52, y + 0.15, y + 2.42, 5.9, { vidrio: DARK, marco: FRAME, nx: 2 });

      // chamfered white balcony wrapping the corner
      B(5.9, 8.1, y, t, 0.2, 0.47, 'liso', WHITE);
      C([5.6, 0.2], [5.9, 0.2], y, t, WHITE);
      C([5.6, 0.2], [4.1, 0.9], y, t, WHITE);
      C([4.1, 0.9], [4.1, 1.6], y, t, WHITE);
      for (const h of [y, y + 0.15]) {
        cuad([X(5.9), h, 0.2], [X(5.6), h, 0.2], [X(4.1), h, 0.9], [X(5.9), h, 0.9], 'liso', WHITE);
        cuad([X(5.9), h, 0.9], [X(4.1), h, 0.9], [X(4.1), h, 1.6], [X(5.9), h, 1.6], 'liso', WHITE);
      }
      // panel joints on the white band
      for (const k of [0.3, 0.6]) {
        pano('frente', Math.min(X(5.6), X(8.1)), Math.max(X(5.6), X(8.1)),
          y + k, y + k + 0.015, 0.192, 'liso', JOINT);
      }
      rail(X(5.9), 0.24, X(5.6), 0.24, t, 0.5);
      rail(X(5.6), 0.24, X(4.14), 0.92, t, 0.5);
      rail(X(4.14), 0.92, X(4.14), 1.57, t, 0.5);

      // ---------- white recess between brown wall and corner pier ----------
      VS(2.65, 3.85, y + 0.15, y + 2.25, 2.8, { vidrio: DARK, marco: FRAME, nx: 2 });
      VF(2.0, 2.72, y + 0.15, y + 2.25, 4.0, { vidrio: DARK, marco: FRAME });
      B(1.6, 2.8, y, y + 0.15, 3.05, 4.02, 'liso', WHITE);
      B(1.6, 2.8, y + 0.15, t, 3.05, 3.17, 'liso', WHITE);
      B(1.6, 1.72, y + 0.15, t, 3.17, 4.02, 'liso', WHITE);
      rail(X(2.77), 3.11, X(1.66), 3.11, t, 0.5);
      rail(X(1.66), 3.11, X(1.66), 3.97, t, 0.5);
      pano('frente', Math.min(X(1.35), X(2.8)), Math.max(X(1.35), X(2.8)),
        y - 0.03, y - 0.01, 3.99, 'liso', JOINT);

      // ---------- side facade windows ----------
      VS(5.3, 6.55, y + 0.85, y + 2.2, w, { vidrio: GLASS, marco: FRAME, nx: 2 });
      VS(6.8, 8.05, y + 0.85, y + 2.2, w, { vidrio: GLASS, marco: FRAME, nx: 2 });
      VS(12.75, 14.5, y + 0.55, y + 2.2, w, { vidrio: GLASS, marco: FRAME, nx: 2 });
      VS(14.8, 16.55, y + 0.55, y + 2.2, w, { vidrio: GLASS, marco: FRAME, nx: 2 });
      VS(20.2, 21.8, y + 0.85, y + 2.2, w2, { vidrio: GLASS, marco: FRAME, nx: 2 });

      // ---------- side balcony stacks ----------
      const stacks = [[9.5, 12.5, o1], [17.5, 20.0, o2]];
      for (const [z0, z1, o] of stacks) {
        VS(z0 + 0.2, z1 - 0.2, y + 0.15, y + 2.25, 1.7, { vidrio: DARK, marco: FRAME, nx: 3 });
        B(o, 1.72, y, y + 0.15, z0, z1, 'liso', WHITE);
        B(o, o + 0.1, y + 0.15, t, z0, z1, 'liso', WHITE);
        B(o + 0.1, 0.8, y + 0.15, t, z0, z0 + 0.1, 'liso', WHITE);
        B(o + 0.1, 0.8, y + 0.15, t, z1 - 0.1, z1, 'liso', WHITE);
        rail(X(o + 0.05), z0 + 0.05, X(o + 0.05), z1 - 0.05, t, 0.45);
        rail(X(o + 0.05), z0 + 0.05, X(0.78), z0 + 0.05, t, 0.45);
        rail(X(o + 0.05), z1 - 0.05, X(0.78), z1 - 0.05, t, 0.45);
      }
    }
  }

  // sale sign on the left window, third residential level
  aviso('frente', 6.75, 7.75, 8.95, 9.6, 0.37, 'SE VENDE', { fondo: 0xf2f0ec, tinta: 0xc03a36 });

  // ---------- roof ----------
  techo(1.7, 16.8, 5.1, 23.2, 12.52, 'concreto', ROOF);
  caja(1.7, 16.8, 12.5, 13.0, 22.95, 23.2, 'ladrillo', TAN);
  caja(7.0, 11.5, 12.5, 13.9, 11.0, 15.5, 'ladrillo', BROWN);
  caja(6.9, 11.6, 13.9, 14.0, 10.9, 15.6, 'concreto', ROOF);
  // security camera pole on the front parapet
  caja(12.25, 12.31, 13.4, 14.3, 0.7, 0.76, 'metal', 0x4a4d50);
  caja(12.18, 12.4, 14.22, 14.4, 0.6, 0.82, 'metal', 0x4a4d50);

  // ---------- rear facade ----------
  for (let f = 0; f < 4; f++) {
    rejilla(2.2, 16.3, FL[f] + 0.85, FL[f] + 2.2, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 23.2, { vidrio: GLASS, marco: FRAME, nx: 2 });
    }, { margenX: 0.5, margenY: 0 });
    caja(1.7, 16.8, FL[f] - 0.1, FL[f] + 0.1, 23.15, 23.26, 'liso', WHITE);
  }

  // ---------- low rear entrance building, blue-grey portal ----------
  caja(3.4, 17.6, 0, 3.4, 23.1, 29.0, 'ladrillo', TAN);
  techo(3.4, 17.6, 23.27, 29.0, 3.42, 'concreto', ROOF);
  caja(1.4, 17.6, 0, 4.0, 28.9, 41.4, 'liso', 0x8b979f);
  caja(0.15, 17.6, 4.0, 4.6, 28.9, 41.4, 'liso', GREY);
  techo(0.15, 17.6, 28.9, 41.4, 4.62, 'concreto', ROOF);
  for (const z of [28.9, 32.8, 36.7, 40.7]) {
    caja(0.15, 1.45, 0, 4.0, z, z + 0.7, 'liso', GREY);
  }
  ventana('izq', 29.9, 32.5, 0.1, 3.3, 1.4, { vidrio: DARK, marco: METAL, nx: 3 });
  ventana('izq', 33.8, 36.4, 0.1, 3.3, 1.4, { vidrio: DARK, marco: METAL, nx: 3 });
  ventana('izq', 37.7, 40.4, 0.9, 3.3, 1.4, { vidrio: DARK, marco: METAL, nx: 3 });
  ventana('izq', 24.2, 27.8, 0.2, 2.6, 3.4, { vidrio: DARK, marco: METAL, nx: 4 });
  rejilla(2.0, 17.0, 1.2, 3.0, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 41.4, { vidrio: GLASS, marco: FRAME, nx: 2, saliente: 0.04 });
  }, { margenX: 0.8, margenY: 0 });
}
