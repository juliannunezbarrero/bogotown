export const medidas = { ancho: 9.9, fondo: 20.2, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5f43, BLANCO = 0xd9d6cc, TEJA = 0x77706a, REMATE = 0xb9b4aa;
  const VID = 0x39444b, MARCO = 0xe6e4dc, OSC = 0x3a332e, ZOC = 0x7d7871;
  const alero = 5.2, vuelo = 0.28;

  // Three stepped row-house modules: white fronts, brick side walls, pitched roofs
  const mods = [
    { x0: 0.02, x1: 3.2, z0: 0, z1: 17.2, cum: 6.7 },
    { x0: 3.2, x1: 6.48, z0: 5.75, z1: 17.2, cum: 6.55 },
    { x0: 6.48, x1: 9.76, z0: 10.25, z1: 19.8, cum: 6.4 }
  ];

  mods.forEach((m, i) => {
    const { x0, x1, z0, z1, cum } = m;
    // The third module's rear also covers the small step in the lot
    const xa = i === 2 ? 6.54 : x0;
    const zm = (z0 + z1) / 2;
    const pend = (cum - alero) / (zm - z0);
    const yb = alero - pend * vuelo;

    caja(xa, x1, 0, alero, z0, z1, 'ladrillo', LAD);
    if (i === 2) caja(6.46, 6.56, 0, alero, z0, 17.2, 'ladrillo', LAD);

    // Brick gables
    [xa, x1].forEach(x => {
      cuad([x, alero, zm], [x, alero, z1], [x, cum, zm], [x, alero, z0], 'ladrillo', LAD);
    });

    // Roof slopes with small eaves
    cuad([xa, yb, z0 - vuelo], [x1, yb, z0 - vuelo], [x1, cum, zm], [xa, cum, zm], 'concreto', TEJA);
    cuad([xa, cum, zm], [x1, cum, zm], [x1, yb, z1 + vuelo], [xa, yb, z1 + vuelo], 'concreto', TEJA);
    caja(xa, x1, yb - 0.16, yb, z0 - vuelo, z0, 'liso', BLANCO);
    caja(xa, x1, yb - 0.16, yb, z1, z1 + vuelo, 'liso', BLANCO);
    // Ridge cap
    caja(xa, x1, cum - 0.1, cum + 0.04, zm - 0.12, zm + 0.12, 'concreto', 0x68615b);

    // Light coping along the exposed right gable
    const xr = x1 + 0.015;
    cuad([xr, alero - 0.18, z0], [xr, cum - 0.18, zm], [xr, cum, zm], [xr, alero, z0], 'concreto', REMATE);
    cuad([xr, cum - 0.18, zm], [xr, alero - 0.18, z1], [xr, alero, z1], [xr, cum, zm], 'concreto', REMATE);

    // White rendered front between brick edges
    const p = z0 - 0.06;
    caja(x0 + 0.14, x1 - 0.14, 0, yb - 0.16, p, z0, 'liso', BLANCO);
    caja(x0 + 0.14, x1 - 0.14, 0, 0.3, p - 0.03, p, 'concreto', ZOC);
    // Floor slab band and entrance canopy
    caja(x0 + 0.06, x1 - 0.06, 2.55, 2.75, z0 - 0.2, z0, 'concreto', REMATE);

    // Upper floor: wide window
    ventana('frente', x0 + 0.4, x1 - 0.4, 3.25, 4.75, p, { vidrio: VID, marco: MARCO, nx: 3, ny: 2 });
    caja(x0 + 0.32, x1 - 0.32, 3.14, 3.24, z0 - 0.16, z0, 'concreto', REMATE);

    // Ground floor: door and barred window
    const d0 = x0 + 0.35, d1 = x0 + 1.25;
    caja(d0 - 0.06, d1 + 0.06, 0, 2.31, p - 0.05, p, 'liso', MARCO);
    caja(d0, d1, 0.05, 2.25, p - 0.08, p - 0.04, 'metal', OSC);
    pano('frente', d0 + 0.14, d1 - 0.14, 1.45, 2.05, p - 0.09, 'vidrio', VID);
    caja(d1 - 0.16, d1 - 0.11, 0.95, 1.15, p - 0.12, p - 0.07, 'metal', 0xb8b4aa);
    ventana('frente', x0 + 1.5, x1 - 0.32, 0.85, 2.25, p, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
    for (let k = 0; k < 8; k++) {
      const bx = x0 + 1.56 + k * (x1 - x0 - 1.94) / 7;
      caja(bx - 0.012, bx + 0.012, 0.85, 2.25, p - 0.1, p - 0.03, 'metal', 0x25262a);
    }

    // Plausible rear elevation
    ventana('fondo', x0 + 0.6, x1 - 0.6, 3.3, 4.6, z1, { vidrio: VID, marco: MARCO, nx: 2 });
    ventana('fondo', x0 + 1.6, x1 - 0.4, 0.95, 2.2, z1, { vidrio: VID, marco: MARCO, nx: 2 });
    caja(x0 + 0.4, x0 + 1.3, 0, 2.2, z1, z1 + 0.06, 'metal', 0x6c665e);
  });

  // Concrete base and floor band on the brick side walls exposed by the stepping
  [[3.2, 0, 5.75], [6.48, 5.75, 10.25]].forEach(([x, a, b]) => {
    caja(x, x + 0.03, 0, 0.3, a, b, 'concreto', ZOC);
    caja(x, x + 0.03, 2.58, 2.74, a, b, 'concreto', 0x9d9287);
  });
  caja(9.76, 9.79, 0, 0.3, 10.25, 19.8, 'concreto', ZOC);
}
