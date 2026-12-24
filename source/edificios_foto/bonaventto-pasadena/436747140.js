export const medidas = { ancho: 13.6, fondo: 26.0, alto: 18.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0633f, BR2 = 0x9c5535, OSC = 0x4b3530, CON = 0xb3a793, MAR = 0x2c2624;
  const VID = 0x35444f, MET = 0x4a4643, LOSA = 0x8d8478;
  const H = 2.8, N = 5, T = 14.2, P = 15.1;

  // ---------- main volumes (follow the lot outline) ----------
  caja(3.4, 13.4, 0, T, 0, 5.9, 'ladrillo', BR);
  caja(0.05, 3.4, 0, T, 1.6, 5.9, 'ladrillo', BR);
  caja(0.05, 11.4, 0, T, 5.9, 12.75, 'ladrillo', BR);
  caja(0.05, 13.4, 0, T, 12.75, 21.95, 'ladrillo', BR);
  caja(0.05, 3.95, 0, T, 21.95, 25.8, 'ladrillo', BR);
  caja(10.1, 13.4, 0, T, 21.95, 25.8, 'ladrillo', BR);

  // roof finish
  techo(0.05, 11.4, 1.6, 21.95, T + 0.02, 'concreto', 0x85807a);
  techo(11.4, 13.4, 12.75, 21.95, T + 0.02, 'concreto', 0x85807a);

  // ---------- dark parapet band ----------
  const band = (x0, x1, z0, z1) => {
    caja(x0, x1, T - 0.15, P, z0, z1, 'liso', OSC);
    caja(x0, x1, P, P + 0.07, z0, z1, 'concreto', 0x77695f);
  };
  band(0.05, 11.3, -0.06, 0.2);
  band(0.0, 0.22, 0.2, 25.8);
  band(11.22, 11.44, 5.9, 12.75);
  band(11.44, 13.4, 5.68, 5.9);
  band(11.44, 13.4, 12.75, 12.97);
  band(13.22, 13.44, 12.97, 25.8);
  band(0.22, 3.95, 25.6, 25.84);
  band(10.1, 13.22, 25.6, 25.84);
  band(3.95, 10.1, 21.75, 21.98);
  band(3.75, 3.97, 21.98, 25.6);
  band(10.08, 10.3, 21.98, 25.6);

  // ---------- recessed balconies, left end ----------
  caja(0.05, 0.4, 0, T, 0, 1.6, 'ladrillo', BR);
  caja(0.4, 3.4, T - 0.45, T, 0, 1.6, 'ladrillo', BR);
  for (let i = 1; i < N; i++) {
    const y = i * H + 0.1;
    caja(0.4, 3.4, y - 0.4, y, 0, 1.6, 'ladrillo', BR2);
    pano('frente', 0.4, 3.4, y - 0.08, y, -0.015, 'concreto', LOSA);
    baranda('frente', 0.4, 3.4, y, 0.08, { alto: 1.0, color: MAR, cada: 0.14 });
    ventana('frente', 0.8, 3.15, y + 0.05, y + 2.2, 1.6, { vidrio: VID, marco: MAR, nx: 3 });
  }
  // pedestrian entrance beneath the balconies
  caja(0.4, 3.4, 0, 0.15, 0.1, 1.6, 'concreto', LOSA);
  ventana('frente', 0.8, 2.9, 0.15, 2.35, 1.6, { vidrio: 0x2b3438, marco: MAR, nx: 2, grosor: 0.09 });

  // ---------- projecting brick shaft with louvred cap ----------
  caja(3.5, 5.5, 0, 16.9, -0.45, 1.3, 'ladrillo', 0xb96b46);
  for (let i = 0; i < 4; i++) {
    const y = 16.12 + i * 0.17;
    caja(3.75, 5.25, y, y + 0.07, -0.5, -0.45, 'metal', MAR);
    caja(5.5, 5.54, y, y + 0.07, -0.2, 1.05, 'metal', MAR);
  }
  caja(3.38, 5.62, 16.9, 17.03, -0.57, 1.42, 'metal', 0x5b4a42);
  inclinado(3.38, 5.62, 17.03, -0.57, 17.45, 0.42, 'metal', 0x5b4a42);
  inclinado(3.38, 5.62, 17.45, 0.42, 17.03, 1.42, 'metal', 0x5b4a42);
  cuad([3.38, 17.03, -0.57], [3.38, 17.03, 1.42], [3.38, 17.45, 0.42], [3.38, 17.45, 0.42], 'metal', MAR);
  cuad([5.62, 17.03, -0.57], [5.62, 17.03, 1.42], [5.62, 17.45, 0.42], [5.62, 17.45, 0.42], 'metal', MAR);

  // ---------- main facade windows ----------
  for (let i = 1; i < N; i++) {
    const y = i * H + 0.1;
    // tall slit beside the shaft
    ventana('frente', 5.85, 6.45, y + 0.35, y + 2.3, 0, { vidrio: VID, marco: MAR, ny: 2 });
    // small bathroom window
    ventana('frente', 6.95, 8.05, y + 1.5, y + 2.2, 0, { vidrio: VID, marco: MAR, nx: 2 });
    // large living-room window
    ventana('frente', 8.75, 11.2, y + 0.55, y + 2.3, 0, { vidrio: 0x4d626e, marco: MAR, nx: 2 });
    caja(8.65, 11.28, y + 0.42, y + 0.53, -0.1, 0, 'concreto', LOSA);
    // subtle floor joint
    pano('frente', 5.5, 11.3, y - 0.1, y - 0.03, -0.012, 'liso', BR2);
  }

  // ---------- concrete bay, right end ----------
  caja(11.3, 13.45, 0, 18.2, -0.3, 5.0, 'concreto', CON);
  caja(11.2, 13.5, 18.2, 18.42, -0.4, 5.1, 'concreto', 0x8f8576);
  for (let i = 1; i <= N; i++) {
    const y = i * H + 0.1;
    pano('frente', 11.3, 13.45, y - 0.06, y, -0.312, 'liso', 0x82786a);
    if (i < N) ventana('frente', 11.75, 13.0, y + 0.55, y + 2.3, -0.3, { vidrio: VID, marco: MAR });
  }
  ventana('izq', 1.7, 4.2, 15.9, 17.5, 11.3, { vidrio: VID, marco: MAR, nx: 2 });

  // ---------- ground floor: garage and lobby glazing ----------
  pano('frente', 5.5, 11.3, 0, 0.35, -0.02, 'concreto', 0x7d756b);
  ventana('frente', 5.8, 6.5, 0.6, 2.3, 0, { vidrio: VID, marco: MAR });
  caja(7.0, 11.1, 0, 2.35, -0.05, 0, 'metal', 0x4b423d);
  for (let i = 0; i < 20; i++) {
    const x = 7.1 + i * 0.2;
    caja(x, x + 0.05, 0.08, 2.27, -0.09, -0.05, 'metal', 0x6a5d54);
  }
  caja(6.8, 11.3, 2.42, 2.6, -0.6, 0, 'concreto', CON);
  ventana('frente', 11.8, 12.95, 0.7, 2.3, -0.3, { vidrio: VID, marco: MAR });

  // ---------- arched glass roof ----------
  const cx = 8.4, rx = 2.95, base = T, rise = 3.35, za = 1.4, zb = 9.4, S = 12;
  const pt = (k, f) => {
    const a = Math.PI * (1 - k / S);
    return [cx + rx * f * Math.cos(a), base + rise * f * Math.sin(a)];
  };
  for (let k = 0; k < S; k++) {
    const a = pt(k, 1), b = pt(k + 1, 1), c = pt(k, 0.93), d = pt(k + 1, 0.93);
    cuad([a[0], a[1], za], [b[0], b[1], za], [b[0], b[1], zb], [a[0], a[1], zb],
      k < 2 || k > 9 ? 'metal' : 'vidrio', k < 2 || k > 9 ? 0x77736d : 0x8a979c);
    for (const z of [za, zb]) {
      cuad([a[0], base, z], [b[0], base, z], [b[0], b[1], z], [a[0], a[1], z], 'vidrio', 0x596a72);
    }
    cuad([a[0], a[1], za - 0.04], [b[0], b[1], za - 0.04], [d[0], d[1], za - 0.04], [c[0], c[1], za - 0.04], 'metal', 0x4b3b34);
    cuad([a[0], a[1], zb + 0.04], [b[0], b[1], zb + 0.04], [d[0], d[1], zb + 0.04], [c[0], c[1], zb + 0.04], 'metal', 0x4b3b34);
    // transverse ribs over the vault
    const e = pt(k, 1.018), f = pt(k + 1, 1.018);
    for (let r = 0; r <= 4; r++) {
      const z = za - 0.04 + r * (zb - za - 0.04) / 4;
      cuad([e[0], e[1], z], [f[0], f[1], z], [f[0], f[1], z + 0.12], [e[0], e[1], z + 0.12], 'metal', 0x4b3b34);
    }
  }
  for (let k = 2; k <= 10; k += 2) {
    const a = pt(k, 0.98);
    caja(a[0] - 0.04, a[0] + 0.04, base, a[1], za - 0.08, za, 'metal', 0x4b3b34);
  }
  caja(cx - 2.6, cx + 2.6, 15.75, 15.85, za - 0.09, za, 'metal', 0x4b3b34);

  // rooftop service / stair volume behind the vault
  caja(4.2, 10.0, T, 16.8, 9.4, 14.6, 'ladrillo', BR2);
  caja(4.05, 10.15, 16.8, 17.0, 9.25, 14.75, 'concreto', LOSA);
  ventana('fondo', 5.2, 8.8, 15.0, 16.4, 14.6, { vidrio: VID, marco: MAR, nx: 3 });
  ventana('izq', 10.6, 13.4, 15.1, 16.4, 4.2, { vidrio: VID, marco: MAR, nx: 2 });
  caja(1.4, 2.8, T, 15.6, 17.5, 19.0, 'concreto', CON);

  // ---------- left side, visible over the open lot ----------
  for (let i = 0; i < N; i++) {
    const y = i * H + 0.1;
    if (i > 0) pano('izq', 0, 25.8, y - 0.1, y - 0.03, 0.035, 'liso', BR2);
    ventana('izq', 3.0, 4.8, y + 0.8, y + 2.3, 0.05, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('izq', 7.0, 7.6, y + 0.5, y + 2.3, 0.05, { vidrio: VID, marco: MAR });
    ventana('izq', 9.8, 11.8, y + 0.8, y + 2.3, 0.05, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('izq', 14.2, 14.8, y + 0.5, y + 2.3, 0.05, { vidrio: VID, marco: MAR });
    ventana('izq', 17.0, 19.0, y + 0.8, y + 2.3, 0.05, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('izq', 22.0, 23.8, y + 0.8, y + 2.3, 0.05, { vidrio: VID, marco: MAR, nx: 2 });
  }

  // ---------- right side: party wall with a glazed light well ----------
  for (let i = 0; i < N; i++) {
    const y = i * H + 0.1;
    ventana('der', 6.7, 8.5, y + 0.8, y + 2.2, 11.4, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('der', 9.8, 11.6, y + 0.8, y + 2.2, 11.4, { vidrio: VID, marco: MAR, nx: 2 });
  }

  // ---------- back ----------
  for (let i = 0; i < N; i++) {
    const y = i * H + 0.1;
    ventana('fondo', 0.9, 3.1, y + 0.7, y + 2.3, 25.8, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('fondo', 10.8, 12.8, y + 0.7, y + 2.3, 25.8, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('fondo', 4.6, 6.6, y + 0.6, y + 2.3, 21.95, { vidrio: VID, marco: MAR, nx: 2 });
    ventana('fondo', 7.5, 9.5, y + 0.6, y + 2.3, 21.95, { vidrio: VID, marco: MAR, nx: 2 });
  }
}
