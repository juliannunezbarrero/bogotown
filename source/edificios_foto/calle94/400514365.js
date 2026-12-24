export const medidas = { ancho: 16.1, fondo: 34.0, alto: 23.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694b, BR2 = 0x95583f, CON = 0xb3a797, LOSA = 0x7d5141;
  const OSC = 0x55626a, CLARO = 0xc3cccf, MARCO = 0x3a302b, MARCOB = 0x8a7c70, REJA = 0x2b2726;
  const H0 = 3.6, HP = 2.8, YT = H0 + 6 * HP, YP = YT + 0.9;
  const XI = 0.2, XD = 11.9, ZB = 22;

  // ---------- main volumes ----------
  // recessed ground floor and projecting upper body
  caja(0.6, XD, 0, H0, 0.5, ZB, 'ladrillo', BR2);
  caja(XI, XD, H0, YT, 0, ZB, 'ladrillo', BR);
  cuad([XI, H0 - 0.01, 0], [XD, H0 - 0.01, 0], [XD, H0 - 0.01, 0.55], [XI, H0 - 0.01, 0.55], 'concreto', 0x8c7a6c);
  cuad([XI, H0 - 0.01, 0.5], [0.65, H0 - 0.01, 0.5], [0.65, H0 - 0.01, ZB], [XI, H0 - 0.01, ZB], 'concreto', 0x8c7a6c);
  // rear wing, full lot width
  caja(0.8, 16.0, 0, YT, ZB, 33.8, 'ladrillo', BR);
  // garage podium on the right
  caja(XD, 16.0, 0, 4.6, 5, ZB, 'ladrillo', BR);
  techo(XD, 16.0, 5, ZB, 4.62, 'concreto', 0x9a8f84);

  // ---------- parapets and roof ----------
  const cop = (x0, x1, z0, z1) => {
    caja(x0, x1, YT, YP, z0, z1, 'ladrillo', BR);
    caja(x0, x1, YP, YP + 0.07, z0, z1, 'concreto', 0x9c7b69);
  };
  cop(XI, XD, 0, 0.25);
  cop(XI, XI + 0.25, 0.25, ZB);
  cop(XD - 0.25, XD, 0.25, ZB);
  cop(0.8, 1.05, ZB, 33.55);
  cop(0.8, 16.0, 33.55, 33.8);
  cop(15.75, 16.0, ZB, 33.55);
  cop(XD, 16.0, ZB, ZB + 0.25);
  techo(XI + 0.25, XD - 0.25, 0.25, ZB, YT + 0.03, 'concreto', 0x8f8a83);
  techo(1.05, 15.75, ZB + 0.25, 33.55, YT + 0.04, 'concreto', 0x8f8a83);
  // lift and stair housing, tank, antenna
  caja(4.2, 8.2, YT, YT + 2.2, 12, 17, 'ladrillo', BR2);
  caja(4.1, 8.3, YT + 2.2, YT + 2.35, 11.9, 17.1, 'concreto', CON);
  ventana('frente', 5.4, 7.0, YT + 1.0, YT + 1.8, 12, { vidrio: OSC, marco: MARCO });
  caja(9.2, 9.27, YT, 23.7, 3.0, 3.07, 'metal', 0x55585a);

  // ---------- main facade ----------
  const balcon = (a0, a1, y, sal) => {
    caja(a0, a1, y - 0.16, y, -sal, 0.02, 'concreto', LOSA);
    cuad([a0, y - 0.17, -sal], [a1, y - 0.17, -sal], [a1, y - 0.17, 0], [a0, y - 0.17, 0], 'concreto', LOSA);
    baranda('frente', a0, a1, y, -sal + 0.04, { alto: 0.85, color: REJA, cada: 0.14 });
    for (const x of [a0, a1 - 0.05]) {
      caja(x, x + 0.05, y + 0.8, y + 0.85, -sal + 0.04, 0, 'metal', REJA);
      caja(x, x + 0.03, y + 0.4, y + 0.43, -sal + 0.04, 0, 'metal', REJA);
      caja(x, x + 0.03, y, y + 0.8, -sal * 0.5, -sal * 0.5 + 0.03, 'metal', REJA);
    }
  };
  const dintel = (a0, a1, y) => caja(a0 - 0.1, a1 + 0.1, y, y + 0.2, -0.04, 0.02, 'ladrillo', BR2);

  for (let i = 0; i < 6; i++) {
    const y = H0 + i * HP;
    // right column: large pale panes
    ventana('frente', 8.0, 10.9, y + 0.65, y + 2.3, 0, { vidrio: CLARO, marco: MARCOB, nx: i === 4 ? 2 : 1 });
    dintel(8.0, 10.9, y + 2.3);
    caja(7.9, 11.0, y + 0.55, y + 0.65, -0.1, 0.02, 'ladrillo', BR2);
    if (i === 1) {
      // storey with narrow French window and small square window
      ventana('frente', 3.4, 5.0, y + 0.1, y + 2.3, 0, { vidrio: OSC, marco: MARCO, nx: 2 });
      dintel(3.4, 5.0, y + 2.3);
      balcon(3.2, 5.2, y + 0.1, 0.35);
      ventana('frente', 6.0, 6.85, y + 1.0, y + 2.3, 0, { vidrio: 0x3f474c, marco: MARCO });
      dintel(6.0, 6.85, y + 2.3);
    } else {
      ventana('frente', 3.3, 6.85, y + 0.1, y + 2.3, 0, { vidrio: i > 3 ? 0x98a6ab : OSC, marco: MARCO, nx: 3 });
      dintel(3.3, 6.85, y + 2.3);
      balcon(3.1, 7.05, y + 0.1, i < 4 ? 0.65 : 0.25);
    }
  }
  // planted edge on the fourth-storey balcony
  caja(3.2, 6.95, H0 + 2 * HP + 0.1, H0 + 2 * HP + 0.32, -0.55, -0.35, 'liso', 0x56683a);

  // ground floor: slit windows
  ventana('frente', 1.6, 2.2, 1.7, 2.5, 0.5, { vidrio: 0x30383c, marco: MARCO });
  for (const x of [3.9, 5.8, 8.1, 10.1]) {
    ventana('frente', x, x + 0.6, 0.9, 2.5, 0.5, { vidrio: 0x30383c, marco: MARCO });
  }
  caja(0.58, XD, 0, 0.3, 0.42, 0.52, 'concreto', 0x85786c);

  // ---------- garage ----------
  caja(XD, 12.15, 0, 4.6, 4.7, 5.02, 'ladrillo', BR);
  caja(15.75, 16.0, 0, 4.6, 4.7, 5.02, 'ladrillo', BR);
  caja(12.15, 15.75, 2.9, 4.6, 4.7, 5.02, 'ladrillo', BR);
  cuad([12.15, 2.89, 4.7], [15.75, 2.89, 4.7], [15.75, 2.89, 5], [12.15, 2.89, 5], 'concreto', LOSA);
  pano('frente', 12.15, 15.75, 0, 2.9, 4.96, 'metal', 0x82795a);
  for (let k = 0; k < 18; k++) {
    const x = 12.2 + k * 0.2;
    caja(x, x + 0.1, 0.08, 2.8, 4.89, 4.97, 'metal', 0x9b916d);
  }
  caja(12.15, 15.75, 1.4, 1.5, 4.87, 4.97, 'metal', 0x706849);
  caja(13.9, 13.98, 0, 2.9, 4.86, 4.97, 'metal', 0x5c553d);
  caja(13.3, 14.7, 2.0, 2.4, 4.83, 4.97, 'liso', 0xe6e5df);
  caja(XD, 16.0, 4.6, 4.7, 4.66, 4.95, 'concreto', CON);
  baranda('frente', XD, 16.0, 4.7, 4.8, { alto: 1.0, color: REJA, cada: 0.15 });
  baranda('der', 4.8, ZB, 4.6, 15.94, { alto: 1.1, color: REJA, cada: 0.25 });

  // ---------- right side of the tower ----------
  for (let i = 0; i < 6; i++) {
    const y = H0 + i * HP;
    const b = i === 0 ? 1.2 : 0.75;
    ventana('der', 2.4, 3.3, y + Math.max(b, 0.9), y + 2.3, XD, { vidrio: OSC, marco: MARCO });
    ventana('der', 6.0, 8.0, y + b, y + 2.3, XD, { vidrio: 0x8d9ba2, marco: MARCOB, nx: 2 });
    ventana('der', 10.6, 11.5, y + b, y + 2.3, XD, { vidrio: OSC, marco: MARCO });
    ventana('der', 18.6, 20.4, y + b, y + 2.3, XD, { vidrio: 0x8d9ba2, marco: MARCOB, nx: 2 });
    if (i === 0) {
      ventana('der', 14.0, 16.0, y + 1.05, y + 2.3, XD, { vidrio: OSC, marco: MARCO, nx: 2 });
    } else {
      ventana('der', 14.0, 16.0, y + 0.1, y + 2.3, XD, { vidrio: OSC, marco: MARCO, nx: 2 });
      caja(XD - 0.02, XD + 0.35, y - 0.06, y + 0.1, 13.8, 16.2, 'concreto', LOSA);
      baranda('der', 13.8, 16.2, y + 0.1, XD + 0.3, { alto: 0.85, color: REJA, cada: 0.16 });
    }
  }

  // ---------- rear wing: front return seen above the garage ----------
  for (let i = 1; i < 6; i++) {
    const y = H0 + i * HP;
    ventana('frente', 12.3, 15.7, y + 0.8, y + 2.2, ZB, { vidrio: i === 5 ? 0x343c40 : 0x87949a, marco: MARCOB, nx: 4 });
    caja(XD, 16.0, y - 0.1, y + 0.12, ZB - 0.08, ZB + 0.02, 'concreto', CON);
    if (i === 4) baranda('frente', 12.1, 15.9, y + 0.12, ZB - 0.05, { alto: 0.9, color: REJA, cada: 0.2 });
  }
  caja(XD, 16.0, YT - 0.45, YT + 0.1, ZB - 0.06, ZB + 0.02, 'concreto', CON);
  for (let i = 0; i < 7; i++) {
    const y = i === 0 ? 0.6 : H0 + (i - 1) * HP;
    ventana('der', 24.0, 25.8, y + 0.8, y + 2.3, 16.0, { vidrio: OSC, marco: MARCO, nx: 2 });
    ventana('der', 29.5, 31.3, y + 0.8, y + 2.3, 16.0, { vidrio: OSC, marco: MARCO, nx: 2 });
  }

  // ---------- left side ----------
  for (let i = 0; i < 6; i++) {
    const y = H0 + i * HP;
    for (const z of [4.0, 13.0]) {
      ventana('izq', z, z + 2.8, y + 0.12, y + 2.3, XI, { vidrio: OSC, marco: MARCO, nx: 2 });
      caja(0.04, XI + 0.02, y - 0.04, y + 0.12, z - 0.2, z + 3.0, 'concreto', LOSA);
      baranda('izq', z - 0.2, z + 3.0, y + 0.12, 0.09, { alto: 0.85, color: REJA, cada: 0.18 });
    }
    ventana('izq', 9.4, 10.5, y + 0.9, y + 2.3, XI, { vidrio: OSC, marco: MARCO });
    ventana('izq', 18.6, 20.4, y + 0.75, y + 2.3, XI, { vidrio: 0x8d9ba2, marco: MARCOB, nx: 2 });
    ventana('izq', 24.0, 26.2, y + 0.75, y + 2.3, 0.8, { vidrio: 0x8d9ba2, marco: MARCOB, nx: 2 });
    ventana('izq', 29.5, 31.0, y + 0.75, y + 2.3, 0.8, { vidrio: OSC, marco: MARCO });
  }
  // left ground floor: slits and glazed entrance
  for (const z of [2.0, 5.0, 14.0, 17.0, 20.0]) {
    ventana('izq', z, z + 0.6, 0.9, 2.5, 0.6, { vidrio: 0x30383c, marco: MARCO });
  }
  ventana('izq', 9.0, 11.4, 0.05, 2.6, 0.6, { vidrio: 0x46535a, marco: MARCO, nx: 3 });
  caja(0.2, 0.62, 2.7, 2.85, 8.7, 11.7, 'concreto', CON);

  // ---------- back ----------
  rejilla(1.4, 15.4, H0, YT, 4, 6, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.7, a1 - 0.7, y0 + 0.8, y0 + 2.3, 33.8, { vidrio: OSC, marco: MARCO, nx: 2 });
  });
  ventana('fondo', 3.0, 4.2, 1.2, 2.5, 33.8, { vidrio: OSC, marco: MARCO });
  ventana('fondo', 11.0, 12.2, 1.2, 2.5, 33.8, { vidrio: OSC, marco: MARCO });
}
