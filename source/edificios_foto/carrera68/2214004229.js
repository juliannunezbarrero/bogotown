export const medidas = { ancho: 15.1, fondo: 39.7, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb9b7ad, CLARO = 0xd3cfc2, BLANCO = 0xe4e2da, ZOCALO = 0x85837c;
  const VERDE = 0x53695a, VERDE2 = 0x4a5f51, VIDRIO = 0x2f3a40, MARCO = 0xdedcd4, OSC = 0x3a3d3c;
  const X0 = 3.4, X1 = 14.7, Z0 = 0.5, Z1 = 39.2;
  const EX0 = 3.05, EX1 = 15.0, EZ0 = 0.2, EZ1 = 39.5;
  const H = 2.55, PISOS = 4, YE = 10.15, YB = 10.3, YT = 13.0, IN = 1.0;
  const op = { vidrio: VIDRIO, marco: MARCO, nx: 2 };
  const op1 = { vidrio: VIDRIO, marco: MARCO };

  // Main volume, plinth, eaves and roof core
  caja(X0, X1, 0, YE, Z0, Z1, 'ladrillo', MURO);
  caja(X0 - 0.05, X1 + 0.05, 0, 0.45, Z0 - 0.05, Z1 + 0.05, 'concreto', ZOCALO);
  caja(EX0, EX1, YE, YB, EZ0, EZ1, 'liso', CLARO);
  caja(EX0 + IN, EX1 - IN, YB, YT, EZ0 + IN, EZ1 - IN, 'liso', VERDE);

  // Green mansard, in shingle courses
  const N = 6;
  for (let i = 0; i < N; i++) {
    const a = i / N, b = (i + 1) / N;
    const ya = YB + (YT - YB) * a, yb = YB + (YT - YB) * b;
    const ia = IN * a, ib = IN * b, c = i % 2 ? VERDE2 : VERDE;
    const l0 = EX0 + ia, l1 = EX0 + ib, r0 = EX1 - ia, r1 = EX1 - ib;
    const f0 = EZ0 + ia, f1 = EZ0 + ib, t0 = EZ1 - ia, t1 = EZ1 - ib;
    cuad([l0, ya, f0], [r0, ya, f0], [r1, yb, f1], [l1, yb, f1], 'liso', c);
    cuad([l0, ya, t0], [r0, ya, t0], [r1, yb, t1], [l1, yb, t1], 'liso', c);
    cuad([l0, ya, f0], [l0, ya, t0], [l1, yb, t1], [l1, yb, f1], 'liso', c);
    cuad([r0, ya, f0], [r0, ya, t0], [r1, yb, t1], [r1, yb, f1], 'liso', c);
  }

  // Flat roof, low parapet and rooftop volumes
  const rx0 = EX0 + IN, rx1 = EX1 - IN, rz0 = EZ0 + IN, rz1 = EZ1 - IN;
  techo(rx0, rx1, rz0, rz1, YT + 0.02, 'concreto', 0x8b8d87);
  caja(rx0, rx1, YT, YT + 0.2, rz0, rz0 + 0.15, 'liso', VERDE2);
  caja(rx0, rx1, YT, YT + 0.2, rz1 - 0.15, rz1, 'liso', VERDE2);
  caja(rx1 - 0.15, rx1, YT, YT + 0.2, rz0, rz1, 'liso', VERDE2);
  caja(rx0, rx0 + 0.15, YT, YT + 0.2, 14, 25.4, 'liso', VERDE2);
  caja(7.5, 10.5, YT, 14.4, 17.5, 21.5, 'concreto', 0xaaa89f);
  caja(8, 10, YT, 13.7, 8, 10, 'concreto', 0x9c9b94);
  caja(8, 10, YT, 13.7, 30, 32, 'concreto', 0x9c9b94);

  // Front and back: projecting bays, wide windows at the ends, narrow ones between
  const fachada = (cara, frente) => {
    const pw = frente ? Z0 : Z1, pb = frente ? 0.22 : 39.48;
    const zA = Math.min(pw, pb), zB = Math.max(pw, pb);
    const s = frente ? -1 : 1;
    for (const [b0, b1] of [[3.9, 6.7], [11.4, 14.2]]) {
      caja(b0, b1, H, YE, zA, zB, 'ladrillo', CLARO);
      for (let f = 0; f < PISOS; f++) {
        const y = f * H, p = f === 0 ? pw : pb;
        ventana(cara, b0 + 0.55, b1 - 0.55, y + 0.95, y + 2.2, p, op);
        pano(cara, b0 + 0.12, b0 + 0.5, y + 0.95, y + 2.2, p + s * 0.02, 'liso', BLANCO);
        pano(cara, b1 - 0.5, b1 - 0.12, y + 0.95, y + 2.2, p + s * 0.02, 'liso', BLANCO);
        if (f > 0) pano(cara, b0, b1, y + 0.02, y + 0.16, p + s * 0.02, 'liso', BLANCO);
      }
    }
    for (let f = 0; f < PISOS; f++) {
      const y = f * H;
      ventana(cara, 7.0, 7.75, y + 0.95, y + 2.2, pw, op1);
      ventana(cara, 10.35, 11.1, y + 0.95, y + 2.2, pw, op1);
      if (f > 0) {
        ventana(cara, 8.15, 8.95, y + 0.95, y + 2.2, pw, op1);
        ventana(cara, 9.15, 9.95, y + 0.95, y + 2.2, pw, op1);
        pano(cara, 6.7, 11.4, y - 0.04, y + 0.1, pw + s * 0.02, 'liso', CLARO);
      }
    }
    // Entrance
    ventana(cara, 8.15, 9.95, 0.05, 2.2, pw + s * 0.05, { vidrio: VIDRIO, marco: OSC, nx: 2, ny: 2 });
    caja(7.9, 10.2, 2.3, 2.45, frente ? -0.3 : Z1, frente ? Z0 : 39.6, 'concreto', BLANCO);
    // Windows in the mansard
    for (const [a, b] of [[4.4, 6.2], [7.3, 8.5], [9.6, 10.8], [11.9, 13.7]]) {
      if (frente) caja(a - 0.12, b + 0.12, 11.0, 12.5, 0.42, 1.3, 'liso', BLANCO);
      else caja(a - 0.12, b + 0.12, 11.0, 12.5, 38.4, 39.28, 'liso', BLANCO);
      ventana(cara, a, b, 11.1, 12.4, frente ? 0.42 : 39.28, op);
    }
  };
  fachada('frente', true);
  fachada('fondo', false);

  // Right side: alternating wide and narrow windows
  for (let i = 0; i < 12; i++) {
    const c = 2.2 + i * 3.12, w = i % 3 === 1 ? 0.4 : 0.8;
    for (let f = 0; f < PISOS; f++) {
      const y = f * H;
      ventana('der', c - w, c + w, y + 0.95, y + 2.2, X1, w > 0.5 ? op : op1);
      if (w > 0.5) {
        pano('der', c - w - 0.42, c - w - 0.05, y + 0.95, y + 2.2, X1 + 0.02, 'liso', BLANCO);
        pano('der', c + w + 0.05, c + w + 0.42, y + 0.95, y + 2.2, X1 + 0.02, 'liso', BLANCO);
      }
    }
    if (i % 3 !== 1) {
      caja(13.8, 14.78, 11.0, 12.5, c - 0.87, c + 0.87, 'liso', BLANCO);
      ventana('der', c - 0.75, c + 0.75, 11.1, 12.4, 14.78, op);
    }
  }
  for (let f = 1; f < PISOS; f++) {
    pano('der', Z0, Z1, f * H - 0.04, f * H + 0.1, X1 + 0.015, 'liso', CLARO);
    pano('izq', 14, 25.4, f * H - 0.04, f * H + 0.1, X0 - 0.015, 'liso', CLARO);
  }

  // Left side, straight stretch between the oblique bays
  for (let i = 0; i < 4; i++) {
    const c = 15.5 + i * 2.8;
    for (let f = 0; f < PISOS; f++) {
      const y = f * H;
      if (f === 0 && i === 1) {
        ventana('izq', c - 0.75, c + 0.75, 0.05, 2.2, X0 - 0.05, { vidrio: VIDRIO, marco: OSC, nx: 2 });
      } else {
        ventana('izq', c - 0.7, c + 0.7, y + 0.95, y + 2.2, X0, op);
      }
    }
    caja(3.27, 4.2, 11.0, 12.5, c - 0.82, c + 0.82, 'liso', BLANCO);
    ventana('izq', c - 0.7, c + 0.7, 11.1, 12.4, 3.27, op);
  }
  for (let f = 0; f < PISOS; f++) {
    ventana('izq', 1.7, 2.7, f * H + 0.95, f * H + 2.2, X0, op1);
  }

  // Sawtooth oblique bays on the left side
  const franja = (p, q, t0, t1, y0, y1, d, mat, col) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / L * d, nz = dx / L * d;
    const A = [p[0] + dx * t0 / L + nx, p[1] + dz * t0 / L + nz];
    const B = [p[0] + dx * t1 / L + nx, p[1] + dz * t1 / L + nz];
    cuad([A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], mat, col);
  };
  const muroOblicuo = (p, q) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    franja(p, q, 0, L, 0, YE, 0, 'ladrillo', CLARO);
    franja(p, q, 0, L, 0, 0.45, 0.02, 'concreto', ZOCALO);
    const n = Math.max(1, Math.floor(L / 2.4));
    for (let f = 0; f < PISOS; f++) {
      const y = f * H;
      if (f > 0) franja(p, q, 0, L, y - 0.04, y + 0.1, 0.02, 'liso', BLANCO);
      for (let i = 0; i < n; i++) {
        const c = L * (i + 0.5) / n;
        franja(p, q, c - 1.05, c + 1.05, y + 0.95, y + 2.2, 0.02, 'liso', BLANCO);
        franja(p, q, c - 0.65, c - 0.03, y + 1.02, y + 2.13, 0.05, 'vidrio', VIDRIO);
        franja(p, q, c + 0.03, c + 0.65, y + 1.02, y + 2.13, 0.05, 'vidrio', VIDRIO);
      }
    }
  };
  const dientes = [
    [4.0, 7.4, 9.5],
    [9.5, 13.0, 14.0],
    [25.4, 28.9, 30.9],
    [30.9, 31.8, 39.2]
  ];
  for (const [za, zt, zb] of dientes) {
    const a = [X0, za], t = [0.5, zt], b = [X0, zb];
    muroOblicuo(a, t);
    muroOblicuo(t, b);
    // Eaves: soffit and fascia
    const ea = [3.1, za], et = [0.12, zt], eb = [3.1, zb];
    const zm = (za + zb) / 2;
    cuad([ea[0], YE, za], [et[0], YE, zt], [eb[0], YE, zb], [3.1, YE, zm], 'liso', CLARO);
    franja(ea, et, 0, Math.hypot(et[0] - ea[0], zt - za), YE, YB, 0, 'liso', CLARO);
    franja(et, eb, 0, Math.hypot(eb[0] - et[0], zb - zt), YE, YB, 0, 'liso', CLARO);
    // Sloped green roof over the bay
    const xr = EX0 + IN, xt = 1.25;
    for (let i = 0; i < N; i++) {
      const u = i / N, v = (i + 1) / N, c = i % 2 ? VERDE2 : VERDE;
      const yu = YB + (YT - YB) * u, yv = YB + (YT - YB) * v;
      const xu = 3.1 + (xr - 3.1) * u, xv = 3.1 + (xr - 3.1) * v;
      const tu = 0.12 + (xt - 0.12) * u, tv = 0.12 + (xt - 0.12) * v;
      cuad([xu, yu, za], [tu, yu, zt], [tv, yv, zt], [xv, yv, za], 'liso', c);
      cuad([tu, yu, zt], [xu, yu, zb], [xv, yv, zb], [tv, yv, zt], 'liso', c);
    }
    cuad([xr, YT, za], [xt, YT, zt], [xr, YT, zb], [xr, YT, zm], 'concreto', 0x8b8d87);
  }
}
