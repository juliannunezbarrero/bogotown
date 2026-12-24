export const medidas = { ancho: 42.0, fondo: 30.5, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc9b292, BR2 = 0xbda483, CAP = 0xd8cbb4, GR = 0x8f8a82;
  const VID = 0x3c4852, MAR = 0x2b2a29, REJ = 0x3a3836, CON = 0xa39a8c;
  const H = 2.8, LOW = 5 * H, TOP = 7 * H;
  const wo = { vidrio: VID, marco: MAR, nx: 2, ny: 1 };
  const w1 = { vidrio: VID, marco: MAR, nx: 1, ny: 1 };

  // parapet ring with coping around a flat roof
  function pretil(x0, x1, z0, z1, y, h) {
    const t = 0.2;
    caja(x0, x1, y, y + h, z0, z0 + t, 'ladrillo', BR);
    caja(x0, x1, y, y + h, z1 - t, z1, 'ladrillo', BR);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'ladrillo', BR);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'ladrillo', BR);
    caja(x0, x1, y + h, y + h + 0.07, z0, z0 + t, 'concreto', CAP);
    caja(x0, x1, y + h, y + h + 0.07, z1 - t, z1, 'concreto', CAP);
    caja(x0, x0 + t, y + h, y + h + 0.07, z0 + t, z1 - t, 'concreto', CAP);
    caja(x1 - t, x1, y + h, y + h + 0.07, z0 + t, z1 - t, 'concreto', CAP);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.02, 'concreto', GR);
  }
  function volumen(x0, x1, z0, z1, y0, y1, h) {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', BR);
    pretil(x0, x1, z0, z1, y1, h);
  }

  // ---------- FRONT WING: five bays stepping back along the oblique street line ----------
  const fx = [0.1, 8.4, 16.8, 25.2, 33.6, 41.8];
  const R = 1.2; // balcony recess
  for (let i = 0; i < 5; i++) {
    const x0 = fx[i], x1 = fx[i + 1];
    const zf = 2.4 * x1 / 42 + 0.12;
    const zb = i === 4 ? 10.9 : 9.2;
    const a = x0 + 1.5, b = x0 + 5.4;
    const zc = zf + R;

    // core and facade skin
    caja(x0, x1, 0, LOW, zc, zb, 'ladrillo', BR);
    caja(x0, a, 0, LOW, zf, zc, 'ladrillo', BR);
    caja(b, x1, 0, LOW, zf, zc, 'ladrillo', BR);
    caja(a, b, 0, 0.15, zf, zc, 'concreto', CON);
    for (let f = 0; f < 5; f++) {
      const y = f * H;
      caja(a, b, y + 2.2, f === 4 ? LOW : y + H + 0.12, zf, zc, 'ladrillo', BR2);
      if (f === 0 && i === 2) {
        // main entrance
        ventana('frente', a + 0.1, b - 0.1, 0.15, 2.18, zc, { vidrio: 0x46545c, marco: MAR, nx: 4, ny: 1, grosor: 0.09 });
        caja(a, b, 2.2, 2.45, zf - 0.08, zf, 'metal', MAR);
      } else if (f === 0 && i === 4) {
        // garage door
        pano('frente', a, b, 0.15, 2.2, zc - 0.02, 'metal', 0x57544f);
        for (let k = 1; k < 6; k++) caja(a, b, 0.15 + k * 0.34, 0.19 + k * 0.34, zc - 0.06, zc, 'metal', 0x3f3d3a);
      } else {
        ventana('frente', a + 0.05, b - 0.05, y + 0.14, y + 2.18, zc, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
        baranda('frente', a, b, y + 0.12, zf + 0.08, { alto: 0.95, color: REJ, cada: 0.3 });
      }
      ventana('frente', b + 0.75, b + 2.15, y + 0.85, y + 2.2, zf, wo);
    }

    // terrace above the fifth storey
    const zu = zf + 2.3;
    const u0 = i === 0 ? 2.3 : x0;
    techo(x0, x1, zf, zu, LOW + 0.02, 'concreto', GR);
    caja(x0, x1, LOW, LOW + 0.8, zf, zf + 0.2, 'ladrillo', BR);
    caja(x0, x1, LOW + 0.8, LOW + 0.87, zf, zf + 0.2, 'concreto', CAP);
    if (i === 0) {
      techo(x0, u0, zu, zb, LOW + 0.02, 'concreto', GR);
      caja(x0, x0 + 0.2, LOW, LOW + 0.8, zf + 0.2, zb, 'ladrillo', BR);
      caja(x0, x0 + 0.2, LOW + 0.8, LOW + 0.87, zf + 0.2, zb, 'concreto', CAP);
      caja(x0 + 0.2, u0, LOW, LOW + 0.8, zb - 0.2, zb, 'ladrillo', BR);
    }
    if (i === 4) {
      caja(x1 - 0.2, x1, LOW, LOW + 0.8, zf + 0.2, zu, 'ladrillo', BR);
    }

    // set-back sixth and seventh storeys
    volumen(u0, x1, zu, zb, LOW, TOP, 0.7);
    baranda('frente', u0 + 0.1, x1 - 0.1, TOP + 0.77, zu + 0.1, { alto: 0.6, color: 0x8d9498, vidrio: 0xa9bcc2 });
    ventana('frente', x0 + 2.8, x0 + 5.0, LOW + 0.15, LOW + 2.25, zu, wo);
    ventana('frente', x0 + 5.9, x0 + 7.5, LOW + 0.6, LOW + 2.25, zu, wo);
    ventana('frente', x0 + 2.8, x0 + 5.0, LOW + H + 0.7, LOW + H + 2.2, zu, wo);
    ventana('frente', x0 + 5.9, x0 + 7.5, LOW + H + 0.7, LOW + H + 2.2, zu, wo);
  }

  // white terrace awning on the front-left corner
  {
    const zu = 2.4 * 8.4 / 42 + 0.12 + 2.3;
    inclinado(2.4, 6.0, LOW + 2.3, zu - 1.7, LOW + 2.6, zu, 'liso', 0xe9e6df);
    caja(2.4, 6.0, LOW + 2.2, LOW + 2.3, zu - 1.75, zu - 1.65, 'liso', 0xe9e6df);
    caja(2.4, 2.48, LOW, LOW + 2.25, zu - 1.74, zu - 1.66, 'metal', 0xd5d2ca);
    caja(5.92, 6.0, LOW, LOW + 2.25, zu - 1.74, zu - 1.66, 'metal', 0xd5d2ca);
  }

  // upper left face, small windows
  for (let f = 5; f < 7; f++) {
    ventana('izq', 4.3, 5.1, f * H + 0.8, f * H + 2.1, 2.3, w1);
    ventana('izq', 6.6, 7.4, f * H + 0.8, f * H + 2.1, 2.3, w1);
  }

  // ---------- CENTRAL BODY between the two side courts ----------
  volumen(6.8, 35.1, 9.0, 18.2, 0, TOP - 0.1, 0.6);
  for (let f = 0; f < 7; f++) {
    const y = f * H;
    ventana('izq', 10.2, 11.8, y + 0.8, y + 2.2, 6.8, wo);
    ventana('izq', 13.4, 15.0, y + 0.8, y + 2.2, 6.8, wo);
    ventana('der', 12.0, 13.5, y + 0.8, y + 2.2, 35.1, wo);
    ventana('der', 15.2, 16.7, y + 0.8, y + 2.2, 35.1, wo);
  }

  // ---------- REAR WING: bays stepping along the oblique back line ----------
  const bx = [0.1, 6.8, 16.0, 25.5, 35.1, 41.8];
  for (let i = 0; i < 5; i++) {
    const x0 = bx[i], x1 = bx[i + 1];
    const zb = 30.5 - 3.2 * x1 / 41.9 - 0.15;
    const z0 = i === 0 ? 16.2 : i === 4 ? 18.1 : 17.6;
    const side = i === 0 || i === 4;
    const n = side ? 5 : 7;
    volumen(x0, x1, z0, zb, 0, n * H, side ? 0.6 : 0.65);
    const w = x1 - x0;
    for (let f = 0; f < n; f++) {
      const y = f * H;
      ventana('fondo', x0 + w * 0.14, x0 + w * 0.42, y + 0.7, y + 2.2, zb, wo);
      ventana('fondo', x0 + w * 0.6, x0 + w * 0.84, y + 0.7, y + 2.2, zb, wo);
      if (i === 0) {
        ventana('frente', 1.2, 2.9, y + 0.75, y + 2.2, z0, wo);
        ventana('frente', 4.3, 5.7, y + 0.75, y + 2.2, z0, wo);
        ventana('izq', 18.4, 20.0, y + 0.75, y + 2.2, x0, wo);
        ventana('izq', 22.4, 24.0, y + 0.75, y + 2.2, x0, wo);
        ventana('izq', 26.2, 27.6, y + 0.75, y + 2.2, x0, wo);
      }
      if (i === 4) {
        ventana('der', 20.0, 21.6, y + 0.75, y + 2.2, x1, wo);
        ventana('der', 23.8, 25.4, y + 0.75, y + 2.2, x1, wo);
      }
    }
  }

  // stepped sixth storey over the rear-left wing
  volumen(2.5, 6.9, 18.0, 27.6, LOW, 6 * H, 0.6);
  for (let k = 0; k < 3; k++) {
    const z = 19.2 + k * 2.8;
    ventana('izq', z, z + 0.8, LOW + 0.75, LOW + 2.15, 2.5, w1);
  }
  ventana('frente', 3.6, 5.4, LOW + 0.7, LOW + 2.2, 18.0, wo);
  for (let k = 0; k < 3; k++) {
    const z = 19.2 + k * 2.8;
    ventana('izq', z, z + 1.0, 6 * H + 0.9, 6 * H + 2.2, 6.8, w1);
  }

  // ---------- ROOF: chimneys and lift / stair housing ----------
  function chimenea(x, z, y0, y1) {
    caja(x, x + 1.0, y0, y1, z, z + 1.2, 'ladrillo', BR2);
    caja(x - 0.08, x + 1.08, y1, y1 + 0.15, z - 0.08, z + 1.28, 'concreto', CON);
  }
  chimenea(2.7, 6.9, TOP, 22.0);
  chimenea(3.0, 21.5, 6 * H, 19.2);
  chimenea(28.5, 6.8, TOP, 21.8);
  chimenea(30.0, 22.0, TOP, 21.7);

  caja(17.5, 23.5, TOP - 0.1, 21.7, 11.2, 16.2, 'ladrillo', BR2);
  caja(17.4, 23.6, 21.7, 21.85, 11.1, 16.3, 'concreto', CAP);
  techo(17.4, 23.6, 11.1, 16.3, 21.87, 'concreto', GR);
  ventana('frente', 19.4, 21.6, 20.6, 21.4, 11.2, wo);
}
