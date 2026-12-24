export const medidas = { ancho: 19.7, fondo: 14.1, alto: 10.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xc9302a, ROJO2 = 0xa82420, NEGRO = 0x36373b, NEGRO2 = 0x2a2b2f;
  const GRIS = 0x55544f, GRIS2 = 0x403f3c, CLARO = 0xb9bcc0, MURO = 0xa9a8a4;
  const BLANCO = 0xe4e4de, VID = 0x2c3a40, MARCO = 0x4a4c4e;
  const XR = 9.5, XD = 19.6, ZB = 5, ZF = 14.08;
  const xl = z => 2.62 * (1 - z / 14.1) + 0.01; // oblique left boundary

  // ---------- Front showroom volume ----------
  caja(2.64, XD, 0, 5.9, 0.7, ZB, 'liso', MURO);
  techo(2.64, XD, 0.7, ZB, 5.92, 'concreto', 0x85847f);
  cuad([xl(0.15), 0, 0.15], [xl(ZB), 0, ZB], [xl(ZB), 5.9, ZB], [xl(0.15), 5.9, 0.15], 'liso', NEGRO);
  cuad([xl(0.7), 5.9, 0.7], [2.66, 5.9, 0.7], [2.66, 5.9, ZB], [xl(ZB), 5.9, ZB], 'concreto', 0x85847f);

  // ---------- Rear warehouse ----------
  const x0 = xl(ZB);
  caja(x0, XD, 0, 9.6, ZB, ZF, 'liso', NEGRO);
  cuad([x0, 0, ZB], [xl(ZF), 0, ZF], [xl(ZF), 9.6, ZF], [x0, 9.6, ZB], 'liso', NEGRO);
  cuad([xl(ZF), 0, ZF], [x0, 0, ZF], [x0, 9.6, ZF], [xl(ZF), 9.6, ZF], 'liso', NEGRO);
  // cladding seams
  for (let x = x0 + 0.9; x < XD - 0.2; x += 0.9) {
    pano('frente', x, x + 0.04, 5.95, 9.5, ZB - 0.012, 'liso', NEGRO2);
    pano('fondo', x, x + 0.04, 0, 9.5, ZF + 0.01, 'liso', NEGRO2);
  }
  for (let z = ZB + 0.9; z < ZF - 0.2; z += 0.9) {
    pano('der', z, z + 0.04, 0, 9.5, XD + 0.012, 'liso', NEGRO2);
  }
  // low gables
  const ZM = 9.5, YE = 9.6, YR = 10.4;
  cuad([x0, YE, ZB], [xl(ZM), YE, ZM], [xl(ZM), YR, ZM], [x0, YE, ZB], 'liso', NEGRO);
  cuad([xl(ZM), YE, ZM], [xl(ZF), YE, ZF], [xl(ZF), YE, ZF], [xl(ZM), YR, ZM], 'liso', NEGRO);
  cuad([XD, YE, ZB], [XD, YE, ZM], [XD, YR, ZM], [XD, YE, ZB], 'liso', NEGRO);
  cuad([XD, YE, ZM], [XD, YE, ZF], [XD, YE, ZF], [XD, YR, ZM], 'liso', NEGRO);

  // corrugated white roof with scalloped front edge
  const ZE = 4.8, N = 84;
  caja(xl(ZE), XD, 9.48, 9.62, ZE + 0.05, ZB, 'liso', BLANCO);
  const px = (i, z) => xl(z) + (XD - xl(z)) * i / N;
  for (let i = 0; i < N; i++) {
    const h0 = i % 2 ? 0.14 : 0.01, h1 = i % 2 ? 0.01 : 0.14;
    const c = i % 2 ? BLANCO : 0xcfcfc9;
    cuad([px(i, ZE), YE + h0, ZE], [px(i + 1, ZE), YE + h1, ZE],
         [px(i + 1, ZM), YR + h1, ZM], [px(i, ZM), YR + h0, ZM], 'liso', c);
    cuad([px(i, ZM), YR + h0, ZM], [px(i + 1, ZM), YR + h1, ZM],
         [px(i + 1, ZF), YE + h1, ZF], [px(i, ZF), YE + h0, ZF], 'liso', c);
  }

  // ---------- Red service section ----------
  caja(2.64, XR, 3.9, 6.7, 0.12, 0.95, 'liso', ROJO);
  caja(2.64, XR, 6.7, 6.76, 0.1, 0.97, 'metal', ROJO2);
  caja(2.64, 3.3, 0, 3.9, 0.12, 0.72, 'liso', ROJO);
  caja(5.7, 6.45, 0, 3.9, 0.12, 0.72, 'liso', ROJO);
  // panel joints
  for (const x of [4.35, 6.05, 7.8]) pano('frente', x, x + 0.025, 3.9, 6.7, 0.108, 'liso', ROJO2);
  pano('frente', 2.64, XR, 5.28, 5.305, 0.108, 'liso', ROJO2);

  // round emblem
  const disco = (cx, cy, r, z, col) => {
    const n = 20;
    for (let k = 0; k < n; k += 2) {
      const p = j => {
        const a = j * Math.PI * 2 / n;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
      };
      cuad([cx, cy, z], p(k), p(k + 1), p(k + 2), 'liso', col);
    }
  };
  disco(3.75, 5.35, 0.56, 0.095, 0xd9d9d6);
  disco(3.75, 5.35, 0.46, 0.085, 0x8e3a36);
  for (let k = 0; k < 3; k++) {
    const a = Math.PI / 2 + k * Math.PI * 2 / 3, c = Math.cos(a), s = Math.sin(a), w = 0.07;
    cuad([3.75 - s * w, 5.35 + c * w, 0.075], [3.75 + s * w, 5.35 - c * w, 0.075],
         [3.75 + c * 0.42 + s * w, 5.35 + s * 0.42 - c * w, 0.075],
         [3.75 + c * 0.42 - s * w, 5.35 + s * 0.42 + c * w, 0.075], 'liso', 0xe6e6e3);
  }
  aviso('frente', 6.75, 9.2, 5.3, 5.95, 0.09, 'SERVICIO', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 6.75, 9.2, 4.65, 5.3, 0.09, 'TÉCNICO', {fondo: ROJO, tinta: 0xffffff});

  // service entrance, recessed between the red piers
  pano('frente', 3.3, 5.7, 0, 3.9, 0.68, 'liso', 0xc9c9c6);
  for (let y = 0.3; y < 2.9; y += 0.3) pano('frente', 3.4, 5.6, y, y + 0.03, 0.665, 'liso', 0x96979a);
  ventana('frente', 3.4, 5.6, 3.0, 3.8, 0.68, {vidrio: VID, marco: MARCO, nx: 3});

  // bay right of the pier: black sign over glazed door and pale wall
  caja(6.45, XR, 3.1, 3.9, 0.3, 0.72, 'liso', 0x202124);
  aviso('frente', 6.6, 9.35, 3.2, 3.8, 0.285, 'SERVICIO AUTORIZADO', {fondo: 0x202124, tinta: 0xe8e8e8});
  ventana('frente', 6.65, 8.3, 0.05, 3.0, 0.7, {vidrio: VID, marco: MARCO, nx: 2});
  caja(8.45, XR, 0, 3.1, 0.35, 0.72, 'liso', CLARO);

  // ---------- Grey showroom ----------
  // ribbed dark fascia
  caja(XR, XD, 4.5, 6.4, 0.36, 0.95, 'metal', GRIS);
  for (let k = 0; k < 13; k++) {
    const y = 4.56 + k * 0.14;
    caja(XR, XD, y, y + 0.065, 0.31, 0.37, 'metal', k % 2 ? GRIS : 0x5e5d58);
    pano('frente', XR, XD, y + 0.07, y + 0.13, 0.352, 'liso', GRIS2);
  }
  caja(XR, XD, 6.4, 6.48, 0.3, 0.98, 'metal', 0x9b9b97);
  // smooth light band
  caja(XR, XD, 3.55, 4.5, 0.3, 0.75, 'metal', CLARO);
  for (const x of [12.0, 14.5, 17.0]) pano('frente', x, x + 0.02, 3.55, 4.5, 0.29, 'liso', 0x8f9296);
  pano('frente', XR, XD, 3.55, 3.6, 0.288, 'liso', 0x85888b);

  // columns and sills
  caja(XR, 10.3, 0, 3.55, 0.4, 0.72, 'liso', MURO);
  caja(13.7, 14.7, 0, 3.55, 0.4, 0.72, 'liso', 0xb4b3af);
  caja(19.2, XD, 0, 3.55, 0.4, 0.72, 'liso', MURO);
  caja(10.3, 13.7, 0, 0.55, 0.45, 0.72, 'liso', MURO);
  caja(14.7, 19.2, 0, 0.55, 0.45, 0.72, 'liso', MURO);
  caja(10.3, 13.7, 0.55, 0.6, 0.42, 0.72, 'concreto', 0xc4c3be);
  caja(14.7, 19.2, 0.55, 0.6, 0.42, 0.72, 'concreto', 0xc4c3be);
  // shop windows
  ventana('frente', 10.3, 13.7, 0.6, 3.52, 0.7, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 14.7, 19.2, 0.6, 3.52, 0.7, {vidrio: VID, marco: MARCO, nx: 4});

  // parapet around the low roof, right side
  caja(19.42, XD, 5.9, 6.4, 0.95, ZB, 'liso', GRIS);
  // plain back service door
  pano('fondo', 9, 10.1, 0, 2.2, ZF + 0.015, 'metal', 0x6a6c6f);
}
