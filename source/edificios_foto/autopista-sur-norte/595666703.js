export const medidas = { ancho: 10.1, fondo: 16.0, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262a, NEGRO2 = 0x303338, BLANCO = 0xe6e6e2, GRIS = 0x6d7073;
  const VID = 0x54656e, MARCO = 0x15171a, ROJO = 0xc4291f, AMAR = 0xffc220;

  // Outlines ordered: front, right side, back, left side
  const LOSA = [[4.88,0.05],[4.92,0.05],[10.1,11.75],[10.1,16],[0.2,16],[0,11.85]];
  const BAJO = [[4.29,2],[5.57,2],[9.92,11.8],[9.92,15.8],[0.4,15.8],[0.22,11.8]];
  const ALTO = [[3.46,4],[6.46,4],[6.9,5],[6.9,15.8],[0.4,15.8],[0.22,11.8]];

  function muros(P, y0, y1, mat, col){
    for (let i = 0; i < P.length; i++){
      const a = P[i], b = P[(i + 1) % P.length];
      cuad([a[0],y0,a[1]], [b[0],y0,b[1]], [b[0],y1,b[1]], [a[0],y1,a[1]], mat, col);
    }
  }
  function tapa(P, y, mat, col){
    const q = (a,b,c,d) => cuad([P[a][0],y,P[a][1]], [P[b][0],y,P[b][1]], [P[c][0],y,P[c][1]], [P[d][0],y,P[d][1]], mat, col);
    q(0,1,2,5);
    q(2,3,4,5);
  }
  function encoger(P, k){
    let cx = 0, cz = 0;
    for (const p of P){ cx += p[0] / P.length; cz += p[1] / P.length; }
    return P.map(p => [cx + (p[0] - cx) * k, cz + (p[1] - cz) * k]);
  }
  // Panel on an oblique wall from A to B, s0..s1 in metres along it, pushed outward by d
  function placa(A, B, s0, s1, y0, y1, d, mat, col){
    const dx = B[0] - A[0], dz = B[1] - A[1], l = Math.sqrt(dx*dx + dz*dz);
    const ux = dx / l, uz = dz / l, nx = uz * d, nz = -ux * d;
    const x0 = A[0] + ux*s0 + nx, z0 = A[1] + uz*s0 + nz;
    const x1 = A[0] + ux*s1 + nx, z1 = A[1] + uz*s1 + nz;
    cuad([x0,y0,z0], [x1,y0,z1], [x1,y1,z1], [x0,y1,z0], mat, col);
  }
  function vidriera(A, B, s0, s1, y0, y1, n){
    placa(A, B, s0, s1, y0, y1, 0.03, 'vidrio', VID);
    const g = 0.07;
    placa(A, B, s0, s1, y0, y0 + g, 0.06, 'metal', MARCO);
    placa(A, B, s0, s1, y1 - g, y1, 0.06, 'metal', MARCO);
    for (let i = 0; i <= n; i++){
      const s = s0 + (s1 - s0 - g) * i / n;
      placa(A, B, s, s + g, y0, y1, 0.06, 'metal', MARCO);
    }
  }

  // ---------- Ground floor ----------
  caja(0.6, 9.7, 0, 3.3, 12, 15.6, 'liso', NEGRO);
  muros(BAJO, 0, 3.22, 'liso', NEGRO);

  // Glazed entrance at the tip
  ventana('frente', 4.36, 5.5, 0.08, 2.4, 2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 4.36, 5.5, 2.45, 3.1, 2, {vidrio: VID, marco: MARCO});

  // Oblique shopfronts
  const largo = 10.6;
  for (let i = 0; i < 6; i++){
    const s0 = 0.25 + i * (largo - 0.4) / 6, s1 = s0 + (largo - 0.4) / 6 - 0.22;
    vidriera(BAJO[5], BAJO[0], s0, s1, 0.45, 3.0, 2);
    vidriera(BAJO[1], BAJO[2], s0, s1, 0.45, 3.0, 2);
    if (i % 2 === 1){
      placa(BAJO[5], BAJO[0], s0 + 0.15, s1 - 0.1, 1.0, 1.55, 0.05, 'liso', ROJO);
      placa(BAJO[1], BAJO[2], s0 + 0.15, s1 - 0.1, 1.0, 1.55, 0.05, 'liso', ROJO);
    }
  }
  // Straight right side
  ventana('der', 12.2, 13.8, 0.45, 3.0, 9.92, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('der', 14.0, 15.6, 0.45, 3.0, 9.92, {vidrio: VID, marco: MARCO, nx: 2});
  // Short left side
  vidriera(BAJO[4], BAJO[5], 0.4, 3.6, 0.45, 3.0, 4);
  // Service back
  caja(1.4, 2.5, 0, 2.2, 15.78, 15.84, 'metal', GRIS);
  caja(6.6, 8.6, 0, 2.5, 15.78, 15.84, 'metal', GRIS);
  ventana('fondo', 3.4, 5.6, 1.7, 2.6, 15.8, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- Canopy: white edge line, black fascia, low roof ----------
  tapa(LOSA, 3.2, 'liso', BLANCO);
  muros(LOSA, 3.2, 3.36, 'liso', BLANCO);
  muros(LOSA, 3.36, 3.8, 'liso', NEGRO);
  tapa(LOSA, 3.8, 'concreto', 0x55585a);

  // ---------- Upper storey ----------
  caja(0.8, 6.5, 3.7, 6.5, 12, 15.4, 'liso', NEGRO);
  muros(ALTO, 3.75, 6.9, 'liso', NEGRO);
  tapa(ALTO, 6.52, 'concreto', 0x5e6163);
  const dentro = encoger(ALTO, 0.95);
  muros(dentro, 6.52, 6.9, 'liso', NEGRO2);
  for (let i = 0; i < 6; i++){
    const j = (i + 1) % 6;
    cuad([ALTO[i][0],6.9,ALTO[i][1]], [ALTO[j][0],6.9,ALTO[j][1]],
         [dentro[j][0],6.9,dentro[j][1]], [dentro[i][0],6.9,dentro[i][1]], 'metal', 0x3b3e42);
  }

  // Horizontal window band
  ventana('frente', 3.65, 6.3, 4.05, 5.35, 4, {vidrio: VID, marco: 0x8b9092, nx: 4, ny: 2});
  vidriera(ALTO[5], ALTO[0], 0.6, 7.9, 4.05, 5.35, 9);
  placa(ALTO[5], ALTO[0], 0.6, 7.9, 4.68, 4.73, 0.06, 'metal', 0x8b9092);
  ventana('der', 5.4, 8.4, 4.05, 5.35, 6.9, {vidrio: VID, marco: 0x8b9092, nx: 4, ny: 2});
  ventana('der', 8.8, 11.8, 4.05, 5.35, 6.9, {vidrio: VID, marco: 0x8b9092, nx: 4, ny: 2});
  ventana('fondo', 1.2, 3.2, 4.3, 5.3, 15.8, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 4.1, 6.1, 4.3, 5.3, 15.8, {vidrio: VID, marco: MARCO, nx: 2});

  // Fine panel joint above the windows
  placa(ALTO[0], ALTO[1], 0, 3, 5.72, 5.76, 0.02, 'liso', 0x44474b);
  placa(ALTO[5], ALTO[0], 0, 8.4, 5.72, 5.76, 0.02, 'liso', 0x44474b);
  placa(ALTO[2], ALTO[3], 0, 10.8, 5.72, 5.76, 0.02, 'liso', 0x44474b);

  // Lettering on the side facing the footbridge
  aviso('der', 11.0, 15.2, 5.85, 6.7, 6.94, "McDonald's", {fondo: NEGRO, tinta: 0xffffff});

  // ---------- Roof elements ----------
  // Red sign cube
  caja(5.0, 6.35, 6.5, 6.98, 4.5, 5.7, 'metal', NEGRO2);
  caja(4.95, 6.4, 6.95, 8.0, 4.45, 5.75, 'liso', ROJO);
  aviso('frente', 5.15, 6.2, 7.05, 7.9, 4.42, 'M', {fondo: ROJO, tinta: AMAR});
  aviso('der', 4.6, 5.6, 7.05, 7.9, 6.43, 'M', {fondo: ROJO, tinta: AMAR});
  aviso('izq', 4.6, 5.6, 7.05, 7.9, 4.92, 'M', {fondo: ROJO, tinta: AMAR});

  // Taller block at the left end
  caja(0.75, 1.9, 6.5, 7.45, 11.9, 14.9, 'liso', NEGRO);

  // Kitchen extraction and air conditioning
  caja(3.2, 4.6, 6.5, 7.2, 12.2, 13.5, 'metal', 0x9a9d9e);
  caja(5.0, 6.0, 6.5, 7.1, 13.0, 14.2, 'metal', 0x8b8f91);
  caja(3.5, 3.9, 7.15, 7.6, 12.6, 13.0, 'metal', 0x777b7d);
  caja(7.8, 9.1, 3.78, 4.5, 13.2, 14.5, 'metal', 0x8b8f91);
}
