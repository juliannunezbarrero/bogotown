export const medidas = { ancho: 25.8, fondo: 19.0, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e4e0, GRIS = 0xb4b7b8, ROJO = 0xc3202b, OSCURO = 0x34383b;
  const VID = 0x2b363c, MARCO = 0x4a4f52, ALU = 0xc4c7c8, ZOC = 0x6d6e6c, CUB = 0x8b8c89;
  const XR = 25.55;      // right party wall
  const XL = 1.98;       // left end of the main volume
  const ZB = 18.88;      // back
  const ZU = 7.1;        // front plane of the tall rear volume
  const XF = 15.15;      // left end of the low front volume
  const ZF = 0.95;       // front plane of the low front volume
  const H = 7.2, HP = 7.6, HF = 4.75, HFP = 5.05;

  // ---------- Massing ----------
  caja(XL, XR, 0, H, ZU, ZB, 'liso', BLANCO);
  caja(1.05, XL, 0, H, 12.9, ZB, 'liso', BLANCO);
  caja(XF, XR, 0, HF, ZF, ZU, 'liso', BLANCO);

  // ---------- Roof of the tall volume ----------
  techo(XL + 0.2, XR - 0.2, ZU + 0.2, ZB - 0.2, H + 0.02, 'concreto', CUB);
  caja(XL, XR, H, HP, ZU, ZU + 0.2, 'liso', BLANCO);
  caja(1.05, XR, H, HP, ZB - 0.2, ZB, 'liso', BLANCO);
  caja(XR - 0.2, XR, H, HP, ZU + 0.2, ZB - 0.2, 'liso', BLANCO);
  caja(XL, XL + 0.2, H, HP, ZU + 0.2, 12.9, 'liso', BLANCO);
  caja(1.05, 1.25, H, HP, 12.9, ZB - 0.2, 'liso', BLANCO);
  caja(1.25, XL + 0.2, H, HP, 12.9, 13.1, 'liso', BLANCO);
  // rooftop equipment
  caja(17.5, 20.0, H, 8.2, 13.5, 15.3, 'metal', 0xa5a9aa);
  caja(20.8, 22.4, H, 8.05, 13.5, 15.0, 'metal', 0xa5a9aa);
  caja(6.0, 9.0, H, 8.3, 14.5, 17.0, 'concreto', 0xb9b9b4);
  for (let i = 0; i < 4; i++) {
    pano('frente', 17.7, 19.8, 7.35 + i * 0.2, 7.43 + i * 0.2, 13.48, 'metal', 0x6e7274);
  }

  // ---------- Upper red band: Banco AV Villas ----------
  caja(XL, XR, 6.05, 7.15, ZU - 0.28, ZU, 'liso', ROJO);
  caja(XL, XR, 7.15, 7.3, ZU - 0.32, ZU, 'liso', BLANCO);
  caja(XL, XR, 5.55, 6.05, ZU - 0.18, ZU, 'liso', GRIS);
  aviso('frente', 3.4, 9.6, 6.2, 7.0, ZU - 0.31, 'Banco AV Villas', {fondo: ROJO, tinta: 0xffffff});
  // little white and red emblem before the name
  caja(2.55, 3.2, 6.28, 6.92, ZU - 0.33, ZU - 0.28, 'liso', 0xffffff);
  cuad([2.65, 6.38, ZU - 0.35], [3.1, 6.38, ZU - 0.35], [2.98, 6.82, ZU - 0.35], [2.77, 6.82, ZU - 0.35], 'liso', ROJO);

  // ---------- Recessed left front: two glazed storeys ----------
  caja(XL, XF, 0, 0.3, ZU - 0.08, ZU, 'concreto', ZOC);
  pano('frente', XL + 0.1, XF, 0.3, 5.55, ZU - 0.02, 'liso', OSCURO);
  rejilla(XL + 0.3, XF - 0.1, 3.35, 5.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZU - 0.02, {vidrio: VID, marco: ALU, nx: 2, ny: 2});
  }, {margenX: 0.1, margenY: 0.05});
  rejilla(XL + 0.3, XF - 0.1, 0.3, 2.95, 6, 1, (a0, a1, y0, y1, i) => {
    if (i === 3) {
      ventana('frente', a0, a1, 0.1, y1, ZU - 0.02, {vidrio: 0x24302f, marco: ALU, nx: 2, saliente: 0.09});
      caja((a0 + a1) / 2 - 0.12, (a0 + a1) / 2 - 0.07, 0.9, 1.7, ZU - 0.18, ZU - 0.02, 'metal', 0xd5d7d8);
      caja((a0 + a1) / 2 + 0.07, (a0 + a1) / 2 + 0.12, 0.9, 1.7, ZU - 0.18, ZU - 0.02, 'metal', 0xd5d7d8);
    } else {
      ventana('frente', a0, a1, y0, y1, ZU - 0.02, {vidrio: VID, marco: ALU, nx: 2, ny: 2});
    }
  }, {margenX: 0.1, margenY: 0.05});
  caja(XL, XF, 2.95, 3.35, ZU - 0.16, ZU, 'liso', GRIS);
  // slim light columns marking the bays
  for (let i = 0; i <= 6; i++) {
    const x = XL + 0.3 + i * (XF - 0.4 - XL) / 6;
    caja(x - 0.09, x + 0.09, 0, 5.55, ZU - 0.15, ZU, 'liso', BLANCO);
  }

  // ---------- Clerestory over the low front volume ----------
  rejilla(XF + 0.2, XR - 0.2, 4.98, 5.5, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZU, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.06, margenY: 0.02});

  // ---------- Low front volume: roof and red fascia ----------
  techo(XF + 0.15, XR - 0.15, ZF + 0.15, ZU, HF + 0.02, 'concreto', CUB);
  caja(XF, XR, HF, HFP, ZF, ZF + 0.15, 'liso', BLANCO);
  caja(XF, XF + 0.15, HF, HFP, ZF + 0.15, ZU - 0.35, 'liso', BLANCO);
  caja(XR - 0.15, XR, HF, HFP, ZF + 0.15, ZU - 0.35, 'liso', BLANCO);
  caja(XF, XR, 3.6, 4.7, ZF - 0.4, ZF, 'liso', ROJO);
  caja(XF, XR, 4.7, 4.85, ZF - 0.44, ZF, 'liso', BLANCO);
  caja(XF, XR, 3.5, 3.6, ZF - 0.36, ZF, 'liso', GRIS);
  pano('izq', ZF, ZU - 0.35, 3.6, 4.7, XF - 0.03, 'liso', ROJO);
  pano('der', ZF, ZU, 3.6, 4.7, XR + 0.03, 'liso', ROJO);

  // Red Aval sign with its diamond logo
  const zs = ZF - 0.43;
  aviso('frente', 20.0, 23.2, 3.78, 4.52, zs, 'Red Aval', {fondo: ROJO, tinta: 0xffffff});
  cuad([19.5, 3.76, zs], [19.9, 4.15, zs], [19.5, 4.54, zs], [19.1, 4.15, zs], 'liso', 0xffffff);
  cuad([19.5, 3.98, zs - 0.02], [19.67, 4.15, zs - 0.02], [19.5, 4.32, zs - 0.02], [19.33, 4.15, zs - 0.02], 'liso', ROJO);

  // ---------- Low front volume: glazed shopfront between white walls ----------
  const G0 = 17.45, G1 = 24.25;
  caja(XF, G0, 0, 0.25, ZF - 0.05, ZF, 'concreto', ZOC);
  caja(G1, XR, 0, 0.25, ZF - 0.05, ZF, 'concreto', ZOC);
  pano('frente', G0, G1, 0.05, 3.5, ZF - 0.02, 'liso', OSCURO);
  rejilla(G0, G1, 0.12, 3.45, 5, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      // double entrance door with transom
      ventana('frente', a0, a1, y0, 2.45, ZF - 0.02, {vidrio: 0x24302f, marco: ALU, nx: 2, saliente: 0.1});
      ventana('frente', a0, a1, 2.52, y1, ZF - 0.02, {vidrio: VID, marco: MARCO});
      const m = (a0 + a1) / 2;
      caja(m - 0.12, m - 0.07, 0.9, 1.7, ZF - 0.19, ZF - 0.02, 'metal', 0xd5d7d8);
      caja(m + 0.07, m + 0.12, 0.9, 1.7, ZF - 0.19, ZF - 0.02, 'metal', 0xd5d7d8);
    } else {
      ventana('frente', a0, a1, y0, 2.45, ZF - 0.02, {vidrio: VID, marco: MARCO});
      ventana('frente', a0, a1, 2.52, y1, ZF - 0.02, {vidrio: VID, marco: MARCO});
    }
  }, {margenX: 0.05, margenY: 0});
  // white piers framing the glazing
  caja(G0 - 0.25, G0, 0, 3.5, ZF - 0.16, ZF, 'liso', BLANCO);
  caja(G1, G1 + 0.25, 0, 3.5, ZF - 0.16, ZF, 'liso', BLANCO);
  // panel joints on the white walls
  pano('frente', XF, G0 - 0.25, 1.85, 1.88, ZF - 0.012, 'liso', GRIS);
  pano('frente', G1 + 0.25, XR, 1.85, 1.88, ZF - 0.012, 'liso', GRIS);

  // ---------- Left return of the front volume ----------
  ventana('izq', 2.6, 4.2, 0.5, 3.1, XF, {vidrio: VID, marco: MARCO, ny: 2});
  ventana('izq', 4.6, 6.2, 0.5, 3.1, XF, {vidrio: VID, marco: MARCO, ny: 2});

  // ---------- Left side of the tall volume ----------
  pano('izq', ZU, 12.9, 6.05, 7.15, XL - 0.02, 'liso', ROJO);
  pano('izq', ZU, 12.9, 5.55, 6.05, XL - 0.02, 'liso', GRIS);
  for (let i = 0; i < 3; i++) {
    const z = 7.6 + i * 1.75;
    ventana('izq', z, z + 1.4, 3.5, 5.3, XL, {vidrio: VID, marco: ALU, ny: 2});
    ventana('izq', z, z + 1.4, 0.6, 2.8, XL, {vidrio: VID, marco: ALU, ny: 2});
  }
  pano('izq', 12.9, ZB, 3.1, 3.16, 1.035, 'liso', GRIS);

  // ---------- Right side: mostly blank wall with panel joints ----------
  pano('der', ZF, ZB, 0, 0.3, XR + 0.02, 'concreto', ZOC);
  pano('der', ZU, ZB, 3.2, 3.26, XR + 0.02, 'liso', GRIS);
  pano('der', ZU, ZB, 6.05, 7.15, XR + 0.02, 'liso', ROJO);
  for (let i = 1; i < 5; i++) {
    const z = ZU + i * (ZB - ZU) / 5;
    pano('der', z - 0.02, z + 0.02, 0.3, 6.05, XR + 0.02, 'liso', GRIS);
  }

  // ---------- Back ----------
  pano('fondo', 1.05, XR, 0, 0.3, ZB + 0.02, 'concreto', ZOC);
  rejilla(2.0, 24.8, 3.7, 5.3, 8, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.5, margenY: 0.05});
  rejilla(2.0, 24.8, 1.1, 2.6, 8, 1, (a0, a1, y0, y1, i) => {
    if (i === 6) {
      pano('fondo', a0, a1, 0.05, 2.5, ZB + 0.03, 'metal', 0x63686b);
    } else {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }, {margenX: 0.5, margenY: 0.05});
}
