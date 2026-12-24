export const medidas = { ancho: 13.6, fondo: 21.9, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x2f3238, BLANCO = 0xdcdbd5, GRIS = 0xa9aaa8, MURO = 0xb3afa6;
  const NEGRO = 0x26282b, VID = 0x46535a, MARCO = 0x3a3d41;
  const X0 = 0.2, X1 = 13.6, H = 7.6, HF = 6.0, ZP = 0.35;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 6.9, 1.8, 16.2, 'concreto', MURO);
  caja(X0, 5.0, 0, 5.6, 16.2, 21.6, 'concreto', MURO);
  caja(10.05, X1, 0, 5.6, 16.2, 21.6, 'concreto', MURO);

  // front band, leaving the entrance recess open
  caja(X0, 6.6, 0, HF, ZP, 1.8, 'liso', BLANCO);
  caja(6.6, 11.5, 3.2, HF, ZP, 1.8, 'liso', BLANCO);
  caja(11.5, X1, 0, HF, ZP, 1.8, 'liso', GRIS);

  // dark fascia across the top
  caja(X0, X1, HF, H, 0.1, 1.8, 'liso', OSC);
  caja(X0, X1, H - 0.1, H, 0.06, 0.1, 'metal', 0x44484f);

  // dark left frame with a slanted inner edge
  const xb = 0.65, xt = 1.55, zf = 0.1;
  caja(X0, 0.5, 0, HF, zf, ZP, 'liso', OSC);
  cuad([X0, 0, zf - 0.01], [xb, 0, zf - 0.01], [xt, HF, zf - 0.01], [X0, HF, zf - 0.01], 'liso', OSC);
  cuad([xb, 0, zf - 0.01], [xb, 0, ZP], [xt, HF, ZP], [xt, HF, zf - 0.01], 'liso', 0x25282d);

  // dark plinth
  caja(xb, 6.1, 0, 0.35, 0.2, ZP, 'liso', OSC);

  // ---------- perforated screen ----------
  const borde = y => xb + (xt - xb) * y / HF;
  const pl = y => 2.0 + (y - 1.6) * 0.1;
  const pr = y => 5.25 - (y - 1.6) * 0.1;
  const c = 0.17;
  for (let j = 0; j < 32; j++) {
    const y = 0.45 + j * c;
    for (let i = 0; i < 65; i++) {
      const x = 0.75 + i * c;
      if (x < borde(y + c) + 0.08 || x + c > 11.85) continue;
      if (x + c > 6.05 && y < 3.65) continue;
      if (y + c > 1.55 && y < 4.55 && x + c > pl(y) - 0.08 && x < pr(y) + 0.08) continue;
      const h = (i * 73 + j * 151 + i * j * 37 + ((i * i * 19 + j * j * 11) % 23) * 7) % 100;
      if (h > 60) continue;
      const w = h % 3 === 0 ? 0.16 : 0.115;
      pano('frente', x, x + w, y, y + 0.115, ZP - 0.012, 'liso', NEGRO);
    }
  }

  // blank white tilted panel standing proud of the screen
  const a = [pl(1.6), 1.6], b = [pr(1.6), 1.6], d = [pr(4.5), 4.5], e = [pl(4.5), 4.5];
  const zq = 0.12, pts = [a, b, d, e];
  cuad([a[0], a[1], zq], [b[0], b[1], zq], [d[0], d[1], zq], [e[0], e[1], zq], 'liso', 0xe9e9e6);
  for (let i = 0; i < 4; i++) {
    const p = pts[i], q = pts[(i + 1) % 4];
    cuad([p[0], p[1], zq], [q[0], q[1], zq], [q[0], q[1], ZP], [p[0], p[1], ZP], 'liso', 0xb9bab8);
  }

  // ---------- projecting entrance portal ----------
  caja(6.1, 6.6, 0, 3.6, -0.15, ZP, 'liso', 0xc3c4c2);
  caja(11.5, 11.9, 0, 3.6, -0.15, ZP, 'liso', 0xc3c4c2);
  caja(6.6, 11.5, 3.2, 3.6, -0.15, ZP, 'liso', 0xc3c4c2);
  // recess: floor and shopfront glazing
  caja(6.6, 11.5, 0, 0.06, -0.1, 1.8, 'concreto', 0x8f8f8b);
  ventana('frente', 6.65, 8.25, 0.06, 3.15, 1.8, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  ventana('frente', 8.25, 9.85, 0.06, 2.4, 1.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 1, grosor: 0.09});
  ventana('frente', 8.25, 9.85, 2.4, 3.15, 1.8, {vidrio: VID, marco: MARCO});
  ventana('frente', 9.85, 11.45, 0.06, 3.15, 1.8, {vidrio: VID, marco: MARCO, nx: 1, ny: 2});
  caja(8.93, 8.97, 0.9, 1.5, 1.66, 1.8, 'metal', 0xb8babc);
  caja(9.13, 9.17, 0.9, 1.5, 1.66, 1.8, 'metal', 0xb8babc);

  // grey end pier with panel joints
  caja(11.9, X1, 0, HF, 0.08, ZP, 'liso', GRIS);
  for (let k = 1; k < 4; k++) {
    pano('frente', 11.9, X1, k * 1.5 - 0.015, k * 1.5 + 0.015, 0.07, 'liso', 0x85878a);
  }

  // sign on the fascia
  aviso('frente', 9.2, 11.4, 6.4, 7.2, 0.08, 'ARCA', {fondo: OSC, tinta: 0xf4f4f2});

  // ---------- roof ----------
  caja(X0, X0 + 0.2, 6.9, H, 1.8, 16.2, 'liso', OSC);
  caja(X1 - 0.2, X1, 6.9, H, 1.8, 16.2, 'liso', OSC);
  caja(X0 + 0.2, X1 - 0.2, 6.9, 7.3, 16.0, 16.2, 'concreto', MURO);
  techo(X0 + 0.2, X1 - 0.2, 1.8, 16.0, 6.92, 'metal', 0x92979a);
  for (let i = 1; i < 13; i++) {
    caja(X0 + i, X0 + i + 0.05, 6.9, 6.98, 1.8, 16.0, 'metal', 0x7f8487);
  }
  for (let i = 0; i < 3; i++) {
    const x = 2.4 + i * 4;
    caja(x, x + 1.2, 6.9, 7.1, 5, 12, 'metal', 0xa5a9ab);
    techo(x + 0.08, x + 1.12, 5.08, 11.92, 7.11, 'vidrio', 0x9fb0b5);
  }
  // rear wings: roofs and low parapets
  for (const [l, r] of [[X0, 5.0], [10.05, X1]]) {
    techo(l, r, 16.2, 21.6, 5.61, 'metal', 0x8b8f91);
    caja(l, l + 0.15, 5.6, 5.9, 16.2, 21.6, 'concreto', MURO);
    caja(r - 0.15, r, 5.6, 5.9, 16.2, 21.6, 'concreto', MURO);
    caja(l + 0.15, r - 0.15, 5.6, 5.9, 21.45, 21.6, 'concreto', MURO);
  }

  // ---------- back and rear courtyard ----------
  const vb = {vidrio: 0x55636a, marco: 0x55585b, nx: 2, ny: 1};
  ventana('fondo', 0.9, 2.3, 3.6, 4.8, 21.6, vb);
  ventana('fondo', 2.9, 4.3, 3.6, 4.8, 21.6, vb);
  ventana('fondo', 0.9, 2.3, 1.0, 2.2, 21.6, vb);
  pano('fondo', 3.1, 4.1, 0, 2.2, 21.62, 'metal', 0x5b5f63);
  ventana('fondo', 11.0, 12.6, 3.6, 4.8, 21.6, vb);
  ventana('fondo', 11.0, 12.6, 1.0, 2.2, 21.6, vb);
  rejilla(5.2, 9.9, 0.3, 6.2, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.2, vb);
  }, {margenX: 0.2, margenY: 0.5});
  ventana('der', 17.6, 20.0, 3.4, 4.8, 5.0, vb);
  ventana('izq', 17.6, 20.0, 3.4, 4.8, 10.05, vb);

  // structural joints on the blank party walls
  for (let z = 5; z < 16; z += 5) {
    pano('izq', z, z + 0.05, 0, 6.9, X0 - 0.01, 'liso', 0x8f8c85);
    pano('der', z, z + 0.05, 0, 6.9, X1 - 0.001 + 0.001, 'liso', 0x8f8c85);
  }
}
