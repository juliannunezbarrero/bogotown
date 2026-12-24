export const medidas = { ancho: 12.2, fondo: 59.1, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8c6c4b, GRIS = 0x8d8f91, GRIS2 = 0x7d8083, ZOC = 0x6b6a67;
  const VERDE = 0x2f4b3d, VERDE2 = 0x263d32, BLANCO = 0xe9e9e4, VID = 0x2c363d;
  const EAVE = 9.6, TOP = 12.0, H = 2.5;
  const X0 = 0.25, X1 = 10.3, Z0 = 1.4, Z1 = 58.1;

  // thin box attached to a wall plane, projecting outwards by d
  function placa(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
  }
  // tall window with open white shutters, centred at c
  function conPostigos(cara, c, y, p){
    ventana(cara, c - 0.42, c + 0.42, y + 0.45, y + 1.87, p,
      {vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
    placa(cara, c - 0.96, c - 0.44, y + 0.43, y + 1.89, p, 0.05, 'liso', BLANCO);
    placa(cara, c + 0.44, c + 0.96, y + 0.43, y + 1.89, p, 0.05, 'liso', BLANCO);
  }
  function chica(cara, c, y, p){
    ventana(cara, c - 0.29, c + 0.29, y + 0.85, y + 1.75, p,
      {vidrio: VID, marco: BLANCO, grosor: 0.07, saliente: 0.05});
  }
  // steep green mansard with a flat top
  function mansarda(x0, x1, z0, z1, y0, y1, s){
    const a = [x0, y0, z0], b = [x1, y0, z0], c = [x1, y0, z1], d = [x0, y0, z1];
    const e = [x0 + s, y1, z0 + s], f = [x1 - s, y1, z0 + s];
    const g = [x1 - s, y1, z1 - s], h = [x0 + s, y1, z1 - s];
    cuad(a, b, f, e, 'liso', VERDE);
    cuad(b, c, g, f, 'liso', VERDE);
    cuad(c, d, h, g, 'liso', VERDE);
    cuad(d, a, e, h, 'liso', VERDE);
    techo(x0 + s, x1 - s, z0 + s, z1 - s, y1, 'liso', VERDE2);
  }

  // ---- Main volume ----
  caja(X0, X1, 0, EAVE, Z0, Z1, 'liso', GRIS);
  mansarda(X0, X1, Z0, Z1, EAVE, TOP, 1.0);

  // ---- Projecting brick bay on the main facade ----
  const BX0 = 3.6, BX1 = 8.6, BZ = 0.85;
  caja(BX0, BX1, 0, EAVE, BZ, 3.0, 'ladrillo', LAD);
  mansarda(BX0, BX1, BZ, 5.0, EAVE, TOP + 0.05, 1.0);

  // ---- Side projections on the right, following the lot outline ----
  const salientes = [[4.5, 10.0, 11.25], [30.0, 34.5, 11.15], [44.5, 50.0, 11.05]];
  for (let i = 0; i < salientes.length; i++){
    const s = salientes[i];
    caja(X1 - 0.5, s[2], 0, EAVE, s[0], s[1], 'ladrillo', LAD);
    // lean-to roof running up into the mansard
    const xt = X1 - 0.35, yt = EAVE + 1.55;
    cuad([s[2], EAVE, s[0]], [s[2], EAVE, s[1]], [xt, yt, s[1]], [xt, yt, s[0]], 'liso', VERDE);
    cuad([s[2], EAVE, s[0]], [xt, yt, s[0]], [xt - 0.6, EAVE, s[0]], [xt - 0.6, EAVE, s[0]], 'liso', VERDE);
    cuad([s[2], EAVE, s[1]], [xt, yt, s[1]], [xt - 0.6, EAVE, s[1]], [xt - 0.6, EAVE, s[1]], 'liso', VERDE);
  }

  // ---- Eaves and plinth ----
  placa('frente', X0, BX0, EAVE - 0.14, EAVE + 0.02, Z0, 0.07, 'liso', VERDE2);
  placa('frente', BX1, X1, EAVE - 0.14, EAVE + 0.02, Z0, 0.07, 'liso', VERDE2);
  placa('frente', BX0, BX1, EAVE - 0.14, EAVE + 0.02, BZ, 0.07, 'liso', VERDE2);
  placa('izq', Z0, Z1, EAVE - 0.14, EAVE + 0.02, X0, 0.07, 'liso', VERDE2);
  placa('der', Z0, Z1, EAVE - 0.14, EAVE + 0.02, X1, 0.07, 'liso', VERDE2);
  placa('fondo', X0, X1, EAVE - 0.14, EAVE + 0.02, Z1, 0.07, 'liso', VERDE2);
  placa('frente', X0, BX0, 0, 0.3, Z0, 0.03, 'concreto', ZOC);
  placa('frente', BX1, X1, 0, 0.3, Z0, 0.03, 'concreto', ZOC);
  placa('frente', BX0, BX1, 0, 0.3, BZ, 0.03, 'concreto', ZOC);
  placa('izq', Z0, Z1, 0, 0.3, X0, 0.03, 'concreto', ZOC);
  placa('der', Z0, Z1, 0, 0.3, X1, 0.03, 'concreto', ZOC);

  // ---- Main facade: four storeys ----
  for (let f = 0; f < 4; f++){
    const y = f * H;
    chica('frente', 4.95, y, BZ);
    conPostigos('frente', 6.85, y, BZ);
    chica('frente', 9.45, y, Z0);
    if (f > 0) chica('frente', 1.95, y, Z0);
  }
  // Entrance in the recessed grey section
  ventana('frente', 1.4, 2.5, 0.05, 2.1, Z0,
    {vidrio: VID, marco: BLANCO, grosor: 0.08, saliente: 0.05, nx: 2, ny: 1});
  caja(1.2, 2.7, 2.2, 2.32, 1.17, Z0 + 0.02, 'concreto', 0xb5b3ac);

  // ---- Left side ----
  const paso = 4.05;
  for (let i = 0; i < 14; i++){
    const c = Z0 + 2.0 + i * paso;
    for (let f = 0; f < 4; f++){
      if (i % 2 === 0) chica('izq', c, f * H, X0);
      else conPostigos('izq', c, f * H, X0);
    }
  }

  // ---- Right side ----
  for (let i = 0; i < 14; i++){
    const c = Z0 + 1.6 + i * paso;
    let libre = true;
    for (let k = 0; k < salientes.length; k++){
      if (c + 1.1 > salientes[k][0] && c - 1.1 < salientes[k][1]) libre = false;
    }
    if (!libre) continue;
    for (let f = 0; f < 4; f++){
      if (i % 2 === 0) chica('der', c, f * H, X1);
      else conPostigos('der', c, f * H, X1);
    }
  }
  for (let k = 0; k < salientes.length; k++){
    const s = salientes[k], c = (s[0] + s[1]) / 2;
    for (let f = 0; f < 4; f++) conPostigos('der', c, f * H, s[2]);
  }

  // ---- Back ----
  for (let f = 0; f < 4; f++){
    conPostigos('fondo', 2.6, f * H, Z1);
    chica('fondo', 5.3, f * H, Z1);
    conPostigos('fondo', 8.0, f * H, Z1);
  }

  // ---- Attic windows set in the mansard ----
  const ya = EAVE + 0.75, yb = EAVE + 1.65;
  function aticoFrente(c, z){
    caja(c - 0.38, c + 0.38, ya, yb, z + 0.25, z + 1.0, 'liso', VERDE2);
    ventana('frente', c - 0.3, c + 0.3, ya + 0.08, yb - 0.08, z + 0.25,
      {vidrio: VID, marco: 0xc9ccc8, grosor: 0.05, saliente: 0.04});
  }
  aticoFrente(5.15, BZ);
  aticoFrente(6.95, BZ);
  aticoFrente(9.0, Z0);
  aticoFrente(2.2, Z0);
  for (let i = 0; i < 7; i++){
    const c = Z0 + 2.0 + paso * (2 * i + 1);
    caja(X0 + 0.25, X0 + 1.0, ya, yb, c - 0.38, c + 0.38, 'liso', VERDE2);
    ventana('izq', c - 0.3, c + 0.3, ya + 0.08, yb - 0.08, X0 + 0.25,
      {vidrio: VID, marco: 0xc9ccc8, grosor: 0.05, saliente: 0.04});
  }
  const zd = [13.5, 20.0, 26.5, 38.5, 54.0];
  for (let i = 0; i < zd.length; i++){
    const c = zd[i];
    caja(X1 - 1.0, X1 - 0.25, ya, yb, c - 0.38, c + 0.38, 'liso', VERDE2);
    ventana('der', c - 0.3, c + 0.3, ya + 0.08, yb - 0.08, X1 - 0.25,
      {vidrio: VID, marco: 0xc9ccc8, grosor: 0.05, saliente: 0.04});
  }

  // ---- Low ridge caps and vents on the flat roof ----
  for (let i = 0; i < 3; i++){
    const z = 14 + i * 16;
    caja(4.6, 5.8, TOP - 0.1, TOP + 0.38, z, z + 1.4, 'concreto', GRIS2);
  }
}
