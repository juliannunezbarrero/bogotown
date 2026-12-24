export const medidas = { ancho: 10.2, fondo: 24.4, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e6dc, BLANCO2 = 0xdad7cc, GRAVA = 0x8c7660, GRIS = 0x6f757b;
  const LAMINA = 0x9aa3a8, PIEDRA = 0xb39b78, NEGRO = 0x1d1b1c, VID = 0x38434a, ALU = 0x8d9194;
  const W = 10.2, F = 17.5, F2 = 24.2, WX = 4.6;

  // ---------- main volumes ----------
  caja(0, W, 0, 2.62, 1.3, F, 'liso', BLANCO2);
  caja(0, W, 2.62, 6.0, 0.6, F, 'liso', BLANCO);
  caja(0, WX, 0, 5.7, F, F2, 'liso', BLANCO2);

  // ---------- ground floor front, with recessed entrance ----------
  const dx0 = 3.4, dx1 = 5.25;
  caja(0, dx0, 0, 2.62, 0.5, 1.3, 'concreto', PIEDRA);
  caja(dx1, W, 0, 2.62, 0.5, 1.3, 'concreto', PIEDRA);

  // stone cladding, irregular courses
  const tonos = [0xb99f78, 0xa98f6b, 0xc4ad88, 0x9f8767, 0xb8a384, 0xad9270];
  function piedra(a, b, y0, y1, semilla){
    const filas = Math.max(1, Math.round((y1 - y0) / 0.29));
    const h = (y1 - y0) / filas;
    for (let j = 0; j < filas; j++){
      let x = a, k = 0;
      while (x < b - 0.02){
        let w = 0.38 + ((j * 7 + k * 5 + semilla) % 4) * 0.13;
        if (x + w > b - 0.2) w = b - x;
        pano('frente', x + 0.008, x + w - 0.008, y0 + j * h + 0.008, y0 + (j + 1) * h - 0.008, 0.485,
          'concreto', tonos[(j * 5 + k * 3 + semilla) % 6]);
        x += w; k++;
      }
    }
  }
  piedra(0, 0.55, 0, 2.6, 1);
  piedra(0.55, 3.1, 0, 0.6, 2);
  piedra(3.1, dx0, 0, 2.6, 4);
  piedra(dx1, 7.2, 0, 2.6, 3);
  piedra(7.2, 9.8, 0, 0.6, 5);
  piedra(9.8, W, 0, 2.6, 0);

  // ground floor windows with wide blue-grey surrounds
  function ventanaBaja(a, b){
    const y0 = 0.6, y1 = 2.55, m = 0.15;
    caja(a, a + m, y0, y1, 0.38, 0.5, 'liso', GRIS);
    caja(b - m, b, y0, y1, 0.38, 0.5, 'liso', GRIS);
    caja(a + m, b - m, y1 - m, y1, 0.38, 0.5, 'liso', GRIS);
    caja(a, b, y0 - 0.08, y0 + 0.1, 0.33, 0.5, 'liso', GRIS);
    const i0 = a + m, L = b - a - 2 * m;
    const c = [0, 0.24, 0.77, 1];
    for (let i = 0; i < 3; i++){
      ventana('frente', i0 + L * c[i], i0 + L * c[i + 1], y0 + 0.1, y1 - m, 0.47,
        {vidrio: 0x59656a, marco: 0xb9bdbd, grosor: 0.05, saliente: 0.04});
    }
  }
  ventanaBaja(0.55, 3.1);
  ventanaBaja(7.2, 9.8);

  // entrance: dark door behind a black iron gate
  pano('frente', dx0, dx1, 0, 2.62, 1.28, 'liso', 0x2a2321);
  ventana('frente', dx0 + 0.1, dx0 + 0.65, 0.1, 2.45, 1.26, {vidrio: 0x20282c, marco: NEGRO, ny: 3});
  caja(dx0, dx1, 0, 0.06, 0.5, 1.3, 'concreto', 0x8b8780);
  caja(dx0, dx0 + 0.07, 0.06, 2.62, 0.56, 0.63, 'metal', NEGRO);
  caja(dx1 - 0.07, dx1, 0.06, 2.62, 0.56, 0.63, 'metal', NEGRO);
  for (let i = 1; i < 13; i++){
    const x = dx0 + (dx1 - dx0) * i / 13;
    const g = (i === 4 || i === 9) ? 0.035 : 0.014;
    caja(x - g, x + g, 0.06, 2.62, 0.58, 0.61, 'metal', NEGRO);
  }
  for (const y of [0.08, 0.85, 1.35, 2.1, 2.53]){
    caja(dx0 + 0.07, dx1 - 0.07, y, y + 0.05, 0.57, 0.62, 'metal', NEGRO);
  }
  caja(4.72, 5.08, 0.88, 1.2, 0.54, 0.62, 'metal', 0x151515);

  // house number plate and meter box / intercom
  caja(5.42, 5.72, 2.12, 2.26, 0.45, 0.5, 'liso', 0x2b2b2b);
  pano('frente', 5.46, 5.68, 2.155, 2.225, 0.445, 'liso', 0xd8d5c8);
  caja(6.12, 6.34, 1.25, 1.55, 0.4, 0.5, 'metal', 0x54504a);

  // ---------- white projecting band under the upper windows ----------
  caja(0, W, 2.62, 3.6, 0, 0.6, 'liso', BLANCO);
  for (const x of [1.7, 5.1, 8.5]){
    caja(x - 0.09, x + 0.09, 3.12, 3.2, -0.1, 0, 'metal', 0x5b5b5b);
    caja(x - 0.06, x + 0.06, 3.03, 3.12, -0.13, -0.01, 'metal', 0x3c3c3c);
  }

  // ---------- upper floor: three bays between raked fins ----------
  const yb = 3.6, yt = 5.3;
  function aleta(a, b){
    const z0 = 0.02, z1 = 0.42, zb = 0.6;
    cuad([a, yb, z0], [b, yb, z0], [b, yt, z1], [a, yt, z1], 'liso', BLANCO);
    cuad([a, yb, z0], [a, yt, z1], [a, yt, zb], [a, yb, zb], 'liso', BLANCO2);
    cuad([b, yb, z0], [b, yt, z1], [b, yt, zb], [b, yb, zb], 'liso', BLANCO2);
  }
  const aletas = [[0, 0.2], [3.3, 3.58], [6.68, 6.96], [10.0, 10.2]];
  for (const [a, b] of aletas) aleta(a, b);

  const cortes = [0, 0.32, 0.47, 0.82, 1];
  for (let i = 0; i < 3; i++){
    const a = aletas[i][1], b = aletas[i + 1][0], L = b - a;
    // dark grey sill
    caja(a, b, yb, yb + 0.09, 0.03, 0.6, 'liso', GRIS);
    for (let k = 0; k < 4; k++){
      ventana('frente', a + L * cortes[k], a + L * cortes[k + 1], yb + 0.09, yt - 0.02, 0.58,
        {vidrio: VID, marco: ALU, grosor: 0.05, saliente: k % 2 ? 0.08 : 0.05});
    }
    // diamond security mesh, visible in the left and middle bays
    if (i < 2){
      const n = 9, h = yt - yb - 0.2, y0 = yb + 0.12, z = 0.485, t = 0.006;
      const paso = (L - 0.1) / n;
      for (let k = 0; k < n; k++){
        const x0 = a + 0.05 + k * paso;
        for (let j = 0; j < 4; j++){
          const u = y0 + h * j / 4, v = y0 + h * (j + 1) / 4;
          cuad([x0, u - t, z], [x0 + paso, v - t, z], [x0 + paso, v + t, z], [x0, u + t, z], 'metal', 0x777777);
          cuad([x0, v - t, z], [x0 + paso, u - t, z], [x0 + paso, u + t, z], [x0, v + t, z], 'metal', 0x777777);
        }
      }
    }
  }
  // posters in the right bay
  aviso('frente', 8.55, 9.4, 4.45, 5.1, 0.49, 'NO', {fondo: 0x9aa0a0, tinta: 0x2c3032});
  pano('frente', 8.02, 8.36, 4.2, 4.42, 0.48, 'liso', 0xe0a92c);

  // ---------- deep eave: white soffit, exposed-aggregate fascia, metal flashing ----------
  caja(0, W, 5.3, 5.5, -0.8, 0.6, 'liso', BLANCO);
  caja(0, W, 5.5, 6.2, -0.95, 0.95, 'concreto', GRAVA);
  caja(0, W, 5.46, 5.5, -0.95, -0.8, 'metal', 0x565b60);
  caja(0, W, 6.2, 6.28, -1.02, 1.0, 'metal', LAMINA);

  // ---------- roof: low-pitched sheets behind parapets ----------
  caja(0, 0.18, 6.0, 6.32, 1.0, F, 'liso', BLANCO2);
  caja(W - 0.18, W, 6.0, 6.32, 1.0, F, 'liso', BLANCO2);
  caja(0.18, W - 0.18, 6.0, 6.12, F - 0.18, F, 'liso', BLANCO2);
  inclinado(0.18, W - 0.18, 6.2, 1.0, 6.04, F - 0.18, 'metal', 0x8f918e);
  for (let i = 1; i < 12; i++){
    const x = 0.18 + (W - 0.36) * i / 12;
    inclinado(x - 0.04, x + 0.04, 6.225, 1.0, 6.065, F - 0.18, 'metal', 0x7b7e7c);
  }
  // skylight over the stairs
  caja(4.4, 5.8, 6.0, 6.36, 8.2, 9.8, 'liso', BLANCO2);
  techo(4.5, 5.7, 8.3, 9.7, 6.38, 'vidrio', 0x6d8088);
  // rear wing roof
  techo(0.15, WX - 0.15, F, F2 - 0.15, 5.72, 'concreto', 0x8a8780);
  caja(0, 0.15, 5.7, 5.95, F, F2, 'liso', BLANCO2);
  caja(WX - 0.15, WX, 5.7, 5.95, F, F2, 'liso', BLANCO2);
  caja(0.15, WX - 0.15, 5.7, 5.95, F2 - 0.15, F2, 'liso', BLANCO2);

  // ---------- rear elevations (inferred) ----------
  const op = {vidrio: VID, marco: ALU, nx: 3};
  ventana('fondo', 5.3, 7.2, 3.7, 5.1, F, op);
  ventana('fondo', 7.9, 9.6, 3.7, 5.1, F, op);
  ventana('fondo', 5.3, 7.6, 0.1, 2.3, F, {vidrio: VID, marco: ALU, nx: 3});
  ventana('fondo', 8.3, 9.6, 1.0, 2.3, F, {vidrio: VID, marco: ALU, nx: 2});
  ventana('fondo', 0.7, 3.9, 3.7, 5.0, F2, op);
  ventana('fondo', 0.7, 2.6, 1.0, 2.3, F2, op);
  caja(3.1, 3.95, 0, 2.15, F2, F2 + 0.04, 'metal', 0x5a5148);
  for (const z of [18.6, 21.4]){
    ventana('der', z, z + 1.8, 3.7, 5.0, WX, {vidrio: VID, marco: ALU, nx: 2});
    ventana('der', z, z + 1.8, 1.0, 2.3, WX, {vidrio: VID, marco: ALU, nx: 2});
  }
}
