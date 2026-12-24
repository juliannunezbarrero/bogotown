export const medidas = { ancho: 40, fondo: 29.7, alto: 17 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9f6850, LAD2 = 0xb0785c, CORN = 0x7f8478, CONC = 0x99958b;
  const MARCO = 0x2b2523, TUBO = 0xa85a3c, NEGRO = 0x1f1e1f;
  const GRIS = 0x6f7d84, CLARO = 0xa9b1b2, OSC = 0x434a4e, VINO = 0x4b3436;

  const SILL = [5.3, 8.0, 10.7, 13.4];
  const HB = 1.65;

  // front-facing window with narrow side sashes
  function win(a0, a1, y0, y1, p, vidrio, izq, der){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vidrio, marco: MARCO, grosor: 0.06, saliente: 0.06});
    if (izq) caja(a0 + izq - 0.03, a0 + izq + 0.03, y0, y1, p - 0.05, p, 'metal', MARCO);
    if (der) caja(a1 - der - 0.03, a1 - der + 0.03, y0, y1, p - 0.05, p, 'metal', MARCO);
  }
  // pair of small windows
  function par(x0, y, p, v1, v2){
    win(x0, x0 + 1.29, y, y + 1.42, p, v1, 0.28, 0);
    win(x0 + 1.43, x0 + 2.72, y, y + 1.42, p, v2, 0, 0.28);
    caja(x0 - 0.05, x0 + 2.77, y - 0.07, y, p - 0.07, p, 'concreto', 0x7d6a5e);
  }

  // ---------- MAIN VOLUMES ----------
  caja(0.5, 39.5, 0, 3.95, 1.8, 13.5, 'ladrillo', 0x84584a);
  caja(14.2, 25.8, 3.9, 15.0, 0, 13.5, 'ladrillo', LAD);
  caja(0.5, 5.9, 3.9, 15.0, 1.2, 13.5, 'ladrillo', LAD);
  caja(34.1, 39.5, 3.9, 15.0, 1.2, 13.5, 'ladrillo', LAD);

  // end party walls, rising above the roof and projecting forward
  caja(0, 0.5, 0, 15.95, -0.5, 13.6, 'ladrillo', LAD);
  caja(39.5, 40, 0, 15.95, -0.5, 13.6, 'ladrillo', LAD2);
  caja(0, 0.5, 15.95, 16.02, -0.5, 13.6, 'concreto', CONC);
  caja(39.5, 40, 15.95, 16.02, -0.5, 13.6, 'concreto', CONC);

  // continuous first-floor brick band with concrete edge and soffit
  caja(0.5, 39.5, 3.95, 5.24, -1.1, 1.3, 'ladrillo', LAD);
  caja(0.5, 39.5, 5.24, 5.3, -1.14, 1.3, 'concreto', 0x74665c);
  caja(0.5, 39.5, 3.75, 3.95, -1.16, 1.8, 'concreto', CONC);
  cuad([0.5, 3.745, -1.16], [39.5, 3.745, -1.16], [39.5, 3.745, 1.8], [0.5, 3.745, 1.8], 'concreto', 0x8a867d);

  // ---------- PROJECTING BAYS ----------
  const vidIzq = [[CLARO, OSC], [CLARO, CLARO], [CLARO, GRIS], [CLARO, CLARO]];
  const vidDer = [[VINO, VINO], [OSC, CLARO], [CLARO, GRIS], [CLARO, GRIS]];
  [[5.9, 14.2, vidIzq], [25.8, 34.1, vidDer]].forEach(function(b){
    const x0 = b[0], x1 = b[1], v = b[2], m = (x0 + x1) / 2;
    caja(x0, x1, 3.9, 15.05, 0.1, 13.5, 'ladrillo', LAD);
    caja(x0 + 0.22, x1 - 0.22, 5.3, 15.05, -0.85, 0.1, 'ladrillo', LAD);
    for (let k = 0; k < 4; k++){
      const y = SILL[k], t = y + HB;
      win(x0 + 0.24, m - 0.2, y, t, -0.85, v[k][0], 0.45, 0.4);
      win(m + 0.2, x1 - 0.24, y, t, -0.85, v[k][1], 0.4, 0.45);
      // glass returning around both corners
      ventana('izq', -0.83, 0.08, y, t, x0 + 0.22, {vidrio: v[k][0], marco: MARCO, grosor: 0.06});
      ventana('der', -0.83, 0.08, y, t, x1 - 0.22, {vidrio: v[k][1], marco: MARCO, grosor: 0.06});
      if (k < 3){
        caja(x0, x1, t, SILL[k + 1] - 0.06, -1.1, 0.1, 'ladrillo', LAD);
        caja(x0 - 0.03, x1 + 0.03, SILL[k + 1] - 0.06, SILL[k + 1], -1.14, 0.1, 'concreto', 0x74665c);
        cuad([x0, t - 0.005, -1.1], [x1, t - 0.005, -1.1], [x1, t - 0.005, 0.1], [x0, t - 0.005, 0.1], 'concreto', 0x6b5348);
      }
    }
    // pier and terracotta downpipe
    caja(m - 0.18, m + 0.18, 5.3, 15.05, -1.0, -0.85, 'ladrillo', LAD);
    caja(m - 0.07, m + 0.07, 3.95, 15.05, -1.23, -0.98, 'liso', TUBO);
    // deep fascia / roof slab
    caja(x0 - 0.25, x1 + 0.25, 15.05, 15.8, -1.38, 13.6, 'concreto', CORN);
    caja(x0 - 0.29, x1 + 0.29, 15.8, 15.87, -1.42, 13.6, 'metal', 0x959a8f);
    cuad([x0 - 0.25, 15.045, -1.38], [x1 + 0.25, 15.045, -1.38], [x1 + 0.25, 15.045, 1.2], [x0 - 0.25, 15.045, 1.2], 'concreto', 0x6d7168);
    techo(x0, x1, -1.1, 13.4, 15.89, 'concreto', 0x85847d);
  });

  // ---------- CENTRE AND END SECTIONS ----------
  for (let k = 0; k < 4; k++){
    const y = SILL[k] + 0.09;
    par(15.6, y, 0, k === 2 ? CLARO : GRIS, k === 2 ? CLARO : GRIS);
    par(21.68, y, 0, k === 0 ? OSC : (k === 3 ? GRIS : CLARO), k === 0 ? VINO : (k === 3 ? GRIS : CLARO));
    par(2.0, y, 1.2, GRIS, CLARO);
    par(35.4, y, 1.2, k === 3 ? GRIS : CLARO, k === 0 ? OSC : GRIS);
  }
  [[14.2, 25.8, -0.35], [0.5, 5.9, 0.85], [34.1, 39.5, 0.85]].forEach(function(s){
    caja(s[0], s[1], 14.98, 15.5, s[2], 13.6, 'concreto', CORN);
    caja(s[0], s[1], 15.5, 15.56, s[2] - 0.04, 13.6, 'metal', 0x959a8f);
    cuad([s[0], 14.975, s[2]], [s[1], 14.975, s[2]], [s[1], 14.975, s[2] + 0.36], [s[0], 14.975, s[2] + 0.36], 'concreto', 0x6d7168);
    techo(s[0], s[1], s[2] + 0.1, 13.5, 15.58, 'concreto', 0x85847d);
  });

  // "for sale" banner on the left bay
  aviso('frente', 10.9, 12.3, 7.0, 7.88, -1.13, 'VENDO', {fondo: 0xe6d52c, tinta: 0x1c1c1c});

  // ---------- RAISED TERRACE, PLANTER WALLS, STEPS ----------
  caja(0.5, 39.5, 0, 0.9, -0.3, 1.8, 'ladrillo', 0x94604c);
  [[0.5, 6.4], [9.2, 28.4], [31.6, 39.5]].forEach(function(t){
    caja(t[0], t[1], 0, 1.0, -1.4, -0.3, 'ladrillo', LAD);
    caja(t[0], t[1], 1.0, 1.07, -1.44, -0.26, 'ladrillo', 0xae7259);
    pano('frente', t[0], t[1], 0, 0.14, -1.41, 'liso', 0x2a2725);
  });
  [[6.4, 9.2], [28.4, 31.6]].forEach(function(s){
    for (let i = 0; i < 5; i++){
      caja(s[0], s[1], 0, 0.18 * (i + 1), -1.4 + i * 0.22, -0.3, 'ladrillo', 0xa06650);
    }
  });

  // concrete columns under the overhang
  [5.9, 14.2, 20.0, 25.9, 34.1].forEach(function(x){
    caja(x - 0.25, x + 0.25, 0.9, 3.75, 0.2, 0.85, 'concreto', 0x8d8a83);
  });

  // ---------- SHOPFRONTS ----------
  const Z = 1.8;
  function local(a0, a1, y0, y1, n, vidrio){
    ventana('frente', a0, a1, y0, y1, Z, {vidrio: vidrio, marco: NEGRO, grosor: 0.08, saliente: 0.07, nx: n, ny: 1});
  }
  function letrero(a0, a1, y0, y1, z, texto, fondo, tinta){
    caja(a0, a1, y0, y1, z, Z, 'liso', fondo);
    aviso('frente', a0, a1, y0, y1, z - 0.015, texto, {fondo: fondo, tinta: tinta});
  }
  // pizzeria
  local(0.8, 3.1, 0.95, 2.95, 3, 0x353a40);
  local(3.2, 5.6, 0.95, 2.95, 3, 0x353a40);
  letrero(0.8, 5.6, 3.0, 3.65, 1.6, 'PITI PIZZA', 0x25232d, 0xe4e0e6);
  // food posters and restaurant
  local(6.2, 7.5, 0.95, 2.95, 2, 0x34383a);
  caja(7.7, 10.8, 1.2, 2.85, 1.72, Z, 'liso', 0xd9d2c4);
  pano('frente', 7.8, 9.2, 1.35, 2.7, 1.71, 'liso', 0x8a5836);
  pano('frente', 9.35, 10.7, 1.35, 2.7, 1.71, 'liso', 0xc09a6a);
  letrero(7.7, 10.8, 3.0, 3.6, 1.62, 'RESTAURANTE', 0x6b3a2c, 0xf0dfc0);
  local(11.0, 13.9, 0.95, 3.6, 3, 0x4c5654);
  local(14.5, 19.6, 0.95, 3.6, 4, 0x5b6764);
  // stationery shop
  local(20.4, 23.0, 0.95, 2.8, 4, 0x3a4040);
  letrero(20.4, 23.0, 2.85, 3.65, 1.6, 'Papeleria', 0x56645a, 0xf1f1e8);
  caja(23.1, 24.4, 0.95, 2.45, 1.7, Z, 'liso', 0xcfd2cc);
  letrero(23.1, 24.4, 2.5, 2.9, 1.6, 'PIÑATERIA', 0xb52f35, 0xffffff);
  letrero(23.1, 24.4, 2.95, 3.65, 1.6, 'Papeleria', 0xdfe3da, 0x3d6a4c);
  // apartment entrance
  local(24.55, 25.6, 0.9, 3.3, 2, 0x2c3032);
  // drugstore
  local(26.3, 28.6, 0.9, 2.9, 3, 0x4a5459);
  pano('frente', 28.7, 30.1, 0.9, 2.95, 1.78, 'liso', 0x232425);
  caja(30.2, 30.9, 0.9, 2.9, 1.65, Z, 'liso', 0x4b79ae);
  local(31.0, 33.8, 0.9, 2.9, 3, 0x4a5459);
  letrero(26.2, 30.9, 2.98, 3.72, 0.95, 'DROGUERIA FENIX', 0x26345f, 0xe9d9b0);
  letrero(30.9, 33.8, 2.98, 3.72, 0.95, 'DOMICILIOS', 0xc9713a, 0x27305a);
  // minimarket
  local(34.5, 36.9, 0.95, 2.8, 3, 0x40494f);
  local(37.0, 39.3, 0.95, 2.8, 3, 0x40494f);
  letrero(34.4, 39.4, 2.88, 3.7, 0.95, 'MAXIMARKET', 0x1f2c50, 0xf2f2f2);

  // small downlights on the brick band
  for (let i = 0; i < 6; i++){
    const x = 15.2 + i * 1.9;
    caja(x - 0.07, x + 0.07, 4.35, 4.5, -1.24, -1.1, 'metal', NEGRO);
  }

  // ---------- REAR VOLUMES (inferred) ----------
  caja(14, 26, 0, 15.0, 13.5, 19.2, 'ladrillo', LAD);
  caja(13.9, 26.1, 15.0, 15.4, 13.6, 19.2, 'concreto', CORN);
  caja(1, 39, 0, 15.0, 19, 29.2, 'ladrillo', LAD);
  caja(0.85, 39.15, 15.0, 15.45, 18.85, 29.4, 'concreto', CORN);
  techo(1.1, 38.9, 19.1, 29.1, 15.47, 'concreto', 0x85847d);

  const filas = [1.4].concat(SILL);
  filas.forEach(function(y, k){
    rejilla(1.6, 38.4, y, y + 1.45, 8, 1, function(a0, a1, y0, y1, i){
      ventana('fondo', a0, a1, y0, y1, 29.2, {vidrio: (i + k) % 3 ? GRIS : CLARO, marco: MARCO, nx: 2, ny: 1});
    }, {margenX: 0.9, margenY: 0});
    [3, 8.5, 28.5, 34].forEach(function(x){
      ventana('fondo', x, x + 2.6, y, y + 1.4, 13.5, {vidrio: GRIS, marco: MARCO, nx: 2, ny: 1});
      ventana('frente', x, x + 2.6, y, y + 1.4, 19, {vidrio: GRIS, marco: MARCO, nx: 2, ny: 1});
    });
    ventana('izq', 15.4, 17.2, y, y + 1.3, 14, {vidrio: GRIS, marco: MARCO, nx: 2, ny: 1});
    ventana('der', 15.4, 17.2, y, y + 1.3, 26, {vidrio: GRIS, marco: MARCO, nx: 2, ny: 1});
  });
  for (let k = 0; k < 4; k++){
    caja(1, 39, SILL[k] - 0.35, SILL[k] - 0.2, 29.2, 29.26, 'concreto', CONC);
  }
  caja(19.2, 20.6, 0, 1.3, 29.2, 29.28, 'metal', 0x3b3b3b);

  // ---------- ROOFTOP: stair and lift housing ----------
  caja(17.5, 22.5, 15.3, 16.85, 9.5, 14.5, 'ladrillo', LAD);
  caja(17.35, 22.65, 16.85, 17, 9.35, 14.65, 'concreto', CORN);
  pano('izq', 11, 11.9, 15.6, 16.8, 17.48, 'metal', 0x4a4a48);
}
