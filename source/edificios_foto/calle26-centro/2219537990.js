export const medidas = { ancho: 13.5, fondo: 17.5, alto: 19.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd6cdb6, BEIGE = 0xbba982, NEGRO = 0x1e1e22, OSCURO = 0x4b443f;
  const MARCO = 0x4a4541, BLANCO = 0xdededa, BASE = 0xcab990;
  // Oblique front and back planes: d = distance inward from the lot line
  const F = (x, d) => 4.2 - 0.08 * x + d;
  const B = (x, d) => 16.7 + 0.063 * (x - 0.8) - d;

  // Box following an oblique plane
  function ob(P, x0, x1, y0, y1, d0, d1, m, c){
    const a = P(x0, d0), b = P(x1, d0), e = P(x0, d1), f = P(x1, d1);
    cuad([x0,y0,a],[x1,y0,b],[x1,y1,b],[x0,y1,a], m, c);
    cuad([x0,y0,e],[x0,y0,a],[x0,y1,a],[x0,y1,e], m, c);
    cuad([x1,y0,b],[x1,y0,f],[x1,y1,f],[x1,y1,b], m, c);
    cuad([x0,y1,a],[x1,y1,b],[x1,y1,f],[x0,y1,e], m, c);
    cuad([x0,y0,e],[x1,y0,f],[x1,y0,b],[x0,y0,a], m, c);
  }
  function panel(P, x0, x1, y0, y1, d, m, c){
    cuad([x0,y0,P(x0,d)],[x1,y0,P(x1,d)],[x1,y1,P(x1,d)],[x0,y1,P(x0,d)], m, c);
  }
  // Prism on four corners, one [material, colour] per wall
  function prisma(p, y0, y1, muros, colTecho){
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1[(i + 1) % 4],b[1]],[a[0],y1[i],a[1]], muros[i][0], muros[i][1]);
    }
    cuad([p[0][0],y1[0],p[0][1]],[p[1][0],y1[1],p[1][1]],[p[2][0],y1[2],p[2][1]],[p[3][0],y1[3],p[3][1]], 'concreto', colTecho);
    cuad([p[0][0],y0,p[0][1]],[p[1][0],y0,p[1][1]],[p[2][0],y0,p[2][1]],[p[3][0],y0,p[3][1]], 'concreto', 0x9a917c);
  }
  // Window: cuts = mullion fractions, cols = pane colours, D = wall depth
  function win(P, x0, x1, y0, y1, D, cuts, cols, marco){
    const fr = [0].concat(cuts, [1]), g = 0.06, w = x1 - x0;
    for (let i = 0; i < fr.length - 1; i++){
      panel(P, x0 + w * fr[i], x0 + w * fr[i + 1], y0, y1, D - 0.03, 'vidrio', cols[i % cols.length]);
      if (i > 0) ob(P, x0 + w * fr[i] - 0.025, x0 + w * fr[i] + 0.025, y0, y1, D - 0.09, D, 'metal', marco);
    }
    ob(P, x0, x1, y0, y0 + g, D - 0.1, D, 'metal', marco);
    ob(P, x0, x1, y1 - g, y1, D - 0.1, D, 'metal', marco);
    ob(P, x0, x0 + g, y0, y1, D - 0.1, D, 'metal', marco);
    ob(P, x1 - g, x1, y0, y1, D - 0.1, D, 'metal', marco);
  }
  function rejas(x0, x1, y0, y1, D, n, c){
    for (let i = 0; i <= n; i++){
      const x = x0 + (x1 - x0) * i / n;
      ob(F, x - 0.014, x + 0.014, y0, y1, D - 0.13, D - 0.08, 'metal', c);
    }
    for (let j = 0; j < 3; j++){
      const y = y0 + (y1 - y0) * (0.08 + 0.42 * j);
      ob(F, x0, x1, y - 0.015, y + 0.015, D - 0.14, D - 0.08, 'metal', c);
    }
  }

  // ---------- MASSING ----------
  const lado = ['concreto', OSCURO], ladr = ['ladrillo', 0x51443d], atras = ['concreto', 0xa39a86];
  prisma([[0.05,F(0.05,0.7)],[13.5,F(13.5,0.7)],[13.5,B(13.5,0.15)],[0.8,B(0.8,0.15)]],
    0, [5.5,5.5,5.5,5.5], [['liso',BASE], ladr, atras, lado], 0x8a8478);
  prisma([[0,F(0,0.2)],[13.5,F(13.5,0.2)],[13.5,B(13.5,0.15)],[0.8,B(0.8,0.15)]],
    5.5, [16.1,16.1,16.1,16.1], [['liso',CREMA], ladr, atras, lado], 0x8a8478);
  // Attic, with its roof rising to the right
  prisma([[4.75,F(4.75,0.1)],[13.5,F(13.5,0.1)],[13.5,10.2],[4.75,10.2]],
    16.05, [18.72,19.4,19.4,18.72], [['concreto',BEIGE], ladr, atras, ['concreto',BEIGE]], 0x77706a);
  // Dark flashing along the attic's top edge
  cuad([4.7,18.68,F(4.7,0.03)],[13.5,19.36,F(13.5,0.03)],[13.5,19.48,F(13.5,0.03)],[4.7,18.8,F(4.7,0.03)], 'metal', 0x4c4648);
  cuad([4.7,18.8,F(4.7,0.03)],[13.5,19.48,F(13.5,0.03)],[13.5,19.42,F(13.5,0.6)],[4.7,18.74,F(4.7,0.6)], 'metal', 0x5a5355);
  cuad([4.7,18.68,F(4.7,0.03)],[13.5,19.36,F(13.5,0.03)],[13.5,19.36,F(13.5,0.12)],[4.7,18.68,F(4.7,0.12)], 'metal', 0x4c4648);

  // ---------- MAIN FACADE, FLOORS 3 TO 6 ----------
  const pil = [[0,1.1],[4.65,4.9],[6.75,7.6],[9.85,10.45],[13.0,13.5]];
  for (const q of pil) ob(F, q[0], q[1], 5.5, 16.0, 0, 0.2, 'liso', CREMA);
  ob(F, 0, 13.5, 16.0, 17.1, 0, 0.2, 'concreto', BEIGE);
  ob(F, 0, 13.5, 5.4, 5.55, 0.02, 0.72, 'liso', 0xb9ad91);
  const bahias = [[1.1,4.65],[4.9,6.75],[7.6,9.85],[10.45,13.0]];
  const cortes = [[0.12,0.52],[0.18],[0.78],[0.85]];
  const tonos = [
    [[0x3a4044,0x6d7476,0xc5c6c0],[0x8f979a,0xb6babb],[0xaeb4b8,0x7a7f84],[0xbfc1c0,0xa2a5a6]],
    [[0x8f928e,0xb4b3aa,0xbcbab0],[0x9da09c,0xbcbbb3],[0xa08d74,0x8f8270],[0xc8cbcc,0xb4b8ba]],
    [[0x6e5a50,0x94786a,0x8c7062],[0x8a7064,0x967c70],[0x747678,0x5d6063],[0x8f969b,0x747b80]],
    [[0x70777a,0xa3a9ab,0x8e9699],[0x7b8386,0x9aa1a3],[0xb39a8b,0x8d7a70],[0xad9182,0x9c8477]]
  ];
  for (let k = 0; k < 4; k++){
    const y = 5.55 + 2.61 * k;
    for (let b = 0; b < 4; b++){
      const x0 = bahias[b][0], x1 = bahias[b][1];
      ob(F, x0, x1, y, y + 1.2, 0.08, 0.2, 'liso', NEGRO);
      ob(F, x0, x1, y + 1.18, y + 1.26, 0.01, 0.2, 'liso', 0x17171a);
      win(F, x0, x1, y + 1.26, y + 2.6, 0.2, cortes[b], tonos[k][b], MARCO);
    }
  }
  // White blinds
  for (let i = 1; i < 9; i++){
    ob(F, 10.52, 12.55, 9.4 + i * 0.14, 9.42 + i * 0.14, 0.13, 0.18, 'liso', 0xd9dbda);
    ob(F, 7.67, 9.3, 9.4 + i * 0.14, 9.42 + i * 0.14, 0.13, 0.18, 'liso', 0x6e5c4a);
  }
  for (let i = 1; i < 9; i++)
    ob(F, 3.0, 4.55, 6.8 + i * 0.14, 6.83 + i * 0.14, 0.13, 0.18, 'liso', 0xd2d2cc);
  aviso('frente', 7.8, 8.95, 12.15, 12.7, 3.57, 'ARRIENDO 316 531 5476', {fondo: 0xe6e2dc, tinta: 0xc8402f});
  // Satellite dish by the right-hand bay
  ob(F, 12.45, 12.5, 11.95, 12.3, -0.02, 0.2, 'metal', 0x6b6b6b);
  cuad([12.2,12.2,F(12.2,-0.03)],[12.65,12.1,F(12.65,-0.03)],[12.75,12.55,F(12.75,0.03)],[12.3,12.65,F(12.3,0.03)], 'metal', 0x8b8d8e);

  // ---------- ATTIC AND TERRACE ----------
  win(F, 4.95, 6.75, 17.22, 18.45, 0.1, [0.33,0.67], [0x7d878e,0x8f999f,0x737c83], 0x6a645c);
  win(F, 7.6, 9.85, 17.22, 18.5, 0.1, [0.25,0.75], [0x6b7074,0xb3a183,0x7a7c7c], 0x6a645c);
  win(F, 10.45, 13.0, 17.22, 18.55, 0.1, [0.16,0.5,0.84], [0x3c4246,0xc3c4c2,0xb5b7b7,0x8d9295], 0x6a645c);
  // Open casement
  cuad([10.45,17.25,F(10.45,0)],[10.1,17.25,F(10.1,-0.08)],[10.1,18.5,F(10.1,-0.08)],[10.45,18.5,F(10.45,0)], 'vidrio', 0x9aa5a2);
  // Terrace side parapet and rear parapets
  const xi = z => 0.064 * (z - 4.2);
  cuad([xi(4.3),16,4.3],[xi(16.5),16,16.5],[xi(16.5),17.05,16.5],[xi(4.3),17.05,4.3], 'concreto', 0x6d6459);
  cuad([xi(4.3)+0.15,16,4.3],[xi(16.5)+0.15,16,16.5],[xi(16.5)+0.15,17.05,16.5],[xi(4.3)+0.15,17.05,4.3], 'concreto', BEIGE);
  cuad([xi(4.3),17.05,4.3],[xi(16.5),17.05,16.5],[xi(16.5)+0.15,17.05,16.5],[xi(4.3)+0.15,17.05,4.3], 'concreto', 0xa3977c);
  ob(B, 0.8, 13.5, 16.05, 17.05, 0.1, 0.27, 'concreto', 0xa39a86);
  caja(13.33, 13.5, 16.05, 17.05, 10.2, 17.2, 'ladrillo', 0x51443d);
  // Pergola with translucent roofing, rising towards the attic
  const yp = x => 17.95 + 0.14 * x;
  cuad([0.05,yp(0),4.25],[4.75,yp(4.75),3.9],[4.75,yp(4.75),8.2],[0.35,yp(0.3),8.2], 'liso', 0xcfc4a0);
  for (let i = 0; i < 5; i++){
    const z = 4.3 + i * 0.95;
    cuad([0.3,yp(0.3)-0.12,z],[4.75,yp(4.75)-0.12,z],[4.75,yp(4.75),z],[0.3,yp(0.3),z], 'metal', 0x5e564c);
  }
  for (let i = 0; i < 4; i++){
    const x = 0.35 + i * 1.35;
    caja(x, x + 0.07, yp(x) - 0.12, yp(x) - 0.01, 4.27, 8.15, 'metal', 0x6a6257);
  }
  for (const z of [4.32, 6.2, 8.08]) caja(0.32, 0.4, 16.05, 17.98, z, z + 0.08, 'metal', 0x4f4a44);
  caja(2.5, 2.57, 16.05, 18.28, 4.3, 4.37, 'metal', 0x4f4a44);
  baranda('frente', 0.3, 4.7, 17.05, 4.1, {alto: 0.3, color: 0x5e564c, cada: 0.8});
  // Stairwell and water tank
  caja(2.4, 4.75, 16.05, 18.75, 8.6, 11.4, 'concreto', 0x978d79);
  caja(3.0, 4.2, 18.75, 19.45, 9.3, 10.5, 'liso', 0x26282b);
  caja(3.25, 3.95, 19.45, 19.62, 9.55, 10.25, 'liso', 0x1d1f21);
  pano('fondo', 3.1, 4.0, 16.1, 18.1, 11.43, 'metal', 0x6d6a64);

  // ---------- SECOND FLOOR ----------
  const D = 0.7;
  win(F, 0.6, 4.1, 3.4, 5.2, D, [0.25,0.5,0.75], [0x4b4f50,0x6b6c68,0x83817a,0x5a5c5b], 0x3a3532);
  rejas(0.65, 4.05, 3.45, 5.15, D, 20, 0x75706a);
  win(F, 4.95, 6.8, 3.4, 5.2, D, [0.5], [0x5d6160,0x777a77], 0x3a3532);
  rejas(5.0, 6.75, 3.45, 5.15, D, 9, 0x5d5853);
  win(F, 7.75, 10.0, 3.6, 5.25, D, [0.5], [0x4a4a4a,0x5a5753], 0x3a3532);
  win(F, 10.45, 13.05, 3.6, 5.25, D, [0.3,0.7], [0x8d8071,0x9c8f7f,0x7d7468], 0x3a3532);
  rejas(10.5, 13.0, 3.65, 5.2, D, 13, 0x6a625a);

  // ---------- GROUND FLOOR ----------
  // Chequered tile strip
  const mos = [0xb9ab8f, 0x6f665c, 0xd5cdbb, 0x94815f, 0x8b8b88];
  ob(F, 0.35, 4.35, 2.68, 3.3, D - 0.05, D, 'liso', 0xc4b89e);
  for (let i = 0; i < 20; i++) for (let j = 0; j < 3; j++)
    panel(F, 0.36 + i * 0.199, 0.36 + (i + 1) * 0.199, 2.69 + j * 0.2, 2.69 + (j + 1) * 0.2, D - 0.06, 'liso', mos[(i * 2 + j * 3 + ((i * j) % 3)) % 5]);
  // White grilles over the shopfront
  const loc = [[0.4,1.45],[1.5,3.2],[3.25,4.3]];
  for (let q = 0; q < 3; q++){
    const x0 = loc[q][0], x1 = loc[q][1];
    panel(F, x0, x1, 0.5, 2.65, D - 0.03, 'metal', q === 1 ? 0xaeb0ae : 0x9da1a2);
    const n = q === 1 ? 10 : 6;
    for (let i = 0; i <= n; i++){
      const x = x0 + (x1 - x0 - 0.035) * i / n;
      ob(F, x, x + 0.035, 0.5, 2.65, D - 0.1, D, 'metal', BLANCO);
    }
    for (let j = 0; j < 8; j++)
      ob(F, x0, x1, 0.55 + j * 0.29, 0.585 + j * 0.29, D - 0.1, D, 'metal', BLANCO);
  }
  // Main door and barred window beside it
  ob(F, 4.9, 6.02, 0.5, 2.72, D - 0.08, D, 'metal', 0xe8e8e6);
  for (let i = 0; i < 4; i++)
    panel(F, 5.02 + i * 0.23, 5.18 + i * 0.23, 1.75, 2.5, D - 0.1, 'vidrio', 0x6f7a7e);
  for (let i = 0; i < 2; i++)
    panel(F, 5.02 + i * 0.47, 5.4 + i * 0.47, 0.7, 1.6, D - 0.1, 'metal', 0xcfd0ce);
  win(F, 6.08, 6.95, 0.85, 2.72, D, [0.5], [0x4d5552,0x5b625f], 0xb9b7ae);
  rejas(6.12, 6.91, 0.9, 2.66, D, 7, 0xa5a49d);
  ob(F, 6.12, 6.9, 2.2, 2.5, D - 0.15, D - 0.05, 'liso', 0xd6d8d4);
  // Address plate and intercom
  ob(F, 5.1, 6.4, 2.85, 3.2, D - 0.05, D, 'concreto', 0xa8997a);
  ob(F, 7.2, 7.42, 1.6, 2.15, D - 0.05, D, 'metal', 0x6b6257);
  // Second entrance
  ob(F, 8.75, 9.7, 0.5, 2.75, D - 0.06, D, 'metal', 0xd8d6cf);
  panel(F, 8.85, 9.6, 0.55, 2.65, D - 0.08, 'metal', 0x77756f);
  for (let i = 0; i < 6; i++)
    ob(F, 8.88 + i * 0.13, 8.91 + i * 0.13, 0.55, 2.65, D - 0.12, D - 0.05, 'metal', BLANCO);
  aviso('frente', 8.5, 9.85, 2.85, 3.45, 4.07, 'SE ARRIENDA 3112', {fondo: 0xe9e4e2, tinta: 0xb8324a});
  // Raised platform, flowered planter wall and brick steps
  ob(F, 0.05, 9.95, 0, 0.5, 0.36, D, 'concreto', 0x7b5a4b);
  ob(F, 0.05, 3.9, 0, 0.72, 0.02, 0.36, 'liso', 0x24262b);
  for (let i = 0; i < 26; i++) for (let j = 0; j < 4; j++){
    const x = 0.14 + i * 0.143 + (j % 2) * 0.05, y = 0.08 + j * 0.16 + (i % 3) * 0.02;
    cuad([x,y,F(x,0.005)],[x+0.05,y+0.03,F(x+0.05,0.005)],[x+0.035,y+0.09,F(x+0.035,0.005)],[x-0.02,y+0.05,F(x-0.02,0.005)], 'liso', 0xc9ccd0);
  }
  for (const s of [[3.9,6.3],[6.8,9.9]]){
    ob(F, s[0], s[1], 0, 0.17, 0.0, 0.4, 'ladrillo', 0x8a5142);
    ob(F, s[0], s[1], 0.17, 0.34, 0.18, 0.4, 'ladrillo', 0x935848);
  }
  ob(F, 6.3, 6.8, 0, 0.75, 0.02, 0.45, 'liso', 0x2b2b2e);

  // ---------- PROJECTING GARAGE ----------
  caja(9.95, 13.5, 0, 3.05, 0.2, 4.1, 'liso', 0x25262b);
  inclinado(9.9, 13.5, 3.1, 0.05, 3.4, 4.0, 'metal', 0x7a5f50);
  caja(9.9, 13.5, 3.0, 3.1, 0.05, 0.3, 'metal', 0x5d4a40);
  cuad([9.95,3.05,0.2],[9.95,3.05,4.0],[9.95,3.4,4.0],[9.95,3.1,0.2], 'liso', 0x25262b);
  cuad([13.5,3.05,0.2],[13.5,3.05,4.0],[13.5,3.4,4.0],[13.5,3.1,0.2], 'liso', 0x25262b);
  for (let i = 0; i < 18; i++)
    caja(9.92 + i * 0.2, 10.0 + i * 0.2, 3.06, 3.14, 0.04, 0.24, 'metal', 0x8b6d5b);
  // Roller shutter
  pano('frente', 10.5, 12.65, 0.05, 2.65, 0.18, 'metal', 0x9fa1a2);
  for (let i = 0; i < 14; i++)
    caja(10.5, 12.65, 0.12 + i * 0.18, 0.15 + i * 0.18, 0.15, 0.2, 'metal', 0x7d8082);
  caja(10.42, 10.5, 0, 2.72, 0.12, 0.2, 'metal', 0x3a3b3e);
  caja(12.65, 12.73, 0, 2.72, 0.12, 0.2, 'metal', 0x3a3b3e);
  caja(10.42, 12.73, 2.65, 2.75, 0.12, 0.2, 'metal', 0x3a3b3e);
  aviso('frente', 10.65, 12.5, 1.65, 2.1, 0.13, 'ARRIENDO', {fondo: 0xc9cbca, tinta: 0xd8452e});
  aviso('frente', 10.65, 12.5, 1.2, 1.63, 0.13, '316-53 1 54 76', {fondo: 0xc9cbca, tinta: 0x2f5f92});
  // Mural: mountains on the shutter, white figures on the piers
  const g = (a, b, c, d, z, col) => cuad([a[0],a[1],z],[b[0],b[1],z],[c[0],c[1],z],[d[0],d[1],z], 'liso', col);
  g([10.5,0.08],[12.65,0.08],[12.65,0.55],[10.5,0.5], 0.14, 0x1d1e22);
  g([10.55,0.3],[11.9,0.3],[11.35,1.1],[11.15,1.1], 0.135, 0x25262b);
  g([11.6,0.3],[12.65,0.3],[12.55,0.85],[12.2,0.95], 0.135, 0x303238);
  g([11.0,0.82],[11.55,0.82],[11.35,1.1],[11.15,1.1], 0.128, 0xe3e5e6);
  g([11.0,0.2],[12.1,0.2],[11.9,0.42],[11.25,0.42], 0.128, 0xb9bdc0);
  g([12.72,0.75],[13.35,0.6],[13.4,1.5],[12.85,1.75], 0.11, 0xc9d9e2);
  g([12.8,1.65],[13.25,1.5],[13.2,2.25],[12.85,2.3], 0.105, 0xdfe8ec);
  g([12.9,1.95],[12.98,1.95],[12.98,2.08],[12.9,2.08], 0.1, 0x1d1e22);
  g([13.08,1.93],[13.16,1.93],[13.16,2.06],[13.08,2.06], 0.1, 0x1d1e22);
  g([12.85,0.2],[13.3,0.2],[13.25,0.45],[12.9,0.5], 0.11, 0x7f98a8);
  g([10.06,2.0],[10.32,2.0],[10.34,2.35],[10.04,2.35], 0.17, 0xe4e4e2);
  g([10.14,1.35],[10.24,1.35],[10.26,1.95],[10.12,1.95], 0.17, 0xe4e4e2);
  g([10.02,1.55],[10.36,1.55],[10.24,1.8],[10.14,1.8], 0.165, 0xe4e4e2);
  g([10.05,0.3],[10.33,0.25],[10.35,0.6],[10.08,0.65], 0.17, 0xd8d8d6);

  // ---------- REAR FACADE ----------
  for (let k = 0; k < 6; k++){
    const y = k < 2 ? 0.95 + k * 2.75 : 6.75 + (k - 2) * 2.61;
    win(B, 1.8, 4.2, y, y + 1.3, 0.15, [0.5], [0x7d8588,0x8f9698], MARCO);
    win(B, 5.7, 6.7, y + 0.4, y + 1.3, 0.15, [], [0x9aa09f], MARCO);
    win(B, 7.9, 8.9, y + 0.4, y + 1.3, 0.15, [], [0x9aa09f], MARCO);
    win(B, 10.3, 12.7, y, y + 1.3, 0.15, [0.5], [0x8a8c88,0x767d80], MARCO);
  }
  ventana('fondo', 6.0, 8.2, 17.2, 18.4, 10.2, {vidrio: 0x7d878e, marco: 0x6a645c, nx: 2});
  ventana('fondo', 9.8, 12.2, 17.2, 18.4, 10.2, {vidrio: 0x7d878e, marco: 0x6a645c, nx: 2});
}
