export const medidas = { ancho: 12, fondo: 24.4, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdedcd4, W2 = 0xc9c6bc, BROWN = 0x4e3930, ALU = 0xc4c6c3, GLASS = 0x53636f;
  const NAVY = 0x1c2a47, BLACK = 0x15161a, RED = 0xc92a2c, GROOVE = 0xaaa79d, SIDE = 0xbdb9ae;
  const T = 11.4;

  // ---------- MASSING ----------
  caja(0, 8.1, 2.7, T, 0, 8.8, 'liso', W);              // front block, upper floors
  caja(0, 8.1, 0, 2.7, 0.9, 8.8, 'liso', W2);           // front block, ground floor
  caja(8.1, 12, 0, T, 1.3, 24.3, 'liso', W);            // balcony bay and side wing
  caja(0.1, 8.1, 0, T, 12.9, 24.3, 'liso', W);          // rear block behind the patio

  // roof slabs, worn dark edge and roofing
  caja(0, 12, T, 11.6, -0.15, 8.8, 'liso', 0xd2cfc5);
  caja(8.1, 12, T, 11.6, 8.8, 24.3, 'liso', 0xd2cfc5);
  caja(0.1, 8.1, T, 11.6, 12.9, 24.3, 'liso', 0xd2cfc5);
  caja(0, 12, 11.6, 11.7, -0.18, 0.12, 'concreto', 0x55534e);
  caja(0, 0.15, 11.6, 11.7, 0.12, 8.8, 'concreto', 0x77746c);
  caja(11.85, 12, 11.6, 11.7, 0.12, 24.3, 'concreto', 0x77746c);
  caja(0.1, 11.85, 11.6, 11.7, 24.15, 24.3, 'concreto', 0x77746c);
  caja(0.15, 8.1, 11.6, 11.7, 8.65, 8.8, 'concreto', 0x77746c);
  caja(0.1, 8.1, 11.6, 11.7, 12.9, 13.05, 'concreto', 0x77746c);
  techo(0.15, 11.85, 0.12, 8.65, 11.62, 'concreto', 0x85837d);
  techo(8.1, 11.85, 8.65, 24.15, 11.62, 'concreto', 0x85837d);
  techo(0.1, 8.1, 13.05, 24.15, 11.62, 'concreto', 0x85837d);

  // ---------- SECURITY GRILLE (staggered pattern) ----------
  function reja(a0, a1, y0, y1, p, cols, rows, color){
    const dx = (a1 - a0) / cols, dy = (y1 - y0) / rows;
    for (let r = 1; r < rows; r++) pano('frente', a0, a1, y0 + r*dy - 0.009, y0 + r*dy + 0.009, p, 'liso', color);
    for (let r = 0; r < rows; r++){
      for (let c = 0; c < cols; c++){
        const x = a0 + (c + (r % 2 ? 0.25 : 0.75)) * dx;
        pano('frente', x - 0.009, x + 0.009, y0 + r*dy, y0 + (r + 1)*dy, p, 'liso', color);
      }
    }
  }

  // ---------- MAIN FACADE WINDOWS ----------
  function ventanal(a0, a1, y0, y1, glass, grille){
    const b = 0.07, s = 0.52;
    caja(a0, a1, y0, y0 + b, -0.09, 0, 'liso', BROWN);
    caja(a0, a1, y1 - b, y1, -0.09, 0, 'liso', BROWN);
    caja(a0, a0 + b, y0 + b, y1 - b, -0.09, 0, 'liso', BROWN);
    caja(a1 - b, a1, y0 + b, y1 - b, -0.09, 0, 'liso', BROWN);
    const l = a0 + b, r = a1 - b, lo = y0 + b, hi = y1 - b;
    const o = {vidrio: glass, marco: ALU, grosor: 0.05, saliente: 0.06};
    ventana('frente', l, l + s, lo, hi, 0, o);
    ventana('frente', l + s, r - s, lo, hi, 0, o);
    ventana('frente', r - s, r, lo, hi, 0, o);
    const t = hi - 0.34;
    caja(l + 0.04, l + s - 0.04, t, t + 0.05, -0.06, 0, 'metal', ALU);
    caja(r - s + 0.04, r - 0.04, t, t + 0.05, -0.06, 0, 'metal', ALU);
    if (grille){
      reja(l + 0.05, l + s - 0.05, lo + 0.05, hi - 0.05, -0.035, 2, 5, grille);
      reja(l + s + 0.05, r - s - 0.05, lo + 0.05, hi - 0.05, -0.035, 8, 5, grille);
      reja(r - s + 0.05, r - 0.05, lo + 0.05, hi - 0.05, -0.035, 2, 5, grille);
    }
  }
  ventanal(0.7, 3.75, 4.45, 6.05, 0x969d9f, 0xc2c3bf);
  ventanal(4.4, 7.5, 4.45, 6.05, 0x4b5557, 0xb4b6af);
  ventanal(0.7, 3.75, 7.22, 8.75, 0x727b80, 0xc0c1bc);
  ventanal(4.4, 7.5, 7.22, 8.75, 0x66717a, 0xc0c1bc);
  ventanal(0.7, 3.75, 9.85, 11.2, 0x465668, 0);
  ventanal(4.4, 7.5, 9.85, 11.2, 0x465668, 0);

  // render joints
  [4.2, 6.35, 7.0, 9.05, 9.65].forEach(function(y){
    pano('frente', 0, 8.1, y, y + 0.018, -0.008, 'liso', GROOVE);
  });
  [0.55, 7.75].forEach(function(x){
    pano('frente', x, x + 0.015, 3.6, T, -0.007, 'liso', GROOVE);
  });

  // ---------- BALCONY BAY ----------
  caja(11.78, 12, 2.7, T, 0, 1.3, 'liso', W);           // right-hand fin
  const floors = [3.65, 6.45, 9.15];
  floors.forEach(function(f, i){
    caja(8.1, 11.78, i === 0 ? 2.7 : f - 0.38, f, 0, 1.3, 'liso', W);
    pano('frente', 8.1, 11.78, f - 0.05, f, -0.008, 'liso', 0x9d9a90);
    const h = f + 2.12, g = i === 0 ? 0x434c4b : (i === 1 ? 0x52657a : 0x6a7479);
    const o = {vidrio: g, marco: ALU, grosor: 0.05};
    ventana('frente', 8.45, 9.1, f + 0.03, h, 1.3, o);
    ventana('frente', 9.1, 10.85, f + 0.45, h, 1.3, o);
    caja(8.49, 9.06, h - 0.42, h - 0.37, 1.24, 1.3, 'metal', ALU);
    if (i === 0){
      caja(10.9, 11.6, f, h, 1.23, 1.3, 'liso', 0x4b2825);
    } else {
      ventana('frente', 10.85, 11.5, f + 0.03, h, 1.3, o);
      caja(10.89, 11.46, h - 0.42, h - 0.37, 1.24, 1.3, 'metal', ALU);
    }
    if (i < 2) reja(9.15, 10.8, f + 0.5, h - 0.05, 1.265, 7, 6, 0xb5b7b0);
    baranda('frente', 8.1, 11.78, f, 0.06, {alto: 0.92, color: i === 0 ? 0x5a4a42 : 0x99958b, cada: 0.13});
    // ceiling lamp
    caja(9.85, 10.05, (i < 2 ? floors[i + 1] - 0.38 : T) - 0.1, i < 2 ? floors[i + 1] - 0.38 : T, 0.55, 0.75, 'liso', 0x77736a);
  });

  // ---------- GROUND FLOOR: BROWS & LASHES ----------
  caja(0, 0.12, 0, 2.7, 0, 0.9, 'liso', W);
  caja(0.12, 3.7, 0, 2.7, 0.12, 0.9, 'liso', NAVY);
  caja(0.12, 0.65, 0, 2.7, 0.02, 0.12, 'liso', NAVY);
  ventana('frente', 0.72, 1.62, 0.05, 2.5, 0.12, {vidrio: 0x252b30, marco: 0x11151e, grosor: 0.08});
  caja(1.45, 1.49, 0.95, 1.4, 0.02, 0.12, 'metal', 0xb9a779);
  ventana('frente', 1.72, 3.45, 0.65, 2.5, 0.12, {vidrio: 0x2d353b, marco: 0x11151e, grosor: 0.07, nx: 2});
  pano('frente', 1.75, 3.42, 0.12, 0.55, 0.105, 'liso', 0x243555);
  caja(0, 3.72, 2.68, 3.55, -0.14, 0, 'liso', NAVY);
  aviso('frente', 0.25, 3.5, 2.98, 3.5, -0.15, 'BROWS & LASHES', {fondo: NAVY, tinta: 0xd9d3c8});
  aviso('frente', 1.15, 2.6, 2.74, 2.95, -0.15, 'BEAUTY BAR', {fondo: NAVY, tinta: 0xb9b5ae});

  // ---------- TUPATINETA: open recessed shop ----------
  caja(3.7, 3.88, 0, 2.7, 0, 0.9, 'liso', W);
  caja(6.75, 6.95, 0, 2.7, 0, 0.9, 'liso', W);
  ventana('frente', 3.88, 6.75, 0.04, 2.66, 0.9, {vidrio: 0x23262a, marco: 0x202125, nx: 3});
  caja(3.88, 6.75, 0, 0.04, 0, 0.9, 'liso', 0x55534f);
  caja(4.4, 5.9, 0.04, 0.06, 0.02, 0.88, 'liso', 0xa82627);
  caja(3.88, 6.75, 2.58, 2.7, 0.02, 0.14, 'metal', 0x2a2b2e);
  caja(3.72, 8.0, 2.75, 3.55, -0.16, 0, 'liso', BLACK);
  aviso('frente', 3.95, 7.1, 2.82, 3.48, -0.17, 'TuPatineta.com', {fondo: BLACK, tinta: 0xf4f4f2});
  // arrow panel
  pano('frente', 7.2, 7.95, 3.0, 3.35, -0.17, 'liso', 0x24252a);
  pano('frente', 7.27, 7.72, 3.15, 3.2, -0.18, 'liso', 0xf4f4f2);
  cuad([7.7, 3.07, -0.18], [7.9, 3.175, -0.18], [7.7, 3.28, -0.18], [7.7, 3.175, -0.18], 'liso', 0xf4f4f2);

  // ---------- ENTRANCE TO THE FLATS ----------
  caja(6.95, 8.02, 0, 2.7, 0.15, 0.9, 'liso', 0x4a262b);
  for (let k = 1; k < 6; k++) pano('frente', 6.95 + k*0.178, 6.965 + k*0.178, 0.05, 2.15, 0.14, 'liso', 0x32181c);
  caja(6.95, 8.02, 2.17, 2.24, 0.1, 0.15, 'liso', 0x32181c);
  caja(7.82, 7.88, 1.0, 1.15, 0.08, 0.15, 'metal', 0xb0a89a);
  // pillar with intercom and meter box
  caja(8.02, 8.5, 0, 2.7, 0, 1.3, 'liso', W);
  caja(8.13, 8.4, 1.45, 1.95, -0.05, 0, 'metal', 0xb5b6b2);
  caja(8.15, 8.42, 0.9, 1.25, -0.07, 0, 'metal', 0xd0d0ca);

  // ---------- MINCA ----------
  caja(8.5, 8.72, 0, 2.7, 0, 1.3, 'liso', RED);
  caja(11.7, 12, 0, 2.7, 0, 1.3, 'liso', RED);
  caja(8.72, 11.7, 2.42, 2.7, 0, 1.3, 'liso', RED);
  caja(8.72, 11.7, 0, 0.05, 0.05, 1.3, 'liso', 0xa9a7a2);
  ventana('frente', 8.72, 11.7, 0.05, 2.42, 1.3, {vidrio: 0x8b9396, marco: 0xe3e2de, nx: 3});
  caja(8.4, 12, 2.72, 3.5, -0.16, 0, 'liso', 0xeeedea);
  aviso('frente', 8.95, 11.65, 2.8, 3.42, -0.17, 'MINCA', {fondo: 0xeeedea, tinta: RED});
  // sign spotlights
  [8.25, 11.6].forEach(function(x){
    caja(x, x + 0.04, 3.68, 3.72, -0.35, 0, 'metal', 0x2b2b2b);
    caja(x - 0.05, x + 0.09, 3.6, 3.74, -0.45, -0.33, 'metal', 0x2b2b2b);
  });

  // ---------- PATIO AND REAR WINDOWS (inferred) ----------
  const op = {vidrio: GLASS, marco: ALU, nx: 2};
  [1.0, 4.45, 7.22, 9.85].forEach(function(y){
    const h = y + 1.3;
    ventana('fondo', 0.9, 2.9, y, h, 8.8, op);
    ventana('fondo', 4.9, 6.9, y, h, 8.8, op);
    ventana('frente', 0.9, 2.9, y, h, 12.9, op);
    ventana('frente', 4.9, 6.9, y, h, 12.9, op);
    ventana('izq', 10.1, 11.5, y, h, 8.1, op);
    ventana('fondo', 0.8, 3.4, y, h, 24.3, {vidrio: GLASS, marco: ALU, nx: 3});
    ventana('fondo', 4.6, 7.2, y, h, 24.3, {vidrio: GLASS, marco: ALU, nx: 3});
    if (y > 2) ventana('fondo', 8.7, 11.3, y, h, 24.3, {vidrio: GLASS, marco: ALU, nx: 3});
  });
  caja(9.3, 10.3, 0, 2.15, 24.3, 24.35, 'metal', 0x6a6660);
  [3.6, 6.4, 9.1].forEach(function(y){
    pano('fondo', 0.1, 12, y, y + 0.04, 24.31, 'liso', GROOVE);
  });

  // weathered blank party walls
  pano('izq', 0, 8.8, 2.7, T, -0.0, 'concreto', SIDE);
  pano('der', 1.3, 24.3, 0, T, 12, 'concreto', SIDE);
}
