export const medidas = { ancho: 24.6, fondo: 26.1, alto: 7.42 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 24.6;
  const blanco = 0xe3e2dc, muro = 0xd9d7cf, banda = 0xe8e7e2, junta = 0xb4b3ad;
  const marco = 0x3b2a24, vidrio = 0x39444a, oscuro = 0x2b2725, reja = 0x25272a;
  const gris = 0x9b9a94, piso = 0x8b8882;
  const F = 2.5;        // front of the balcony band
  const G = 4.3;        // recessed ground floor wall
  const U = 4.2;        // upper storey wall
  const B = 25.6;       // back of the ground floor
  const UB = 18.5;      // back of the upper storey

  // ---------- base and ground floor ----------
  caja(0, W, 0, 0.12, 0, 26, 'concreto', piso);
  caja(0.1, 18.4, 0.12, 2.6, G, B, 'liso', muro);
  caja(18.4, W - 0.1, 0.12, 2.6, G + 2, B, 'liso', muro);
  // side walls of the porch
  caja(0, 0.3, 0.12, 2.6, F + 0.3, G + 0.1, 'liso', blanco);
  caja(W - 0.3, W, 0.12, 2.6, F + 0.3, G + 2.1, 'liso', blanco);

  // columns
  for (const x of [4.75, 14.1, 18.2]) {
    caja(x, x + 0.35, 0.12, 2.6, F + 0.35, F + 0.8, 'liso', blanco);
  }

  // left service gate, dark slats
  pano('frente', 0.5, 4.5, 0.12, 2.5, G - 0.02, 'liso', oscuro);
  for (let i = 0; i <= 10; i++) {
    const x = 0.5 + i * 0.39;
    caja(x, x + 0.07, 0.12, 2.5, G - 0.08, G, 'metal', 0x4a4039);
  }

  // large ground floor windows
  ventana('frente', 5.4, 9.2, 0.5, 2.45, G, {vidrio, marco, nx: 4, ny: 1, grosor: 0.09});
  ventana('frente', 9.8, 13.9, 0.5, 2.45, G, {vidrio, marco, nx: 4, ny: 1, grosor: 0.09});

  // main entrance
  caja(14.5, 18.1, 0.12, 0.27, G - 0.7, G, 'concreto', gris);
  pano('frente', 14.5, 18.1, 0.27, 2.5, G - 0.02, 'liso', 0x3a302a);
  ventana('frente', 14.6, 15.6, 0.3, 2.45, G - 0.03, {vidrio, marco, nx: 1, ny: 2});
  caja(15.75, 16.95, 0.27, 2.4, G - 0.09, G, 'liso', 0x4d3225);
  caja(16.32, 16.37, 0.27, 2.4, G - 0.11, G - 0.08, 'liso', 0x2a1b15);
  caja(16.45, 16.5, 1.1, 1.45, G - 0.14, G - 0.08, 'metal', 0xa39a80);
  ventana('frente', 17.1, 18.0, 0.3, 2.45, G - 0.03, {vidrio, marco, nx: 1, ny: 2});

  // garage, deeper recess
  pano('frente', 18.7, 24.2, 0.12, 2.5, G + 1.98, 'liso', oscuro);
  for (let i = 0; i <= 18; i++) {
    const x = 18.7 + i * 0.3;
    caja(x, x + 0.06, 0.12, 2.5, G + 1.92, G + 2, 'metal', 0x463c36);
  }

  // ---------- terrace slab and white band ----------
  caja(0, W, 2.6, 2.95, F + 0.25, 26, 'liso', blanco);
  techo(0.25, W - 0.25, F + 0.25, 25.75, 2.96, 'concreto', gris);
  caja(0, 23.2, 2.6, 3.85, F, F + 0.25, 'liso', banda);
  caja(23.2, W, 2.6, 3.75, F + 0.05, F + 0.25, 'liso', banda);
  caja(0, 0.25, 2.95, 3.8, F + 0.25, 26, 'liso', banda);
  caja(W - 0.25, W, 2.95, 3.75, F + 0.25, 26, 'liso', banda);
  caja(0.25, W - 0.25, 2.95, 3.75, 25.75, 26, 'liso', banda);
  caja(0, 23.2, 3.85, 3.9, F - 0.04, F + 0.29, 'liso', 0xc6c5bf);
  for (let i = 1; i < 10; i++) {
    const x = i * 2.32;
    pano('frente', x, x + 0.025, 2.62, 3.84, F - 0.01, 'liso', junta);
  }
  // lamps on the band
  for (const x of [4.1, 11.45, 18.4]) {
    caja(x, x + 0.18, 2.95, 3.2, F - 0.14, F, 'metal', 0x4b4a47);
  }

  // ---------- upper storey ----------
  const xa = 5, xb = 21.6, yW = 5.4;
  caja(xa, xb, 2.95, yW, U, UB, 'liso', blanco);

  // low asymmetric gable, ridge perpendicular to the street
  const rx0 = 3.9, rx1 = 22.5, rp = 15.5;
  const yL = 6.05, yP = 7.4, yR = 5.85, t = 0.6;
  const rz0 = F + 0.35, rz1 = UB + 0.7;
  const top = x => x <= rp ? yL + (yP - yL) * (x - rx0) / (rp - rx0)
                           : yP + (yR - yP) * (x - rp) / (rx1 - rp);
  // gable walls under the roof
  for (const z of [U, UB]) {
    cuad([xa, yW, z], [rp, yW, z], [rp, yP - t, z], [xa, top(xa) - t, z], 'liso', blanco);
    cuad([rp, yW, z], [xb, yW, z], [xb, top(xb) - t, z], [rp, yP - t, z], 'liso', blanco);
  }
  for (const x of [xa, xb]) {
    cuad([x, yW, U], [x, yW, UB], [x, top(x) - t, UB], [x, top(x) - t, U], 'liso', blanco);
  }
  // roof planes, soffits and fascias
  for (const s of [[rx0, rp], [rp, rx1]]) {
    const a = s[0], b = s[1], ya = top(a), yb = top(b);
    cuad([a, ya, rz0], [b, yb, rz0], [b, yb, rz1], [a, ya, rz1], 'liso', 0xaeada8);
    cuad([a, ya - t, rz0], [b, yb - t, rz0], [b, yb - t, rz1], [a, ya - t, rz1], 'liso', 0xc9c7bf);
    for (const z of [rz0, rz1]) {
      cuad([a, ya - t, z], [b, yb - t, z], [b, yb, z], [a, ya, z], 'liso', banda);
    }
    // dark drip line along the top of the front fascia
    cuad([a, ya - 0.09, rz0 - 0.015], [b, yb - 0.09, rz0 - 0.015],
         [b, yb, rz0 - 0.015], [a, ya, rz0 - 0.015], 'metal', 0x85867f);
  }
  pano('izq', rz0, rz1, yL - t, yL, rx0, 'liso', banda);
  pano('der', rz0, rz1, yR - t, yR, rx1, 'liso', banda);
  // fascia panel joints
  for (let i = 1; i < 13; i++) {
    const x = rx0 + i * (rx1 - rx0) / 13;
    pano('frente', x, x + 0.025, top(x) - t + 0.03, top(x) - 0.1, rz0 - 0.01, 'liso', junta);
  }
  // roof sheet seams
  for (let i = 1; i < 19; i++) {
    const x = rx0 + i * (rx1 - rx0) / 19;
    if (Math.abs(x - rp) < 0.1) continue;
    const y0 = top(x) + 0.012, y1 = top(x + 0.05) + 0.012;
    cuad([x, y0, rz0], [x + 0.05, y1, rz0], [x + 0.05, y1, rz1], [x, y0, rz1], 'metal', 0x8f8f8a);
  }

  // upper front windows
  const op = {vidrio, marco, grosor: 0.09};
  ventana('frente', 5.9, 6.75, 3.65, 5.3, U, {...op, nx: 1, ny: 4});
  ventana('frente', 8.2, 9.05, 3.65, 5.3, U, {...op, nx: 1, ny: 4});
  ventana('frente', 10.3, 14.4, 3.65, 5.3, U, {...op, nx: 4, ny: 1});
  caja(10.3, 14.4, 4.12, 4.18, U - 0.06, U, 'liso', marco);
  ventana('frente', 15.8, 16.75, 2.97, 5.3, U, {...op, nx: 1, ny: 1, grosor: 0.13});
  ventana('frente', 17.15, 20.05, 3.65, 5.3, U, {...op, nx: 3, ny: 1});
  caja(17.15, 20.05, 4.12, 4.18, U - 0.06, U, 'liso', marco);

  // upper sides
  for (const z of [6.2, 10.2, 14.2]) {
    ventana('izq', z, z + 1.8, 3.9, 5.2, xa, {...op, nx: 2, ny: 1});
    ventana('der', z, z + 1.8, 3.9, 5.2, xb, {...op, nx: 2, ny: 1});
  }
  // upper back
  ventana('fondo', 6.2, 8.6, 3.8, 5.2, UB, {...op, nx: 3, ny: 1});
  ventana('fondo', 10.2, 13.2, 3.8, 5.2, UB, {...op, nx: 4, ny: 1});
  ventana('fondo', 14.6, 15.6, 2.97, 5.2, UB, {...op, nx: 1, ny: 1});
  ventana('fondo', 17.2, 20.0, 3.8, 5.2, UB, {...op, nx: 3, ny: 1});
  // ground floor back
  rejilla(1, 23.6, 0.8, 2.3, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {...op, nx: 3, ny: 1});
  }, {margenX: 0.8, margenY: 0});

  // ---------- front enclosure: low wall and iron railings ----------
  caja(0, 14.2, 0.12, 0.6, 0.05, 0.25, 'liso', 0xcfcdc5);
  baranda('frente', 0.1, 14.1, 0.6, 0.15, {alto: 1.35, color: reja, cada: 0.2});
  baranda('frente', 14.4, 18.1, 0.12, 0.15, {alto: 1.85, color: reja, cada: 0.2});
  baranda('frente', 18.4, 24.4, 0.12, 0.15, {alto: 1.85, color: reja, cada: 0.2});
  for (const x of [0, 4.7, 9.4, 14.15, 18.1, 24.35]) {
    caja(x, x + 0.25, 0.12, 2.05, 0.03, 0.28, 'metal', reja);
  }
  // side walls of the front garden
  caja(0, 0.2, 0.12, 1.5, 0.28, F + 0.3, 'liso', blanco);
  caja(W - 0.2, W, 0.12, 1.5, 0.28, F + 0.3, 'liso', blanco);
  // planted strip and entrance path
  techo(0.2, 14.1, 0.28, F + 0.2, 0.14, 'liso', 0x56683d);
  techo(14.4, 18.1, 0.28, F + 0.2, 0.14, 'concreto', 0xa39d92);
}
