export const medidas = { ancho: 15.0, fondo: 29.9, alto: 16.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c755b, BR2 = 0x8a654e, COP = 0x4b423d, MAR = 0x4d2a2b, FR = 0x38292a;
  const VO = 0x4c5862, VC = 0xc3c9cc, VB = 0x3b4f70, GRIS = 0x77736d;
  const XL = 0.6, XR = 12.6, XB = 0.15, ZF = 29.6, H = 15.5, HF = 16.1, R = 14.95;

  // ---------- Massing ----------
  // ground level, with recessed entrance (left) and recessed garage
  caja(2.8, 6.1, 0, 2.4, 0, 0.7, 'ladrillo', BR);
  caja(10.2, XR, 0, 2.4, 0, 0.7, 'ladrillo', BR);
  caja(6.1, 10.2, 2.05, 2.4, 0, 0.7, 'ladrillo', BR);
  caja(2.8, XR, 0, 2.4, 0.7, 8, 'ladrillo', BR);
  caja(XL, 2.8, 0, 2.4, 2, 8, 'ladrillo', BR);
  // upper front body, wider middle body, rear body
  caja(XL, XR, 2.4, R, 0, 8, 'ladrillo', BR);
  caja(XB, XR, 0, R, 8, 18.2, 'ladrillo', BR);
  caja(3.25, XR, 0, R, 18.2, ZF, 'ladrillo', BR);
  // low side wing on the right
  caja(XR, 14.95, 0, 4.9, 1.2, ZF, 'ladrillo', BR2);
  techo(XR, 14.95, 1.2, ZF, 4.92, 'concreto', GRIS);
  caja(XR, 14.95, 4.9, 5.0, 1.15, 1.4, 'liso', COP);
  baranda('frente', XR + 0.05, 14.9, 5.0, 1.28, {alto: 1.0, color: 0x2b2b2b, cada: 0.16});

  // ---------- Roof and parapets ----------
  techo(XL, XR, 0, 8, R + 0.02, 'concreto', GRIS);
  techo(XB, XR, 8, 18.2, R + 0.02, 'concreto', GRIS);
  techo(3.25, XR, 18.2, ZF, R + 0.02, 'concreto', GRIS);
  const par = (x0, x1, z0, z1, h) => {
    caja(x0, x1, R, h - 0.08, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.04, x1 + 0.04, h - 0.08, h, z0 - 0.04, z1 + 0.04, 'liso', COP);
  };
  par(XL, XR, 0, 0.25, HF);
  par(XL, XL + 0.25, 0.25, 2.3, HF);
  par(XR - 0.25, XR, 0.25, 2.3, HF);
  par(XL, XL + 0.25, 2.3, 8, H);
  par(XB, XL + 0.25, 8, 8.25, H + 0.3);
  par(XB, XB + 0.25, 8.25, 18.2, H + 0.3);
  par(XB + 0.25, 3.5, 17.95, 18.2, H + 0.3);
  par(3.25, 3.5, 18.2, ZF, H);
  par(XR - 0.25, XR, 2.3, 27.6, H);
  par(XR - 0.25, XR, 27.6, ZF, H + 0.4);
  par(3.5, XR - 0.25, ZF - 0.25, ZF, H);
  // stair and lift bulkhead
  caja(5.2, 8.8, R, 16.7, 12, 16.5, 'ladrillo', BR2);
  caja(5.1, 8.9, 16.7, 16.8, 11.9, 16.6, 'concreto', GRIS);

  // ---------- Main facade ----------
  const win = (a0, a1, y0, y1, v, nx) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: v, marco: FR, grosor: 0.09, saliente: 0.07, nx: nx || 1, ny: 1});
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.1, y0, -0.12, 0.02, 'liso', COP);
  };
  // wrap-around corner windows
  const esquina = (lado, ancho, prof, y0, y1, v, vLado) => {
    const izq = lado === 'izq';
    const p = izq ? XL : XR;
    const a0 = izq ? XL : XR - ancho, a1 = izq ? XL + ancho : XR;
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: v, marco: FR, grosor: 0.08, saliente: 0.07});
    ventana(lado, 0, prof, y0, y1, p, {vidrio: vLado, marco: FR, grosor: 0.08, saliente: 0.07});
    const s0 = izq ? XL - 0.12 : a0 - 0.06, s1 = izq ? a1 + 0.06 : XR + 0.12;
    caja(s0, s1, y0 - 0.1, y0, -0.12, 0.02, 'liso', COP);
    caja(izq ? XL - 0.12 : XR - 0.02, izq ? XL + 0.02 : XR + 0.12, y0 - 0.1, y0, 0.02, prof + 0.06, 'liso', COP);
  };
  // top floor: two pairs joined by maroon panels
  esquina('izq', 2.25, 1.9, 13.1, 14.75, VC, VC);
  caja(2.85, 3.55, 13.1, 14.75, -0.04, 0.02, 'liso', MAR);
  win(3.55, 5.5, 13.1, 14.75, VC);
  win(7.7, 9.55, 13.1, 14.75, VC);
  caja(9.55, 10.35, 13.1, 14.75, -0.04, 0.02, 'liso', MAR);
  esquina('der', 2.25, 1.7, 13.1, 14.75, VC, VC);
  // fourth floor
  esquina('izq', 2.35, 1.7, 10.65, 12.15, VO, VC);
  aviso('frente', 0.95, 2.45, 11.1, 11.95, -0.1, 'SE ARRIENDA', {fondo: 0xeeeae4, tinta: 0xb3261e});
  win(7.6, 9.5, 10.4, 12.3, 0x7d8890);
  caja(9.32, 9.5, 10.4, 12.3, -0.1, 0.02, 'liso', MAR);
  // third and second floors
  win(3.5, 5.5, 7.7, 9.65, 0x5d656b);
  caja(3.5, 3.68, 7.7, 9.65, -0.1, 0.02, 'liso', MAR);
  esquina('der', 2.45, 1.6, 8.05, 9.5, VO, 0x8b959b);
  win(3.5, 5.5, 5.1, 7.05, VO);
  caja(3.5, 3.68, 5.1, 7.05, -0.1, 0.02, 'liso', MAR);
  esquina('der', 2.45, 1.6, 5.35, 6.9, 0x8a8780, 0x8a8780);
  // diamond security grille on the second-floor corner window
  for (let i = 0; i < 6; i++) {
    const a = 10.25 + i * 0.36;
    cuad([a, 5.45, -0.085], [a + 0.025, 5.45, -0.085], [a + 0.385, 6.8, -0.085], [a + 0.36, 6.8, -0.085], 'metal', 0x4a4540);
    cuad([a + 0.36, 5.45, -0.085], [a + 0.385, 5.45, -0.085], [a + 0.025, 6.8, -0.085], [a, 6.8, -0.085], 'metal', 0x4a4540);
  }
  // first floor
  esquina('izq', 2.6, 1.3, 2.75, 4.4, VB, VB);
  win(8.0, 9.85, 2.55, 4.55, 0x66595a);
  caja(8.1, 9.75, 2.68, 3.3, -0.05, 0.02, 'liso', 0x8c3136);
  caja(9.85, 10.2, 2.55, 4.55, -0.1, 0.02, 'liso', MAR);
  aviso('frente', 3.5, 5.6, 2.5, 2.8, -0.03, 'MANITOBA', {fondo: BR, tinta: 0x2a211d});

  // garage door
  pano('frente', 6.1, 10.2, 0, 2.05, 0.68, 'metal', 0x563a35);
  for (let i = 1; i < 9; i++) caja(6.1, 10.2, i * 0.228 - 0.015, i * 0.228 + 0.015, 0.63, 0.7, 'metal', 0x3f2926);
  caja(6.0, 10.3, 2.05, 2.2, -0.05, 0.05, 'ladrillo', BR2);

  // recessed entrance with wooden door and dark canopy
  caja(0.85, 1.95, 0, 2.2, 1.92, 2.02, 'liso', 0x70422c);
  ventana('frente', 2.0, 2.7, 0.1, 2.2, 2, {vidrio: VO, marco: 0x5a3526});
  caja(1.75, 1.82, 0.9, 1.3, 1.86, 1.94, 'metal', 0xb5a78a);
  caja(0.05, 3.1, 2.3, 2.45, -1.1, 2.0, 'liso', 0x2e2927);
  caja(XL, XL + 0.18, 0, 2.4, 0, 0.18, 'ladrillo', BR2);

  // small globe lamp bracket and meter plate near right corner
  caja(12.0, 12.2, 3.9, 4.05, -0.2, 0.02, 'metal', 0x4a4a48);
  caja(11.6, 11.85, 2.75, 2.95, -0.04, 0.02, 'metal', 0xb9b4a8);

  // side wing front window
  ventana('frente', 13.0, 14.4, 2.65, 4.2, 1.2, {vidrio: VO, marco: FR, grosor: 0.1, nx: 2, ny: 1});
  caja(12.9, 14.5, 2.53, 2.65, 1.05, 1.22, 'liso', COP);

  // ---------- Side and rear windows ----------
  const lado = (cara, p, z0, z1, y0, y1, v) => {
    ventana(cara, z0, z1, y0, y1, p, {vidrio: v, marco: FR, grosor: 0.07, saliente: 0.06});
    if (cara === 'der') caja(p - 0.02, p + 0.1, y0 - 0.08, y0, z0 - 0.04, z1 + 0.04, 'liso', COP);
    else if (cara === 'izq') caja(p - 0.1, p + 0.02, y0 - 0.08, y0, z0 - 0.04, z1 + 0.04, 'liso', COP);
  };
  // right side: slits, tall panes and horizontal windows alternating by floor
  const base = [5.3, 7.9, 10.5, 13.1];
  for (let f = 0; f < 4; f++) {
    const y = base[f], par2 = f % 2 === 1;
    if (f >= 2) lado('der', XR, 3.2, 3.65, y, y + 1.4, VO);
    lado('der', XR, 4.8, 5.25, y - (f === 3 ? 0.1 : 0), y + 1.3, VO);
    if (f === 3) lado('der', XR, 6.4, 8.6, y + 0.3, y + 1.2, VC);
    lado('der', XR, 9.6, 11.1, y - 0.1, y + (f === 0 ? 1.1 : 1.7), f === 0 ? VO : VC);
    lado('der', XR, 12.3, 14.4, y + 0.4, y + 1.25, par2 ? VO : VC);
    lado('der', XR, 15.6, 16.05, y, y + 1.4, VO);
    if (par2) {
      lado('der', XR, 17.8, 19.2, y - 0.1, y + 1.6, VC);
      lado('der', XR, 20.6, 22.6, y + 0.4, y + 1.25, VO);
    } else {
      lado('der', XR, 17.6, 19.7, y + 0.4, y + 1.25, VC);
      lado('der', XR, 21.0, 22.4, y - 0.1, y + 1.6, VO);
    }
    lado('der', XR, 24.0, 24.45, y, y + 1.4, VO);
    lado('der', XR, 26.0, 27.6, y + 0.2, y + 1.4, VC);
  }
  // left side: narrow vertical slits, then larger windows on the projecting body
  const niveles = [2.65, 5.3, 7.9, 10.5, 13.1];
  for (let f = 0; f < 5; f++) {
    const y = niveles[f];
    lado('izq', XL, 3.2, 3.65, y, y + 1.45, VO);
    lado('izq', XL, 5.0, 5.45, y, y + 1.45, VO);
    if (f !== 3) lado('izq', XL, 6.6, 7.05, y, y + 1.45, VO);
    lado('izq', XB, 9.6, 10.3, y, y + 1.5, VO);
    lado('izq', XB, 11.9, 13.2, y, y + 1.5, f % 2 ? VC : VO);
    lado('izq', XB, 15.0, 15.7, y, y + 1.5, VO);
    lado('izq', 3.25, 20.0, 21.6, y, y + 1.5, f % 2 ? VO : VC);
    lado('izq', 3.25, 23.4, 24.0, y, y + 1.5, VO);
    lado('izq', 3.25, 26.0, 27.6, y, y + 1.5, VO);
  }
  // ground-floor slits on the left
  lado('izq', XL, 4.2, 4.65, 0.7, 1.9, VO);
  lado('izq', XL, 6.0, 6.45, 0.7, 1.9, VO);
  // front return of the projecting left body stays blank; rear facade
  rejilla(3.7, 12.2, 2.5, 15.1, 4, 5, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: (i + j) % 3 ? VO : VC, marco: FR, nx: i % 3 ? 1 : 2, ny: 1});
  }, {margenX: 0.35, margenY: 0.45});
  ventana('fondo', 1.0, 2.4, 13.1, 14.5, 18.2, {vidrio: VO, marco: FR});
  ventana('fondo', 1.0, 2.4, 10.5, 11.9, 18.2, {vidrio: VO, marco: FR});
  ventana('fondo', 1.0, 2.4, 7.9, 9.3, 18.2, {vidrio: VO, marco: FR});
  ventana('fondo', 1.0, 2.4, 5.3, 6.7, 18.2, {vidrio: VO, marco: FR});
  caja(5.0, 6.0, 0, 2.1, ZF - 0.02, ZF + 0.05, 'metal', 0x4a3a34);
}
