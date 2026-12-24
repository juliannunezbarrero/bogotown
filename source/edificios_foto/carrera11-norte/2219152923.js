export const medidas = { ancho: 17.7, fondo: 24, alto: 16.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0694a, BR2 = 0x9c5a3e, WH = 0xdcdcd8, GR = 0x8f9090, DK = 0x3c3d40;
  const GL = 0x6f7d86, GD = 0x3f474d, GC = 0xaeb8ba, FR = 0xe4e4e0;
  const F = [3.2, 5.95, 8.7, 11.4];
  const R = 14.1, Z = 1.5;

  // ---------- main volumes ----------
  caja(0.1, 16.5, 0, R, Z, 23.9, 'ladrillo', BR);
  caja(16.5, 17.4, 0, R, 4.2, 15, 'ladrillo', BR);
  caja(16.5, 17.55, 0, R, 15, 23.9, 'liso', WH);
  techo(0.35, 16.5, 1.8, 23.7, R + 0.02, 'concreto', GR);
  techo(16.5, 17.2, 6, 23.7, R + 0.02, 'concreto', GR);

  // parapets
  caja(0.1, 4.9, R, 14.8, Z, 1.75, 'ladrillo', BR);
  caja(0.06, 4.9, 14.8, 14.9, Z - 0.05, 1.8, 'concreto', 0x77706a);
  caja(0.1, 0.35, R, 14.8, 1.75, 23.9, 'ladrillo', BR);
  caja(0.35, 12, R, 14.8, 23.65, 23.9, 'ladrillo', BR);
  caja(12, 17.55, R, 14.8, 23.65, 23.9, 'liso', WH);
  caja(17.3, 17.55, R, 14.8, 15, 23.65, 'liso', WH);
  // brick side parapet with small square openings
  caja(17.15, 17.4, R, 14.35, 6, 15, 'ladrillo', BR);
  caja(17.15, 17.4, 14.6, 14.85, 6, 15, 'ladrillo', BR);
  for (let i = 0; i < 10; i++) {
    const z = 6 + i * 0.955;
    caja(17.15, 17.4, 14.35, 14.6, z, z + 0.4, 'ladrillo', BR);
  }

  // ---------- projecting central bay with taller perforated parapet ----------
  caja(4.9, 10.6, 0, R, 1.15, Z, 'ladrillo', BR);
  caja(4.9, 10.6, R, 14.95, 1.15, 1.5, 'ladrillo', BR);
  caja(4.9, 10.6, 15.17, 15.5, 1.15, 1.5, 'ladrillo', BR);
  for (let i = 0; i < 6; i++) {
    const w = 0.55, x = 4.9 + i * (5.7 - w) / 5;
    caja(x, x + w, 14.95, 15.17, 1.15, 1.5, 'ladrillo', BR);
  }
  caja(4.9, 5.15, R, 15.5, 1.5, 3.2, 'ladrillo', BR);
  caja(10.35, 10.6, R, 15.5, 1.5, 3.2, 'ladrillo', BR);

  // ---------- windows of the left brick part ----------
  for (let k = 0; k < 4; k++) {
    const s = F[k] + 1.05, t = F[k] + 2.48;
    ventana('frente', 0.65, 3.45, s, t, Z, {vidrio: k % 2 ? GC : GL, marco: FR, nx: 3});
    caja(0.55, 3.55, s - 0.1, s, Z - 0.1, Z, 'ladrillo', BR2);
    if (k === 3) ventana('frente', 3.9, 4.65, 13.2, 13.88, Z, {vidrio: GL, marco: FR});
    if (k >= 2) {
      ventana('frente', 5.4, 7.95, s, t, 1.15, {vidrio: GL, marco: FR, nx: 3});
      ventana('frente', 8.9, 10.05, s, t, 1.15, {vidrio: GC, marco: FR, nx: 2, ny: 2});
      caja(5.3, 8.05, s - 0.1, s, 1.05, 1.15, 'ladrillo', BR2);
      caja(8.8, 10.15, s - 0.1, s, 1.05, 1.15, 'ladrillo', BR2);
      pano('frente', 9.3, 9.6, s - 0.6, s - 0.35, 1.13, 'liso', 0xd2c4b6);
    }
  }

  // ---------- low front volume with glazed gallery on top ----------
  caja(5.9, 12, 0, 7.15, 0, Z, 'ladrillo', BR);
  caja(6.1, 11.9, 7.15, 8.4, 0.2, Z, 'liso', FR);
  caja(5.95, 12, 8.4, 8.55, 0.05, Z, 'liso', WH);
  ventana('frente', 6.2, 9, 7.25, 8.35, 0.2, {vidrio: GL, marco: FR, nx: 4});
  ventana('frente', 9.05, 11.8, 7.25, 8.35, 0.2, {vidrio: GL, marco: FR, nx: 4});
  ventana('der', 0.3, 1.35, 7.25, 8.35, 11.9, {vidrio: GL, marco: FR});
  ventana('izq', 0.3, 1.1, 7.25, 8.35, 6.1, {vidrio: GL, marco: FR});

  // ---------- narrow white column with windows ----------
  caja(10.6, 12.3, 3.2, R, 1.38, Z, 'liso', WH);
  ventana('frente', 10.75, 12.15, 11.55, 13.75, 1.38, {vidrio: GL, marco: DK, nx: 2, ny: 2});
  baranda('frente', 10.7, 12.2, 11.5, 1.32, {alto: 0.9, color: 0x6c6e70, cada: 0.2});
  caja(10.6, 12.3, 11.4, 11.5, 1.25, 1.38, 'liso', WH);
  ventana('frente', 10.75, 12.15, 8.85, 10.7, 1.38, {vidrio: GD, marco: DK, nx: 2, ny: 2});

  // ---------- glazed corner bay ----------
  caja(12.3, 12.5, 3.2, R, 1.3, Z, 'liso', WH);
  for (let k = 0; k < 4; k++) {
    const f = F[k], col = [GL, GC, GD, GC][k], mc = k === 2 ? 0x5a4a42 : FR;
    if (k === 0) {
      // lower window with slim canopy
      ventana('frente', 12.6, 14.6, 3.9, 5.5, Z, {vidrio: GL, marco: FR, nx: 3});
      caja(12.3, 14.9, 5.6, 5.72, 0.7, Z, 'liso', WH);
      ventana('frente', 15.1, 16.4, 3.35, 5.5, Z, {vidrio: GD, marco: FR, nx: 2});
    } else {
      ventana('frente', 12.55, 16.45, f + 0.3, f + 2.35, Z,
        {vidrio: col, marco: mc, nx: 4, ny: 2});
    }
    ventana('der', 1.6, 4.1, f + (k === 3 ? 0.3 : 0.08), f + 2.35, 16.5,
      {vidrio: k === 2 ? GD : GL, marco: mc, nx: 3});
    // floor bands
    if (k > 0) caja(12.5, 16.56, f - 0.35, f + 0.24, 1.4, Z, k === 3 ? 'liso' : 'ladrillo', k === 3 ? WH : BR);
    if (k < 3) {
      caja(16.5, 17.62, f - 0.28, f, 1.35, 4.2, k === 2 ? 'liso' : 'ladrillo', k === 2 ? 0xc9b8a8 : BR);
      baranda('der', 1.42, 4.2, f, 17.55, {alto: 0.95, color: 0x8a8c8e, cada: 0.22});
      baranda('frente', 16.5, 17.55, f, 1.42, {alto: 0.95, color: 0x8a8c8e, cada: 0.22});
    }
  }
  caja(16.5, 16.58, 11.1, 11.65, 1.4, 4.2, 'liso', WH);

  // white overhanging roof with dark edge
  caja(10.6, 17.6, R, 14.65, 1.0, 4.2, 'liso', WH);
  caja(10.6, 17.68, 14.65, 14.8, 0.9, 4.2, 'metal', 0x55585b);

  // ---------- chimney ----------
  caja(16.2, 17.62, 0, 16, 4.2, 6, 'ladrillo', BR);
  caja(16.15, 17.68, 16, 16.3, 4.15, 6.05, 'concreto', DK);

  // ---------- right side, brick section ----------
  for (let k = 0; k < 4; k++) {
    const f = F[k];
    caja(17.4, 17.47, f - 0.16, f + 0.06, 6, 15, 'liso', 0xc9b8a8);
    if (k === 3) {
      ventana('der', 6.8, 10.1, f + 0.9, f + 2.35, 17.4, {vidrio: GL, marco: FR, nx: 3});
      ventana('der', 11, 14.5, f + 0.1, f + 2.35, 17.4, {vidrio: GD, marco: FR, nx: 4});
      caja(17.4, 17.64, f - 0.12, f + 0.08, 10.8, 14.8, 'liso', WH);
      baranda('der', 10.85, 14.75, f + 0.08, 17.6, {alto: 0.95, color: 0x55585b, cada: 0.25});
    } else {
      ventana('der', 6.8, 10.1, f + 0.65, f + 2.35, 17.4, {vidrio: k === 1 ? GC : GL, marco: FR, nx: 3});
      ventana('der', 11, 14.5, f + 0.65, f + 2.35, 17.4, {vidrio: k === 1 ? GL : GC, marco: FR, nx: 4});
    }
  }

  // ---------- right side, white section ----------
  for (let k = 0; k < 4; k++) {
    const f = F[k];
    ventana('der', 15.9, 20.1, f + 0.65, f + 2.3, 17.55, {vidrio: k === 3 ? GC : GL, marco: 0x77797b, nx: 4});
    ventana('der', 21.2, 23.3, f + 0.65, f + 2.3, 17.55, {vidrio: GL, marco: 0x77797b, nx: 2});
    caja(17.55, 17.65, f - 0.1, f + 0.02, 15, 23.9, 'liso', 0xb9bab8);
  }
  caja(17.55, 17.68, 14.3, 14.8, 20.6, 23.9, 'liso', WH);

  // ---------- ground floor ----------
  caja(0.1, 4.9, 0, 0.45, 1.42, Z, 'concreto', GR);
  ventana('frente', 0.65, 3.45, 1.0, 2.5, Z, {vidrio: GD, marco: FR, nx: 3});
  // garage door in the front volume
  pano('frente', 6.5, 9.7, 0, 2.4, -0.02, 'metal', 0x5b5d5f);
  for (let i = 1; i < 6; i++) caja(6.5, 9.7, i * 0.4 - 0.02, i * 0.4 + 0.02, -0.05, 0, 'metal', 0x46484a);
  ventana('frente', 10.3, 11.6, 1.0, 2.4, 0, {vidrio: GD, marco: FR, nx: 2});
  // small windows of the brick front volume
  ventana('frente', 6.6, 8.2, 4.3, 5.5, 0, {vidrio: GL, marco: FR, nx: 2});
  // entrance
  ventana('frente', 12.6, 14.4, 0.05, 2.45, Z, {vidrio: GD, marco: DK, nx: 2});
  caja(12.2, 14.8, 2.6, 2.75, 0.5, Z, 'concreto', 0xb5b2ac);
  ventana('frente', 15, 16.3, 0.6, 2.45, Z, {vidrio: GL, marco: FR, nx: 2});
  ventana('der', 1.8, 4, 0.6, 2.45, 16.5, {vidrio: GL, marco: FR, nx: 2});
  // side ground floor
  caja(17.4, 17.48, 0, 0.45, 6, 15, 'concreto', GR);
  ventana('der', 6.8, 10.1, 0.9, 2.5, 17.4, {vidrio: GD, marco: FR, nx: 3});
  ventana('der', 11, 14.5, 0.9, 2.5, 17.4, {vidrio: GD, marco: FR, nx: 4});
  ventana('der', 15.9, 20.1, 0.9, 2.5, 17.55, {vidrio: GD, marco: 0x77797b, nx: 4});
  ventana('der', 21.4, 23.1, 0.05, 2.45, 17.55, {vidrio: GD, marco: DK, nx: 2});

  // ---------- back ----------
  for (let k = 0; k < 4; k++) {
    const f = F[k];
    rejilla(0.6, 16.9, f + 0.95, f + 2.35, 5, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, 23.9, {vidrio: i % 2 ? GC : GL, marco: FR, nx: 2});
    }, {margenX: 0.5, margenY: 0});
  }
  ventana('fondo', 2, 4.4, 0.9, 2.4, 23.9, {vidrio: GD, marco: FR, nx: 2});
  pano('fondo', 7.5, 8.6, 0, 2.2, 23.92, 'metal', 0x55585b);
  ventana('fondo', 12, 14.4, 0.9, 2.4, 23.9, {vidrio: GD, marco: FR, nx: 2});

  // ---------- left side: mostly blank party wall ----------
  for (let k = 0; k < 4; k++) {
    caja(0.05, 0.1, F[k] - 0.12, F[k] + 0.06, 1.5, 23.9, 'concreto', 0xa58672);
    if (k >= 2) {
      ventana('izq', 8, 9.2, F[k] + 1.2, F[k] + 2.3, 0.1, {vidrio: GL, marco: FR});
      ventana('izq', 16, 17.2, F[k] + 1.2, F[k] + 2.3, 0.1, {vidrio: GL, marco: FR});
    }
  }

  // ---------- rooftop ----------
  caja(7, 10.5, R, 15.6, 10, 14, 'ladrillo', BR2);
  caja(6.9, 10.6, 15.6, 15.75, 9.9, 14.1, 'concreto', GR);
  pano('frente', 8.2, 9.1, R, 15.5, 9.98, 'metal', 0x6a6c6e);
  caja(12.5, 14.3, R, 14.45, 9, 11.5, 'vidrio', GC);
  caja(3, 4.8, R, 14.45, 15, 17.5, 'vidrio', GC);
}
