export const medidas = { ancho: 11, fondo: 69.7, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa87358, BR2 = 0x9d6a50, BRD = 0x805a49, CON = 0x9a948a;
  const MAR = 0x24211f, OSC = 0x39434a, CLA = 0xb9c1c3, MED = 0x66727a;
  const G = 2.9, H = 2.65, T = 11, P = 11.5, FIN = 69.6;
  const XI = 0.9, XD = 10.1, BD = 10.8, BI = 0.15;
  const tono = (n) => [OSC, CLA, MED, OSC, CLA, OSC, MED][n % 7];
  const soffit = (x0, x1, z0, z1) =>
    cuad([x0, G, z0], [x1, G, z0], [x1, G, z1], [x0, G, z1], 'concreto', CON);

  // ---------- Ground floor: recessed lobby, then full width ----------
  caja(1.5, 8.6, 0, G, 5.5, 10.7, 'ladrillo', BR2);
  caja(XI, XD, 0, G, 10.7, FIN, 'ladrillo', BR);
  // brick columns under the overhang
  caja(0.5, 1.3, 0, G, 0.1, 0.9, 'ladrillo', BR);
  caja(4.2, 5.0, 0, G, 0.1, 0.9, 'ladrillo', BR);
  caja(9.2, 10.1, 0, G, 2.2, 3.2, 'ladrillo', BR);
  caja(4.2, 5.0, 0, G, 3.4, 4.2, 'ladrillo', BR2);

  // ---------- Upper storeys ----------
  caja(0.4, 5, G, T, 0.05, 2.2, 'ladrillo', BR);
  caja(0.4, XI, G, T, 2.2, 3.2, 'ladrillo', BR);
  caja(XI, XD, G, T, 2.2, FIN, 'ladrillo', BR);
  soffit(0.4, 5, 0.05, 2.2);
  soffit(0.4, XD, 2.2, 10.7);

  // parapets
  caja(0.4, 5, T, P, 0.05, 0.25, 'ladrillo', BRD);
  caja(4.8, 5, T, P, 0.25, 2.4, 'ladrillo', BRD);
  caja(5, XD, T, P, 2.2, 2.4, 'ladrillo', BRD);
  caja(0.4, 0.6, T, P, 0.25, 3.2, 'ladrillo', BRD);
  caja(0.6, 1.1, T, P, 3.0, 3.2, 'ladrillo', BRD);
  caja(XI, 1.1, T, P, 3.2, 7.5, 'ladrillo', BRD);
  caja(XD - 0.2, XD, T, P, 2.4, FIN, 'ladrillo', BR2);
  caja(XI, XD - 0.2, T, P, FIN - 0.2, FIN, 'ladrillo', BR2);
  caja(XI, 1.1, T, P, 64, FIN - 0.2, 'ladrillo', BR2);
  // weathered darker brick near the top of the front end
  pano('frente', 0.4, 5, 9.3, P, 0.035, 'ladrillo', BRD);
  pano('frente', 5, XD, 9.9, P, 2.185, 'ladrillo', BRD);

  // ---------- Right (long) facade: 4 projecting bays ----------
  const bw = 6.2, gap = 12, z0 = 4.45;
  let n = 0;
  for (let b = 0; b < 4; b++) {
    const s = z0 + b * (bw + gap);
    caja(XD, BD, G, P + 0.1, s, s + bw, 'ladrillo', BR);
    soffit(XD, BD, s, s + bw);
    for (let f = 0; f < 3; f++) {
      const y = G + f * H;
      for (let k = 0; k < 2; k++) {
        const a = s + 0.4 + k * 2.9;
        ventana('der', a, a + 2.45, y + 0.4, y + 2.25, BD, { vidrio: tono(n++ * 3 + f), marco: MAR, nx: 2 });
        baranda('der', a + 0.05, a + 2.4, y + 0.42, BD + 0.07, { alto: 0.48, color: MAR, cada: 0.45 });
      }
    }
    if (b > 0) {
      for (let k = 0; k < 2; k++) {
        const a = s + 0.4 + k * 2.9;
        ventana('der', a, a + 2.45, 0.6, 2.4, XD, { vidrio: k ? MED : CLA, marco: MAR, nx: 3 });
      }
    }
    // flat stretch with four windows per floor
    if (b < 3) {
      const g = s + bw;
      const cs = [1.6, 4.5, 7.5, 10.4];
      for (let i = 0; i < 4; i++) {
        for (let f = 0; f < 3; f++) {
          const y = G + f * H;
          ventana('der', g + cs[i] - 0.6, g + cs[i] + 0.6, y + 0.9, y + 2.25, XD,
            { vidrio: tono(i * 2 + f * 3 + b), marco: MAR, nx: 2 });
        }
      }
      ventana('der', g + 1.2, g + 1.8, 1.4, 2.0, XD, { vidrio: OSC, marco: MAR });
      ventana('der', g + 3.0, g + 5.8, 0.6, 2.3, XD, { vidrio: CLA, marco: MAR, nx: 4 });
      ventana('der', g + 6.9, g + 8.1, 0.9, 2.3, XD, { vidrio: MED, marco: MAR, nx: 2 });
      ventana('der', g + 9.8, g + 11.0, 0.9, 2.3, XD, { vidrio: CLA, marco: MAR, nx: 2 });
    }
  }
  // single windows at both ends
  for (let f = 0; f < 3; f++) {
    const y = G + f * H;
    ventana('der', 3.1, 4.15, y + 0.9, y + 2.25, XD, { vidrio: f === 2 ? CLA : OSC, marco: MAR, nx: 2 });
    ventana('der', 66.7, 67.9, y + 0.9, y + 2.25, XD, { vidrio: tono(f + 2), marco: MAR, nx: 2 });
  }
  ventana('der', 66.7, 67.9, 0.9, 2.3, XD, { vidrio: OSC, marco: MAR, nx: 2 });

  // ---------- Entrance under the first bay ----------
  ventana('der', 8.3, 10.3, 0.35, 2.6, 8.6, { vidrio: 0x232a2e, marco: MAR, nx: 4 });
  ventana('der', 6.0, 7.4, 0.9, 2.4, 8.6, { vidrio: OSC, marco: MAR, nx: 2 });
  caja(8.6, 9.7, 0, 0.32, 8.0, 10.7, 'ladrillo', 0x96523f);
  caja(9.7, 10.1, 0, 0.16, 8.0, 10.7, 'ladrillo', 0x96523f);
  caja(8.6, 10.5, 0, 1.0, 7.1, 8.0, 'ladrillo', BR2);
  techo(8.75, 10.35, 7.2, 7.9, 1.02, 'liso', 0x6f7d35);

  // ---------- Front end (main street) ----------
  // windows on the return of the step
  for (let f = 0; f < 3; f++) {
    const y = G + f * H;
    ventana('der', 0.5, 2.05, y + 0.85, y + 2.25, 5, { vidrio: f === 1 ? CLA : OSC, marco: MAR, nx: 2 });
  }
  // recessed lobby front
  ventana('frente', 5.4, 8.2, 0.6, 2.4, 5.5, { vidrio: OSC, marco: MAR, nx: 3 });
  ventana('frente', 1.9, 3.9, 0.6, 2.4, 5.5, { vidrio: MED, marco: MAR, nx: 2 });
  // street name plates at the corner
  aviso('frente', 9.05, 9.85, 3.25, 3.55, 2.17, 'Av Carrera 9', { fondo: 0x1f5a4a, tinta: 0xf0f0ea });
  aviso('der', 2.4, 3.0, 3.25, 3.55, XD + 0.03, 'Calle', { fondo: 0x1f5a4a, tinta: 0xf0f0ea });

  // terrace railing following the stepped outline
  const r = { alto: 0.95, color: 0x1f2022, cada: 0.3 };
  baranda('frente', 0.5, 4.9, P, 0.15, r);
  baranda('der', 0.15, 2.3, P, 4.9, r);
  baranda('frente', 4.9, 10.0, P, 2.3, r);
  baranda('der', 2.3, 4.55, P, 10.0, r);
  baranda('frente', 10.0, 10.7, P + 0.1, 4.55, r);
  baranda('der', 4.55, 7.5, P + 0.1, 10.7, r);
  baranda('izq', 0.15, 3.1, P, 0.5, r);
  baranda('izq', 3.1, 6.5, P, 1.0, r);

  // ---------- Set-back top storey ----------
  const A0 = 7.5, A1 = 64, AX = 7.2, AT = 13.6;
  caja(XI, AX, T, AT, A0, A1, 'ladrillo', BR2);
  techo(XI + 0.1, AX - 0.1, A0 + 0.1, A1 - 0.1, AT + 0.02, 'concreto', 0x7d7770);
  caja(AX - 0.12, AX + 0.08, AT - 0.1, AT + 0.15, A0, A1, 'ladrillo', BRD);
  // brick wall closing the front terrace
  caja(AX, BD, T, 12.7, A0, A0 + 0.25, 'ladrillo', BR2);
  ventana('frente', 2.2, 5.8, T + 0.1, T + 2.2, A0, { vidrio: OSC, marco: MAR, nx: 4 });
  // terrace dividers and windows facing the right side
  for (let b = 0; b < 3; b++) {
    const s = z0 + bw + b * (bw + gap);
    ventana('der', s + 1.2, s + 4.2, T + 0.3, T + 2.2, AX, { vidrio: MED, marco: 0xd5d5d0, nx: 3 });
    ventana('der', s + 7.6, s + 11, T + 0.3, T + 2.2, AX, { vidrio: OSC, marco: 0xd5d5d0, nx: 4 });
    caja(AX, XD - 0.2, T, 12.3, s + 6, s + 6.2, 'ladrillo', BR2);
    caja(4.2, 5.6, AT, 14.2, s + 5, s + 7, 'ladrillo', BRD);
  }
  ventana('fondo', 2.2, 5.8, T + 0.1, T + 2.2, A1, { vidrio: OSC, marco: MAR, nx: 3 });

  // ---------- Left side: tall bays reaching the top storey ----------
  const bays = [[6.5, 10], [20, 26], [38, 44], [56, 62]];
  for (let b = 0; b < 4; b++) {
    const s = bays[b][0], e = bays[b][1];
    caja(BI, XI, G, 14.15, s, e, 'ladrillo', BR);
    caja(XI, 3.2, T, 14.15, s, e, 'ladrillo', BR);
    soffit(BI, XI, s, e);
    const nv = b === 0 ? 1 : 2, w = (e - s) / nv;
    for (let f = 0; f < 4; f++) {
      const y = G + f * H + (f === 3 ? 0.15 : 0);
      for (let k = 0; k < nv; k++) {
        const c = s + (k + 0.5) * w;
        ventana('izq', c - 0.95, c + 0.95, y + 0.45, y + 2.25, BI,
          { vidrio: tono(b + f * 2 + k), marco: MAR, nx: 2 });
      }
    }
    if (b < 3) {
      const g = e, L = bays[b + 1][0] - e;
      const col = [[0.08, 0.3], [0.21, 0.3], [0.39, 0.65], [0.62, 0.65], [0.8, 0.3], [0.92, 0.3]];
      for (let i = 0; i < 6; i++) {
        const c = g + col[i][0] * L, h = col[i][1], small = h < 0.5;
        for (let f = 0; f < 4; f++) {
          const y = f === 0 ? 0 : G + (f - 1) * H;
          ventana('izq', c - h, c + h, y + (small ? 1.45 : 0.75), y + 2.25, XI,
            { vidrio: tono(i + f * 2 + b), marco: MAR });
        }
      }
      // glazed band of the top storey with its dark eave
      for (let k = 0; k < 3; k++) {
        const a = g + 0.4 + k * (L - 0.4) / 3;
        ventana('izq', a, a + (L - 0.4) / 3 - 0.4, T + 0.8, T + 2.25, XI,
          { vidrio: k === 1 ? CLA : MED, marco: MAR, nx: 3 });
      }
      caja(0.6, 1.3, AT - 0.12, AT + 0.1, g, g + L, 'metal', 0x2d2c2c);
    }
  }
  // front part of the left side
  for (let f = 0; f < 3; f++) {
    const y = G + f * H;
    ventana('izq', 3.6, 4.1, y + 1.4, y + 2.1, XI, { vidrio: OSC, marco: MAR });
    ventana('izq', 5.1, 6.0, y + 0.8, y + 2.25, XI, { vidrio: MED, marco: MAR, nx: 2 });
    ventana('izq', 65, 66.2, y + 0.9, y + 2.25, XI, { vidrio: OSC, marco: MAR });
  }
  // downpipe
  caja(XI - 0.1, XI, G, P, 4.55, 4.65, 'metal', 0x4a403a);

  // ---------- Back ----------
  for (let f = 0; f < 3; f++) {
    const y = G + f * H;
    ventana('fondo', 2.6, 3.8, y + 0.9, y + 2.25, FIN, { vidrio: OSC, marco: MAR, nx: 2 });
    ventana('fondo', 7.0, 8.2, y + 0.9, y + 2.25, FIN, { vidrio: MED, marco: MAR, nx: 2 });
  }
}
