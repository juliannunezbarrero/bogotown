export const medidas = { ancho: 8.5, fondo: 17.5, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e3de, W2 = 0xd3d2cc, TAN = 0xb5a88f, GL = 0x4b565c, FR = 0xb9bcbc, DK = 0x35383a, GR = 0x8f9293, BR = 0x5a4a42;
  const X0 = 0.1, X1 = 8.4, ZB = 1.4;
  // oblique street line of the lot
  const zf = x => (x - 0.1) * 0.8 / 8.4;
  // solid whose front follows the oblique facade (offset d), with a straight back at zb
  const prisma = (a, b, y0, y1, d, zb, mat, col) => {
    const za = zf(a) + d, zc = zf(b) + d;
    cuad([a, y0, za], [b, y0, zc], [b, y1, zc], [a, y1, za], mat, col);
    cuad([a, y0, zb], [a, y0, za], [a, y1, za], [a, y1, zb], mat, col);
    cuad([b, y0, zc], [b, y0, zb], [b, y1, zb], [b, y1, zc], mat, col);
    cuad([a, y1, za], [b, y1, zc], [b, y1, zb], [a, y1, zb], mat, col);
    cuad([a, y0, za], [b, y0, zc], [b, y0, zb], [a, y0, zb], mat, col);
  };
  // window parallel to the oblique facade; cortes = mullion positions (0..1)
  const win = (a, b, y0, y1, cortes, d, col) => {
    const g = 0.06, f = col === undefined ? FR : col;
    cuad([a, y0, zf(a) + d - 0.025], [b, y0, zf(b) + d - 0.025], [b, y1, zf(b) + d - 0.025], [a, y1, zf(a) + d - 0.025], 'vidrio', GL);
    prisma(a, b, y0, y0 + g, d - 0.08, ZB, 'metal', f);
    prisma(a, b, y1 - g, y1, d - 0.08, ZB, 'metal', f);
    prisma(a, a + g, y0, y1, d - 0.08, ZB, 'metal', f);
    prisma(b - g, b, y0, y1, d - 0.08, ZB, 'metal', f);
    for (const c of cortes) {
      const m = a + (b - a) * c;
      prisma(m - 0.025, m + 0.025, y0, y1, d - 0.07, ZB, 'metal', f);
    }
  };

  // ---------- Massing ----------
  caja(X0, X1, 0, 14.3, ZB, 9.3, 'liso', W);
  prisma(X0, 7.95, 3.4, 14.3, 0, ZB, 'liso', W);
  caja(X0, X1, 14.3, 16.9, 2.2, 9.3, 'liso', W);
  caja(3.1, 5.1, 0, 14.3, 9.3, 12.1, 'liso', W2);
  caja(X0, X1, 0, 14.3, 12.1, 16.55, 'liso', W2);
  // oblique rear wall
  const zr = x => 16.6 + (x - 0.1) * 0.78 / 8.3;
  cuad([X0, 0, zr(X0)], [X1, 0, zr(X1)], [X1, 14.3, zr(X1)], [X0, 14.3, zr(X0)], 'liso', W2);
  cuad([X1, 0, 16.55], [X1, 0, zr(X1)], [X1, 14.3, zr(X1)], [X1, 14.3, 16.55], 'liso', W2);
  cuad([X0, 0, 16.55], [X0, 0, zr(X0)], [X0, 14.3, zr(X0)], [X0, 14.3, 16.55], 'liso', W2);
  cuad([X0, 14.3, 16.55], [X1, 14.3, 16.55], [X1, 14.3, zr(X1)], [X0, 14.3, zr(X0)], 'liso', W2);

  // stone-clad pier at the right end
  prisma(7.95, X1, 0, 17.2, -0.08, 2.3, 'concreto', TAN);
  for (let y = 0.9; y < 17; y += 0.9) prisma(7.94, X1, y, y + 0.03, -0.09, ZB, 'liso', 0x877c68);

  // ---------- Ground floor ----------
  prisma(X0, 0.45, 0, 3.4, 0, ZB, 'liso', W);
  ventana('frente', 0.5, 4.6, 0.45, 3.05, 1.4, {vidrio: GL, marco: W, nx: 4});
  ventana('frente', 4.75, 6.2, 0.05, 3.05, 1.4, {vidrio: GL, marco: DK, nx: 2});
  prisma(0.45, 4.65, 0, 0.45, 0.35, ZB, 'liso', BR);
  prisma(6.3, 7.95, 0, 3.4, 0.05, ZB, 'liso', 0xb9a894);
  prisma(6.3, 7.95, 0, 0.75, 0, ZB, 'liso', BR);
  // white fascia and awning
  prisma(X0, 7.95, 3.15, 3.45, -0.12, ZB, 'liso', W);
  cuad([0.45, 3.35, zf(0.45) - 0.1], [6.3, 3.35, zf(6.3) - 0.1], [6.3, 2.95, zf(6.3) - 0.75], [0.45, 2.95, zf(0.45) - 0.75], 'liso', 0xeeeeea);
  cuad([0.45, 2.95, zf(0.45) - 0.75], [6.3, 2.95, zf(6.3) - 0.75], [6.3, 2.75, zf(6.3) - 0.75], [0.45, 2.75, zf(0.45) - 0.75], 'liso', 0xeeeeea);

  // ---------- Floor 2 ----------
  win(1.6, 7.6, 3.9, 5.55, [0.12, 0.3, 0.48, 0.66, 0.88], 0);
  prisma(1.5, 7.7, 3.8, 3.9, -0.1, ZB, 'liso', W2);

  // CAVALIER sign with blue crown
  const AZ = 0x25408f;
  caja(3.8, 5.6, 5.8, 6.55, 0.33, ZB, 'liso', W);
  aviso('frente', 3.85, 5.55, 5.83, 6.13, 0.315, 'CAVALIER', {fondo: W, tinta: AZ});
  pano('frente', 4.53, 4.87, 6.17, 6.23, 0.315, 'liso', AZ);
  for (let i = 0; i < 3; i++) {
    const c = 4.55 + i * 0.15;
    cuad([c - 0.05, 6.24, 0.315], [c + 0.05, 6.24, 0.315], [c + 0.07, 6.42, 0.315], [c - 0.07, 6.42, 0.315], 'liso', AZ);
  }

  // round "breathe" sign
  const cx = 0.85, cy = 5.65, R = 0.48;
  caja(cx - 0.32, cx + 0.32, cy - 0.32, cy + 0.32, -0.04, 0.5, 'liso', 0x17181a);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = a + Math.PI / 8, c = a + Math.PI / 4;
    const q = t => [cx + R * Math.cos(t), cy + R * Math.sin(t), -0.05];
    cuad([cx, cy, -0.05], q(a), q(b), q(c), 'liso', 0x17181a);
  }
  aviso('frente', cx - 0.4, cx + 0.4, cy - 0.12, cy + 0.12, -0.065, 'breathe', {fondo: 0x17181a, tinta: 0xf2f2f2});

  // ---------- Floor 3 ----------
  win(0.3, 1.5, 6.95, 7.55, [0.5], 0);
  win(1.65, 7.6, 6.95, 8.7, [0.1, 0.36, 0.63, 0.9], 0);
  prisma(0.2, 7.7, 6.85, 6.95, -0.1, ZB, 'liso', W2);

  // ---------- Floor 4 ----------
  win(0.45, 0.95, 9.75, 10.7, [], 0);
  win(0.98, 3.7, 9.75, 11.4, [0.33, 0.67], 0);
  win(3.8, 7.5, 9.75, 11.4, [0.28, 0.56, 0.86], 0);
  prisma(0.35, 7.6, 9.65, 9.75, -0.1, ZB, 'liso', W2);

  // ---------- Floor 5 ----------
  prisma(3.5, 7.95, 11.65, 12.4, -0.25, ZB, 'liso', W);
  prisma(X0, 3.5, 12.3, 12.4, -0.06, ZB, 'liso', W2);
  win(0.5, 1.05, 12.6, 13.75, [], 0, DK);
  win(1.4, 3.1, 12.6, 13.75, [0.33, 0.67], 0);
  // safety bars on the middle window
  for (let i = 1; i < 9; i++) {
    const x = 1.4 + i * 1.7 / 9;
    prisma(x - 0.012, x + 0.012, 12.6, 13.2, -0.1, ZB, 'metal', 0xc9b98a);
  }
  win(4.5, 6.3, 12.6, 13.75, [0.33, 0.67], 0);

  // ---------- Floor 6: recessed terrace and glazed enclosure ----------
  prisma(X0, 7.95, 14.3, 14.85, -0.04, ZB, 'liso', W);
  prisma(X0, 0.35, 14.85, 16.25, 0, 2.2, 'liso', W);
  prisma(3.75, 4.0, 14.85, 16.25, 0, 2.2, 'liso', W);
  prisma(X0, 4.0, 16.25, 16.9, 0, 2.2, 'liso', W);
  ventana('frente', 0.45, 3.65, 14.4, 16.2, 2.2, {vidrio: 0x30383c, marco: DK, nx: 4});
  prisma(0.35, 3.75, 15.1, 15.15, 0.04, zf(0.35) + 0.42, 'metal', DK);
  win(4.0, 7.95, 14.85, 16.3, [0.14, 0.3, 0.46, 0.64, 0.82], 0.2, GR);
  prisma(4.0, 7.95, 15.7, 15.75, 0.12, ZB, 'metal', GR);
  prisma(4.0, 7.95, 16.3, 16.45, 0.1, 2.2, 'metal', GR);

  // ---------- Roofs ----------
  techo(0.25, 8.25, 2.4, 9.15, 16.92, 'concreto', 0x8d8c88);
  caja(X0, X1, 16.9, 17.05, 9.15, 9.3, 'liso', W);
  caja(X0, 0.25, 16.9, 17.05, 2.2, 9.15, 'liso', W);
  caja(8.25, X1, 16.9, 17.05, 2.3, 9.15, 'liso', W);
  caja(4.0, 6.6, 16.9, 17.75, 3.4, 6.6, 'liso', W2);
  caja(3.9, 6.7, 17.75, 17.87, 3.3, 6.7, 'concreto', GR);
  caja(4.3, 4.35, 17.87, 18.3, 3.7, 3.75, 'metal', DK);
  caja(4.05, 4.6, 18.12, 18.16, 3.7, 3.75, 'metal', DK);
  techo(0.25, 8.25, 12.25, 16.4, 14.32, 'concreto', 0x8d8c88);
  techo(3.2, 5.0, 9.3, 12.1, 14.32, 'concreto', 0x8d8c88);
  caja(X0, X1, 14.3, 14.6, 12.1, 12.25, 'liso', W2);
  caja(X0, X1, 14.3, 14.6, 16.4, 16.55, 'liso', W2);
  caja(X0, 0.25, 14.3, 14.6, 12.25, 16.4, 'liso', W2);
  caja(8.25, X1, 14.3, 14.6, 12.25, 16.4, 'liso', W2);

  // ---------- Courtyards and rear ----------
  const pisos = [0.9, 4.0, 7.0, 9.8, 12.5];
  for (const y of pisos) {
    ventana('fondo', 0.7, 2.5, y, y + 1.4, 9.3, {vidrio: GL, marco: FR, nx: 2});
    ventana('fondo', 5.8, 7.8, y, y + 1.4, 9.3, {vidrio: GL, marco: FR, nx: 2});
    ventana('frente', 0.7, 2.5, y, y + 1.4, 12.1, {vidrio: GL, marco: FR, nx: 2});
    ventana('frente', 5.8, 7.8, y, y + 1.4, 12.1, {vidrio: GL, marco: FR, nx: 2});
    for (const [a, b] of [[0.8, 3.6], [4.9, 7.7]]) {
      const q = (x0, x1, y0, y1, d, mat, col) =>
        cuad([x0, y0, zr(x0) + d], [x1, y0, zr(x1) + d], [x1, y1, zr(x1) + d], [x0, y1, zr(x0) + d], mat, col);
      q(a - 0.07, b + 0.07, y - 0.07, y + 1.47, 0.02, 'metal', FR);
      for (let i = 0; i < 3; i++) {
        const s = (b - a) / 3;
        q(a + i * s + 0.025, a + (i + 1) * s - 0.025, y, y + 1.4, 0.04, 'vidrio', GL);
      }
    }
  }
  ventana('fondo', 0.9, 3.4, 14.95, 16.3, 9.3, {vidrio: GL, marco: FR, nx: 3});
  ventana('fondo', 5.1, 7.6, 14.95, 16.3, 9.3, {vidrio: GL, marco: FR, nx: 3});
}
