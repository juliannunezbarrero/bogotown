export const medidas = { ancho: 18.3, fondo: 39.0, alto: 17.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5b46, LAD2 = 0x87503f, CREMA = 0xcfc5a2, CONC = 0x9b958b;
  const MARCO = 0xc9c8c2, OSC = 0x3a3634, TEJA = 0x8d8a85;
  const VID = [0x3c4850, 0x7f8a90, 0x4a565e, 0x97a0a3, 0x35414a];
  const X0 = 0.8, X1 = 18.2, ZF = 38.85, XM = 9.5, W = X1 - X0;
  const XP = 15.8, ZP0 = 16, ZP1 = 22;
  const N = 6, H = 2.65, YT = 16.2, YR = 17.0;
  const vid = (i, f) => VID[(i * 3 + f * 2 + ((i * f) % 3)) % 5];
  const yTecho = x => YT + 0.02 + (YR - YT) * (1 - Math.abs(x - XM) / (X1 - XM));

  // ---- Main volumes, with a light well on the right side ----
  caja(X0, XP, 0, YT, 0, ZF, 'ladrillo', LAD);
  caja(XP, X1, 0, YT, 0, ZP0, 'ladrillo', LAD);
  caja(XP, X1, 0, YT, ZP1, ZF, 'ladrillo', LAD);

  // ---- Low-pitched gable roof ----
  const yP = yTecho(XP), yE = yTecho(X1), yC = yTecho(XM), yI = yTecho(X0);
  cuad([X0, yI, 0], [XM, yC, 0], [XM, yC, ZF], [X0, yI, ZF], 'metal', TEJA);
  cuad([XM, yC, 0], [XP, yP, 0], [XP, yP, ZF], [XM, yC, ZF], 'metal', TEJA);
  for (const [a, b] of [[0, ZP0], [ZP1, ZF]]) {
    cuad([XP, yP, a], [X1, yE, a], [X1, yE, b], [XP, yP, b], 'metal', TEJA);
  }
  cuad([XP, YT, ZP0], [XP, YT, ZP1], [XP, yP, ZP1], [XP, yP, ZP0], 'ladrillo', LAD);
  for (const z of [ZP0, ZP1]) {
    cuad([XP, YT, z], [X1, YT, z], [X1, yE, z], [XP, yP, z], 'ladrillo', LAD);
  }
  // front and back gables with dark flashing
  for (const [z, d] of [[0, -0.05], [ZF, 0.05]]) {
    for (const [xa, ya] of [[X0, yI], [X1, yE]]) {
      cuad([xa, YT, z], [XM, YT, z], [XM, yC, z], [xa, ya, z], 'ladrillo', LAD);
      cuad([xa, ya - 0.14, z + d], [XM, yC - 0.14, z + d], [XM, yC + 0.04, z + d], [xa, ya + 0.04, z + d], 'metal', OSC);
      cuad([xa, ya + 0.04, z + d], [XM, yC + 0.04, z + d], [XM, yC + 0.04, z - d * 3], [xa, ya + 0.04, z - d * 3], 'metal', OSC);
      cuad([xa, ya - 0.14, z + d], [XM, yC - 0.14, z + d], [XM, yC - 0.14, z], [xa, ya - 0.14, z], 'metal', OSC);
    }
  }
  // side gutters
  caja(X0 - 0.08, X0, YT - 0.16, YT + 0.04, 0, ZF, 'metal', OSC);
  caja(X1, X1 + 0.08, YT - 0.16, YT + 0.04, 0, ZP0, 'metal', OSC);
  caja(X1, X1 + 0.08, YT - 0.16, YT + 0.04, ZP1, ZF, 'metal', OSC);

  // ---- Main facade and back ----
  // [start, end, type]: 0 = window in cream strip, 1 = small window, 2 = large window
  const media = [[0.08, 0.158, 0], [0.202, 0.28, 0], [0.322, 0.35, 1], [0.385, 0.467, 2]];
  const cols = media.concat(media.map(c => [1 - c[1], 1 - c[0], c[2]]).reverse());
  const fachada = (cara) => {
    const fr = cara === 'frente';
    const p = fr ? 0 : ZF;
    const pc = fr ? -0.05 : ZF + 0.05;
    caja(X0, X1, 0, 0.45, fr ? -0.05 : ZF, fr ? 0 : ZF + 0.05, 'concreto', CONC);
    cols.forEach((c, i) => {
      const a0 = X0 + c[0] * W, a1 = X0 + c[1] * W;
      if (c[2] === 0) {
        caja(a0, a1, 2.35, 5 * H + 1.0, fr ? -0.05 : ZF, fr ? 0 : ZF + 0.05, 'liso', CREMA);
      }
      for (let f = 0; f < N; f++) {
        const y0 = f * H + 1.0, y1 = f * H + 2.35;
        if (c[2] === 1) {
          ventana(cara, a0, a1, y0 + 0.45, y1 - 0.05, p, { vidrio: 0x46525a, marco: MARCO, grosor: 0.05 });
        } else {
          const enBanda = c[2] === 0 && f > 0 && f < 5;
          ventana(cara, a0, a1, y0, y1, enBanda ? pc : p, {
            vidrio: vid(i, f), marco: MARCO, grosor: 0.06, saliente: enBanda ? 0.04 : 0.08, nx: 2
          });
          if (c[2] === 2) {
            caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, fr ? -0.09 : ZF, fr ? 0 : ZF + 0.09, 'concreto', 0xa89a88);
          }
        }
      }
    });
  };
  fachada('frente');
  fachada('fondo');

  // ---- Left side: stacked cream bays along the street ----
  caja(X0 - 0.05, X0, 0, 0.45, 0, ZF, 'concreto', CONC);
  const nb = 5, paso = ZF / nb;
  for (let b = 0; b < nb; b++) {
    const z0 = b * paso + 1.7, z1 = z0 + 3.9;
    caja(0.14, X0, H - 0.15, 15.75, z0, z1, 'liso', CREMA);
    for (let f = 0; f < N; f++) {
      const y0 = f * H + 1.0, y1 = f * H + 2.35;
      if (f > 0) {
        ventana('izq', z0 + 0.25, z1 - 0.25, y0, y1, 0.14, { vidrio: vid(b, f), marco: MARCO, nx: 3 });
        caja(0.06, 0.14, f * H - 0.15, f * H + 0.08, z0, z1, 'concreto', 0xb5a98c);
        ventana('frente', 0.24, 0.72, y0, y1, z0, { vidrio: 0x4a565e, marco: MARCO, grosor: 0.05 });
      } else if (b !== 2) {
        ventana('izq', z0 + 0.6, z1 - 0.6, y0, y1, X0, { vidrio: vid(b, f), marco: MARCO, nx: 3 });
      }
      ventana('izq', z1 + 0.75, z1 + 1.95, y0, y1, X0, { vidrio: vid(b + 2, f), marco: MARCO, nx: 2 });
    }
  }
  // street entrance on the side
  const ze = 2 * paso + 1.7;
  caja(X0 - 0.12, X0, 0, 2.45, ze + 0.6, ze + 3.3, 'concreto', CONC);
  ventana('izq', ze + 0.8, ze + 3.1, 0.08, 2.3, X0 - 0.12, { vidrio: 0x2f3a40, marco: 0x4b4b4b, nx: 3 });

  // ---- Right side and light well ----
  caja(X1, X1 + 0.04, 0, 0.45, 0, ZP0, 'concreto', CONC);
  caja(X1, X1 + 0.04, 0, 0.45, ZP1, ZF, 'concreto', CONC);
  const der = [[2, 3.5], [5.6, 7.1], [9.2, 10.7], [12.8, 14.3], [24, 25.5], [27.6, 29.1], [31.2, 32.7], [35, 36.5]];
  for (let f = 0; f < N; f++) {
    const y0 = f * H + 1.0, y1 = f * H + 2.35;
    der.forEach((d, i) => ventana('der', d[0], d[1], y0, y1, X1, { vidrio: vid(i + 1, f), marco: MARCO, nx: 2 }));
    ventana('der', 17.0, 18.4, y0, y1, XP, { vidrio: vid(1, f), marco: MARCO, nx: 2 });
    ventana('der', 19.6, 21.0, y0, y1, XP, { vidrio: vid(4, f), marco: MARCO, nx: 2 });
    ventana('fondo', 16.5, 17.5, y0, y1, ZP0, { vidrio: 0x4a565e, marco: MARCO });
    ventana('frente', 16.5, 17.5, y0, y1, ZP1, { vidrio: 0x4a565e, marco: MARCO });
  }

  // ---- Vaulted skylight over the ridge ----
  const cx = 9.9, r = 1.5, za = 1.6, zb = 6.6, yb = 17.08, hb = 0.5, ns = 8;
  caja(cx - r, cx + r, 16.2, yb, za, zb, 'liso', 0xa9aaa4);
  for (let i = 0; i < ns; i++) {
    const t0 = Math.PI * i / ns, t1 = Math.PI * (i + 1) / ns;
    const xa = cx - r * Math.cos(t0), xb = cx - r * Math.cos(t1);
    const ya = yb + hb * Math.sin(t0), yc = yb + hb * Math.sin(t1);
    cuad([xa, ya, za], [xb, yc, za], [xb, yc, zb], [xa, ya, zb], 'liso', i % 2 ? 0xb9c2ba : 0xa9b4ac);
    for (const z of [za, zb]) {
      cuad([xa, yb, z], [xb, yb, z], [xb, yc, z], [xa, ya, z], 'liso', 0xaeb8b0);
    }
  }

  // ---- Three black water tanks ----
  for (let k = 0; k < 3; k++) {
    const tx = 3.5 + k * 1.15, tz = 2.2, R = 0.48, y0 = 16.85, y1 = 17.5, y2 = 17.7, n = 10;
    caja(tx - 0.4, tx + 0.4, 16.2, y0, tz - 0.4, tz + 0.4, 'ladrillo', LAD2);
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([tx + R * ca, y0, tz + R * sa], [tx + R * cb, y0, tz + R * sb],
           [tx + R * cb, y1, tz + R * sb], [tx + R * ca, y1, tz + R * sa], 'liso', 0x25262a);
      cuad([tx + R * ca, y1, tz + R * sa], [tx + R * cb, y1, tz + R * sb],
           [tx + 0.2 * cb, y2, tz + 0.2 * sb], [tx + 0.2 * ca, y2, tz + 0.2 * sa], 'liso', 0x2d2e32);
    }
    techo(tx - 0.15, tx + 0.15, tz - 0.15, tz + 0.15, y2, 'liso', 0x2d2e32);
  }
}
