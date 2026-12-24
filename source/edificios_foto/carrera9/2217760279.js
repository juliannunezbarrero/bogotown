export const medidas = { ancho: 16.9, fondo: 13.7, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const blanco = 0xdcdbd6, muro = 0xcfcec8, puerta = 0xd3d5d6, junta = 0x9a9d9e;
  const teja = 0x9a5a45, tejaOsc = 0x7c4436, zocalo = 0xa3a19b, vid = 0x4d5960, gris = 0x8f8f8b;

  // ---------- Patio slab and low side walls ----------
  caja(6.45, 16.45, 0, 0.08, 0.2, 5.05, 'concreto', 0xa39c92);
  caja(6.42, 6.62, 0, 2.9, 0.25, 5.05, 'concreto', muro);
  caja(16.28, 16.48, 0, 2.9, 0.25, 5.05, 'concreto', muro);
  caja(6.4, 6.64, 2.9, 2.97, 0.5, 5.0, 'concreto', gris);
  caja(16.26, 16.5, 2.9, 2.97, 0.5, 5.0, 'concreto', gris);

  // ---------- Street front: pillars, lintel, metal gates ----------
  caja(6.4, 6.7, 0, 2.8, 0, 0.3, 'concreto', blanco);
  caja(13.65, 13.9, 0, 2.8, 0, 0.3, 'concreto', blanco);
  caja(16.55, 16.83, 0, 2.8, 0, 0.3, 'concreto', blanco);
  caja(6.7, 13.65, 2.68, 2.8, 0.02, 0.28, 'concreto', blanco);
  caja(6.7, 13.65, 0, 2.68, 0.08, 0.2, 'liso', puerta);
  caja(13.9, 16.55, 0, 2.8, 0.05, 0.28, 'concreto', muro);
  pano('frente', 13.9, 16.55, 0, 0.35, 0.04, 'concreto', zocalo);

  // Barred window in a gate leaf
  function reja(a0, a1, y0, y1, p, n){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vid, marco: 0xe4e5e4, grosor: 0.05, saliente: 0.04});
    for (let i = 1; i < n; i++){
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, p - 0.035, p, 'metal', 0xe4e5e4);
    }
  }

  // Pedestrian door on the left, with its small window
  caja(6.7, 6.76, 0.05, 2.68, 0.04, 0.09, 'metal', blanco);
  caja(7.95, 8.03, 0, 2.68, 0.03, 0.09, 'metal', blanco);
  reja(7.12, 7.58, 1.95, 2.4, 0.08, 4);
  pano('frente', 6.8, 7.92, 1.05, 1.08, 0.072, 'liso', junta);
  caja(7.76, 7.84, 1.02, 1.2, 0.03, 0.09, 'metal', 0x55585a);

  // Six folding garage leaves
  const g0 = 8.03, gw = (13.65 - 8.03) / 6;
  for (let i = 0; i < 6; i++){
    const a = g0 + i * gw, b = a + gw;
    reja(a + 0.12, b - 0.1, 1.72, 2.52, 0.08, 6);
    pano('frente', b - 0.025, b, 0.04, 2.66, 0.07, 'liso', 0x74787a);
    caja(a + 0.01, a + 0.05, 0.05, 2.66, 0.045, 0.09, 'metal', blanco);
    caja(a + 0.05, b - 0.03, 1.58, 1.63, 0.05, 0.09, 'metal', blanco);
    caja(a + 0.05, b - 0.03, 0.08, 0.14, 0.05, 0.09, 'metal', blanco);
    for (let k = 1; k < 4; k++){
      const x = a + gw * k / 4;
      pano('frente', x - 0.008, x + 0.008, 0.16, 1.56, 0.072, 'liso', junta);
    }
  }
  caja(10.74, 10.8, 1.0, 1.25, 0.02, 0.09, 'metal', 0x55585a);

  // Right-hand section with two barred windows
  reja(14.15, 15.1, 1.6, 2.45, 0.05, 7);
  reja(15.3, 16.25, 1.6, 2.45, 0.05, 7);
  caja(14.05, 16.35, 1.5, 1.56, -0.02, 0.06, 'concreto', blanco);

  // ---------- Clay tile canopy over the front wall ----------
  caja(6.4, 16.83, 2.8, 2.86, -0.28, 0.45, 'concreto', 0xb7aaa0);
  inclinado(6.4, 16.83, 2.87, -0.35, 3.12, 0.45, 'liso', teja);
  pano('fondo', 6.4, 16.83, 2.8, 3.12, 0.45, 'concreto', muro);
  cuad([6.4, 2.86, -0.35], [6.4, 2.86, 0.45], [6.4, 3.12, 0.45], [6.4, 2.87, -0.35], 'liso', tejaOsc);
  cuad([16.83, 2.86, -0.35], [16.83, 2.86, 0.45], [16.83, 3.12, 0.45], [16.83, 2.87, -0.35], 'liso', tejaOsc);
  const nt = 46, tw = (16.83 - 6.4) / nt;
  for (let i = 0; i < nt; i++){
    const x0 = 6.4 + i * tw + 0.04, x1 = x0 + tw - 0.08, xm = (x0 + x1) / 2;
    const c = i % 3 === 0 ? 0xa8664e : (i % 3 === 1 ? 0x91513e : teja);
    cuad([x0, 2.87, -0.36], [xm, 2.94, -0.36], [xm, 3.19, 0.45], [x0, 3.12, 0.45], 'liso', c);
    cuad([xm, 2.94, -0.36], [x1, 2.87, -0.36], [x1, 3.12, 0.45], [xm, 3.19, 0.45], 'liso', c);
    cuad([x0, 2.83, -0.36], [x1, 2.83, -0.36], [xm, 2.94, -0.36], [x0, 2.87, -0.36], 'liso', tejaOsc);
  }

  // ---------- Two-storey house behind the patio ----------
  const H = 5.8;
  caja(6.42, 16.1, 0, H, 5, 7.2, 'concreto', blanco);
  caja(3.45, 16.1, 0, H, 7.2, 11.9, 'concreto', blanco);
  caja(3.45, 16.1, 0, H, 11.9, 13.65, 'concreto', blanco);
  caja(16.1, 16.75, 0, H, 10.65, 13.65, 'concreto', blanco);
  caja(0.05, 3.45, 0, 3.2, 11.95, 13.65, 'concreto', muro);
  techo(0.05, 3.45, 11.95, 13.65, 3.22, 'concreto', gris);
  techo(6.6, 15.9, 5.2, 7.3, H + 0.02, 'concreto', gris);
  techo(3.65, 15.9, 7.3, 13.45, H + 0.02, 'concreto', gris);

  // Parapets
  const P = 6.12;
  caja(6.42, 16.1, H, P, 5, 5.18, 'concreto', blanco);
  caja(6.42, 6.6, H, P, 5.18, 7.2, 'concreto', blanco);
  caja(3.45, 6.6, H, P, 7.2, 7.38, 'concreto', blanco);
  caja(3.45, 3.63, H, P, 7.38, 13.47, 'concreto', blanco);
  caja(3.45, 16.75, H, P, 13.47, 13.65, 'concreto', blanco);
  caja(15.92, 16.1, H, P, 5.18, 13.47, 'concreto', blanco);
  caja(16.1, 16.75, H, P, 10.65, 10.83, 'concreto', blanco);
  caja(16.57, 16.75, H, P, 10.83, 13.47, 'concreto', blanco);
  // Weathered copings
  caja(6.4, 16.12, P, P + 0.06, 4.95, 5.2, 'concreto', 0x9d9a93);
  caja(3.42, 6.62, P, P + 0.06, 7.15, 7.4, 'concreto', 0x9d9a93);
  caja(15.9, 16.12, P, P + 0.06, 5.2, 13.47, 'concreto', 0x9d9a93);

  // Patio facade
  const op = {vidrio: vid, marco: 0xe8e8e5, nx: 3, ny: 1};
  ventana('frente', 7.4, 9.4, 3.7, 5.0, 5, op);
  ventana('frente', 10.4, 12.0, 3.7, 5.0, 5, {vidrio: vid, marco: 0xe8e8e5, nx: 2});
  ventana('frente', 13.2, 15.2, 3.7, 5.0, 5, op);
  ventana('frente', 7.4, 9.4, 0.9, 2.3, 5, op);
  ventana('frente', 12.6, 15.2, 0.3, 2.3, 5, {vidrio: vid, marco: 0xe8e8e5, nx: 4});
  caja(10.5, 11.45, 0.08, 2.25, 4.95, 5.02, 'liso', 0x76573f);
  caja(6.42, 16.1, 2.85, 2.97, 4.9, 5.02, 'concreto', muro);
  ventana('frente', 4.2, 5.5, 3.8, 4.9, 7.2, {vidrio: vid, marco: 0xe8e8e5, nx: 2});

  // Back facade
  rejilla(4.2, 15.8, 3.5, 5.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.65, {vidrio: vid, marco: 0xe8e8e5, nx: 2});
  }, {margenX: 0.7, margenY: 0.2});

  // ---------- Rooftop: tanks, plinth and railing ----------
  function tanque(cx, cz, r, y0, y1, color, tapa){
    const n = 12;
    for (let i = 0; i < n; i++){
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
      const ax = cx + r * Math.cos(a), az = cz + r * Math.sin(a);
      const bx = cx + r * Math.cos(b), bz = cz + r * Math.sin(b);
      const q = 0.45;
      const cx0 = cx + r * q * Math.cos(a), cz0 = cz + r * q * Math.sin(a);
      const cx1 = cx + r * q * Math.cos(b), cz1 = cz + r * q * Math.sin(b);
      cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], 'liso', color);
      cuad([ax, y1, az], [bx, y1, bz], [cx1, y1 + 0.18, cz1], [cx0, y1 + 0.18, cz0], 'liso', tapa);
      cuad([cx0, y1 + 0.18, cz0], [cx1, y1 + 0.18, cz1], [cx, y1 + 0.2, cz], [cx, y1 + 0.2, cz], 'liso', tapa);
    }
  }
  caja(6.8, 10.2, H, 6.3, 7.5, 9.4, 'concreto', muro);
  tanque(9.2, 8.45, 0.62, 6.3, 7.3, 0x2459a0, 0x2f68b4);
  tanque(7.6, 8.45, 0.52, 6.3, 7.2, 0x25282b, 0x303437);
  baranda('frente', 10.2, 11.6, H, 7.6, {alto: 1.0, color: 0xb9bcbd, cada: 0.35});
}
