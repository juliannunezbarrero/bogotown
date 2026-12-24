export const medidas = { ancho: 13.6, fondo: 24.0, alto: 11.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xb27453, B2 = 0x9c6044, BG = 0x99614a;
  const MARCO = 0x2f2822, OSC = 0x343a40, CORT = 0xb4b8ba, PERS = 0x5e5042, MAD = 0x8a744c;
  const GRIS = 0x8b8780, SILL = 0xc9beb0, REJA = 0x26241f;
  const X0 = 0.1, X1 = 13.5, R = 0.25;
  const br = (a, b, c, d, e, f, col = B) => caja(a, b, c, d, e, f, 'ladrillo', col);

  // ---------- main volumes ----------
  br(X0, X1, 0, 2.3, 0.6, 14.9, BG);              // recessed ground floor
  br(X0 + R, X1, 2.3, 7.9, R, 14.9);              // upper floors core
  br(X0, X0 + R, 2.3, 8.3, 1.5, 14.9);            // left wall
  br(X1 - 0.2, X1, 7.9, 8.3, R, 14.9);            // right parapet
  br(X0 + R, X1 - 0.2, 7.9, 8.3, 14.7, 14.9);     // rear parapet
  techo(X0 + R, X1 - 0.2, R, 14.7, 7.92, 'concreto', GRIS);

  // ---------- front brick skin, windows truly recessed ----------
  const bandas = [[2.3, 3.4], [4.8, 6.1], [7.4, 8.3]];
  for (const [a, b] of bandas) {
    br(X0, X1, a, b, 0, R);
    br(X0, X0 + R, a, b, R, 1.5);
  }
  for (const [a, b] of [[3.4, 4.8], [6.1, 7.4]]) {
    br(2.75, 4.1, a, b, 0, R);
    br(9.75, 11.05, a, b, 0, R);
    br(13.0, X1, a, b, 0, R);
    // dark post of the corner window
    caja(0.2, 0.42, a, b, 0.1, 0.32, 'metal', MARCO);
  }

  // ---------- fourth floor ----------
  br(3.3, 10.7, 7.9, 10.5, R, 10);
  br(3.3, 10.7, 8.3, 8.7, 0, R);
  br(3.3, 10.7, 9.95, 10.8, 0, R);
  br(3.3, 4.15, 8.7, 9.95, 0, R);
  br(9.75, 10.7, 8.7, 9.95, 0, R);
  br(3.3, 3.5, 10.5, 10.8, R, 10);
  br(10.5, 10.7, 10.5, 10.8, R, 10);
  br(3.5, 10.5, 10.5, 10.8, 9.8, 10);
  techo(3.5, 10.5, R, 9.8, 10.52, 'concreto', GRIS);
  // set-back left part
  br(X0, 3.3, 7.9, 10.3, 2.6, 9.5);
  br(X0, 3.3, 10.3, 10.55, 2.6, 2.8);
  br(X0, 3.3, 10.3, 10.55, 9.3, 9.5);
  br(X0, 0.3, 10.3, 10.55, 2.8, 9.3);
  techo(0.3, 3.3, 2.8, 9.3, 10.32, 'concreto', GRIS);
  // stepped right part
  br(10.7, 11.4, 7.9, 10.25, 1.5, 9.5);
  br(11.4, 11.95, 7.9, 9.5, 2.6, 3.4);
  caja(11.35, 12.0, 9.5, 9.6, 2.55, 3.45, 'concreto', 0x9a9288);
  // chimney
  br(2.5, 3.5, 10.3, 11.2, 3.6, 4.3, B2);
  caja(2.45, 3.55, 11.2, 11.3, 3.55, 4.35, 'concreto', 0x6a5a50);

  // ---------- lower rear volumes with light well ----------
  br(0.8, 9.6, 0, 5.4, 14.9, 24);
  br(9.6, X1, 0, 5.4, 14.9, 16.8);
  br(9.6, X1, 0, 5.4, 19.9, 24);
  br(0.8, 1.0, 5.4, 5.75, 14.9, 24);
  br(1.0, X1, 5.4, 5.75, 23.8, 24);
  br(X1 - 0.2, X1, 5.4, 5.75, 19.9, 23.8);
  br(X1 - 0.2, X1, 5.4, 5.75, 14.9, 16.8);
  br(9.6, X1 - 0.2, 5.4, 5.75, 16.6, 16.8);
  br(9.6, X1 - 0.2, 5.4, 5.75, 19.9, 20.1);
  br(9.4, 9.6, 5.4, 5.75, 16.6, 20.1);
  techo(1.0, 9.4, 14.9, 23.8, 5.42, 'concreto', GRIS);
  techo(9.4, X1 - 0.2, 14.9, 16.6, 5.42, 'concreto', GRIS);
  techo(9.4, X1 - 0.2, 20.1, 23.8, 5.42, 'concreto', GRIS);

  // ---------- main facade windows ----------
  const vf = (a, b, c, d, vidrio, nx, ny = 1) =>
    ventana('frente', a, b, c, d, R, { vidrio, marco: MARCO, nx, ny, grosor: 0.07, saliente: 0.05 });
  // 2nd floor
  vf(0.42, 2.75, 3.4, 4.8, CORT, 2);
  vf(4.1, 7.55, 3.4, 4.8, CORT, 2);
  vf(7.55, 9.75, 3.4, 4.8, CORT, 1);
  vf(11.05, 13.0, 3.4, 4.8, OSC, 2);
  pano('frente', 11.14, 11.98, 4.0, 4.72, R - 0.03, 'liso', MAD);
  pano('frente', 12.07, 12.91, 4.0, 4.72, R - 0.03, 'liso', MAD);
  // 3rd floor
  vf(0.42, 2.75, 6.1, 7.4, PERS, 2);
  vf(4.1, 7.4, 6.1, 7.4, PERS, 2);
  vf(7.4, 9.75, 6.1, 7.4, OSC, 2);
  vf(11.05, 13.0, 6.1, 7.4, OSC, 2);
  pano('frente', 11.14, 12.91, 7.18, 7.32, R - 0.03, 'liso', 0xb9b7b0);
  // 4th floor
  vf(4.15, 7.3, 8.7, 9.95, 0x49443d, 2);
  vf(7.3, 9.75, 8.7, 9.95, CORT, 2);
  // side return of the corner windows
  ventana('izq', 0.32, 1.5, 3.4, 4.8, X0 + R, { vidrio: CORT, marco: MARCO, nx: 2, ny: 1 });
  ventana('izq', 0.32, 1.5, 6.1, 7.4, X0 + R, { vidrio: OSC, marco: MARCO, nx: 2, ny: 1 });

  // sills and soldier courses
  for (const y of [3.4, 6.1]) {
    br(X0, 2.8, y - 0.1, y + 0.02, -0.06, R, B2);
    br(0.04, X0 + R, y - 0.1, y + 0.02, 0, 1.55, B2);
    br(4.0, 9.85, y - 0.1, y + 0.02, -0.05, R, B2);
    caja(10.98, 13.07, y - 0.1, y + 0.02, -0.07, R, 'concreto', SILL);
  }
  br(4.05, 9.85, 8.6, 8.72, -0.05, R, B2);
  for (const y of [4.8, 7.4]) {
    br(4.0, 9.85, y, y + 0.2, -0.02, 0.1, B2);
    br(10.98, 13.07, y, y + 0.2, -0.02, 0.1, B2);
    br(X0, 2.8, y, y + 0.2, -0.02, 0.1, B2);
  }
  br(4.05, 9.85, 9.95, 10.15, -0.02, 0.1, B2);
  br(X0, X1, 2.3, 2.5, -0.02, 0.1, B2);
  br(X0, 3.3, 8.18, 8.32, -0.03, R, B2);
  br(10.7, X1, 8.18, 8.32, -0.03, R, B2);
  br(3.3, 10.7, 10.68, 10.82, -0.03, R, B2);

  // downpipe and white conduit on the joints
  caja(3.17, 3.25, 2.3, 8.3, -0.06, 0.02, 'metal', 0x7a4a38);
  caja(10.66, 10.7, 2.3, 10.68, -0.04, 0.02, 'metal', 0xc9c2ba);

  // ---------- ground floor ----------
  const g = { marco: MARCO, saliente: 0.05 };
  ventana('frente', 1.7, 3.3, 0.9, 2.2, 0.6, { ...g, vidrio: 0x8d9294, nx: 3, ny: 3 });
  ventana('frente', 5.0, 7.7, 0.9, 2.2, 0.6, { ...g, vidrio: 0x9da2a3, nx: 3, ny: 1 });
  ventana('frente', 7.7, 9.8, 0.9, 2.2, 0.6, { ...g, vidrio: OSC, nx: 2, ny: 1 });
  ventana('frente', 11.0, 13.1, 0.9, 2.2, 0.6, { ...g, vidrio: OSC, nx: 2, ny: 1 });
  for (const [a, b] of [[1.7, 3.3], [5.0, 9.8], [11.0, 13.1]]) {
    br(a - 0.08, b + 0.08, 0.78, 0.9, 0.48, 0.62, B2);
    baranda('frente', a, b, 0.9, 0.53, { alto: 1.28, color: REJA, cada: 0.16 });
  }

  // small signs
  aviso('frente', 0.2, 0.65, 2.62, 2.84, -0.03, 'CALLE', { fondo: 0x2f7f86, tinta: 0xffffff });
  aviso('frente', 5.15, 5.65, 2.8, 3.12, -0.03, 'VENDO', { fondo: 0xe0c030, tinta: 0x1d4f8a });

  // ---------- terraces ----------
  const rl = { alto: 0.6, color: REJA, cada: 0.16 };
  baranda('frente', X0 + 0.05, 3.3, 8.3, 0.12, rl);
  baranda('izq', 0.12, 2.6, 8.3, 0.2, rl);
  baranda('frente', 10.7, X1 - 0.05, 8.3, 0.12, rl);
  baranda('der', 0.12, 9.5, 8.3, X1 - 0.1, rl);
  ventana('frente', 0.7, 2.6, 8.75, 9.85, 2.6, { vidrio: 0x6d7b80, marco: MARCO, nx: 2, ny: 1 });
  ventana('izq', 0.8, 2.2, 7.95, 9.9, 3.3, { vidrio: 0x59656a, marco: MARCO, nx: 2, ny: 1 });
  ventana('der', 4.2, 6.2, 7.95, 9.8, 11.4, { vidrio: OSC, marco: MARCO, nx: 2, ny: 1 });
  // flower pots on the left parapet
  for (const x of [1.5, 2.6]) {
    caja(x, x + 0.25, 8.3, 8.55, 0.02, 0.22, 'liso', 0xa83a55);
  }

  // ---------- left side ----------
  const vs = (a, b, c, d, vidrio, p = X0) => {
    ventana('izq', a, b, c, d, p, { vidrio, marco: MARCO, nx: 2, ny: 1, saliente: 0.05 });
    br(p - 0.06, p + 0.05, c - 0.1, c, a - 0.05, b + 0.05, B2);
  };
  for (const [y0, y1] of [[3.4, 4.8], [6.1, 7.4]]) {
    vs(4.4, 5.9, y0, y1, OSC);
    vs(8.2, 9.9, y0, y1, 0x59605f);
    vs(12.0, 13.6, y0, y1, OSC);
  }
  vs(4.4, 5.9, 8.75, 9.9, OSC);
  vs(4.4, 5.9, 1.0, 2.1, OSC);
  vs(8.2, 9.9, 1.0, 2.1, OSC);
  for (const y of [1.0, 3.5]) {
    vs(16.4, 18.0, y, y + 1.2, OSC, 0.8);
    vs(20.4, 22.0, y, y + 1.2, OSC, 0.8);
  }

  // ---------- back and light well ----------
  const vb = (a, b, c, d, p) =>
    ventana('fondo', a, b, c, d, p, { vidrio: 0x4c565c, marco: MARCO, nx: 2, ny: 1, saliente: 0.05 });
  // rear wall stays inside the lot: frames are set in a shallow band
  for (const y of [1.0, 3.5]) {
    for (const x of [1.8, 5.0, 8.0, 11.0]) {
      pano('fondo', x, x + 1.8, y, y + 1.25, 24.01, 'metal', MARCO);
      pano('fondo', x + 0.07, x + 0.87, y + 0.07, y + 1.18, 24.02, 'vidrio', 0x4c565c);
      pano('fondo', x + 0.93, x + 1.73, y + 0.07, y + 1.18, 24.02, 'vidrio', 0x4c565c);
    }
    vb(10.6, 12.4, y, y + 1.2, 16.8);
    ventana('der', 17.5, 19.2, y, y + 1.2, 9.6, { vidrio: 0x4c565c, marco: MARCO, nx: 2, ny: 1 });
  }
  for (const x of [1.8, 5.6, 9.8]) vb(x, x + 2.0, 6.1, 7.4, 14.9);
  vb(4.4, 6.4, 8.75, 9.9, 10);
  vb(7.6, 9.6, 8.75, 9.9, 10);
  vb(0.9, 2.5, 8.75, 9.9, 9.5);
}
