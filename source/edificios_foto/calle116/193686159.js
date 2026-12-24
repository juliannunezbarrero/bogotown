export const medidas = { ancho: 21.5, fondo: 25.4, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc9c5bc, MURO = 0xdad8d2, JUNTA = 0x2b3036, NEGRO = 0x25262a, AZUL = 0x1f3694;
  const ALU = 0xc4c8ca, NARANJA = 0xd9653a, OSCURO = 0x1c2024;
  const PIZ = [0x41484f, 0x474e56, 0x3b4249, 0x4d545b, 0x434b53];
  const H = 13.2, S = 3.1;               // total height, soffit of the overhang
  const YV = [4.05, 7.1, 10.15], HV = 2; // window sills and window height
  const XD = 21.48, XR = 21.23, ZF = 0.27, ZB = 25.3, PG = 1.0, XG = 20.9;

  // ---------- Main volumes ----------
  caja(0.02, XR, S, 12.5, ZF, ZB, 'concreto', BLANCO);
  caja(0.02, XG, 0, S, PG, ZB, 'liso', MURO);
  caja(XG, 21.45, 0, S, 17.5, ZB, 'liso', MURO);
  cuad([0, S - 0.01, 0], [XD, S - 0.01, 0], [XD, S - 0.01, ZB], [0, S - 0.01, ZB], 'liso', 0xbdb9b0);

  // ---------- Slate frame ----------
  const franja = (x0, x1, y0, y1, z0, z1) => caja(x0, x1, y0, y1, z0, z1, 'liso', JUNTA);
  franja(0, XD, S, YV[0], 0, 0.3);
  franja(0, XD, 12.15, H, 0, 0.3);
  franja(0, 1.1, YV[0], 12.15, 0, 0.3);
  franja(19.8, XD, YV[0], 12.15, 0, 0.3);
  franja(0, 0.3, S, H, 0.3, 1.3);
  franja(21.18, XD, S, YV[0], 0.3, ZB);
  franja(21.18, XD, 12.15, H, 0.3, ZB);
  franja(21.18, XD, YV[0], 12.15, 0.3, 1.3);
  franja(21.18, XD, YV[0], 12.15, 24.2, ZB);

  // individual slate slabs, staggered courses
  const losas = (cara, a0, a1, y0, y1, p) => {
    const filas = Math.max(1, Math.round((y1 - y0) / 0.36)), h = (y1 - y0) / filas, w = 0.95, g = 0.012;
    for (let j = 0; j < filas; j++) {
      let k = 0;
      for (let a = a0 - (j % 2) * w / 2; a < a1 - 0.03; a += w, k++) {
        const b0 = Math.max(a, a0) + g, b1 = Math.min(a + w, a1) - g;
        if (b1 - b0 < 0.05) continue;
        pano(cara, b0, b1, y0 + j * h + g, y0 + (j + 1) * h - g, p, 'liso', PIZ[(k * 7 + j * 3 + k * j) % 5]);
      }
    }
  };
  losas('frente', 0, XD, S, YV[0], -0.012);
  losas('frente', 0, XD, 12.15, H, -0.012);
  losas('frente', 0, 1.1, YV[0], 12.15, -0.012);
  losas('frente', 19.8, XD, YV[0], 12.15, -0.012);
  losas('der', 0, ZB, S, YV[0], XD + 0.012);
  losas('der', 0, ZB, 12.15, H, XD + 0.012);
  losas('der', 0, 1.3, YV[0], 12.15, XD + 0.012);
  losas('der', 24.2, ZB, YV[0], 12.15, XD + 0.012);

  // ---------- Roof ----------
  techo(0.2, 21.2, 0.3, 25.1, 12.52, 'concreto', 0x85857f);
  caja(0.02, 0.22, 12.5, H, 1.3, ZB, 'concreto', 0x9a9890);
  caja(0.22, 21.18, 12.5, H, 25.1, ZB, 'concreto', 0x9a9890);
  caja(3, 6, 12.5, 13.1, 15, 18.5, 'concreto', 0xa3a19a);
  caja(12, 13.4, 12.5, 13.05, 18, 19.4, 'metal', 0x9ba0a3);

  // ---------- Main facade: white bands ----------
  caja(1.1, 19.8, 6.05, 7.1, 0.12, 0.3, 'concreto', BLANCO);
  caja(1.1, 19.8, 9.1, 10.15, 0.12, 0.3, 'concreto', BLANCO);

  const MOS = [0xc9c67a, 0x7fb0b5, 0xa9c7bd, 0xd8d6a2, 0x5f94a8, 0xb5c08a];
  const mosaico = (a0, a1, y0, y1) => rejilla(a0, a1, y0, y1, 4, 8, (b0, b1, c0, c1, i, j) => {
    pano('frente', b0 + 0.012, b1 - 0.012, c0 + 0.012, c1 - 0.012, ZF - 0.03, 'liso', MOS[(i * 5 + j * 3 + i * j) % 6]);
  });

  // window rhythm: 3-2-3-2-3-3 panes with alternating black / blue panels
  const paneles = [3, 2, 3, 2, 3, 3], anchos = [2.46, 1.83, 2.46, 1.83, 2.46, 2.46];
  const mos = { '0_0': 2, '1_0': 2, '2_0': 2, '0_4': 2, '1_4': 0, '1_2': 0, '2_2': 0 };
  const VID = [0x9ba5aa, 0xb3b9ba, 0x8a959b, 0xa7afb1];
  for (let f = 0; f < 3; f++) {
    const y0 = YV[f], y1 = y0 + HV;
    let x = 1.1;
    for (let i = 0; i < 6; i++) {
      const x1 = x + anchos[i], n = paneles[i], w = anchos[i] / n;
      ventana('frente', x, x1, y0, y1, ZF, { vidrio: VID[(i + f * 3) % 4], marco: ALU, nx: n, ny: 1, grosor: 0.06, saliente: 0.07 });
      const m = mos[f + '_' + i];
      if (m !== undefined) mosaico(x + m * w + 0.06, x + (m + 1) * w - 0.06, y0 + 0.07, y1 - 0.07);
      if (f === 0 && i === 3) {
        pano('frente', x + 0.07, x + w - 0.04, y0 + 0.07, y1 - 0.07, ZF - 0.03, 'liso', 0xd5e0e1);
        pano('frente', x + 0.25, x + w - 0.22, y0 + 0.75, y0 + 1.4, ZF - 0.04, 'liso', 0xb98f7c);
        pano('frente', x + 0.07, x + w - 0.04, y0 + 0.07, y0 + 0.4, ZF - 0.04, 'liso', 0x55a9b0);
        pano('frente', x + w + 0.04, x1 - 0.07, y0 + 0.07, y1 - 0.07, ZF - 0.03, 'liso', 0x27407f);
        pano('frente', x + w + 0.25, x1 - 0.25, y0 + 0.35, y0 + 1.05, ZF - 0.04, 'liso', 0x4d86c4);
        aviso('frente', x + w + 0.12, x1 - 0.12, y1 - 0.45, y1 - 0.2, ZF - 0.04, 'ODONTOLOGIA', { fondo: 0x27407f, tinta: 0xffffff });
      }
      if (f === 1 && i === 5) {
        for (let k = 0; k < 5; k++) pano('frente', x + 0.08, x1 - 0.08, y0 + 0.65 + k * 0.17, y0 + 0.73 + k * 0.17, ZF - 0.03, 'liso', 0xd3d8da);
      }
      if (i < 5) caja(x1, x1 + 1.04, y0, y1, 0.17, 0.3, 'liso', (i + f) % 2 === 0 ? NEGRO : AZUL);
      x = x1 + 1.04;
    }
  }

  // ---------- Right side facade: same rhythm along the side street ----------
  caja(21.18, 21.38, 6.05, 7.1, 1.3, 24.2, 'concreto', BLANCO);
  caja(21.18, 21.38, 9.1, 10.15, 1.3, 24.2, 'concreto', BLANCO);
  const wl = (22.9 - 6 * 1.04) / 7;
  for (let f = 0; f < 3; f++) {
    for (let i = 0; i < 7; i++) {
      const z = 1.3 + i * (wl + 1.04);
      ventana('der', z, z + wl, YV[f], YV[f] + HV, XR, { vidrio: VID[(i * 3 + f) % 4], marco: ALU, nx: 3, ny: 1, grosor: 0.06, saliente: 0.07 });
      if (i < 6) caja(21.18, 21.34, YV[f], YV[f] + HV, z + wl, z + wl + 1.04, 'liso', (i + f) % 2 === 1 ? NEGRO : AZUL);
    }
  }

  // ---------- Ground floor, main street ----------
  const lamas = (a0, a1, y0, y1, n) => {
    pano('frente', a0, a1, y0, y1, PG - 0.01, 'liso', 0x3c4043);
    const h = (y1 - y0) / n;
    for (let k = 0; k < n; k++) caja(a0, a1, y0 + k * h, y0 + (k + 0.55) * h, PG - 0.05, PG, 'metal', 0xa9adac);
  };
  const local = (a0, a1, nx, vidrio, marco) => {
    ventana('frente', a0, a1, 0.1, 2.68, PG, { vidrio, marco, nx, ny: 1, grosor: 0.07 });
    lamas(a0, a1, 2.74, 3.04, 4);
  };
  const pilar = (a0, a1, color) => caja(a0, a1, 0, S, PG - 0.1, PG + 0.1, 'liso', color);
  const vertical = (texto, a0, a1, yTop, h, p, fondo, tinta) => {
    for (let k = 0; k < texto.length; k++) {
      if (texto[k] !== ' ') aviso('frente', a0, a1, yTop - (k + 1) * h, yTop - k * h, p, texto[k], { fondo, tinta });
    }
  };

  pilar(0.02, 0.5, 0x2a3f78);
  local(0.5, 1.9, 2, 0x2b4fa0, 0x3b4a78);
  pano('frente', 0.62, 1.16, 0.3, 2.4, PG - 0.03, 'liso', 0x2c5cb4);
  aviso('frente', 0.5, 1.9, 2.7, 3.06, PG - 0.07, 'BARUC', { fondo: 0xe6e2d8, tinta: 0x2b2b2b });
  pilar(1.9, 2.1, MURO);
  local(2.1, 3.2, 2, 0x5a6468, 0xd8a92e);
  pilar(3.2, 3.8, 0xe08a2c);
  vertical('PAPELERIA', 3.3, 3.7, 2.8, 0.28, PG - 0.115, 0xe08a2c, 0xffffff);
  local(3.8, 5.6, 3, 0x565f62, 0xd8a92e);
  pilar(5.6, 6.3, MURO);
  local(6.3, 7.5, 2, OSCURO, 0x55585a);
  pilar(7.5, 7.75, MURO);
  local(7.75, 9.3, 2, 0x3a4246, ALU);
  aviso('frente', 7.9, 9.15, 2.3, 2.6, PG - 0.07, 'CAFETERIA', { fondo: 0x2a2623, tinta: 0xe8d8a8 });
  pilar(9.3, 9.6, MURO);
  local(9.6, 11.3, 2, 0x2e3539, 0x8d9294);
  aviso('frente', 9.7, 10.15, 1.35, 1.95, PG - 0.07, 'MENU', { fondo: 0xe8c52e, tinta: 0x222222 });
  aviso('frente', 10.22, 10.67, 1.35, 1.95, PG - 0.07, 'HOY', { fondo: 0x3f8fc9, tinta: 0x222222 });
  aviso('frente', 10.74, 11.2, 1.35, 1.95, PG - 0.07, 'MENU', { fondo: 0xe8c52e, tinta: 0x222222 });

  // address pier
  pilar(11.3, 12.15, 0xe3e1db);
  vertical('AC116N70D-06', 11.62, 11.88, 2.9, 0.19, PG - 0.115, 0xe3e1db, 0x222222);

  // entrance to the upper floors
  pano('frente', 12.15, 13.4, 0, 2.68, PG - 0.012, 'liso', 0x15181a);
  caja(12.15, 12.22, 0, 2.7, PG - 0.07, PG, 'metal', ALU);
  caja(13.33, 13.4, 0, 2.7, PG - 0.07, PG, 'metal', ALU);
  caja(12.15, 13.4, 2.64, 2.72, PG - 0.07, PG, 'metal', ALU);
  ventana('frente', 12.3, 12.95, 0.03, 2.6, PG - 0.015, { vidrio: 0x22282b, marco: 0x33383b, grosor: 0.05, saliente: 0.05 });
  lamas(12.15, 13.4, 2.74, 3.04, 4);
  lamas(13.45, 13.85, 0.1, 3.04, 22);

  // lingerie shop
  local(13.9, 15.6, 1, 0x4a4f54, ALU);
  aviso('frente', 14.45, 15.1, 2.36, 2.58, PG - 0.07, 'WOX', { fondo: 0x23252b, tinta: 0x4f7cff });
  aviso('frente', 14.4, 15.25, 2.12, 2.34, PG - 0.07, 'SEX-SHOP', { fondo: 0x23252b, tinta: 0xff4a35 });
  caja(14.02, 14.05, 1.3, 2.3, PG - 0.05, PG, 'liso', 0xff3b2e);
  caja(15.45, 15.48, 1.3, 2.3, PG - 0.05, PG, 'liso', 0xff3b2e);
  pano('frente', 14.0, 15.5, 0.17, 0.4, PG - 0.03, 'liso', 0xb8362c);
  local(15.68, 16.65, 1, 0x3a2527, 0x9da1a2);
  pilar(16.65, 17.5, 0xe3e1db);

  // corner bakery
  local(17.5, 18.6, 2, 0x5b6361, ALU);
  local(18.6, 20.1, 1, 0x758082, ALU);
  aviso('frente', 18.65, 19.45, 2.7, 3.06, PG - 0.07, 'Zero', { fondo: 0xe5e9e1, tinta: 0x3c8a3f });
  pano('frente', 18.75, 20.0, 0.17, 0.55, PG - 0.03, 'liso', 0xb6bbba);
  lamas(20.14, 20.4, 0.1, 3.04, 22);
  caja(20.4, 20.93, 0, S, PG - 0.1, 1.35, 'liso', NARANJA);
  vertical('SU AZÚCAR', 20.47, 20.86, 2.98, 0.315, PG - 0.115, NARANJA, 0xffffff);

  // ---------- Ground floor, side street ----------
  for (let i = 0; i < 8; i++) {
    const z0 = 1.45 + i * 2, z1 = z0 + 1.88;
    ventana('der', z0, z1, 0.12, 2.65, XG, { vidrio: i < 5 ? 0x7b8688 : 0x353c40, marco: 0xd9dbda, nx: 2, ny: 1, grosor: 0.07 });
    pano('der', z0, z1, 2.72, 3.04, XG + 0.012, 'liso', 0x3c4043);
    for (let k = 0; k < 4; k++) caja(XG, XG + 0.045, 2.73 + k * 0.08, 2.77 + k * 0.08, z0, z1, 'metal', 0xa9adac);
  }
  aviso('der', 13.6, 16.4, 2.2, 2.62, XG + 0.08, 'BONO CAFE', { fondo: 0x26292c, tinta: 0xf0ede4 });
  // black gate in the flush white rear part
  caja(21.4, 21.46, 0, 2.7, 20.2, 23.4, 'metal', 0x17191b);
  for (let k = 0; k <= 16; k++) {
    const z = 20.2 + k * 0.197;
    caja(21.45, 21.49, 0, 2.7, z, z + 0.045, 'metal', 0x303438);
  }
  caja(21.45, 21.49, 1.3, 1.38, 20.2, 23.4, 'metal', 0x303438);

  // ---------- Back facade (inferred) ----------
  for (let f = 0; f < 3; f++) {
    rejilla(1, 20.5, YV[f] + 0.4, YV[f] + 1.9, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: 0x8a959b, marco: ALU, nx: 2, ny: 1 });
    }, { margenX: 0.6, margenY: 0.02 });
  }
  pano('fondo', 9.5, 10.6, 0, 2.3, ZB + 0.015, 'metal', 0x4a4e51);
  ventana('fondo', 3, 5, 1.2, 2.4, ZB, { vidrio: 0x7d888d, marco: ALU, nx: 2, ny: 1 });
  ventana('fondo', 15, 17, 1.2, 2.4, ZB, { vidrio: 0x7d888d, marco: ALU, nx: 2, ny: 1 });
}
