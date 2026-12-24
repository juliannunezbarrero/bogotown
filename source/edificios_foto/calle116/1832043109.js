export const medidas = { ancho: 22.4, fondo: 36.4, alto: 30 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 3.0, X1 = 20.1, ZB = 30;      // tower footprint
  const YT = 9.3, YR = 28.0, YC = 29.9;    // tower base, roof, crown top
  const NF = 5, HF = (YR - YT) / NF;
  const BLANCO = 0xe4e4e0, GRIS = 0x8d9094, GRISC = 0xb4b6b6, OSCURO = 0x23272c;
  const PIEDRA = 0xa3a19b, JUNTA = 0x3f5872, NEGRO = 0x15171a;
  const AZULES = [0x4d6d92, 0x5a7ea8, 0x6489b5, 0x6b91bd, 0x7399c4];

  // box standing out of a wall plane by d
  function barra(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.02, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.02, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.02, y0, y1, a0, a1, mat, col);
    else caja(p - 0.02, p + d, y0, y1, a0, a1, mat, col);
  }
  function fuera(cara, p, d){
    return (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  }

  // ---------- MASSING ----------
  // ground floor core, front wall is built in pieces ahead of it
  caja(0, X1, 0, 5.8, 2.0, 36.2, 'liso', 0xc9c8c3);
  caja(X1, 22.4, 0, 5.8, 1.6, 25, 'liso', BLANCO);
  // second floor, slightly recessed under the canopy
  caja(X0 + 0.1, X1 - 0.1, 5.8, 9.0, 0.6, ZB, 'liso', 0xcfcfca);
  // tower
  caja(X0, X1, 9.0, YR, 0, ZB, 'liso', 0x4a6480);
  // podium roofs
  techo(0, X1, ZB, 36.2, 5.82, 'concreto', 0x9a9a95);
  techo(0, X0, 2.0, ZB, 5.82, 'concreto', 0x9a9a95);
  techo(X1, 22.4, 1.6, 25, 5.82, 'concreto', 0x9a9a95);

  // ---------- CURTAIN WALL ----------
  function muroCortina(cara, a0, a1, p, n){
    const w = (a1 - a0) / n;
    for (let j = 0; j < NF; j++){
      const y = YT + j * HF;
      for (let i = 0; i < n; i++){
        const k = Math.min(4, Math.max(0, j + ((i * 3 + j * 5) % 7 === 0 ? -1 : 0)));
        pano(cara, a0 + i * w, a0 + (i + 1) * w, y, y + 2.75, fuera(cara, p, 0.02), 'vidrio', AZULES[k]);
        pano(cara, a0 + i * w, a0 + (i + 1) * w, y + 2.75, y + HF, fuera(cara, p, 0.02), 'vidrio', AZULES[Math.max(0, k - 1)]);
      }
      barra(cara, a0, a1, y - 0.03, y + 0.03, p, 0.05, 'metal', JUNTA);
      barra(cara, a0, a1, y + 2.73, y + 2.77, p, 0.04, 'metal', JUNTA);
    }
    for (let i = 0; i <= n; i++){
      const c = Math.min(a1 - 0.025, Math.max(a0 + 0.025, a0 + i * w));
      barra(cara, c - 0.025, c + 0.025, YT, YR, p, 0.05, 'metal', JUNTA);
    }
  }
  // small projecting awning sash
  function basculante(cara, a0, a1, y, p){
    barra(cara, a0, a1, y, y + 0.09, p, 0.32, 'metal', OSCURO);
    barra(cara, a0 + 0.04, a1 - 0.04, y + 0.09, y + 0.34, p, 0.14, 'metal', 0x2c3743);
  }

  const NC = 12, WC = (X1 - X0) / NC;
  muroCortina('frente', X0, X1, 0, NC);
  for (let j = 0; j < NF; j++){
    [2, 6, 10].forEach(function(i){
      basculante('frente', X0 + i * WC + 0.05, X0 + (i + 1) * WC - 0.05, YT + j * HF + 2.3, 0);
    });
  }

  // sides: glass bay, panelled blank wall, rear glass bay
  [['izq', X0], ['der', X1]].forEach(function(s){
    const cara = s[0], p = s[1];
    muroCortina(cara, 0, 12, p, 8);
    muroCortina(cara, 22, ZB, p, 5);
    barra(cara, 12, 22, 9.0, YC, p, 0.12, 'concreto', PIEDRA);
    const q = fuera(cara, p, 0.12);
    for (let k = 1; k < 16; k++){
      const y = 9.0 + k * (YC - 9.0) / 16;
      pano(cara, 12, 22, y - 0.02, y + 0.02, fuera(cara, q, 0.015), 'liso', 0x7d7c78);
    }
    for (let k = 1; k < 8; k++){
      const z = 12 + k * 1.25;
      pano(cara, z - 0.02, z + 0.02, 9.0, YC, fuera(cara, q, 0.015), 'liso', 0x7d7c78);
    }
    const ini = cara === 'der' ? 3 : 1.5;
    for (let j = 0; j < NF; j++){
      const y = YT + j * HF;
      // long dark sunshade ledge on every storey
      barra(cara, ini, 12, y + 3.1, y + 3.28, p, 0.5, 'metal', OSCURO);
      [2, 4, 6].forEach(function(i){
        basculante(cara, i * 1.5 + 0.08, i * 1.5 + 1.42, y + 1.7, p);
      });
    }
  });

  // back of the tower
  barra('fondo', X0, X1, 9.0, YR, ZB, 0.05, 'concreto', PIEDRA);
  rejilla(X0 + 0.5, X1 - 0.5, YT, YR, 6, NF, function(a0, a1, y0, y1){
    ventana('fondo', a0, a1, y0, y1, ZB + 0.05, {vidrio: 0x567596, marco: 0x4b5661, nx: 2});
  }, {margenX: 0.35, margenY: 0.85});

  // ---------- GLASS CROWN AND ROOF ----------
  techo(X0, X1, 0, ZB, YR + 0.02, 'concreto', 0x8f908d);
  const CR = 0xa9bccb;
  caja(X0, X1, YR, YC, 0, 0.1, 'vidrio', CR);
  caja(X0, X1, YR, YC, ZB - 0.1, ZB, 'vidrio', CR);
  caja(X0, X0 + 0.1, YR, YC, 0.1, ZB - 0.1, 'vidrio', CR);
  caja(X1 - 0.1, X1, YR, YC, 0.1, ZB - 0.1, 'vidrio', CR);
  [['frente', X0, X1, 0, 12], ['fondo', X0, X1, ZB, 12], ['izq', 0, ZB, X0, 20], ['der', 0, ZB, X1, 20]].forEach(function(c){
    const w = (c[2] - c[1]) / c[4];
    for (let i = 0; i <= c[4]; i++){
      const m = Math.min(c[2] - 0.04, Math.max(c[1] + 0.04, c[1] + i * w));
      barra(c[0], m - 0.04, m + 0.04, YR, YC, c[3], 0.06, 'metal', 0x71818f);
    }
    barra(c[0], c[1], c[2], YC - 0.08, YC, c[3], 0.08, 'metal', 0x65737f);
    barra(c[0], c[1], c[2], YR - 0.06, YR + 0.06, c[3], 0.08, 'metal', 0x56687a);
    barra(c[0], c[1], c[2], YR + 0.92, YR + 0.97, c[3], 0.05, 'metal', 0x71818f);
  });
  // stair / lift housing and equipment, below the crown line
  caja(8, 14, YR, 29.8, 13, 20, 'concreto', 0xb0afa9);
  pano('frente', 10.3, 11.3, YR, 29.6, 12.98, 'metal', 0x5b6064);
  for (let i = 0; i < 3; i++){
    caja(6 + i * 3.6, 8 + i * 3.6, YR, 29.2, 23.5, 25, 'metal', 0x9ea3a6);
  }
  // rooftop sign
  aviso('frente', 14.2, 18.2, 27.05, 27.9, -0.08, 'smart fit', {fondo: 0x3b5673, tinta: 0xffffff});

  // ---------- CANOPY ----------
  caja(0, 20.7, 8.95, 9.35, -1.45, 0.02, 'liso', 0xe9e8e4);
  caja(0, X0, 8.95, 9.35, 0.02, 5, 'liso', 0xe9e8e4);
  caja(X1, 20.7, 8.95, 9.35, 0.02, 3, 'liso', 0xe9e8e4);
  caja(0.1, 20.6, 8.88, 8.95, -1.35, 0.6, 'liso', 0xcdbfae);
  for (let i = 0; i < 10; i++){
    caja(1.0 + i * 2.05, 1.35 + i * 2.05, 8.84, 8.88, -0.85, -0.5, 'liso', 0xfff0b8);
  }

  // ---------- SECOND FLOOR ----------
  caja(X0 + 0.1, 4.7, 5.8, 8.95, 0.25, 0.65, 'liso', 0xd6d6d1);
  caja(18.4, X1 - 0.1, 5.8, 8.95, 0.25, 0.65, 'liso', 0xd6d6d1);
  rejilla(4.7, 18.4, 5.85, 8.85, 6, 1, function(a0, a1, y0, y1){
    ventana('frente', a0, a1, y0, y1, 0.6, {vidrio: 0x2b3a4a, marco: 0x1d2227, nx: 2, ny: 2});
  });
  ventana('der', 1.0, 5.2, 6.0, 8.7, X1 - 0.1, {vidrio: 0x6b7f88, marco: 0x4c5358, nx: 3});
  ventana('der', 5.8, 11.5, 6.0, 8.7, X1 - 0.1, {vidrio: 0x5d727e, marco: 0x4c5358, nx: 4});
  ventana('izq', 1.0, 5.2, 6.0, 8.7, X0 + 0.1, {vidrio: 0x4a5d6b, marco: 0x4c5358, nx: 3});
  ventana('izq', 5.8, 11.5, 6.0, 8.7, X0 + 0.1, {vidrio: 0x4a5d6b, marco: 0x4c5358, nx: 4});
  rejilla(X0 + 0.5, X1 - 0.5, 6.0, 8.8, 5, 1, function(a0, a1, y0, y1){
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x4d6274, marco: 0x4b5661, nx: 2});
  }, {margenX: 0.4, margenY: 0.3});

  // ---------- GROUND FLOOR FRONT ----------
  // piers and wall sections, leaving two real recessed openings
  caja(0, 7.3, 0, 4.5, 0.4, 2.0, 'liso', GRIS);
  caja(8.8, 13.9, 0, 4.5, 0.4, 2.0, 'liso', GRIS);
  caja(18.4, X1, 0, 4.5, 0.4, 2.0, 'liso', GRISC);
  caja(7.3, 8.8, 3.7, 4.5, 0.4, 2.0, 'liso', GRIS);
  caja(13.9, 18.4, 3.9, 4.5, 0.4, 2.0, 'liso', 0xd9d9d5);
  // fascia
  caja(0, 13.9, 4.4, 5.8, 0.12, 2.0, 'liso', 0x7e8286);
  caja(13.9, 18.6, 4.4, 5.8, 0.05, 2.0, 'liso', NEGRO);
  caja(18.6, X1, 4.4, 5.8, 0.25, 2.0, 'liso', GRISC);
  caja(0, X1, 5.74, 5.84, 0.02, 0.7, 'metal', 0xb9bcbe);

  // fascia signs
  caja(0.2, 2.3, 4.65, 5.55, 0.06, 0.14, 'liso', 0xf2f4f7);
  aviso('frente', 0.28, 2.22, 4.72, 5.48, 0.04, "Dr.Scholl's", {fondo: 0x173f94, tinta: 0xffffff});
  aviso('frente', 2.5, 10.9, 4.7, 5.5, 0.09, 'TRATAMIENTOS PARA TUS PIES', {fondo: 0x7e8286, tinta: 0xffffff});
  aviso('frente', 11.2, 13.7, 4.75, 5.4, 0.09, 'Podopodología', {fondo: 0x7e8286, tinta: 0xf0f0f0});
  aviso('frente', 14.7, 16.75, 4.65, 5.5, 0.02, 'smart', {fondo: NEGRO, tinta: 0xffffff});
  aviso('frente', 16.75, 17.95, 4.55, 5.65, 0.02, 'fit', {fondo: NEGRO, tinta: 0xf6a01a});

  // left poster window
  ventana('frente', 0.15, 3.0, 0.4, 4.1, 0.4, {vidrio: 0x24457f, marco: 0xb8bcc0});
  aviso('frente', 0.35, 2.8, 2.9, 3.8, 0.32, 'TRATAMIENTOS', {fondo: 0x1d3c85, tinta: 0xffffff});
  aviso('frente', 0.35, 2.8, 2.2, 2.8, 0.32, 'DE LAS UÑAS', {fondo: 0x1d3c85, tinta: 0xcfe0ff});
  pano('frente', 0.35, 2.8, 0.7, 1.9, 0.32, 'liso', 0xc99a80);
  // grey cladding panels with joints
  rejilla(3.15, 7.3, 0.15, 4.35, 3, 1, function(a0, a1, y0, y1){
    barra('frente', a0 + 0.03, a1 - 0.03, y0, y1, 0.4, 0.05, 'liso', 0xa0a3a6);
  });
  rejilla(8.8, 11.2, 0.15, 4.35, 2, 1, function(a0, a1, y0, y1){
    barra('frente', a0 + 0.03, a1 - 0.03, y0, y1, 0.4, 0.05, 'liso', 0xa0a3a6);
  });
  // clinic entrance
  ventana('frente', 7.35, 8.75, 0.02, 3.65, 1.98, {vidrio: 0x1c242c, marco: 0x2b2f33, nx: 2});
  // blue poster beside the gym
  ventana('frente', 11.3, 13.75, 0.4, 4.1, 0.4, {vidrio: 0x26427a, marco: 0xb8bcc0});
  aviso('frente', 11.5, 13.55, 3.0, 3.7, 0.32, 'PODOLOGÍA', {fondo: 0x203b80, tinta: 0xffffff});
  pano('frente', 11.5, 13.55, 0.9, 2.6, 0.32, 'liso', 0x5a86c4);
  // smart fit entrance: recessed shopfront
  ventana('frente', 13.95, 18.35, 0.02, 3.0, 1.98, {vidrio: 0x77705e, marco: 0xc6c9ca, nx: 4});
  ventana('frente', 13.95, 18.35, 3.0, 3.88, 1.98, {vidrio: 0x9a927c, marco: 0xc6c9ca, nx: 4});
  caja(16.1, 16.2, 1.0, 1.5, 1.86, 1.99, 'metal', 0xf6a01a);
  // corner glass panel
  ventana('frente', 18.65, 19.9, 0.2, 4.2, 0.4, {vidrio: 0x7d8b8f, marco: 0xcfd1d1, ny: 2});

  // ---------- RIGHT LOW WING ----------
  caja(X1, 20.5, 0, 5.8, 0.3, 1.6, 'liso', BLANCO);
  caja(22.1, 22.4, 0, 5.8, 0.3, 1.6, 'liso', BLANCO);
  caja(20.5, 22.1, 4.0, 5.8, 0.3, 1.6, 'liso', BLANCO);
  pano('frente', 20.5, 22.1, 0, 4.0, 1.58, 'metal', 0x8b8678);
  for (let k = 1; k < 9; k++){
    caja(20.5, 22.1, k * 0.44, k * 0.44 + 0.05, 1.53, 1.6, 'metal', 0x6f6b60);
  }
  caja(X1, 22.4, 5.8, 6.15, 0.3, 0.55, 'liso', BLANCO);
  baranda('frente', X1 + 0.05, 22.35, 6.15, 0.42, {alto: 1.1, color: 0x26282a, cada: 0.25});
  caja(22.2, 22.4, 5.8, 6.15, 0.55, 25, 'liso', BLANCO);
  baranda('der', 0.6, 24.9, 6.15, 22.3, {alto: 1.5, color: 0x26282a, cada: 0.45});
  // planter on the terrace
  caja(20.5, 22.0, 5.8, 6.3, 0.8, 1.4, 'liso', 0x6d6a62);
  caja(20.55, 21.95, 6.3, 6.85, 0.85, 1.35, 'liso', 0x4d6338);

  // ---------- LEFT TERRACE ----------
  techo(0, X0 + 0.1, 0.4, 2.0, 5.85, 'concreto', 0x9a9a95);
  baranda('frente', 0.05, X0 + 0.05, 5.84, 0.3, {alto: 1.1, color: 0x8b9093, vidrio: 0x8fa3a8});
  baranda('izq', 0.4, 14, 5.8, 0.1, {alto: 1.1, color: 0x8b9093, vidrio: 0x8fa3a8});
  caja(0.4, 2.7, 5.8, 6.3, 0.8, 1.3, 'liso', 0x6d6a62);
  caja(0.45, 2.65, 6.3, 6.8, 0.85, 1.25, 'liso', 0x4d6338);

  // ---------- PODIUM SIDES AND BACK ----------
  for (let k = 0; k < 9; k++){
    pano('izq', 2 + k * 4, 2.04 + k * 4, 0, 5.8, -0 + 0, 'liso', 0x9b9a95);
  }
  rejilla(1, X1 - 1, 0.6, 5.2, 5, 1, function(a0, a1, y0, y1, i){
    if (i === 2) ventana('fondo', a0, a1, 0.05, 3.2, 36.2, {vidrio: 0x3a444c, marco: 0x55595c, nx: 2});
    else ventana('fondo', a0, a1, 2.4, 4.4, 36.2, {vidrio: 0x4d6274, marco: 0x55595c, nx: 2});
  }, {margenX: 0.5, margenY: 0.2});
  // low parapet around the rear podium roof
  caja(0, X1, 5.8, 6.7, 36.0, 36.2, 'liso', 0xc9c8c3);
  caja(0, 0.2, 5.8, 6.7, 14, 36.0, 'liso', 0xc9c8c3);
  caja(X1 - 0.2, X1, 5.8, 6.7, ZB, 36.0, 'liso', 0xc9c8c3);
}
