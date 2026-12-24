export const medidas = { ancho: 21.9, fondo: 51.7, alto: 23.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb87350, BR2 = 0xa2603f, CON = 0x9b968a, GRIS = 0x8b8983, NEG = 0x23221f;
  const VID = 0x8fa3ad, VOSC = 0x2c3336, MAR = 0x3a382c, VERDE = 0x4c6032;
  const H = 2.8, ZB = 30, TOP = 20.4;

  // ---------- Main volumes ----------
  caja(4.6, 18, 0, 3, 3.2, ZB, 'ladrillo', BR2);
  caja(4.6, 18, 3, TOP, 2, ZB, 'ladrillo', BR);
  caja(5.0, 17.1, 3, 17.7, 0.6, 2, 'ladrillo', BR);
  caja(9.2, 15.1, 17.7, 20.5, 0.6, 2, 'ladrillo', BR);
  cuad([4.6, 2.98, 0.02], [18, 2.98, 0.02], [18, 2.98, 3.2], [4.6, 2.98, 3.2], 'concreto', CON);

  // wrought-iron railing with a wavy ornament
  const reja = (a0, a1, y) => {
    baranda('frente', a0, a1, y, 0.05, { alto: 0.62, color: NEG, cada: 0.3 });
    const n = Math.max(6, Math.round((a1 - a0) * 4));
    for (let i = 0; i < n; i++) {
      const xa = a0 + (a1 - a0) * i / n, xb = a0 + (a1 - a0) * (i + 1) / n;
      const ya = y + 0.32 + 0.2 * Math.sin(i * 1.25), yb = y + 0.32 + 0.2 * Math.sin((i + 1) * 1.25);
      cuad([xa, ya, 0.03], [xb, yb, 0.03], [xb, yb + 0.04, 0.03], [xa, ya + 0.04, 0.03], 'metal', NEG);
    }
  };

  // ---------- Main facade ----------
  for (let k = 0; k < 6; k++) {
    const s = 3.75 + H * k, t = 5.75 + H * k;
    const b = k === 0 ? 3 : s - 0.8;
    const alto = k === 5;
    // brick band below the windows
    caja(5.0, 17.4, b, s, 0, 2, 'ladrillo', BR);
    // piers
    caja(alto ? 9.2 : 9.0, 9.7, s, t, 0, 0.6, 'ladrillo', BR);
    caja(14.6, alto ? 15.1 : 15.2, s, t, 0, 0.6, 'ladrillo', BR);
    // central window with splayed side panes
    ventana('frente', 10.2, 14.1, s, t, 0.6, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
    cuad([9.71, s, 0.12], [10.2, s, 0.56], [10.2, t, 0.56], [9.71, t, 0.12], 'vidrio', VID);
    cuad([14.59, s, 0.12], [14.1, s, 0.56], [14.1, t, 0.56], [14.59, t, 0.12], 'vidrio', VID);
    reja(9.7, 14.6, s);
    caja(9.6, 14.7, t, t + 0.13, -0.05, 0.02, 'ladrillo', BR2);
    if (!alto) {
      // left window, almost flush
      caja(5.0, 5.25, s, t, 0, 0.6, 'ladrillo', BR);
      caja(5.25, 9.0, s, s + 0.45, 0, 0.6, 'ladrillo', BR);
      caja(5.25, 9.0, s + 0.45, t, 0.2, 0.6, 'ladrillo', BR2);
      ventana('frente', 5.27, 8.45, s + 0.47, t - 0.02, 0.2, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
      ventana('frente', 8.45, 8.98, s + 0.47, t - 0.02, 0.2, { vidrio: VID, marco: MAR });
      caja(5.15, 9.1, t, t + 0.13, -0.05, 0.02, 'ladrillo', BR2);
      // right corner window
      ventana('frente', 15.22, 17.1, s, t, 0.6, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
      ventana('der', 0.62, 1.95, s, t, 17.1, { vidrio: VID, marco: MAR });
      reja(15.2, 17.36, s);
      baranda('der', 0.05, 1.95, s, 17.35, { alto: 0.62, color: NEG, cada: 0.3 });
      caja(15.1, 17.45, t, t + 0.13, -0.05, 0.02, 'ladrillo', BR2);
    }
  }
  // top band of the sixth floor
  caja(9.2, 15.1, 19.75, 20.5, 0, 0.6, 'ladrillo', BR);

  // side terraces
  techo(5.0, 9.2, 0, 2, 17.76, 'concreto', CON);
  techo(15.1, 17.4, 0, 2, 17.76, 'concreto', CON);
  reja(5.05, 9.2, 17.75);
  baranda('izq', 0.05, 2, 17.75, 5.05, { alto: 0.75, color: NEG, cada: 0.3 });
  reja(15.1, 17.35, 17.75);
  baranda('der', 0.05, 2, 17.75, 17.35, { alto: 0.75, color: NEG, cada: 0.3 });
  ventana('frente', 5.6, 8.6, 17.8, 19.8, 2, { vidrio: VID, marco: MAR, nx: 3 });
  ventana('frente', 15.4, 17.0, 17.8, 19.8, 2, { vidrio: VID, marco: MAR, nx: 2 });

  // ---------- Gable ----------
  const gx0 = 9.2, gx1 = 15.1, gm = 12.15, ge = 20.6, gp = 22.1, gz = 10;
  caja(gx0, gx1, 20.35, 20.5, 2, gz, 'ladrillo', BR);
  for (const z of [0, gz]) {
    cuad([gx0, 20.45, z], [gm, 20.45, z], [gm, gp, z], [gx0, ge, z], 'ladrillo', BR);
    cuad([gm, 20.45, z], [gx1, 20.45, z], [gx1, ge, z], [gm, gp, z], 'ladrillo', BR);
  }
  cuad([gx0, 20.45, 0], [gx0, 20.45, gz], [gx0, ge, gz], [gx0, ge, 0], 'ladrillo', BR);
  cuad([gx1, 20.45, 0], [gx1, 20.45, gz], [gx1, ge, gz], [gx1, ge, 0], 'ladrillo', BR);
  cuad([gx0, ge, 0], [gm, gp, 0], [gm, gp, gz], [gx0, ge, gz], 'ladrillo', 0x8d5239);
  cuad([gm, gp, 0], [gx1, ge, 0], [gx1, ge, gz], [gm, gp, gz], 'ladrillo', 0x8d5239);
  // coping along the gable
  cuad([gx0, ge - 0.14, -0.04], [gm, gp - 0.14, -0.04], [gm, gp, -0.04], [gx0, ge, -0.04], 'ladrillo', BR2);
  cuad([gm, gp - 0.14, -0.04], [gx1, ge - 0.14, -0.04], [gx1, ge, -0.04], [gm, gp, -0.04], 'ladrillo', BR2);
  cuad([gx0, ge, -0.04], [gm, gp, -0.04], [gm, gp, 0], [gx0, ge, 0], 'ladrillo', BR2);
  cuad([gm, gp, -0.04], [gx1, ge, -0.04], [gx1, ge, 0], [gm, gp, 0], 'ladrillo', BR2);
  // arched window
  const ay = 20.2, ar = 1.1, aw = 2.05, na = 14;
  const hy = u => ar * Math.sqrt(Math.max(0, 1 - u * u));
  for (let i = 0; i < na; i++) {
    const u0 = -1 + 2 * i / na, u1 = -1 + 2 * (i + 1) / na;
    const xa = gm + aw * u0, xb = gm + aw * u1, ya = ay + hy(u0), yb = ay + hy(u1);
    cuad([xa, ay - 0.03, -0.02], [xb, ay - 0.03, -0.02], [xb, yb, -0.02], [xa, ya, -0.02], 'vidrio', VOSC);
    cuad([xa, ya, -0.04], [xb, yb, -0.04], [xb, yb + 0.1, -0.04], [xa, ya + 0.1, -0.04], 'metal', MAR);
  }
  caja(gm - aw, gm + aw, ay - 0.08, ay, -0.05, 0.02, 'metal', MAR);
  for (const u of [-0.6, -0.3, 0, 0.3, 0.6])
    caja(gm + aw * u - 0.03, gm + aw * u + 0.03, ay, ay + hy(u), -0.05, 0.01, 'metal', MAR);

  // ---------- Chimneys ----------
  const chimenea = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z1, 'ladrillo', BR);
    caja(x0 - 0.05, Math.min(18, x1 + 0.05), y1 - 0.25, y1 - 0.12, z0 - 0.05, z1 + 0.05, 'ladrillo', BR2);
    for (let i = 0; i < 4; i++) {
      const x = x0 + (x1 - x0) * (i + 0.5) / 4;
      caja(x - 0.06, x + 0.06, y1, y1 + 0.5, z0 + 0.15, z1 - 0.15, 'metal', 0x4a4038);
    }
  };
  chimenea(14.2, 15.1, 0.3, 1.2, 20.4, 22.5);
  chimenea(17.2, 18, 1.75, 2.7, 17.7, 21.9);

  // ---------- Ground floor ----------
  // concrete arch between two supports
  const arco = (a0, a1, z, d, y1, yc, ys) => {
    caja(a0, a1, yc, y1, z, z + d, 'concreto', CON);
    const n = 10, f = u => ys + (yc - ys) * Math.sqrt(Math.max(0, 1 - u * u));
    for (let i = 0; i < n; i++) {
      const u0 = -1 + 2 * i / n, u1 = -1 + 2 * (i + 1) / n;
      const xa = a0 + (a1 - a0) * i / n, xb = a0 + (a1 - a0) * (i + 1) / n;
      const ya = f(u0), yb = f(u1);
      cuad([xa, ya, z], [xb, yb, z], [xb, yc, z], [xa, yc, z], 'concreto', CON);
      cuad([xa, ya, z], [xb, yb, z], [xb, yb, z + d], [xa, ya, z + d], 'concreto', CON);
    }
  };
  caja(5.0, 17.5, 0, 0.45, -0.2, 3.2, 'concreto', 0x8f8778);
  const cols = [[5.0, 5.5], [9.1, 9.7], [14.6, 15.2], [17.0, 17.5]];
  for (const c of cols) caja(c[0], c[1], 0, 3, 0.3, 0.9, 'concreto', CON);
  for (let i = 0; i < 3; i++) {
    const a0 = cols[i][1], a1 = cols[i + 1][0];
    arco(a0, a1, 0.35, 0.45, 3, 2.85, 2.4);
    baranda('frente', a0, a1, 0.45, 0.85, { alto: 2.25, color: NEG, cada: 0.2 });
  }
  pano('frente', 4.7, 17.9, 0.45, 2.95, 3.17, 'liso', 0x3a2a22);
  ventana('frente', 5.8, 8.8, 0.45, 2.7, 3.15, { vidrio: VOSC, marco: NEG, nx: 4 });
  ventana('frente', 10.2, 14.2, 0.9, 2.6, 3.15, { vidrio: VOSC, marco: NEG, nx: 4 });

  // entrance steps, brick planters and name sign
  caja(5.9, 9.2, 0, 0.3, -0.6, -0.2, 'concreto', 0xa08a63);
  caja(5.9, 9.2, 0, 0.15, -1.0, -0.2, 'concreto', 0xa08a63);
  caja(5.5, 5.9, 0, 0.95, -1.4, 0.3, 'ladrillo', BR);
  caja(9.2, 9.6, 0, 0.95, -1.4, 0.3, 'ladrillo', BR);
  caja(9.6, 16.2, 0, 0.55, -1.4, -0.2, 'ladrillo', BR);
  caja(9.7, 16.1, 0.55, 0.75, -1.3, -0.8, 'liso', 0x60783a);
  caja(10.0, 15.8, 0.45, 1.45, -0.45, 0.15, 'liso', VERDE);
  caja(10.6, 14.6, 0.55, 1.3, -0.65, -0.45, 'concreto', 0xa9a598);
  aviso('frente', 10.7, 14.5, 0.75, 1.27, -0.67, 'Portal del Virrey', { fondo: 0xa9a598, tinta: 0x25231f });

  // ---------- Side garage wings with arched gates ----------
  caja(18, 21.4, 0, 3, 7.4, 46, 'ladrillo', BR2);
  caja(0.1, 4.6, 0, 3, 13.4, 46, 'ladrillo', BR2);
  caja(4.6, 18, 0, 3, ZB, 46, 'ladrillo', BR2);
  techo(18, 21.4, 7.4, 46, 3.02, 'concreto', CON);
  techo(0.1, 4.6, 13.4, 46, 3.02, 'concreto', CON);
  techo(4.6, 18, ZB, 46, 3.02, 'concreto', CON);
  const porton = (x0, x1, z) => {
    caja(x0, x0 + 0.4, 0, 3, z, z + 0.8, 'concreto', CON);
    caja(x1 - 0.4, x1, 0, 3, z, z + 0.8, 'concreto', CON);
    arco(x0 + 0.4, x1 - 0.4, z, 0.8, 3, 2.75, 2.2);
    caja(x0, x1, 3, 3.3, z, z + 0.8, 'concreto', CON);
    pano('frente', x0 + 0.4, x1 - 0.4, 0, 2.8, z + 0.77, 'liso', 0x2b211c);
    baranda('frente', x0 + 0.4, x1 - 0.4, 0, z + 0.4, { alto: 2.5, color: NEG, cada: 0.18 });
    baranda('frente', x0, x1, 3.3, z + 0.1, { alto: 0.95, color: NEG, cada: 0.2 });
  };
  porton(18, 21.4, 6.6);
  porton(0.1, 4.6, 12.6);
  baranda('der', 7.4, 45.9, 3, 21.35, { alto: 0.95, color: NEG, cada: 0.5 });
  baranda('izq', 13.4, 45.9, 3, 0.15, { alto: 0.95, color: NEG, cada: 0.5 });
  baranda('fondo', 0.15, 21.35, 3, 45.95, { alto: 0.95, color: NEG, cada: 0.5 });

  // ---------- Right side ----------
  caja(18, 18.75, 3, 21.2, 12.8, 15.8, 'concreto', GRIS);
  for (let k = 0; k < 6; k++) {
    const s = 4.1 + H * k, t = 5.65 + H * k;
    const o = { vidrio: VID, marco: MAR, nx: 2 };
    if (k === 0) {
      // oval window
      const n = 12, cy = 4.95, cz = 3.7;
      for (let i = 0; i < n; i += 2) {
        const P = (j, r) => {
          const a = 2 * Math.PI * j / n;
          return [18 + (r > 1 ? 0.02 : 0.04), cy + 0.62 * r * Math.sin(a), cz + 0.42 * r * Math.cos(a)];
        };
        cuad([18.04, cy, cz], P(i, 1), P(i + 1, 1), P(i + 2, 1), 'vidrio', VOSC);
        cuad([18.02, cy, cz], P(i, 1.2), P(i + 1, 1.2), P(i + 2, 1.2), 'ladrillo', BR2);
      }
      ventana('der', 5.0, 8.0, s, t, 18, o);
      ventana('der', 9.6, 11.4, s, t, 18, o);
    } else {
      ventana('der', 3.4, 6.4, s, t, 18, o);
      const s2 = k === 1 ? s + 0.8 : s;
      ventana('der', 7.6, 9.3, s2, t, 18, o);
      ventana('der', 10.4, 11.9, s2, t, 18, o);
    }
    ventana('der', 13.1, 15.5, s, t, 18.75, o);
    ventana('frente', 18.12, 18.65, s, t, 12.8, { vidrio: VID, marco: MAR });
    ventana('der', 17.4, 19.4, s, t, 18, o);
    ventana('der', 21.2, 23.2, s, t, 18, o);
    ventana('der', 25.2, 28.2, s, t, 18, o);
    // ---------- Left side ----------
    ventana('izq', 4.2, 5.2, s, t, 4.6, { vidrio: VID, marco: MAR });
    ventana('izq', 7.6, 9.2, s, t, 4.6, o);
    ventana('izq', 11.4, 12.4, s, t, 4.6, { vidrio: VID, marco: MAR });
    ventana('izq', 15.5, 17.7, s, t, 4.6, o);
    ventana('izq', 20.2, 22.2, s, t, 4.6, o);
    ventana('izq', 25.0, 28.0, s, t, 4.6, o);
    // ---------- Back ----------
    ventana('fondo', 5.4, 8.6, s, t, ZB, o);
    ventana('fondo', 9.6, 10.8, s, t, ZB, { vidrio: VID, marco: MAR });
    ventana('fondo', 11.8, 13.0, s, t, ZB, { vidrio: VID, marco: MAR });
    ventana('fondo', 14.0, 17.2, s, t, ZB, o);
  }

  // ---------- Roof ----------
  techo(4.8, 17.8, 2.2, ZB - 0.2, TOP + 0.02, 'concreto', 0x85807a);
  caja(4.6, 9.2, TOP, 20.75, 2, 2.2, 'ladrillo', BR2);
  caja(15.1, 18, TOP, 20.75, 2, 2.2, 'ladrillo', BR2);
  caja(4.6, 4.8, TOP, 20.75, 2.2, ZB, 'ladrillo', BR2);
  caja(17.8, 18, TOP, 20.75, 2.2, ZB, 'ladrillo', BR2);
  caja(4.8, 17.8, TOP, 20.75, ZB - 0.2, ZB, 'ladrillo', BR2);
  caja(8.6, 13.4, TOP, 22.6, 15, 20, 'ladrillo', BR);
  caja(8.5, 13.5, 22.6, 22.75, 14.9, 20.1, 'concreto', CON);
  ventana('frente', 10.2, 11.2, 20.5, 22.3, 15, { vidrio: VOSC, marco: MAR });
}
