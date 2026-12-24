export const medidas = { ancho: 19.1, fondo: 20.0, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa6a9ac, BLANCO = 0xe2e4e4, JUNTA = 0x74787b, ALU = 0xb4b8ba;
  const VID = 0x35424a, MARCO = 0xa4a9ac, OSC = 0x34393c;
  const X0 = 0.05, X1 = 18.95, ZF = 2.3, ZB = 19.8;   // fascia
  const G0 = 0.35, G1 = 18.65, ZG = 2.65;             // recessed glass line
  const YF = 3.9, YT = 6.0, YR = 5.5, ZS = 13.0;

  // ---- Volumes ----
  caja(G0, G1, 0, YF, ZG, ZS, 'liso', OSC);
  caja(0.1, 18.9, 0, YF, ZS, 19.75, 'concreto', 0xc9cac7);
  caja(X0, X1, YF, YR, ZF, ZB, 'liso', GRIS);
  // parapet
  caja(X0, X1, YR, YT - 0.05, ZF, ZF + 0.25, 'liso', GRIS);
  caja(X0, X1, YR, YT - 0.05, ZB - 0.25, ZB, 'liso', GRIS);
  caja(X0, X0 + 0.25, YR, YT - 0.05, ZF + 0.25, ZB - 0.25, 'liso', GRIS);
  caja(X1 - 0.25, X1, YR, YT - 0.05, ZF + 0.25, ZB - 0.25, 'liso', BLANCO);
  // metal coping
  caja(X0 - 0.02, X1 + 0.02, YT - 0.05, YT, ZF - 0.02, ZF + 0.28, 'metal', 0x8d9194);
  caja(X0 - 0.02, X1 + 0.02, YT - 0.05, YT, ZB - 0.28, ZB + 0.02, 'metal', 0x8d9194);
  caja(X0 - 0.02, X0 + 0.28, YT - 0.05, YT, ZF + 0.28, ZB - 0.28, 'metal', 0x8d9194);
  caja(X1 - 0.28, X1 + 0.02, YT - 0.05, YT, ZF + 0.28, ZB - 0.28, 'metal', 0xc4c7c8);

  // ---- Roof ----
  techo(X0 + 0.25, X1 - 0.25, ZF + 0.25, ZB - 0.25, YR + 0.01, 'concreto', 0x8f9190);
  for (let i = 1; i < 9; i++) {
    const z = ZF + 0.25 + i * 1.9;
    caja(X0 + 0.25, X1 - 0.25, YR, YR + 0.05, z - 0.04, z + 0.04, 'metal', 0x9da0a1);
  }
  caja(4.2, 5.6, YR, 5.95, 14.5, 15.7, 'metal', 0xb9bcbc);
  caja(12.6, 14.0, YR, 5.95, 14.5, 15.7, 'metal', 0xb9bcbc);

  // ---- Panelled fascia ----
  pano('der', ZF, ZB, YF, YT - 0.05, X1 + 0.008, 'liso', BLANCO);
  const paso = (X1 - X0) / 8;
  for (let i = 1; i < 8; i++) {
    const x = X0 + i * paso;
    pano('frente', x - 0.015, x + 0.015, YF, YT - 0.05, ZF - 0.01, 'liso', JUNTA);
  }
  pano('frente', X0, X1, 4.93, 4.96, ZF - 0.01, 'liso', JUNTA);
  pano('izq', ZF, ZB, 4.93, 4.96, X0 - 0.01, 'liso', JUNTA);
  for (let i = 1; i < 7; i++) {
    const z = ZF + i * 2.5;
    pano('izq', z - 0.015, z + 0.015, YF, YT - 0.05, X0 - 0.01, 'liso', JUNTA);
    pano('der', z - 0.012, z + 0.012, YF, YT - 0.05, X1 + 0.015, 'liso', 0xc6c9c9);
  }
  // lower edge of the fascia
  caja(X0, X1, YF - 0.06, YF + 0.02, ZF - 0.02, ZF + 0.1, 'metal', 0x85898c);

  // ---- Projecting illuminated signs ----
  const letrero = (a, b, texto) => {
    caja(a, b, 4.42, 5.5, 2.1, ZF, 'metal', 0xc3c7cb);
    aviso('frente', a + 0.03, b - 0.03, 4.47, 5.45, 2.09, texto, {fondo: 0xc9cdd1, tinta: 0x25282c});
    caja(a, b, 5.47, 5.52, 2.07, ZF, 'metal', 0xe0e3e5);
    caja(a, b, 4.39, 4.44, 2.07, ZF, 'metal', 0x909599);
  };
  letrero(2.2, 7.3, 'CVI');
  letrero(11.3, 16.6, 'Usados');

  // ---- Front glazing ----
  const ejes = [G0, 2.7, 4.8, 6.9, 8.9, 10.3, 11.7, 13.7, 15.7, 17.4, G1];
  const op = {vidrio: VID, marco: MARCO, grosor: 0.05};
  for (let i = 0; i < ejes.length - 1; i++) {
    const a = ejes[i] + 0.04, b = ejes[i + 1] - 0.04;
    const puerta = i === 4 || i === 5;
    if (puerta) {
      ventana('frente', a, b, 0.03, 2.7, ZG, {vidrio: 0x45535a, marco: 0xc0c4c6, grosor: 0.06, nx: 2});
      for (const s of [-0.1, 0.1]) {
        const c = (a + b) / 2 + s;
        caja(c - 0.02, c + 0.02, 0.8, 1.5, ZG - 0.12, ZG, 'metal', 0xd2d5d6);
      }
    } else {
      ventana('frente', a, b, 0.14, 2.7, ZG, op);
      caja(a, b, 0, 0.14, ZG - 0.06, ZG, 'concreto', 0x8c8d8b);
    }
    if (i > 2) ventana('frente', a, b, 2.8, 3.86, ZG, op);
  }
  // mullions, transom and structural columns
  for (let i = 0; i < ejes.length; i++) {
    const x = Math.min(G1 - 0.05, Math.max(G0 + 0.05, ejes[i]));
    caja(x - 0.05, x + 0.05, 0, YF, ZG - 0.1, ZG, 'metal', ALU);
  }
  caja(G0, G1, 2.7, 2.8, ZG - 0.1, ZG, 'metal', ALU);
  for (const x of [6.9, 13.7]) caja(x - 0.12, x + 0.12, 0, YF, ZG - 0.16, ZG, 'metal', 0xc2c5c6);

  // white notice on the first pane
  pano('frente', 1.35, 2.0, 1.25, 2.15, ZG - 0.075, 'liso', 0xe6ebee);

  // ---- Advertising banner ----
  caja(0.55, 6.75, 2.74, 3.88, 2.48, ZG, 'liso', 0x2c2a2c);
  const zb = 2.47;
  pano('frente', 0.55, 3.5, 2.74, 3.88, zb, 'liso', 0x4a403d);
  pano('frente', 0.55, 3.5, 2.74, 3.0, zb - 0.005, 'liso', 0x6a625d);
  // pictured SUV
  pano('frente', 1.65, 3.2, 3.06, 3.38, zb - 0.01, 'liso', 0xc5c5c3);
  cuad([1.85, 3.38, zb - 0.01], [2.95, 3.38, zb - 0.01], [2.7, 3.68, zb - 0.01], [2.05, 3.68, zb - 0.01], 'liso', 0xb7b8b7);
  cuad([1.98, 3.39, zb - 0.015], [2.8, 3.39, zb - 0.015], [2.63, 3.62, zb - 0.015], [2.1, 3.62, zb - 0.015], 'liso', 0x22262a);
  for (const x of [1.95, 2.85]) pano('frente', x - 0.13, x + 0.13, 2.94, 3.2, zb - 0.015, 'liso', 0x18191b);
  aviso('frente', 0.65, 1.55, 2.8, 2.95, zb - 0.015, 'CVI TOYOTA', {fondo: 0x2c2a2c, tinta: 0xffffff});
  aviso('frente', 3.7, 6.6, 3.55, 3.77, zb, 'LOS MEJORES USADOS TOYOTA', {fondo: 0x2c2a2c, tinta: 0xf2f2f2});
  aviso('frente', 3.7, 6.6, 3.3, 3.52, zb, 'LISTOS PARA NUEVOS CAMINOS', {fondo: 0x2c2a2c, tinta: 0xf2f2f2});
  for (let i = 0; i < 3; i++) {
    const x = 4.35 + i * 0.75;
    pano('frente', x - 0.12, x + 0.12, 2.97, 3.2, zb, 'liso', 0xc92a35);
    pano('frente', x - 0.2, x + 0.2, 2.86, 2.9, zb, 'liso', 0xd8d8d8);
  }

  // ---- Glazed sides ----
  const n = 5, dz = (ZS - ZG) / n;
  for (const [cara, p, s] of [['izq', G0, -1], ['der', G1, 1]]) {
    const xa = Math.min(p, p + s * 0.1), xb = Math.max(p, p + s * 0.1);
    for (let i = 0; i < n; i++) {
      const a = ZG + i * dz + 0.04, b = ZG + (i + 1) * dz - 0.04;
      ventana(cara, a, b, 0.14, 2.7, p, op);
      ventana(cara, a, b, 2.8, 3.86, p, op);
    }
    for (let i = 0; i <= n; i++) {
      const z = Math.min(ZS - 0.05, Math.max(ZG + 0.05, ZG + i * dz));
      caja(xa, xb, 0, YF, z - 0.05, z + 0.05, 'metal', ALU);
    }
    caja(xa, xb, 2.7, 2.8, ZG, ZS, 'metal', ALU);
    caja(xa, xb, 0, 0.14, ZG, ZS, 'concreto', 0x8c8d8b);
  }

  // ---- Back (inferred service side) ----
  for (let i = 0; i < 5; i++) {
    const x = 1.6 + i * 3.5;
    ventana('fondo', x, x + 1.8, 2.5, 3.4, 19.75, {vidrio: VID, marco: MARCO, nx: 2});
  }
  caja(8.8, 10.0, 0, 2.2, 19.72, 19.8, 'metal', 0x7d8285);
}
