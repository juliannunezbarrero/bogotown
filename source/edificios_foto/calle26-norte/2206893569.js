export const medidas = { ancho: 18.9, fondo: 10.7, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9673f, BR2 = 0x8f5636, GR = 0xa3a6a3, GR2 = 0xb4b8b8, JN = 0x7d8180;
  const DK = 0x2b2725, MARCO = 0xc3c6c4, VID = 0x46525a;
  const X0 = 0.3, X1 = 18.8, ZF = 3.0, ZM = 5.7, ZB = 10.35, XB = 1.65;
  const RX0 = 8.3, RX1 = 14.3, RY = 6.2, ZR = 5.0;
  const YB = 10.4, YW = 11.9, YC = 13.2, YT = 15.3;

  // ---------- Brick body, with the large recess in the front ----------
  caja(X0, RX0, 0, YB, ZF, ZR, 'ladrillo', BR);
  caja(RX1, X1, 0, YB, ZF, ZR, 'ladrillo', BR);
  caja(RX0, RX1, RY, YB, ZF, ZR, 'ladrillo', BR);
  caja(X0, X1, 0, YB, ZR, ZM, 'ladrillo', BR);
  caja(XB, X1, 0, YB, ZM, ZB, 'ladrillo', BR);

  // Recess lining: dark soffit, back wall and glazing
  cuad([RX0, RY - 0.01, ZF], [RX1, RY - 0.01, ZF], [RX1, RY - 0.01, ZR], [RX0, RY - 0.01, ZR], 'liso', DK);
  pano('frente', RX0, RX1, 0, RY, ZR - 0.02, 'liso', 0x40302a);
  rejilla(RX0 + 0.2, RX1 - 0.2, 0.1, 5.7, 4, 2, (a, b, c, d) => {
    ventana('frente', a, b, c, d, ZR - 0.03, { vidrio: 0x252d32, marco: 0x4a4745, nx: 2 });
  }, { margenX: 0.12, margenY: 0.15 });
  caja(RX0 - 0.06, RX1 + 0.06, RY, RY + 0.18, ZF - 0.04, ZF + 0.1, 'ladrillo', BR2);

  // ---------- Continuous high window strip ----------
  caja(X0 + 0.15, X1 - 0.15, YB, YW, ZF + 0.15, ZM, 'liso', 0x6d7272);
  caja(XB + 0.15, X1 - 0.15, YB, YW, ZM, ZB - 0.15, 'liso', 0x6d7272);
  caja(X0, X1, YB, YB + 0.1, ZF - 0.05, ZF + 0.2, 'concreto', 0xb5b0a6);
  const n = 6, paso = (X1 - X0) / n;
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso;
    ventana('frente', a + 0.18, a + paso - 0.18, YB + 0.1, YW, ZF + 0.15,
      { vidrio: VID, marco: MARCO, nx: 4, ny: 2, grosor: 0.06 });
  }
  for (let i = 0; i <= n; i++) {
    const c = X0 + i * paso;
    caja(Math.max(X0, c - 0.17), Math.min(X1, c + 0.17), YB, YW, ZF, ZF + 0.3, 'liso', GR);
  }
  // The strip turns the right corner
  const pz = (ZB - ZF) / 3;
  for (let i = 0; i < 3; i++) {
    const a = ZF + i * pz;
    ventana('der', a + 0.18, a + pz - 0.18, YB + 0.1, YW, X1 - 0.15,
      { vidrio: VID, marco: MARCO, nx: 4, ny: 2, grosor: 0.06 });
  }
  for (let i = 1; i <= 3; i++) {
    const c = ZF + i * pz;
    caja(X1 - 0.3, X1, YB, YW, c - 0.17, Math.min(ZB, c + 0.17), 'liso', GR);
  }
  // Back
  const pb = (X1 - XB) / 5;
  for (let i = 0; i < 5; i++) {
    const a = XB + i * pb;
    ventana('fondo', a + 0.18, a + pb - 0.18, YB + 0.1, YW, ZB - 0.15,
      { vidrio: VID, marco: MARCO, nx: 4, ny: 2 });
    caja(Math.max(XB, a - 0.17), a + 0.17, YB, YW, ZB - 0.3, ZB, 'liso', GR);
  }

  // ---------- Metal-clad crown ----------
  caja(X0, X1, YW, YT, ZF - 0.05, ZM, 'metal', GR);
  caja(XB, X1, YW, YT, ZM, ZB, 'metal', GR);
  cuad([X0, YW - 0.005, ZF - 0.05], [X1, YW - 0.005, ZF - 0.05], [X1, YW - 0.005, ZF + 0.2], [X0, YW - 0.005, ZF + 0.2], 'liso', JN);

  // Lighter corrugated band just above the windows
  pano('frente', X0 + 0.1, X1, YW, YC, ZF - 0.06, 'metal', GR2);
  for (let i = 0; i < 11; i++) {
    const y = YW + 0.03 + i * 0.118;
    caja(X0 + 0.1, X1, y, y + 0.055, ZF - 0.1, ZF - 0.05, 'metal', GR2);
  }
  // Smooth panels: horizontal and vertical joints
  for (let i = 0; i < 4; i++) {
    const y = YC + 0.04 + i * 0.6;
    pano('frente', X0, X1, y, y + 0.03, ZF - 0.065, 'liso', JN);
    pano('der', ZF, ZB, y, y + 0.03, X1 + 0.01, 'liso', JN);
    pano('fondo', XB, X1, y, y + 0.03, ZB + 0.01, 'liso', JN);
    pano('izq', ZF, ZM, y, y + 0.03, X0 - 0.01, 'liso', JN);
  }
  for (let i = 1; i < 12; i++) {
    const x = X0 + i * (X1 - X0) / 12;
    pano('frente', x - 0.01, x + 0.01, YC, YT, ZF - 0.065, 'liso', 0x929694);
  }

  // Grey metal cladding on the set-back left rear volume
  pano('izq', ZM, ZB, 0, YT, XB - 0.02, 'metal', GR);
  for (let i = 1; i < 12; i++) {
    pano('izq', ZM, ZB, i * 1.25, i * 1.25 + 0.03, XB - 0.03, 'liso', JN);
  }

  // ---------- Roof and parapet ----------
  techo(X0, X1, ZF, ZM, YT + 0.01, 'concreto', 0x85868a);
  techo(XB, X1, ZM, ZB, YT + 0.01, 'concreto', 0x85868a);
  caja(X0, X1, YT, 15.7, ZF - 0.05, ZF + 0.17, 'metal', GR);
  caja(X1 - 0.22, X1, YT, 15.7, ZF + 0.17, ZB, 'metal', GR);
  caja(XB, X1 - 0.22, YT, 15.7, ZB - 0.22, ZB, 'metal', GR);
  caja(X0, X0 + 0.22, YT, 15.7, ZF + 0.17, ZM, 'metal', GR);
  caja(X0 + 0.22, XB + 0.22, YT, 15.7, ZM - 0.22, ZM, 'metal', GR);
  caja(XB, XB + 0.22, YT, 15.7, ZM, ZB - 0.22, 'metal', GR);
  for (let i = 0; i < 3; i++) {
    const x = 5 + i * 4.5;
    caja(x, x + 1.8, YT, YT + 0.3, 6.6, 7.8, 'metal', 0x8f9496);
  }

  // ---------- Low brick entrance pavilion, front left ----------
  const PX0 = 0.35, PX1 = 8.1, PZ = 0.95, PH = 3.1;
  // Closed room at the right, porch at the left
  caja(5.2, PX1, 0, PH, PZ, ZF, 'ladrillo', BR);
  caja(PX0, 5.2, 0, PH, 2.1, ZF, 'ladrillo', BR2);
  // Porch piers
  caja(PX0, 0.75, 0, PH, PZ, 2.1, 'ladrillo', BR);
  caja(1.75, 2.2, 0, PH, PZ, 1.5, 'ladrillo', BR);
  caja(3.75, 4.15, 0, PH, PZ, 1.5, 'ladrillo', BR);
  // Porch glazing and doors
  ventana('frente', 0.85, 1.75, 0.9, 2.6, 2.1, { vidrio: 0x2d3539, marco: 0x55524e, nx: 2 });
  ventana('frente', 2.0, 3.8, 0.05, 2.6, 2.1, { vidrio: 0x2d3539, marco: 0x55524e, nx: 2 });
  ventana('frente', 4.0, 5.1, 0.05, 2.6, 2.1, { vidrio: 0x2d3539, marco: 0x55524e, nx: 2 });
  ventana('frente', 5.5, 7.7, 0.95, 2.5, PZ, { vidrio: 0x38444a, marco: 0x55524e, nx: 3 });
  caja(5.4, 7.8, 0.83, 0.93, PZ - 0.08, PZ + 0.02, 'concreto', 0xa49a8c);
  // Flat roof with dark fascia and brick upstand
  caja(PX0 - 0.1, PX1 + 0.1, PH - 0.25, PH + 0.1, 0.72, ZF, 'liso', 0x332f2d);
  cuad([PX0 - 0.1, PH - 0.255, 0.72], [PX1 + 0.1, PH - 0.255, 0.72], [PX1 + 0.1, PH - 0.255, ZF], [PX0 - 0.1, PH - 0.255, ZF], 'liso', 0x5a524b);
  caja(PX0, PX1, PH + 0.1, PH + 0.45, PZ, ZF, 'ladrillo', BR);
  caja(PX0 - 0.03, PX1 + 0.03, PH + 0.45, PH + 0.52, PZ - 0.04, ZF, 'concreto', 0x9a8a7c);

  // ---------- Service openings on the sides and back ----------
  caja(RX1, X1, 0, 0.35, ZF - 0.04, ZF, 'concreto', 0x8c857b);
  pano('fondo', 4, 6.4, 0, 2.8, ZB + 0.02, 'metal', 0x6f7577);
  pano('fondo', 13, 14.1, 0, 2.3, ZB + 0.02, 'metal', 0x6f7577);
}
