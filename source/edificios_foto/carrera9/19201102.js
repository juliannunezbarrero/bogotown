export const medidas = { ancho: 34.7, fondo: 50.3, alto: 35.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa65f47, BR2 = 0x8f4f3b, CR = 0xddd3bb, GL = 0x6f8088, GD = 0x3c464b;
  const MA = 0x35302c, RO = 0x77716a, CO = 0x6b4437;
  const H = 2.7, B = 0.5, NL = 12, NR = 10;
  const TL = B + NL * H + 0.5, TR = B + NR * H + 0.5;
  const fy = i => B + i * H;
  const op = { vidrio: GL, marco: MA };
  const op2 = { vidrio: GL, marco: MA, nx: 2 };

  // ---------- Main volumes ----------
  caja(0.15, 14, 0, TL, 1.2, 36, 'ladrillo', BR);        // tall left wing
  caja(14, 17.5, 0, TL, 10, 36, 'ladrillo', BR);         // wing behind the oblique bay
  caja(17.5, 19, 0, TR, 12, 36, 'ladrillo', BR2);        // recessed link
  caja(19, 33.9, 0, TR, 11, 42, 'ladrillo', BR);         // right block
  caja(29.3, 33.9, fy(4), TR, 10.5, 11, 'ladrillo', BR); // projecting upper bay
  caja(0.15, 33.9, 0, 3.2, 42, 50.2, 'ladrillo', BR2);   // low rear volume
  caja(0.15, 19, 0, 3.2, 36, 42, 'ladrillo', BR2);
  techo(0.15, 33.9, 42, 50.2, 3.22, 'concreto', RO);
  techo(0.15, 19, 36, 42, 3.22, 'concreto', RO);

  // ---------- Left wing, main facade ----------
  const zf = 1.2;
  // cream vertical strips with small windows
  caja(3.4, 4.5, B, TL, zf - 0.05, zf, 'liso', CR);
  caja(5.8, 6.8, B, TL, zf - 0.05, zf, 'liso', CR);
  for (let i = 0; i < NL; i++) {
    const y = fy(i);
    ventana('frente', 0.8, 2.6, y + 0.8, y + 2.15, zf, op2);
    ventana('frente', 3.45, 4.45, y + 1.2, y + 2.0, zf - 0.05, op);
    ventana('frente', 5.85, 6.75, y + 1.45, y + 2.25, zf - 0.05, op);
    ventana('frente', 8.2, 10.9, y + 0.7, y + 2.2, zf, op2);
    // projecting balcony
    caja(11.2, 14, y - 0.15, y + 0.65, 0.15, zf, 'liso', CR);
    baranda('frente', 11.25, 13.95, y + 0.65, 0.2, { alto: 0.5, color: 0x2d2d2d, cada: 0.4 });
    ventana('frente', 11.3, 13.9, y + 0.65, y + 2.45, zf, { vidrio: GL, marco: MA, nx: 2 });
  }
  caja(11.2, 14, fy(NL) - 0.15, TL, 0.15, zf, 'liso', CR);

  // ---------- Oblique glazed bay between wing and recess ----------
  const ax = 14, az = 1.2, bx = 17.5, bz = 10;
  const ox = 0.24, oz = -0.1; // outward offset for the bands
  cuad([ax, 0, az], [bx, 0, bz], [bx, B, bz], [ax, B, az], 'ladrillo', BR);
  const banda = (y0, y1) => {
    cuad([ax + ox, y0, az + oz], [bx + ox, y0, bz + oz], [bx + ox, y1, bz + oz], [ax + ox, y1, az + oz], 'liso', CR);
    cuad([ax, y1, az], [bx, y1, bz], [bx + ox, y1, bz + oz], [ax + ox, y1, az + oz], 'liso', CR);
    cuad([ax, y0, az], [bx, y0, bz], [bx + ox, y0, bz + oz], [ax + ox, y0, az + oz], 'liso', CR);
    cuad([ax, y0, az], [ax + ox, y0, az + oz], [ax + ox, y1, az + oz], [ax, y1, az], 'liso', CR);
    cuad([bx, y0, bz], [bx + ox, y0, bz + oz], [bx + ox, y1, bz + oz], [bx, y1, bz], 'liso', CR);
  };
  for (let i = 0; i < NL; i++) {
    const y = fy(i);
    banda(y - 0.25, y + 0.75);
    cuad([ax, y + 0.7, az], [bx, y + 0.7, bz], [bx, y + 2.5, bz], [ax, y + 2.5, az], 'vidrio', GL);
    // mullions, slightly proud of the glass
    for (let k = 0; k <= 5; k++) {
      const t = 0.01 + k * 0.194, w = 0.009;
      const px = ax + (bx - ax) * t + 0.05, pz = az + (bz - az) * t - 0.02;
      const dx = (bx - ax) * w, dz = (bz - az) * w;
      cuad([px, y + 0.7, pz], [px + dx, y + 0.7, pz + dz], [px + dx, y + 2.5, pz + dz], [px, y + 2.5, pz], 'metal', MA);
    }
  }
  banda(fy(NL) - 0.25, TL);
  cuad([ax, TL, az], [bx, TL, bz], [ax, TL, bz], [ax, TL, 5], 'concreto', RO);

  // ---------- Recessed link: cream bands and dark glass, entrance below ----------
  for (let i = 0; i < NR; i++) {
    const y = fy(i);
    if (i > 0) {
      caja(17.5, 19, y - 0.25, y + 0.7, 11.75, 12, 'liso', CR);
      ventana('frente', 17.55, 18.95, y + 0.75, y + 2.4, 12, { vidrio: GD, marco: MA, nx: 2 });
    }
  }
  ventana('frente', 17.6, 18.9, 0.1, 2.5, 12, { vidrio: GD, marco: MA, nx: 2 });
  caja(17.5, 19, 2.65, 2.85, 10.6, 12, 'concreto', CR);
  caja(17.5, 19, TR - 0.75, TR, 11.75, 12, 'liso', CR);

  // ---------- Right block, main facade ----------
  const zr = 11;
  for (let i = 0; i < NR; i++) {
    const y = fy(i);
    ventana('frente', 20.2, 22.1, y + 0.8, y + 2.15, zr, op2);
    if (i === 0) {
      ventana('frente', 23.9, 25.8, y + 0.8, y + 2.15, zr, { vidrio: 0x2c2f31, marco: MA, nx: 7 });
    } else {
      ventana('frente', 23.9, 25.8, y + 0.8, y + 2.15, zr, op2);
    }
    // continuous vertical strip of glass and cream spandrels
    caja(26.9, 29.2, y - 0.25, y + 0.55, zr - 0.08, zr, 'liso', CR);
    ventana('frente', 26.95, 29.15, y + 0.58, y + 2.4, zr, { vidrio: i % 4 === 1 ? GD : GL, marco: MA, nx: 2 });
    const p = i >= 4 ? 10.5 : zr;
    if (i === 0) ventana('frente', 30, 33.3, y + 0.6, y + 2.15, p, { vidrio: GL, marco: MA, nx: 3 });
    else ventana('frente', 30.9, 33, y + 0.8, y + 2.15, p, op2);
  }
  caja(26.9, 29.2, fy(NR) - 0.25, TR, zr - 0.08, zr, 'liso', CR);
  caja(29.3, 33.9, fy(4) - 0.15, fy(4), 10.5, 11, 'concreto', BR2);
  caja(19, 29.3, fy(1) - 0.12, fy(1), zr - 0.04, zr, 'ladrillo', BR2);

  // ---------- Right side: cream bands and glazing ----------
  for (let i = 0; i < NR; i++) {
    const y = fy(i);
    caja(33.9, 34.6, y - 0.2, y + 0.65, 12, 24, 'liso', CR);
    ventana('der', 12.1, 23.9, y + 0.7, y + 2.45, 33.9, { vidrio: GL, marco: MA, nx: 6 });
    ventana('der', 26.5, 28.5, y + 0.8, y + 2.15, 33.9, op);
    ventana('der', 31.5, 33.5, y + 0.8, y + 2.15, 33.9, op);
    ventana('der', 36.8, 38.8, y + 0.8, y + 2.15, 33.9, op);
  }
  caja(33.9, 34.6, fy(NR) - 0.2, TR, 12, 24, 'liso', CR);

  // ---------- Left side: brick with punched windows ----------
  for (let i = 0; i < NL; i++) {
    const y = fy(i);
    ventana('izq', 6.4, 9.2, y + 0.9, y + 2.1, 0.15, op2);
    ventana('izq', 13, 15.2, y + 0.9, y + 2.1, 0.15, op2);
    ventana('izq', 20, 22.2, y + 0.9, y + 2.1, 0.15, op);
    ventana('izq', 26, 28.8, y + 0.9, y + 2.1, 0.15, op);
    ventana('izq', 32.4, 33.6, y + 0.9, y + 2.1, 0.15, op);
  }

  // ---------- Back ----------
  for (let i = 1; i < NL; i++) {
    const y = fy(i);
    ventana('fondo', 1.8, 4, y + 0.8, y + 2.15, 36, op);
    ventana('fondo', 6.4, 8.6, y + 0.8, y + 2.15, 36, op);
    ventana('fondo', 10.6, 11.6, y + 1.2, y + 2.1, 36, op);
    ventana('fondo', 13.8, 16, y + 0.8, y + 2.15, 36, op);
  }
  for (let i = 1; i < NR; i++) {
    const y = fy(i);
    ventana('fondo', 20.6, 22.8, y + 0.8, y + 2.15, 42, op);
    ventana('fondo', 25, 26, y + 1.2, y + 2.1, 42, op);
    ventana('fondo', 28, 32, y + 0.7, y + 2.2, 42, op2);
  }
  // upper storeys of the wing rising over the right block
  for (let i = NR; i < NL; i++) {
    const y = fy(i);
    ventana('der', 13, 15.2, y + 0.9, y + 2.15, 17.5, op);
    ventana('der', 20, 22.2, y + 0.9, y + 2.15, 17.5, op);
    ventana('der', 28, 30.2, y + 0.9, y + 2.15, 17.5, op);
  }

  // ---------- Roofs, parapets and rooftop volumes ----------
  techo(0.4, 14, 1.4, 35.8, TL + 0.02, 'concreto', RO);
  techo(14, 17.3, 10, 35.8, TL + 0.02, 'concreto', RO);
  techo(17.5, 33.7, 12, 41.8, TR + 0.02, 'concreto', RO);
  const p = 0.35;
  caja(0.1, 14, TL, TL + p, 1.12, 1.4, 'ladrillo', CO);
  caja(0.1, 0.4, TL, TL + p, 1.4, 36, 'ladrillo', CO);
  caja(0.4, 17.5, TL, TL + p, 35.75, 36, 'ladrillo', CO);
  caja(17.25, 17.5, TL, TL + p, 10, 35.75, 'ladrillo', CO);
  cuad([ax, TL, az], [bx, TL, bz], [bx, TL + p, bz], [ax, TL + p, az], 'liso', CR);
  caja(19, 29.3, TR, TR + p, 11, 11.25, 'ladrillo', CO);
  caja(29.3, 33.9, TR, TR + p, 10.5, 10.75, 'ladrillo', CO);
  techo(29.3, 33.9, 10.5, 12, TR + 0.02, 'concreto', RO);
  techo(19, 29.3, 11, 12, TR + 0.02, 'concreto', RO);
  caja(33.65, 33.9, TR, TR + p, 10.75, 42, 'ladrillo', CO);
  caja(19, 33.65, TR, TR + p, 41.75, 42, 'ladrillo', CO);
  // lift and stair housings
  caja(8, 14.5, TL, TL + 2.1, 16, 23, 'ladrillo', BR);
  caja(7.9, 14.6, TL + 2.1, TL + 2.3, 15.9, 23.1, 'concreto', RO);
  caja(21.5, 27.5, TR, TR + 2.2, 22, 29, 'ladrillo', BR);
  caja(21.4, 27.6, TR + 2.2, TR + 2.4, 21.9, 29.1, 'concreto', RO);
  ventana('frente', 10, 12.4, TL + 0.8, TL + 1.6, 16, op2);
}
