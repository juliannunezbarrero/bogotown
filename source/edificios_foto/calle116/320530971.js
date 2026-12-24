export const medidas = { ancho: 9.6, fondo: 15.8, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedfdd, BLANCO2 = 0xe8e9e7, GRIS = 0x8d8e8b, REJA = 0xe9ebea;
  const VID = 0x343b40, MADERA = 0x5b4a3f;
  const TEJAS = [0xa8765c, 0x966650, 0xb58a70, 0x8a5d4a, 0xa27f6b, 0xb07c5f];
  const TEJAS2 = [0x9a5040, 0x86453a, 0xa8604c, 0x7a4238, 0x94584a, 0xa3553f];

  // ---- barrel-tile slope, from the eave (ya, za) up to the ridge (yb, zb)
  function tejado(x0, x1, ya, za, yb, zb, filas, pal){
    inclinado(x0, x1, ya, za, yb, zb, 'liso', pal[3]);
    // underside of the eave
    cuad([x0, ya - 0.1, za], [x1, ya - 0.1, za], [x1, yb - 0.1, zb], [x0, yb - 0.1, zb], 'liso', MADERA);
    cuad([x0, ya - 0.1, za], [x1, ya - 0.1, za], [x1, ya, za], [x0, ya, za], 'liso', pal[1]);
    for (const x of [x0, x1])
      cuad([x, ya - 0.1, za], [x, yb - 0.1, zb], [x, yb, zb], [x, ya, za], 'liso', pal[0]);
    const n = Math.max(2, Math.round((x1 - x0) / 0.26));
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      const a = x0 + i * w + w * 0.12, b = x0 + (i + 1) * w - w * 0.12, m = (a + b) / 2;
      for (let j = 0; j < filas; j++){
        const t0 = j / filas, t1 = (j + 1) / filas;
        const yA = ya + (yb - ya) * t0, yB = ya + (yb - ya) * t1;
        const zA = za + (zb - za) * t0, zB = za + (zb - za) * t1;
        const c = pal[(i * 7 + j * 5 + ((i * j) % 4)) % pal.length];
        cuad([a, yA, zA], [m, yA + 0.09, zA], [m, yB + 0.06, zB], [a, yB, zB], 'liso', c);
        cuad([m, yA + 0.09, zA], [b, yA, zA], [b, yB, zB], [m, yB + 0.06, zB], 'liso', c);
      }
    }
  }

  // ---- white security grille on a front wall
  function reja(a0, a1, y0, y1, p, paso, hor, color){
    const s = 0.09, g = 0.025;
    caja(a0, a1, y0, y0 + 0.04, p - s, p + 0.01, 'metal', color);
    caja(a0, a1, y1 - 0.04, y1, p - s, p + 0.01, 'metal', color);
    for (let k = 1; k < hor; k++){
      const y = y0 + (y1 - y0) * k / hor;
      caja(a0, a1, y - 0.015, y + 0.015, p - s, p - s + g, 'metal', color);
    }
    const n = Math.round((a1 - a0) / paso);
    for (let i = 0; i <= n; i++){
      const x = a0 + (a1 - a0 - g) * i / n;
      caja(x, x + g, y0, y1, p - s, p - s + g, 'metal', color);
    }
  }

  // ================= MAIN TWO-STOREY VOLUME =================
  const X0 = 0.2, X1 = 7.8;
  caja(X0, X1, 0, 5.6, 1.5, 14.3, 'concreto', BLANCO);
  // projecting upper floor, with the windows recessed in it
  caja(1.5, X1, 2.85, 5.6, 1.2, 1.5, 'concreto', BLANCO);
  caja(1.5, X1, 2.85, 3.78, 1.0, 1.2, 'liso', BLANCO2);
  caja(5.3, X1, 3.78, 5.6, 1.0, 1.2, 'concreto', BLANCO);
  caja(1.5, 1.62, 3.78, 5.6, 1.0, 1.2, 'liso', BLANCO2);
  caja(3.3, 3.5, 3.78, 5.6, 1.0, 1.2, 'liso', BLANCO2);
  caja(1.62, 5.3, 5.34, 5.6, 1.0, 1.2, 'liso', BLANCO);
  caja(1.55, 5.32, 3.75, 3.83, 0.93, 1.2, 'concreto', GRIS);

  // gable ends
  for (const x of [X0, X1])
    cuad([x, 5.6, 1.0], [x, 5.6, 14.3], [x, 7.65, 7.9], [x, 7.65, 7.5], 'concreto', BLANCO);

  // main tiled roof, ridge parallel to the street
  tejado(X0, 8.05, 5.5, 0.5, 7.75, 7.7, 15, TEJAS);
  tejado(X0, 8.05, 5.59, 14.6, 7.75, 7.7, 5, TEJAS);
  caja(X0, 8.05, 7.68, 7.88, 7.58, 7.82, 'liso', 0x9c6c55);
  // rafter tails under the eave
  for (let i = 0; i < 13; i++){
    const x = 0.35 + i * 0.6;
    caja(x, x + 0.07, 5.4, 5.52, 0.62, x < 1.45 ? 1.5 : 1.02, 'liso', MADERA);
  }

  // upper windows with grilles
  ventana('frente', 1.64, 3.28, 3.85, 5.32, 1.2, {vidrio: VID, marco: 0xb9bcba, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1});
  ventana('frente', 3.52, 5.28, 3.85, 5.32, 1.2, {vidrio: VID, marco: 0xb9bcba, grosor: 0.05, saliente: 0.04, nx: 3, ny: 1});
  reja(1.62, 3.3, 3.83, 5.34, 1.1, 0.14, 3, REJA);
  reja(3.5, 5.3, 3.83, 5.34, 1.1, 0.14, 3, REJA);
  // side returns that hold the grilles
  for (const x of [1.62, 3.27, 3.5, 5.27])
    caja(x, x + 0.03, 3.83, 5.34, 1.01, 1.2, 'metal', REJA);
  // yellow stickers on the glass
  pano('frente', 2.18, 2.38, 4.98, 5.16, 1.15, 'liso', 0xc9c04a);
  pano('frente', 3.68, 3.88, 4.9, 5.08, 1.15, 'liso', 0xc9c04a);
  // floodlight on the central pier
  caja(3.3, 3.5, 5.32, 5.42, 0.85, 1.01, 'metal', 0x2c2e30);

  // ground floor: small window at left, wide glazed entrance
  ventana('frente', 0.32, 1.4, 1.45, 2.68, 1.5, {vidrio: VID, marco: 0xa9acab, grosor: 0.05, nx: 2, ny: 1});
  reja(0.28, 1.44, 1.42, 2.7, 1.44, 0.13, 4, REJA);
  caja(0.26, 1.46, 1.35, 1.43, 1.36, 1.5, 'concreto', GRIS);
  ventana('frente', 3.05, 5.25, 0.14, 2.72, 1.5, {vidrio: VID, marco: 0xa9acab, grosor: 0.06, nx: 4, ny: 2});
  reja(3.05, 5.25, 0.14, 2.74, 1.44, 0.15, 6, REJA);
  caja(3.7, 3.76, 0.14, 2.74, 1.33, 1.46, 'metal', REJA);
  caja(4.55, 4.61, 0.14, 2.74, 1.33, 1.46, 'metal', REJA);
  caja(4.47, 4.55, 1.15, 1.32, 1.33, 1.46, 'metal', 0x6f7375);
  caja(2.95, 5.35, 0, 0.14, 1.2, 1.5, 'concreto', 0x9a9a96);
  pano('frente', 3.45, 3.65, 2.42, 2.6, 1.32, 'liso', 0xc9c04a);
  // house number plate
  aviso('frente', 7.15, 7.6, 2.6, 2.8, 1.48, '71-05', {fondo: 0x2f7f6c, tinta: 0xffffff});
  caja(7.15, 7.6, 2.6, 2.8, 1.485, 1.5, 'liso', 0x2f7f6c);
  caja(7.3, 7.55, 2.3, 2.55, 1.44, 1.5, 'liso', 0xb59a72);

  // ================= CHURCH SIGN =================
  const FS = 0xccd3cf;
  caja(5.4, 7.68, 2.95, 5.36, 0.84, 1.0, 'metal', 0xb3b9b6);
  pano('frente', 5.45, 7.63, 3.0, 5.31, 0.832, 'liso', FS);
  const cx = 6.54, cy = 4.62, zl = 0.82;
  // broken ring around the flame
  const N = 28;
  function arco(r0, r1, desde, hasta, color, z){
    for (let i = desde; i < hasta; i++){
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', color);
    }
  }
  arco(0, 0.53, 0, N, 0xf2f5f7, zl + 0.004);
  arco(0.41, 0.49, 8, 20, 0x2c5fa8, zl);
  arco(0.41, 0.49, 22, 34, 0x24427f, zl);
  arco(0.3, 0.37, 9, 19, 0x6aa5d8, zl);
  arco(0.3, 0.37, 23, 33, 0x3f7fc2, zl);
  // flame, built from horizontal slices
  const perfil = [[-0.5, 0.0, 0.02], [-0.4, -0.01, 0.12], [-0.27, -0.01, 0.21], [-0.12, 0, 0.25], [0.04, 0.0, 0.22],
                  [0.18, -0.01, 0.16], [0.32, -0.03, 0.1], [0.45, -0.05, 0.05], [0.58, -0.08, 0.008]];
  for (let i = 0; i < perfil.length - 1; i++){
    const [ya, sa, wa] = perfil[i], [yb, sb, wb] = perfil[i + 1];
    cuad([cx + sa - wa, cy + ya, zl - 0.006], [cx + sa + wa * 0.15, cy + ya, zl - 0.006],
         [cx + sb + wb * 0.15, cy + yb, zl - 0.006], [cx + sb - wb, cy + yb, zl - 0.006], 'liso', 0x2a4c9a);
    cuad([cx + sa + wa * 0.15, cy + ya, zl - 0.006], [cx + sa + wa, cy + ya, zl - 0.006],
         [cx + sb + wb, cy + yb, zl - 0.006], [cx + sb + wb * 0.15, cy + yb, zl - 0.006], 'liso', 0x1b2f6b);
  }
  aviso('frente', 6.15, 6.93, 3.88, 4.05, zl, 'IGLESIA', {fondo: FS, tinta: 0x6d7a88});
  aviso('frente', 5.6, 7.48, 3.62, 3.86, zl, 'CENTRO FAMILIAR', {fondo: FS, tinta: 0x24427f});
  aviso('frente', 5.95, 7.13, 3.36, 3.6, zl, 'CRISTIANO', {fondo: FS, tinta: 0x24427f});
  aviso('frente', 5.6, 7.48, 3.08, 3.28, zl, 'ASAMBLEAS DE DIOS AD', {fondo: FS, tinta: 0x2b2f36});

  // ================= SET-BACK RIGHT WING =================
  const R1 = 9.58;
  caja(X1, R1, 0, 4.75, 4.5, 15.4, 'concreto', BLANCO);
  cuad([R1, 4.75, 4.5], [R1, 4.75, 15.4], [R1, 6.2, 9.9], [R1, 6.2, 9.5], 'concreto', BLANCO);
  tejado(X1, 9.6, 4.8, 4.1, 6.3, 9.7, 11, TEJAS);
  tejado(X1, 9.6, 4.7, 15.7, 6.3, 9.7, 4, TEJAS);
  caja(X1, 9.6, 6.24, 6.42, 9.6, 9.8, 'liso', 0x9c6c55);
  ventana('frente', 8.0, 8.75, 3.8, 4.55, 4.5, {vidrio: VID, marco: 0xd5d7d5, grosor: 0.05, nx: 2, ny: 2});
  reja(7.98, 8.77, 3.78, 4.57, 4.44, 0.16, 2, REJA);

  // carport: party wall, white beam, tiled lean-to roof, red paving
  caja(9.45, R1, 0, 2.6, 1.9, 4.5, 'concreto', BLANCO);
  cuad([R1, 2.6, 1.9], [R1, 2.6, 4.5], [R1, 3.52, 4.5], [R1, 2.67, 1.9], 'concreto', BLANCO);
  caja(X1, R1, 2.48, 2.68, 1.9, 2.06, 'liso', 0xf0f1ef);
  tejado(X1, 9.6, 2.77, 1.75, 3.62, 4.5, 7, TEJAS2);
  caja(X1, R1, 0, 0.07, 1.6, 4.5, 'liso', 0x9b5f50);
  // dark door and glazing at the back of the carport
  ventana('frente', 8.0, 9.3, 0.1, 2.35, 4.5, {vidrio: 0x2a3033, marco: 0x4b4540, grosor: 0.07, nx: 3, ny: 2});
  // meter box on the side wall
  caja(X1, 7.88, 1.2, 1.6, 2.1, 2.4, 'metal', 0xc9cccb);

  // ================= BACK (inferred) =================
  ventana('fondo', 0.9, 2.5, 3.7, 5.0, 14.3, {vidrio: VID, marco: 0xd5d7d5, nx: 3, ny: 1});
  ventana('fondo', 4.4, 6.2, 3.7, 5.0, 14.3, {vidrio: VID, marco: 0xd5d7d5, nx: 3, ny: 1});
  ventana('fondo', 0.9, 2.5, 1.0, 2.4, 14.3, {vidrio: VID, marco: 0xd5d7d5, nx: 3, ny: 1});
  ventana('fondo', 4.2, 6.4, 0.1, 2.4, 14.3, {vidrio: VID, marco: 0xd5d7d5, nx: 4, ny: 1});
  ventana('fondo', 8.2, 9.2, 3.2, 4.3, 15.4, {vidrio: VID, marco: 0xd5d7d5, nx: 2, ny: 1});
  ventana('fondo', 8.2, 9.2, 1.0, 2.2, 15.4, {vidrio: VID, marco: 0xd5d7d5, nx: 2, ny: 1});
  caja(0.8, 2.6, 3.6, 3.69, 14.29, 14.4, 'concreto', GRIS);
  caja(4.3, 6.3, 3.6, 3.69, 14.29, 14.4, 'concreto', GRIS);
}
