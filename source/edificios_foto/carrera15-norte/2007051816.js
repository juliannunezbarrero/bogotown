export const medidas = { ancho: 20.9, fondo: 16.5, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2f55c4, AZUL2 = 0x2748ab, BLANCO = 0xeeeeec, ROJO = 0xd63a45, NEGRO = 0x303234;
  const GRIS = 0x8d9298, OSC = 0x1b2024, PIEDRA = 0x55524f, CUB = 0x85827c;

  // low body with roof slab and rear/side parapets
  function cuerpo(x0, x1, z0, z1, color){
    caja(x0, x1, 0, 3.5, z0, z1, 'liso', color);
    techo(x0, x1, z0, z1, 3.52, 'concreto', CUB);
    caja(x0, x1, 3.5, 3.8, z1 - 0.15, z1, 'liso', color);
    caja(x1 - 0.12, x1, 3.5, 3.8, z0, z1, 'liso', color);
  }
  // staggered security grille
  function reja(x0, x1, y0, y1, z, n, filas, color){
    const w = (x1 - x0) / n, h = (y1 - y0) / filas;
    for (let i = 0; i <= n; i++){
      const x = x0 + i * w;
      caja(x - 0.014, x + 0.014, y0 - 0.03, y1 + 0.03, z, z + 0.03, 'metal', color);
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < filas; j++){
      const y = y0 + (j + (i % 2 ? 0.75 : 0.3)) * h;
      caja(x0 + i * w, x0 + (i + 1) * w, y - 0.014, y + 0.014, z, z + 0.03, 'metal', color);
    }
  }
  function barras(x0, x1, y0, y1, z, n, color){
    for (let i = 0; i <= n; i++){
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.012, x + 0.012, y0 - 0.03, y1 + 0.03, z, z + 0.03, 'metal', color);
    }
    for (const t of [0.04, 0.5, 0.96]){
      const y = y0 + (y1 - y0) * t;
      caja(x0, x1, y - 0.018, y + 0.018, z, z + 0.03, 'metal', color);
    }
  }
  function tanque(x, z){
    caja(x - 0.5, x + 0.5, 3.5, 4.35, z - 0.28, z + 0.28, 'liso', 0x25282b);
    caja(x - 0.28, x + 0.28, 3.5, 4.35, z - 0.5, z + 0.5, 'liso', 0x25282b);
    caja(x - 0.4, x + 0.4, 3.5, 4.42, z - 0.4, z + 0.4, 'liso', 0x2c3033);
  }

  // ---------- 1. BLUE TOWER, x 0..3.5 ----------
  {
    const f = 1.2, b = f + 0.35, T = 8.7;
    caja(0, 3.5, 0, 8.4, b, 13.5, 'liso', GRIS);
    techo(0.02, 3.48, b, 13.48, 8.42, 'concreto', CUB);
    caja(0, 0.15, 8.4, T, b, 13.5, 'liso', GRIS);
    caja(3.35, 3.5, 8.4, T, b, 13.5, 'liso', GRIS);
    caja(0, 3.5, 8.4, T, 13.35, 13.5, 'liso', GRIS);
    // blue front with the door opening
    caja(0, 0.75, 0, 3.4, f, b, 'liso', AZUL);
    caja(2.5, 3.5, 0, 3.4, f, b, 'liso', AZUL);
    caja(0.75, 2.5, 0, 0.62, f, b, 'concreto', 0x9a958b);
    caja(0, 3.5, 3.4, T, f, b, 'liso', AZUL);
    caja(0.65, 2.6, 3.4, 3.72, f - 0.08, f, 'liso', AZUL2);
    // rolled shutter
    caja(0.75, 2.5, 2.74, 3.4, f + 0.08, b, 'metal', 0x7f9fdc);
    for (let i = 0; i < 6; i++)
      caja(0.75, 2.5, 2.78 + i * 0.1, 2.81 + i * 0.1, f + 0.05, f + 0.08, 'metal', 0xb3c6ea);
    ventana('frente', 0.75, 2.5, 0.62, 2.74, b, {vidrio: 0x2a2f33, marco: 0x24449c, nx: 2, ny: 1});
    // steps
    caja(0.68, 2.55, 0, 0.42, f - 0.3, f, 'concreto', 0x9a958b);
    caja(0.68, 2.55, 0, 0.21, f - 0.6, f - 0.3, 'concreto', 0xa39e94);
    // shop sign
    caja(0.08, 0.6, 1.6, 2.72, f - 0.03, f, 'liso', 0x17181a);
    aviso('frente', 0.1, 0.58, 2.44, 2.7, f - 0.045, 'TIENDA', {fondo: 0x17181a, tinta: 0xf4e04a});
    ['FOTOCOPIAS', 'EXPRESO', 'AMERICANO', 'CAPUCCINO', 'CHOCOLATE', 'EMPANADAS'].forEach((t, i) =>
      aviso('frente', 0.1, 0.58, 2.29 - i * 0.125, 2.41 - i * 0.125, f - 0.045, t, {fondo: 0x17181a, tinta: 0xf4e04a}));
    // top rail and floodlights
    caja(0, 3.5, T, T + 0.06, f - 0.05, f + 0.1, 'metal', 0x23262c);
    for (const x of [0.35, 1.75, 3.2]){
      caja(x - 0.025, x + 0.025, 8.64, 8.7, f - 0.45, f + 0.02, 'metal', 0x23262c);
      caja(x - 0.03, x + 0.03, 8.4, 8.66, f - 0.45, f - 0.39, 'metal', 0x23262c);
      caja(x - 0.15, x + 0.15, 8.08, 8.42, f - 0.47, f - 0.38, 'metal', 0x1c2f66);
    }
    // relief frames on the exposed grey party wall
    for (const y of [4.6, 7.55]) caja(3.5, 3.54, y, y + 0.14, b, 13.5, 'liso', 0x989da3);
    for (let i = 0; i <= 4; i++){
      const z = b + i * (13.5 - b - 0.14) / 4;
      caja(3.5, 3.54, 4.6, 7.69, z, z + 0.14, 'liso', 0x989da3);
    }
    for (const y of [1.0, 3.9, 6.4]) ventana('fondo', 1.0, 2.5, y, y + 1.3, 13.5, {vidrio: 0x3a4850, marco: 0xd8d8d6, nx: 2, ny: 1});
  }

  // ---------- 2. WHITE SHOP, x 3.5..7.6 ----------
  {
    const f = 1.0, b = f + 0.3;
    cuerpo(3.5, 7.6, b, 13.5, BLANCO);
    caja(3.5, 7.6, 2.9, 4.1, f - 0.12, b + 0.1, 'liso', BLANCO);
    caja(3.5, 7.6, 4.1, 4.14, f - 0.14, b + 0.12, 'concreto', 0xbdbbb6);
    caja(3.5, 3.8, 0, 2.9, f, b, 'liso', BLANCO);
    caja(3.8, 6.62, 0, 0.5, f, b, 'liso', BLANCO);
    caja(6.52, 6.66, 0.5, 2.9, f, b, 'liso', BLANCO);
    caja(7.5, 7.6, 0, 2.9, f, b, 'liso', BLANCO);
    ventana('frente', 3.8, 6.52, 0.5, 2.9, b, {vidrio: 0x4a5355, marco: 0xe6e6e2, nx: 3, ny: 1});
    reja(3.82, 6.5, 0.5, 2.9, f + 0.06, 14, 4, 0xe9e9e5);
    // door: grille above, louvres below
    caja(6.62, 7.5, 0, 0.18, f, b, 'concreto', 0x99958d);
    caja(6.66, 7.5, 0.18, 1.35, f + 0.12, b, 'metal', 0xe4e4e0);
    for (let i = 0; i < 8; i++)
      caja(6.76, 7.4, 0.3 + i * 0.12, 0.35 + i * 0.12, f + 0.08, f + 0.12, 'metal', 0xbfc0bd);
    ventana('frente', 6.66, 7.5, 1.35, 2.9, b, {vidrio: 0x596164, marco: 0xe6e6e2});
    barras(6.7, 7.46, 1.35, 2.9, f + 0.14, 6, 0xe9e9e5);
    // small stains and holes on the parapet
    for (const m of [[4.2, 3.8], [4.75, 3.45], [5.3, 3.72], [5.9, 3.55], [6.35, 3.8], [6.9, 3.4]])
      pano('frente', m[0], m[0] + 0.05, m[1], m[1] + 0.05, f - 0.125, 'liso', 0x77756f);
    tanque(6.8, 4.6);
    ventana('fondo', 4.1, 5.5, 1.0, 2.3, 13.5, {vidrio: 0x3a4850, marco: 0xe6e6e2, nx: 2, ny: 1});
    caja(6.2, 7.1, 0, 2.2, 13.44, 13.5, 'metal', 0x8b8f91);
    pano('fondo', 6.2, 7.1, 0, 2.2, 13.505 - 0.01, 'metal', 0x8b8f91);
  }

  // ---------- 3. ALEX PINZON, x 7.6..13.1 ----------
  {
    const f = 0.77, b = f + 0.3, s = f - 0.25;
    cuerpo(7.6, 10.9, b, 13.5, 0xe3dfda);
    cuerpo(10.9, 13.1, b, 12.5, 0xe3dfda);
    caja(7.6, 8.5, 0, 2.9, f, b, 'liso', ROJO);
    caja(8.5, 9.82, 0, 0.14, f, b, 'concreto', 0x8d5a50);
    caja(9.82, 12.75, 0, 0.5, f, b, 'liso', ROJO);
    caja(12.75, 13.1, 0, 2.9, f, b, 'liso', ROJO);
    caja(9.76, 9.88, 0.14, 2.9, f + 0.05, b, 'liso', BLANCO);
    ventana('frente', 8.5, 9.76, 0.14, 2.9, b, {vidrio: 0x24292c, marco: 0xf0f0ee, grosor: 0.08});
    // open white grille leaf against the left jamb
    caja(8.5, 8.55, 0.14, 2.6, f - 0.02, b, 'metal', 0xf0f0ee);
    barras(8.55, 8.98, 0.16, 2.55, b - 0.1, 4, 0xf0f0ee);
    ventana('frente', 9.88, 12.75, 0.5, 2.9, b - 0.12, {vidrio: 0x3b4447, marco: 0xf4f4f2, grosor: 0.09, nx: 4, ny: 1});
    caja(9.88, 12.75, 0.46, 0.54, f - 0.04, b, 'liso', 0xf4f4f2);
    caja(9.88, 12.75, 0.5, 2.9, b - 0.115, b, 'liso', 0x30383b);
    // poster
    caja(12.12, 12.54, 1.3, 1.95, b - 0.17, b - 0.11, 'liso', 0x1a1a1c);
    pano('frente', 12.18, 12.48, 1.45, 1.85, b - 0.18, 'liso', 0xb98a78);
    // sign box
    caja(7.6, 13.1, 2.88, 4.22, s, b + 0.1, 'liso', ROJO);
    caja(7.78, 12.92, 2.98, 4.1, s - 0.04, s, 'liso', 0xf7f6f4);
    for (const x of [[7.78, 1], [12.92, -1]]) for (const y of [[2.98, 1], [4.1, -1]]){
      const xa = x[0], xb = x[0] + 0.22 * x[1], ya = y[0], yb = y[0] + 0.22 * y[1];
      caja(Math.min(xa, xb), Math.max(xa, xb), Math.min(ya, yb), Math.max(ya, yb), s - 0.05, s, 'liso', ROJO);
    }
    aviso('frente', 8.95, 11.95, 3.27, 3.86, s - 0.055, 'Alex Pinzon', {fondo: 0xf7f6f4, tinta: 0x17171a});
    aviso('frente', 9.6, 11.1, 3.05, 3.2, s - 0.055, 'IMAGEN & ESTILO', {fondo: 0xf7f6f4, tinta: 0x3a3a3d});
    aviso('frente', 11.05, 11.75, 3.88, 4.06, s - 0.055, 'JAGO', {fondo: 0xf7f6f4, tinta: 0x17171a});
    // fine scroll brackets around the lettering
    for (const x of [8.75, 12.05]) caja(x, x + 0.02, 3.25, 3.85, s - 0.05, s - 0.03, 'liso', 0x333336);
    tanque(11.8, 4.2);
    ventana('fondo', 8.2, 10.2, 1.0, 2.3, 13.5, {vidrio: 0x3a4850, marco: 0xe6e6e2, nx: 3, ny: 1});
    ventana('fondo', 11.3, 12.6, 1.0, 2.3, 12.5, {vidrio: 0x3a4850, marco: 0xe6e6e2, nx: 2, ny: 1});
  }

  // ---------- 4. OLIMPO DENTAL CENTER, x 13.1..18.1 ----------
  {
    const f = 0.45, b = f + 0.65, s = f - 0.12;
    cuerpo(13.1, 14.4, b, 12.5, 0x9b9994);
    cuerpo(14.4, 18.1, b, 16.5, 0x9b9994);
    // stone piers
    caja(13.1, 13.4, 0, 2.9, f, b, 'concreto', PIEDRA);
    caja(15.55, 15.88, 0, 2.9, f, b, 'concreto', PIEDRA);
    caja(17.3, 18.1, 0, 2.9, f, b, 'concreto', PIEDRA);
    for (let i = 1; i < 9; i++){
      const y = i * 0.32;
      for (const p of [[13.1, 13.4], [15.55, 15.88], [17.3, 18.1]])
        pano('frente', p[0], p[1], y, y + 0.02, f - 0.005, 'liso', 0x34322f);
    }
    // left display window
    caja(13.4, 15.55, 0, 0.32, f, b, 'concreto', 0x45433f);
    caja(13.4, 15.55, 0.32, 2.9, f + 0.3, b, 'liso', OSC);
    ventana('frente', 13.4, 15.55, 0.32, 2.9, f + 0.29, {vidrio: 0x23292d, marco: 0x17191b, nx: 2, ny: 1});
    aviso('frente', 14.0, 15.0, 2.05, 2.3, f + 0.22, 'OLIMPO', {fondo: 0x23292d, tinta: 0xb59a5c});
    barras(13.43, 15.52, 0.32, 2.9, f + 0.08, 15, 0x151617);
    // recessed entrance
    caja(15.88, 17.3, 0, 0.12, f, b, 'concreto', 0x4b4946);
    ventana('frente', 15.88, 17.3, 0.12, 2.9, b, {vidrio: 0x1d2225, marco: 0x141516, nx: 2, ny: 1});
    barras(15.9, 17.28, 0.12, 2.9, f + 0.42, 11, 0x141516);
    caja(15.62, 15.82, 1.85, 2.15, f - 0.02, f, 'liso', 0xdfe7ee);
    pano('frente', 15.65, 15.79, 1.98, 2.12, f - 0.025, 'liso', 0x3d78b5);
    // dark slatted fascia
    caja(13.1, 18.1, 2.88, 4.15, s, b + 0.1, 'liso', NEGRO);
    for (let i = 0; i < 5; i++){
      const y = 2.92 + i * 0.245;
      caja(13.1, 14.3, y, y + 0.2, s - 0.04, s, 'liso', 0x3b3e40);
      caja(17.85, 18.1, y, y + 0.2, s - 0.04, s, 'liso', 0x3b3e40);
    }
    // sign
    const g = s - 0.16;
    caja(14.3, 17.85, 2.94, 4.22, g, s, 'liso', 0x292d2b);
    for (const y of [2.94, 4.19]) caja(14.3, 17.85, y, y + 0.03, g - 0.015, g, 'metal', 0x4a4e4c);
    aviso('frente', 15.0, 16.45, 3.88, 4.14, g - 0.02, 'Studio Dental', {fondo: 0x292d2b, tinta: 0xe8e8e4});
    aviso('frente', 14.45, 16.95, 3.33, 3.85, g - 0.02, 'OLIMPO', {fondo: 0x292d2b, tinta: 0xffffff});
    aviso('frente', 15.05, 16.4, 3.08, 3.25, g - 0.02, 'DENTAL CENTER', {fondo: 0x292d2b, tinta: 0xe0e0dc});
    // temple logo
    const L = 0xf2f2ee;
    caja(17.05, 17.7, 3.2, 3.27, g - 0.03, g, 'liso', L);
    caja(17.1, 17.65, 3.27, 3.32, g - 0.03, g, 'liso', L);
    for (let i = 0; i < 4; i++)
      caja(17.13 + i * 0.14, 17.2 + i * 0.14, 3.32, 3.68, g - 0.03, g, 'liso', L);
    caja(17.07, 17.68, 3.68, 3.74, g - 0.03, g, 'liso', L);
    cuad([17.05, 3.74, g - 0.02], [17.7, 3.74, g - 0.02], [17.39, 3.95, g - 0.02], [17.36, 3.95, g - 0.02], 'liso', L);
    ventana('fondo', 15.0, 16.4, 1.0, 2.3, 16.5, {vidrio: 0x3a4850, marco: 0xd0d0cc, nx: 2, ny: 1});
    caja(16.8, 17.7, 0, 2.2, 16.42, 16.5, 'metal', 0x777b7d);
    ventana('izq', 13.4, 14.8, 1.1, 2.3, 14.4, {vidrio: 0x3a4850, marco: 0xd0d0cc, nx: 2, ny: 1});
  }

  // ---------- 5. WHITE SHOP ON THE RIGHT, x 18.1..20.9 ----------
  {
    const f = 0.2, b = f + 0.3, s = f - 0.12;
    cuerpo(18.1, 20.9, b, 16.5, BLANCO);
    caja(18.1, 20.9, 2.9, 4.1, s, b + 0.1, 'liso', BLANCO);
    caja(18.1, 20.9, 4.1, 4.14, s - 0.02, b + 0.12, 'concreto', 0xbdbbb6);
    caja(18.1, 18.35, 0, 2.9, f, b, 'liso', BLANCO);
    caja(18.35, 19.85, 0, 0.45, f, b, 'liso', BLANCO);
    caja(19.85, 19.97, 0, 2.9, f, b, 'liso', BLANCO);
    caja(20.7, 20.9, 0, 2.9, f, b, 'liso', BLANCO);
    ventana('frente', 18.35, 19.85, 0.45, 2.9, b, {vidrio: 0x515a5c, marco: 0xe6e6e2, nx: 2, ny: 1});
    reja(18.37, 19.83, 0.45, 2.9, f + 0.06, 8, 4, 0xf0f0ec);
    caja(19.97, 20.7, 0, 0.12, f, b, 'concreto', 0x99958d);
    caja(19.97, 20.7, 0.12, 1.1, f + 0.12, b, 'metal', 0xe4e4e0);
    ventana('frente', 19.97, 20.7, 1.1, 2.9, b, {vidrio: 0x4a5355, marco: 0xe6e6e2});
    barras(20.0, 20.67, 1.1, 2.9, f + 0.14, 5, 0xf0f0ec);
    // yellow and orange phone banner
    caja(19.2, 20.4, 3.02, 3.82, s - 0.03, s, 'liso', 0xf0c22e);
    pano('frente', 19.2, 20.4, 3.62, 3.82, s - 0.035, 'liso', 0xe2602a);
    aviso('frente', 19.24, 20.36, 3.34, 3.58, s - 0.04, '316 329 3448', {fondo: 0xf0c22e, tinta: 0x1c1c1c});
    aviso('frente', 19.24, 20.36, 3.07, 3.31, s - 0.04, '315 330 3972', {fondo: 0xf0c22e, tinta: 0x1c1c1c});
    ventana('fondo', 18.7, 20.3, 1.0, 2.3, 16.5, {vidrio: 0x3a4850, marco: 0xe6e6e2, nx: 2, ny: 1});
  }
}
