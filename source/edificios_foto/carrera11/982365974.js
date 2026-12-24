export const medidas = { ancho: 14.6, fondo: 20.5, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ZINC = [0xb4b8bb, 0xa7abae, 0xbdc0c2, 0xacb0b3];
  const GRIS = 0x77777a, ACERO = 0x6b6a68, LAMINA = 0x92979a, MURO = 0x858482;

  // ---- Lot slab, ties everything to the ground ----
  caja(0.02, 10.2, 0, 0.08, 0.74, 16.75, 'concreto', 0x8d8a83);
  caja(10.2, 14.58, 0, 0.08, 0.74, 15.75, 'concreto', 0x8d8a83);
  caja(4.65, 10.15, 0, 0.08, 16.75, 20.35, 'concreto', 0x8d8a83);

  // ---- Corrugated site fence ----
  const H = 2.42;
  function lamina(x0, x1, y0, y1, color){
    caja(x0, x1, y0, y1, 0.79, 0.84, 'metal', color);
    const paso = 0.155;
    const n = Math.max(1, Math.floor((y1 - y0) / paso + 0.001));
    const p = (y1 - y0) / n;
    for (let i = 0; i < n; i++){
      const a = y0 + i * p;
      inclinado(x0, x1, a + p * 0.12, 0.79, a + p * 0.32, 0.745, 'metal', color);
      pano('frente', x0, x1, a + p * 0.32, a + p * 0.66, 0.745, 'metal', color);
      cuad([x0, a + p * 0.66, 0.745], [x1, a + p * 0.66, 0.745],
           [x1, a + p * 0.88, 0.79], [x0, a + p * 0.88, 0.79], 'metal', 0x7f8386);
    }
  }
  lamina(0.02, 1.25, 0, H - 0.04, ZINC[1]);
  lamina(1.25, 2.5, 0, H - 0.04, ZINC[3]);
  lamina(2.5, 3.68, 2.12, H, ZINC[0]);
  const cortes = [3.76, 4.75, 6.4, 8.05, 9.7, 11.35, 13.0, 14.58];
  for (let i = 0; i < cortes.length - 1; i++){
    lamina(cortes[i], cortes[i + 1], 0, H + (i % 2) * 0.02, ZINC[i % 4]);
    caja(cortes[i + 1] - 0.03, cortes[i + 1], 0, H, 0.74, 0.79, 'metal', 0x979b9e);
  }
  // timber posts behind the fence
  for (let i = 0; i < 6; i++){
    const x = 1.2 + i * 2.5;
    caja(x, x + 0.08, 0, 2.56, 0.84, 0.92, 'liso', 0x6d5a48);
  }

  // ---- Sheet door ----
  caja(2.62, 3.66, 0.03, 2.08, 0.85, 0.9, 'liso', 0x7c796e);
  caja(2.5, 2.62, 0, 2.12, 0.75, 0.9, 'liso', 0x826f58);
  caja(2.45, 2.5, 0, 2.36, 0.73, 0.88, 'liso', 0x25262a);
  caja(2.6, 3.68, 2.06, 2.13, 0.75, 0.9, 'liso', 0x9a8465);
  caja(3.68, 3.76, 0, H, 0.73, 0.9, 'metal', 0x87432a);
  for (let i = 0; i < 4; i++)
    pano('frente', 2.64, 3.64, 1.86 + i * 0.045, 1.875 + i * 0.045, 0.845, 'liso', 0x4d4b45);
  for (let i = 1; i < 4; i++)
    pano('frente', 2.64, 3.64, i * 0.46, i * 0.46 + 0.012, 0.845, 'liso', 0x5d5b53);
  caja(2.72, 2.77, 1.0, 1.12, 0.81, 0.86, 'metal', 0x3d3d3d);

  // ---- Graffiti on the left panel ----
  function trazo(pts, g){
    for (let i = 0; i < pts.length - 1; i++){
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([a[0] + nx, a[1] + ny, 0.74], [b[0] + nx, b[1] + ny, 0.74],
           [b[0] - nx, b[1] - ny, 0.74], [a[0] - nx, a[1] - ny, 0.74], 'liso', 0x1d1d20);
    }
  }
  trazo([[0.85,1.95],[0.6,2.05],[0.38,1.8],[0.32,1.3],[0.42,0.85],[0.7,0.7],[0.95,0.9]], 0.06);
  trazo([[0.75,1.3],[0.85,2.0],[1.05,1.5],[1.22,2.0],[1.35,1.4]], 0.06);
  trazo([[1.45,1.3],[1.5,2.0],[1.7,1.5],[1.8,2.05],[2.1,2.0],[2.2,1.7],[1.95,1.45],[2.25,1.0],[2.3,0.65],[2.05,0.5],[1.75,0.8],[1.5,0.6],[1.3,0.75]], 0.06);

  // ---- Construction licence board ----
  caja(2.68, 2.78, 0, 3.05, 1.1, 1.16, 'liso', 0xd2d3d2);
  caja(2.25, 3.2, 2.85, 3.55, 1.06, 1.1, 'liso', 0xd9dbde);
  aviso('frente', 2.27, 3.18, 2.87, 3.53, 1.05, 'LICENCIA DE CONSTRUCCION', {fondo: 0xd9dbde, tinta: 0x4a4e5c});

  // ---- Grey wall behind the fence, and lot perimeter walls ----
  caja(4.5, 14.55, 0, 2.78, 1.8, 1.95, 'concreto', MURO);
  for (let i = 0; i < 4; i++){
    const x = 6.4 + i * 2.4;
    caja(x, x + 0.07, 0, 2.95, 1.72, 1.8, 'metal', 0x574a42);
  }
  caja(0.02, 0.17, 0, 2.35, 0.84, 16.75, 'concreto', MURO);
  caja(14.4, 14.55, 0, 2.78, 0.84, 15.75, 'concreto', MURO);
  caja(0.02, 4.8, 0, 2.35, 16.6, 16.75, 'concreto', MURO);
  caja(4.65, 4.8, 0, 2.35, 16.75, 20.35, 'concreto', MURO);
  caja(4.65, 10.15, 0, 2.35, 20.2, 20.35, 'concreto', MURO);
  caja(10.0, 10.15, 0, 2.35, 15.6, 20.2, 'concreto', MURO);
  caja(10.0, 14.55, 0, 2.35, 15.6, 15.75, 'concreto', MURO);

  // ---- Single-slope corrugated canopy: high at the street, low at the back ----
  const RX0 = 3.0, RX1 = 14.55, RZ0 = 2.8, RZ1 = 9.6;
  const yR = z => 5.9 - (z - RZ0) * (1.6 / (RZ1 - RZ0));
  const ondas = 38, w = (RX1 - RX0) / ondas, alt = 0.07;
  function faja(xa, ha, xb, hb, c){
    cuad([xa, yR(RZ0) + ha, RZ0], [xb, yR(RZ0) + hb, RZ0],
         [xb, yR(RZ1) + hb, RZ1], [xa, yR(RZ1) + ha, RZ1], 'metal', c);
  }
  for (let i = 0; i < ondas; i++){
    const x = RX0 + i * w;
    const c = i % 7 === 3 ? 0xa0a5a7 : LAMINA;
    faja(x, 0, x + w * 0.35, 0, c);
    faja(x + w * 0.35, 0, x + w * 0.5, alt, 0x7e8386);
    faja(x + w * 0.5, alt, x + w * 0.85, alt, c);
    faja(x + w * 0.85, alt, x + w, 0, 0x7e8386);
  }

  // sloped steel member in the y-z plane; heights given at its top edge
  function viga(x0, x1, z0, y0, z1, y1, h, c){
    cuad([x0, y0, z0], [x0, y1, z1], [x0, y1 - h, z1], [x0, y0 - h, z0], 'metal', c);
    cuad([x1, y0, z0], [x1, y1, z1], [x1, y1 - h, z1], [x1, y0 - h, z0], 'metal', c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'metal', c);
    cuad([x0, y0 - h, z0], [x1, y0 - h, z0], [x1, y1 - h, z1], [x0, y1 - h, z1], 'metal', c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0 - h, z0], [x0, y0 - h, z0], 'metal', c);
    cuad([x0, y1, z1], [x1, y1, z1], [x1, y1 - h, z1], [x0, y1 - h, z1], 'metal', c);
  }
  // purlins along the street
  for (const z of [2.92, 6.1, 9.4]){
    const y = yR(z + 0.09);
    caja(RX0 + 0.03, RX1 - 0.03, y - 0.14, y, z, z + 0.09, 'metal', ACERO);
  }
  // rafters, rear posts and diagonal struts
  for (const x of [3.65, 8.55, 13.45]){
    viga(x, x + 0.14, 2.86, yR(2.86) - 0.02, 9.55, yR(9.55) - 0.02, 0.2, GRIS);
    caja(x, x + 0.14, 0, yR(8.8) - 0.1, 8.65, 8.8, 'metal', GRIS);
    viga(x + 0.02, x + 0.12, 6.7, yR(6.7) - 0.12, 8.7, 2.5, 0.16, GRIS);
    caja(x - 0.1, x + 0.24, 0, 0.2, 8.55, 8.9, 'concreto', 0x8a8780);
  }

  // ---- Low site cabin under the canopy (inferred, hidden behind the wall) ----
  caja(5.0, 13.0, 0, 2.5, 9.0, 11.6, 'liso', 0xb9b6ab);
  caja(4.9, 13.1, 2.5, 2.6, 8.92, 11.7, 'metal', LAMINA);
  rejilla(5.0, 11.6, 0.8, 2.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 9.0, {vidrio: 0x5d6b73, marco: 0x55585a, nx: 2});
  }, {margenX: 0.12, margenY: 0.02});
  ventana('frente', 11.85, 12.75, 0.1, 2.2, 9.0, {vidrio: 0x5d6b73, marco: 0x55585a, ny: 2});
  rejilla(5.0, 13.0, 1.2, 2.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 11.6, {vidrio: 0x5d6b73, marco: 0x55585a, nx: 2});
  }, {margenX: 0.4, margenY: 0.02});
}
