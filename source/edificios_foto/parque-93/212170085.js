export const medidas = { ancho: 9.0, fondo: 28.8, alto: 26.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25262a, NEGRO2 = 0x303136, GRIS = 0x85888a, GRIS2 = 0x6c7072;
  const BLANCO = 0xd5d9d8, VERDE = 0x9db8b2, AZUL = 0x82a0ae, OSC = 0x3b4a52, ALU = 0xb4bcbc;
  const X = 0.5; // left wall plane; the corner glass box projects to x = 0

  // ---------- massing ----------
  caja(X, 9, 0, 23.9, 0, 4.5, 'ladrillo', NEGRO);
  caja(X, 9, 0, 26, 4.5, 10, 'ladrillo', NEGRO);
  caja(X + 0.15, 9, 0, 25.6, 10, 15.2, 'concreto', GRIS2);
  caja(X, 9, 0, 22.4, 15.2, 28.8, 'concreto', GRIS);
  caja(X - 0.05, 9, 0, 0.6, -0.05, 10, 'concreto', 0x55575a);

  // ---------- projecting glass box, upper front corner ----------
  const bx1 = 5.6, bz0 = -0.7, bz1 = 3.6, by0 = 16.7, by1 = 23.6;
  caja(0.06, bx1 - 0.06, by0 + 0.05, by1 - 0.05, bz0 + 0.06, bz1 - 0.06, 'liso', 0x60706f);
  caja(0, bx1, by0, by0 + 0.28, bz0, bz1, 'metal', ALU);
  caja(0, bx1, by1 - 0.28, by1, bz0, bz1, 'metal', ALU);
  for (const c of [[0, bz0], [bx1 - 0.2, bz0], [0, bz1 - 0.2]])
    caja(c[0], c[0] + 0.2, by0, by1, c[1], c[1] + 0.2, 'metal', ALU);
  const niveles = [[by0 + 0.28, 18.0], [18.0, 20.05], [20.05, 21.2], [21.2, by1 - 0.28]];
  niveles.forEach((n, i) => {
    const v = i % 2 ? VERDE : 0x87a39f;
    ventana('izq', bz0 + 0.2, bz1 - 0.2, n[0], n[1], 0.06, {vidrio: v, marco: ALU, grosor: 0.06, saliente: 0.04, nx: 3, ny: 1});
    ventana('frente', 0.2, bx1 - 0.2, n[0], n[1], bz0 + 0.06, {vidrio: i % 2 ? AZUL : 0x708f9d, marco: ALU, grosor: 0.06, saliente: 0.04, nx: 4, ny: 1});
  });

  // ---------- left side: staggered horizontal windows in black wall ----------
  const tira = (a0, a1, y0, y1, nx) =>
    ventana('izq', a0, a1, y0, y1, X, {vidrio: 0xa9b9bd, marco: BLANCO, grosor: 0.14, saliente: 0.12, nx: nx, ny: 1});
  tira(4.2, 8.6, 14.8, 16.2, 4);
  tira(0.4, 4.0, 12.0, 13.4, 3);
  tira(3.2, 8.4, 9.0, 10.4, 4);
  tira(0.4, 3.4, 5.6, 7.4, 3);
  tira(5.0, 8.8, 5.8, 7.1, 3);
  tira(6.3, 7.4, 18.3, 22.6, 1);
  tira(8.4, 9.4, 11.8, 13.2, 1);
  tira(1.0, 4.4, 1.2, 3.0, 3);

  // ---------- left side: greenish curtain wall ----------
  rejilla(10.15, 15.05, 3.4, 25.3, 1, 7, (a0, a1, y0, y1, i, j) => {
    ventana('izq', a0, a1, y0 + 0.4, y1, X + 0.15, {vidrio: j % 2 ? VERDE : 0x829d99, marco: ALU, grosor: 0.07, saliente: 0.06, nx: 4, ny: 2});
    pano('izq', a0, a1, y0, y0 + 0.4, X + 0.12, 'liso', 0x5f706d);
  });
  ventana('izq', 10.4, 14.8, 0.7, 3.1, X + 0.15, {vidrio: OSC, marco: 0x4a4d50, nx: 4});

  // ---------- left side: rear grey volume ----------
  for (let k = 1; k < 7; k++) {
    const y = k * 3.2;
    caja(X - 0.05, X + 0.05, y - 0.12, y + 0.12, 15.2, 28.8, 'concreto', 0x9b9e9f);
    rejilla(15.8, 28.2, y + 0.9, y + 2.5, 4, 1, (a0, a1, y0, y1) =>
      ventana('izq', a0, a1, y0, y1, X, {vidrio: 0x6f848c, marco: 0x4a4d50, nx: 2}), {margenX: 0.45, margenY: 0});
  }

  // ---------- main facade ----------
  const frente = (a0, a1, y0, y1, nx) =>
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: AZUL, marco: BLANCO, grosor: 0.14, saliente: 0.12, nx: nx, ny: 1});
  frente(0.8, 5.4, 12.0, 13.6, 4);
  frente(6.1, 8.6, 13.6, 16.0, 2);
  frente(3.4, 8.6, 9.0, 10.6, 4);
  frente(0.8, 5.0, 5.6, 7.5, 4);
  frente(5.7, 8.6, 5.6, 7.5, 2);
  frente(6.2, 8.6, 17.3, 19.0, 2);
  frente(6.2, 8.6, 20.6, 22.3, 2);
  frente(0.8, 2.6, 9.0, 10.6, 1);
  frente(0.8, 5.4, 14.8, 16.1, 4);
  // ground floor: glazed lobby, door and canopy
  ventana('frente', 0.9, 4.6, 0.6, 3.2, 0, {vidrio: OSC, marco: 0x55595c, nx: 3, ny: 1});
  ventana('frente', 4.9, 6.7, 0.05, 3.0, -0.05, {vidrio: 0x526872, marco: ALU, grosor: 0.09, nx: 2});
  pano('frente', 7.0, 8.7, 0.05, 3.0, -0.07, 'metal', 0x44474b);
  for (let i = 1; i < 6; i++) caja(7.0, 8.7, i * 0.5, i * 0.5 + 0.04, -0.1, 0, 'metal', 0x5d6165);
  caja(4.6, 8.9, 3.3, 3.5, -1.0, 0.1, 'metal', 0x4c4f53);

  // ---------- right party wall ----------
  for (let k = 1; k < 7; k++)
    pano('der', 15.2, 28.8, k * 3.2 - 0.1, k * 3.2 + 0.1, 9, 'concreto', 0x9b9e9f);

  // ---------- back ----------
  for (let k = 0; k < 7; k++)
    rejilla(X + 0.3, 8.7, k * 3.2 + 0.9, k * 3.2 + 2.6, 3, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 28.8, {vidrio: 0x6f848c, marco: 0x4a4d50, nx: 2}), {margenX: 0.3, margenY: 0});

  // ---------- roofs, parapets, equipment ----------
  const pretil = (x0, x1, z0, z1, y, h, c) => {
    const t = 0.18;
    caja(x0, x1, y, y + h, z0, z0 + t, 'concreto', c);
    caja(x0, x1, y, y + h, z1 - t, z1, 'concreto', c);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'concreto', c);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'concreto', c);
  };
  techo(X + 0.1, 8.9, 0.1, 4.45, 23.92, 'concreto', 0x77797a);
  techo(X + 0.1, 8.9, 4.6, 9.9, 26.02, 'concreto', 0x77797a);
  techo(X + 0.2, 8.9, 10.1, 15.1, 25.62, 'concreto', 0x808283);
  techo(X + 0.1, 8.9, 15.3, 28.7, 22.42, 'concreto', 0x8b8d8d);
  pretil(X, 9, 0, 4.5, 23.9, 0.3, NEGRO2);
  pretil(X, 9, 4.5, 10, 26, 0.4, NEGRO2);
  pretil(X + 0.15, 9, 10, 15.2, 25.6, 0.4, GRIS2);
  pretil(X, 9, 15.2, 28.8, 22.4, 0.6, GRIS);
  // air-conditioning unit visible above the glass box
  caja(0.9, 2.3, 23.9, 25.3, 2.0, 3.7, 'metal', 0xb9bdbb);
  rejilla(2.1, 3.6, 24.3, 25.2, 2, 1, (a0, a1, y0, y1) =>
    pano('izq', a0, a1, y0, y1, 0.88, 'metal', 0x3d4144), {margenX: 0.08, margenY: 0.06});
  // rear roof plant
  caja(5.2, 8.2, 22.4, 24.8, 17, 20.5, 'concreto', GRIS2);
  caja(2.0, 3.6, 22.4, 23.6, 22, 23.8, 'metal', 0xa9adac);
  caja(2.0, 3.6, 22.4, 23.6, 24.6, 26.4, 'metal', 0xa9adac);
}
