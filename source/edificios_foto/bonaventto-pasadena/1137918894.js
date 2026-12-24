export const medidas = { ancho: 24.2, fondo: 9.2, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e9e6, BL2 = 0xd9dad8, AZ = 0xb9cfe0, ZOC = 0x9a978f;
  const TEJ = 0x77756f, TEJ2 = 0x5f5e5a, VID = 0x2b343b, MAR = 0xf0f0ee, OSC = 0x3a3a3a;

  // ---------- Main volumes ----------
  caja(0.1, 5.2, 0, 2.85, 0.12, 9.1, 'liso', BL);        // left bay, ground floor
  caja(0.1, 5.2, 2.85, 5.75, 1.4, 9.1, 'liso', BL);      // left bay, recessed upper floor
  caja(0.1, 0.3, 2.85, 5.75, 0.12, 1.4, 'liso', BL);     // balcony side wall
  caja(5.2, 14.75, 0, 5.75, 0.12, 9.1, 'liso', BL);      // main white block
  caja(14.75, 24.05, 0, 5.45, 4.65, 9.1, 'liso', BL);    // set-back right wing

  // plinths
  caja(5.2, 9.0, 0, 0.35, 0.06, 0.12, 'concreto', ZOC);
  caja(10.3, 14.75, 0, 0.35, 0.06, 0.12, 'concreto', ZOC);
  caja(14.75, 18.0, 0, 0.35, 4.6, 4.65, 'concreto', ZOC);
  caja(19.2, 24.05, 0, 0.35, 4.6, 4.65, 'concreto', ZOC);

  // ---------- Left balcony, pale blue parapet ----------
  caja(0.1, 5.2, 2.7, 2.9, -0.6, 0.12, 'liso', BL2);
  caja(0.1, 5.2, 2.9, 3.85, -0.6, -0.48, 'liso', AZ);
  caja(0.1, 0.22, 2.9, 3.85, -0.48, 0.12, 'liso', AZ);
  caja(5.08, 5.2, 2.9, 3.85, -0.48, 0.12, 'liso', AZ);
  caja(0.1, 5.2, 3.85, 3.92, -0.63, -0.45, 'liso', MAR);
  techo(0.3, 5.2, 0.12, 1.4, 2.87, 'concreto', ZOC);
  ventana('frente', 0.7, 4.8, 2.95, 5.3, 1.4, {vidrio: VID, marco: MAR, nx: 4, ny: 1});

  // ---------- Left bay, ground floor: garage and side window ----------
  caja(0.5, 3.4, 0, 2.4, 0.05, 0.12, 'metal', 0xdedfdd);
  for (let i = 1; i < 6; i++) {
    caja(0.5, 3.4, i * 0.4 - 0.02, i * 0.4 + 0.02, 0.02, 0.05, 'metal', 0xb4b6b5);
  }
  ventana('frente', 3.8, 4.9, 0.9, 2.3, 0.12, {vidrio: VID, marco: MAR, nx: 2, ny: 1});

  // ---------- Main block, upper floor ----------
  ventana('frente', 5.9, 7.3, 3.7, 5.1, 0.12, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  ventana('frente', 9.3, 14.1, 3.55, 5.3, 0.12, {vidrio: VID, marco: OSC, nx: 4, ny: 1});
  caja(9.15, 14.25, 3.4, 3.53, -0.06, 0.12, 'liso', BL2);
  caja(5.2, 14.75, 2.78, 2.92, 0.04, 0.12, 'liso', BL2);

  // ---------- Main block, ground floor ----------
  ventana('frente', 5.8, 8.3, 0.8, 2.3, 0.12, {vidrio: VID, marco: MAR, nx: 3, ny: 1});
  for (let i = 0; i <= 10; i++) {
    const x = 5.8 + i * 0.25;
    caja(x - 0.015, x + 0.015, 0.75, 2.35, 0.0, 0.12, 'metal', MAR);
  }
  // entrance
  caja(9.0, 10.3, 0, 0.12, -0.35, 0.12, 'concreto', ZOC);
  caja(9.1, 10.2, 0.12, 2.35, 0.04, 0.12, 'liso', 0xcfd2d2);
  ventana('frente', 9.3, 9.6, 0.5, 2.1, 0.04, {vidrio: VID, marco: MAR, grosor: 0.04, saliente: 0.03, ny: 3});
  ventana('frente', 9.7, 10.0, 0.5, 2.1, 0.04, {vidrio: VID, marco: MAR, grosor: 0.04, saliente: 0.03, ny: 3});
  caja(8.8, 10.5, 2.45, 2.57, -0.7, 0.12, 'liso', BL2);
  ventana('frente', 11.0, 14.0, 0.8, 2.3, 0.12, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
  for (let i = 0; i <= 12; i++) {
    const x = 11.0 + i * 0.25;
    caja(x - 0.015, x + 0.015, 0.75, 2.35, 0.0, 0.12, 'metal', MAR);
  }

  // Exposed return wall beside the patio
  ventana('der', 1.4, 3.4, 3.7, 5.1, 14.75, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  ventana('der', 1.4, 3.4, 0.9, 2.3, 14.75, {vidrio: VID, marco: MAR, nx: 2, ny: 1});

  // ---------- Set-back right wing ----------
  ventana('frente', 15.4, 18.4, 3.45, 4.95, 4.65, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('frente', 19.8, 23.2, 3.45, 4.95, 4.65, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
  ventana('frente', 15.4, 17.6, 0.8, 2.3, 4.65, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  caja(18.1, 19.1, 0, 2.3, 4.6, 4.65, 'liso', 0x8a6a4c);
  ventana('frente', 19.8, 23.2, 0.5, 2.3, 4.65, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
  caja(14.75, 24.05, 2.72, 2.86, 4.6, 4.65, 'liso', BL2);

  // ---------- Back facade ----------
  const xs = [1.2, 4.4, 7.8, 11.4, 15.8, 19.8];
  for (let i = 0; i < xs.length; i++) {
    ventana('fondo', xs[i], xs[i] + 1.9, 3.6, 4.9, 9.1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    if (i !== 2) {
      ventana('fondo', xs[i], xs[i] + 1.9, 0.95, 2.2, 9.1, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    }
  }
  caja(8.2, 9.2, 0, 2.2, 9.1, 9.15, 'metal', 0x8b8d8c);

  // ---------- White fascias and eaves ----------
  caja(0.05, 14.8, 5.75, 6.1, -0.35, 9.15, 'liso', MAR);
  caja(14.8, 24.1, 5.45, 5.72, 4.6, 9.15, 'liso', MAR);

  // ---------- Low-pitched grey roofs ----------
  const tejado = (x0, x1, y, h, z0, z1) => {
    const zm = (z0 + z1) / 2;
    cuad([x0, y, z0], [x1, y, z0], [x1, y + h, zm], [x0, y + h, zm], 'concreto', TEJ);
    cuad([x0, y + h, zm], [x1, y + h, zm], [x1, y, z1], [x0, y, z1], 'concreto', TEJ);
    const lados = [x0, x1];
    for (let k = 0; k < 2; k++) {
      const x = lados[k];
      cuad([x, y, z0], [x, y, zm], [x, y + h, zm], [x, y, z1], 'liso', BL);
    }
    caja(x0, x1, y + h - 0.06, y + h + 0.05, zm - 0.12, zm + 0.12, 'concreto', TEJ2);
    // overlapping sheet joints
    const n = Math.floor((x1 - x0) / 0.95);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      cuad([x - 0.03, y + 0.02, z0], [x + 0.03, y + 0.02, z0],
           [x + 0.03, y + h + 0.02, zm], [x - 0.03, y + h + 0.02, zm], 'concreto', TEJ2);
      cuad([x - 0.03, y + h + 0.02, zm], [x + 0.03, y + h + 0.02, zm],
           [x + 0.03, y + 0.02, z1], [x - 0.03, y + 0.02, z1], 'concreto', TEJ2);
    }
  };
  tejado(0.05, 14.8, 6.1, 0.95, -0.35, 9.15);
  tejado(14.8, 24.1, 5.72, 0.65, 4.6, 9.15);

  // chimney
  caja(4.2, 4.9, 6.1, 7.48, 5.2, 5.9, 'liso', BL2);
  caja(4.1, 5.0, 7.48, 7.6, 5.1, 6.0, 'concreto', TEJ2);

  // downpipes
  caja(14.6, 14.7, 0, 5.75, 0.02, 0.12, 'metal', BL2);
  caja(23.9, 24.0, 0, 5.45, 4.6, 4.65, 'metal', BL2);
}
