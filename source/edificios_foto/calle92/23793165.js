export const medidas = { ancho: 17.4, fondo: 31.6, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5614a, BR2 = 0x9c5a45, BRD = 0x7a4b40, BLANCO = 0xd9d6cd, MARCO = 0xb9bcba,
        VID = 0x59686a, VID2 = 0x7d8a8a, CLARO = 0xe6e8e6, TAN = 0xb08a6c, GRIS = 0x8d8a84;

  // Footprint with the side light-well on the left
  const planta = (y0, y1, x0, x1, z0, z1, mat, col) => {
    caja(x0, x1, y0, y1, z0, 16.7, mat, col);
    caja(6.35, x1, y0, y1, 16.7, 20.3, mat, col);
    caja(x0, x1, y0, y1, 20.3, z1, mat, col);
  };

  // Row of panes scaled to fit; negative widths are narrow casements with pale frames
  const fila = (cara, a0, a1, lista, y0, y1, p) => {
    let s = 0;
    for (const w of lista) s += Math.abs(w);
    const k = (a1 - a0) / s;
    let a = a0, i = 0;
    for (const w of lista) {
      const b = a + Math.abs(w) * k;
      if (w < 0) ventana(cara, a, b, y0, y1, p, {vidrio: VID2, marco: CLARO, grosor: 0.08, saliente: 0.14});
      else ventana(cara, a, b, y0, y1, p, {vidrio: i % 3 === 1 ? VID2 : VID, marco: MARCO, grosor: 0.05, saliente: 0.06});
      a = b; i++;
    }
  };

  // ---------- Main volumes ----------
  const H = 1.55;
  const sills = [3.5, 6.3, 9.1, 11.9];
  planta(0, 5.05, 3.1, 16.45, 0.4, 31.3, 'ladrillo', BR2);
  planta(5.05, 13.45, 3.1, 16.65, 0.15, 31.35, 'ladrillo', BR);
  // projecting brick bands with pale metal sills
  for (let f = 1; f < 4; f++) {
    planta(sills[f - 1] + H, sills[f] - 0.06, 3.04, 16.8, 0, 31.42, 'ladrillo', BR);
    caja(3.04, 16.84, sills[f] - 0.06, sills[f], -0.04, 0.3, 'liso', MARCO);
    caja(16.5, 16.84, sills[f] - 0.06, sills[f], 0.3, 31.42, 'liso', MARCO);
  }
  caja(3.1, 16.5, 3.43, 3.5, 0.34, 0.5, 'liso', MARCO);

  // ---------- Main facade windows ----------
  const izqP = [1.5, -0.35, 1.15];
  const grande = [
    [1.5, -0.35, 1.3, 0.8, -0.35, 1.9, -0.35, 0.9],
    [2.0, -0.4, 0.9, 0.6, -0.4, 2.0, -0.4, 1.4],
    [2.0, -0.35, 0.9, 0.6, -0.4, 2.0, -0.4, 1.4],
    [1.5, -0.4, 1.6, -0.4, 2.1, -0.4, 1.4]
  ];
  for (let f = 0; f < 4; f++) {
    const y0 = sills[f], y1 = y0 + H;
    const p = f === 0 ? 0.4 : 0.15;
    const xe = f === 0 ? 16.45 : 16.65;
    const xb = f === 0 ? 9.5 : 9.2;
    fila('frente', 3.35, 6.4, izqP, y0, y1, p);
    fila('frente', 6.55, xb - 0.1, [1.1, -0.35, 1.1], y1 - 0.6, y1, p);
    fila('frente', xb, xe, grande[f], y0, y1, p);
    if (f > 0) {
      // brick below the high windows and at the left end
      caja(6.45, xb - 0.05, y0, y1 - 0.65, 0, 0.2, 'ladrillo', BR);
      caja(3.04, 3.3, y0, y1, 0, 0.2, 'ladrillo', BR);
    }
  }

  // Garage door
  caja(8.6, 11.4, 0, 2.4, 0.33, 0.45, 'liso', 0xc9c4b8);
  pano('frente', 8.7, 11.3, 0.03, 2.3, 0.32, 'liso', 0xe4e0d5);
  for (let i = 1; i < 13; i++) {
    const x = 8.7 + i * 0.2;
    pano('frente', x - 0.012, x + 0.012, 0.05, 2.28, 0.31, 'liso', 0xaaa69b);
  }
  // For-sale signs
  aviso('frente', 10.2, 11.1, 4.15, 4.7, 0.24, 'VENDO', {fondo: 0xf2f0ec, tinta: 0xc02a2a});
  aviso('frente', 14.0, 15.0, 4.0, 4.65, 0.24, 'VENDO', {fondo: 0xf2f0ec, tinta: 0x26304a});

  // ---------- Right facade: continuous ribbons ----------
  const mod = [1.35, -0.35, 1.3, 1.2];
  const cinta = n => {
    const r = [];
    for (let i = 0; i < n; i++) for (const w of mod) r.push(w);
    return r;
  };
  for (let f = 1; f < 4; f++) fila('der', 0.15, 31.1, cinta(7), sills[f], sills[f] + H, 16.65);
  fila('der', 0.4, 3.4, [1.3, -0.35, 1.3], 3.5, 5.05, 16.45);
  fila('der', 4.6, 12.4, cinta(2), 3.5, 5.05, 16.45);
  fila('der', 17.2, 30.6, cinta(3), 3.5, 5.05, 16.45);
  for (let i = 0; i < 4; i++) {
    const z = 2 + i * 2.8;
    ventana('der', z, z + 0.8, 1.7, 2.1, 16.45, {vidrio: 0x39403f, marco: GRIS, grosor: 0.05});
  }
  // Side entrance
  caja(16.4, 17.3, 0, 0.9, 13.2, 16.4, 'ladrillo', BR2);
  caja(16.4, 17.35, 0, 0.6, 12.8, 13.2, 'ladrillo', BR2);
  caja(16.4, 17.35, 0, 0.3, 12.4, 12.8, 'ladrillo', BR2);
  ventana('der', 13.3, 16.3, 0.92, 3.4, 16.45, {vidrio: 0x46514f, marco: 0x4a3a30, nx: 3, ny: 1});
  ventana('der', 13.3, 16.3, 3.65, 5.0, 16.45, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(16.4, 17.35, 3.42, 3.62, 12.9, 16.7, 'concreto', BLANCO);

  // ---------- Left side ----------
  const zs = [[4.6, 5.8], [8.4, 9.6], [13.4, 15.2], [22.0, 23.6], [26.6, 28.2]];
  for (let f = 0; f < 4; f++) {
    for (const [a, b] of zs) {
      if (f === 0 && a < 12) continue;
      ventana('izq', a, b, sills[f], sills[f] + 1.45, 3.1, {vidrio: VID, marco: CLARO, nx: 2, ny: 1});
    }
    ventana('izq', 17.6, 19.4, sills[f], sills[f] + 1.45, 6.35, {vidrio: VID, marco: CLARO, nx: 2, ny: 1});
  }

  // ---------- Back ----------
  for (let f = 0; f < 4; f++) {
    const p = f === 0 ? 31.3 : 31.35;
    rejilla(3.6, 16.2, sills[f], sills[f] + 1.5, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    }, {margenX: 0.4, margenY: 0});
  }

  // ---------- Low left wing with garage and terrace railing ----------
  caja(0, 3.1, 0, 3.4, 1.0, 12.1, 'ladrillo', BR2);
  caja(0, 3.1, 3.4, 3.5, 1.0, 12.1, 'concreto', GRIS);
  pano('frente', 0.35, 2.85, 0.03, 2.35, 0.97, 'liso', 0xcfc9bc);
  for (let i = 1; i < 8; i++) {
    pano('frente', 0.35, 2.85, i * 0.29, i * 0.29 + 0.025, 0.96, 'liso', 0x99948a);
  }
  baranda('frente', 0.05, 3.05, 3.5, 1.06, {alto: 1.25, color: 0xdedcd4, cada: 0.15});
  baranda('izq', 1.06, 12.0, 3.5, 0.06, {alto: 1.25, color: 0xdedcd4, cada: 0.25});

  // ---------- Overhanging cornice and roof terrace ----------
  planta(13.45, 13.65, 3.02, 17.34, -0.65, 31.46, 'liso', BLANCO);
  planta(13.65, 14.65, 3.0, 17.4, -0.7, 31.5, 'ladrillo', BRD);
  planta(14.65, 14.72, 3.0, 17.4, -0.7, 31.5, 'concreto', GRIS);
  baranda('frente', 3.1, 17.25, 14.72, -0.55, {alto: 0.85, color: 0x77736c, cada: 0.2});
  baranda('der', -0.55, 31.3, 14.72, 17.25, {alto: 0.85, color: 0x55524d, cada: 0.25});
  baranda('fondo', 3.1, 17.25, 14.72, 31.35, {alto: 0.85, color: 0x77736c, cada: 0.4});

  // Set-back penthouse
  caja(4.4, 12.6, 14.72, 17.0, 2.4, 16.5, 'ladrillo', TAN);
  caja(7.0, 12.6, 14.72, 17.0, 16.5, 27.0, 'ladrillo', TAN);
  caja(4.25, 12.75, 17.0, 17.15, 2.25, 16.6, 'concreto', 0xa58f7c);
  caja(6.85, 12.75, 17.0, 17.15, 16.6, 27.15, 'concreto', 0xa58f7c);
  caja(9.6, 12.6, 17.15, 17.6, 4.0, 11.0, 'ladrillo', TAN);
  ventana('frente', 4.8, 6.9, 14.9, 16.6, 2.4, {vidrio: VID, marco: CLARO, nx: 3, ny: 1});
  ventana('frente', 8.0, 12.0, 14.9, 16.6, 2.4, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  for (let i = 0; i < 5; i++) {
    const z = 3.4 + i * 4.6;
    ventana('der', z, z + 3.2, 14.9, 16.6, 12.6, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
  ventana('izq', 5.0, 7.0, 15.2, 16.5, 4.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('izq', 10.0, 12.0, 15.2, 16.5, 4.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 8.2, 11.4, 15.0, 16.6, 27.0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // Chimney
  caja(12.1, 13.0, 14.72, 18.0, 1.9, 2.8, 'ladrillo', 0xa87755);
  caja(12.0, 13.1, 18.0, 18.2, 1.8, 2.9, 'concreto', 0x8f6a55);

  // Tilted glass canopy over the terrace
  cuad([12.6, 16.3, 2.8], [15.8, 17.3, 2.8], [15.8, 17.3, 8.8], [12.6, 16.3, 8.8], 'vidrio', 0xa9bcc2);
  for (let i = 0; i < 5; i++) {
    const z = 2.8 + i * 1.48;
    cuad([12.6, 16.18, z], [15.8, 17.18, z], [15.8, 17.3, z], [12.6, 16.3, z], 'metal', 0x4c4c4a);
    caja(15.7, 15.8, 14.72, 17.28, z, z + 0.08, 'metal', 0x4c4c4a);
  }
}
