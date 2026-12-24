export const medidas = { ancho: 24.2, fondo: 16.3, alto: 13.56 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb9744f, BLANCO = 0xd9d8d3, MARCO = 0xc9cac6, COPING = 0x5d4a41;
  const RIEL = 0xb4b6b4, TECHO = 0x84817b;
  const VID = [0x8f9a9c, 0xa3aaa8, 0x7d898d, 0x98a1a1];
  const W = 24.2, PISOS = 5, H = 2.5;
  const X0 = 1.6, X1 = 22.6, ZB = 16.2, REC = 0.45, YR = 13.1, YP = 13.5;
  const vid = (n) => VID[n % VID.length];

  // The facade is symmetric: describe the right half and mirror it
  const lados = [
    (a, b) => [a, b],
    (a, b) => [W - b, W - a]
  ];
  const BA = 12.75, BB = 15.9; // balcony bay
  const HOOD0 = 12.5, HOOD1 = 12.75;

  // ---------- Main volume ----------
  caja(X0, X1, 0, YR, REC, ZB, 'ladrillo', LAD);
  caja(W - BA, BA, 0, YR, 0, REC, 'ladrillo', LAD);
  techo(X0 + 0.2, X1 - 0.2, 0.2, ZB - 0.2, YR + 0.02, 'concreto', TECHO);

  // Parapet and dark coping
  caja(X0, X1, YR, YP, 0, 0.2, 'ladrillo', LAD);
  caja(X0, X1, YR, YP, ZB - 0.2, ZB, 'ladrillo', LAD);
  caja(X0, X0 + 0.2, YR, YP, 0.2, ZB - 0.2, 'ladrillo', LAD);
  caja(X1 - 0.2, X1, YR, YP, 0.2, ZB - 0.2, 'ladrillo', LAD);
  caja(X0, X1, YP, YP + 0.06, -0.05, 0.24, 'metal', COPING);
  caja(X0, X1, YP, YP + 0.06, ZB - 0.24, ZB + 0.04, 'metal', COPING);
  caja(X0, X0 + 0.24, YP, YP + 0.06, 0.24, ZB - 0.24, 'metal', COPING);
  caja(X1 - 0.24, X1, YP, YP + 0.06, 0.24, ZB - 0.24, 'metal', COPING);

  // Low roof hatches, hidden behind the parapet
  caja(6, 7, YR, YR + 0.3, 8, 9, 'concreto', 0x9a9892);
  caja(17.2, 18.2, YR, YR + 0.3, 8, 9, 'concreto', 0x9a9892);

  lados.forEach((m, s) => {
    const box = (a, b, y0, y1, z0, z1, mat, col) => {
      const r = m(a, b);
      caja(r[0], r[1], y0, y1, z0, z1, mat, col);
    };
    const win = (cara, a, b, y0, y1, p, o) => {
      const r = m(a, b);
      ventana(cara, r[0], r[1], y0, y1, p, o);
    };

    // ---------- Front brick layer around the recessed bay ----------
    box(BB, X1, 0, YR, 0, REC, 'ladrillo', LAD);
    box(BA, BB, HOOD1, YR, 0, REC, 'ladrillo', LAD);

    // ---------- White frame: inner fin and top hood ----------
    box(BA - 0.25, BA, 0, HOOD1, -0.6, 0, 'concreto', BLANCO);
    box(BA, BB + 0.05, HOOD0, HOOD1, -0.6, 0, 'concreto', BLANCO);
    box(BA, BB, HOOD0, HOOD1, 0, REC, 'concreto', BLANCO);

    for (let k = 0; k < PISOS; k++) {
      const piso = 0.35 + k * H;
      const sill = 0.95 + k * H;
      const cab = k === PISOS - 1 ? HOOD0 : piso + H - 0.36;

      // ---------- Balcony ----------
      const base = k === 0 ? 0 : piso - 0.36;
      box(BA, BB, base, piso, 0, REC, 'concreto', BLANCO);
      box(BA, BB + 0.05, base, piso, -0.55, 0, 'concreto', BLANCO);
      win('frente', BA + 0.02, BB - 0.02, piso, cab, REC,
        { vidrio: vid(k + s * 2 + 2), marco: MARCO, nx: 4, ny: 1, grosor: 0.06 });

      // Railing with horizontal bars
      for (let r = 0; r < 3; r++) {
        const y = piso + 0.2 + r * 0.23;
        box(BA, BB, y, y + 0.04, -0.52, -0.48, 'metal', RIEL);
        box(BB - 0.04, BB, y, y + 0.04, -0.48, 0, 'metal', RIEL);
      }
      for (let q = 0; q < 4; q++) {
        const x = BA + 0.02 + q * (BB - BA - 0.06) / 3;
        box(x, x + 0.04, piso, piso + 0.7, -0.525, -0.475, 'metal', RIEL);
      }

      // ---------- Two window columns ----------
      win('frente', 17.4, 18.7, sill, sill + 1.55, 0,
        { vidrio: vid(k * 3 + s + 1), marco: MARCO, nx: 2, ny: 1, grosor: 0.05 });
      win('frente', 19.85, 21.2, sill, sill + 1.55, 0,
        { vidrio: vid(k + s + 2), marco: MARCO, nx: 2, ny: 1, grosor: 0.05 });
      // White panels link the inner column from floor 1 to floor 4
      if (k < 3) {
        box(17.4, 18.7, sill + 1.55, sill + H, -0.03, 0.02, 'liso', BLANCO);
      }

      // ---------- Back facade (inferred, same rhythm) ----------
      win('fondo', 17.4, 18.7, sill, sill + 1.55, ZB,
        { vidrio: vid(k + s), marco: MARCO, nx: 2, ny: 1, grosor: 0.05 });
      win('fondo', 19.85, 21.2, sill, sill + 1.55, ZB,
        { vidrio: vid(k * 3 + s), marco: MARCO, nx: 2, ny: 1, grosor: 0.05 });
      win('fondo', 13.3, 15.7, sill, sill + 1.55, ZB,
        { vidrio: vid(k + s + 1), marco: MARCO, nx: 3, ny: 1, grosor: 0.05 });
      if (k < 3) {
        const r = m(17.4, 18.7);
        pano('fondo', r[0], r[1], sill + 1.55, sill + H, ZB + 0.02, 'liso', BLANCO);
      }
    }

    // ---------- Set-back side connector ----------
    const CZ0 = 3.62, CZ1 = 12.8, CH = 13.0;
    box(X1, W, 0, CH, CZ0, CZ1, 'liso', BLANCO);
    const t = m(X1, W);
    techo(t[0], t[1], CZ0, CZ1, CH + 0.02, 'concreto', TECHO);
    // Brick outer party wall
    if (s === 0) pano('der', CZ0, CZ1, 0, CH, W, 'ladrillo', LAD);
    else pano('izq', CZ0, CZ1, 0, CH, 0, 'ladrillo', LAD);
    // Brick pier between the narrow and the wide window
    box(23.38, 23.82, 0, CH, CZ0 - 0.1, CZ0, 'ladrillo', LAD);
    for (let k = 0; k < PISOS; k++) {
      const y0 = k === 0 ? 0.2 : k * H - 0.05;
      const y1 = k * H + 2.0;
      win('frente', 22.68, 23.36, y0, y1, CZ0,
        { vidrio: vid(k + 2), marco: MARCO, nx: 1, ny: 1, grosor: 0.05 });
      win('frente', 23.84, 24.18, y0, y0 + 0.6, CZ0,
        { vidrio: vid(k), marco: MARCO, nx: 1, ny: 1, grosor: 0.04 });
      win('frente', 23.84, 24.18, y0 + 0.6, y1, CZ0,
        { vidrio: vid(k), marco: MARCO, nx: 1, ny: 1, grosor: 0.04 });
      win('fondo', 22.85, 23.95, y0 + 0.4, y1, CZ1,
        { vidrio: vid(k + 1), marco: MARCO, nx: 2, ny: 1, grosor: 0.05 });
    }
  });

  // ---------- Rear entrance and stair windows (inferred) ----------
  ventana('fondo', 11.4, 12.8, 0, 2.2, ZB,
    { vidrio: 0x6f7b7f, marco: 0x8c8f8e, nx: 2, ny: 1 });
  for (let k = 1; k < PISOS; k++) {
    ventana('fondo', 11.6, 12.6, 0.95 + k * H, 2.5 + k * H, ZB,
      { vidrio: vid(k), marco: MARCO, nx: 1, ny: 2, grosor: 0.05 });
  }
}
