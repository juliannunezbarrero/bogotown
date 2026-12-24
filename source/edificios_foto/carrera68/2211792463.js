export const medidas = { ancho: 11.9, fondo: 12.8, alto: 5.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaec, AZUL = 0x1d3688, AZUL2 = 0x243f8f, AMARILLO = 0xf0c93a;
  const VIDRIO = 0x2c3840, OSCURO = 0x30343a, GRIS = 0xa6a5a0, ZOCALO = 0xc9cacb;
  const H = 4.8, HT = 4.35;

  // Footprint, slightly inset so that signs and frames stay inside the lot
  const P0 = [11.72, 0.25], P1 = [0.15, 6.67], P2 = [0.7, 12.7], P3 = [10.85, 12.7];

  // Local frame of an oblique wall: u left to right from outside, d outward
  function cara(A, B){
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    return { L, p: (u, y, d) => [A[0] + ux * u + uz * d, y, A[1] + uz * u - ux * d] };
  }
  const F = cara(P1, P0), D = cara(P0, P3), T = cara(P3, P2), I = cara(P2, P1);

  function plano(f, u0, u1, y0, y1, d, mat, col){
    cuad(f.p(u0, y0, d), f.p(u1, y0, d), f.p(u1, y1, d), f.p(u0, y1, d), mat, col);
  }
  function bloque(f, u0, u1, y0, y1, d0, d1, mat, col){
    plano(f, u0, u1, y0, y1, d1, mat, col);
    cuad(f.p(u0, y1, d0), f.p(u1, y1, d0), f.p(u1, y1, d1), f.p(u0, y1, d1), mat, col);
    cuad(f.p(u0, y0, d0), f.p(u1, y0, d0), f.p(u1, y0, d1), f.p(u0, y0, d1), mat, col);
    cuad(f.p(u0, y0, d0), f.p(u0, y0, d1), f.p(u0, y1, d1), f.p(u0, y1, d0), mat, col);
    cuad(f.p(u1, y0, d0), f.p(u1, y0, d1), f.p(u1, y1, d1), f.p(u1, y1, d0), mat, col);
  }

  // Wall with real openings: [u0, u1, y0, y1, columns, transom height, frame colour]
  function muro(f, huecos){
    const R = -0.18;
    let u = 0;
    for (const h of huecos){
      const [a, b, y0, y1, nx, trav, marco] = h;
      plano(f, u, a, 0, H, 0, 'liso', BLANCO);
      if (y0 > 0) plano(f, a, b, 0, y0, 0, 'liso', BLANCO);
      plano(f, a, b, y1, H, 0, 'liso', BLANCO);
      cuad(f.p(a, y0, 0), f.p(a, y0, R), f.p(a, y1, R), f.p(a, y1, 0), 'liso', BLANCO);
      cuad(f.p(b, y0, 0), f.p(b, y0, R), f.p(b, y1, R), f.p(b, y1, 0), 'liso', BLANCO);
      cuad(f.p(a, y0, 0), f.p(b, y0, 0), f.p(b, y0, R), f.p(a, y0, R), 'liso', ZOCALO);
      cuad(f.p(a, y1, 0), f.p(b, y1, 0), f.p(b, y1, R), f.p(a, y1, R), 'liso', BLANCO);
      plano(f, a, b, y0, y1, R, 'vidrio', VIDRIO);
      const g = 0.07, d1 = R + 0.08;
      bloque(f, a, b, y0, y0 + g, R, d1, 'metal', marco);
      bloque(f, a, b, y1 - g, y1, R, d1, 'metal', marco);
      for (let i = 0; i <= nx; i++){
        const c = a + (b - a - g) * i / nx;
        bloque(f, c, c + g, y0 + g, y1 - g, R, d1, 'metal', marco);
      }
      if (trav > 0) bloque(f, a, b, trav, trav + 0.06, R, d1, 'metal', marco);
      u = b;
    }
    plano(f, u, f.L, 0, H, 0, 'liso', BLANCO);
  }

  // Massing
  caja(0.95, 10.4, 0, 4.25, 7.1, 12.5, 'concreto', 0xb9b9b6);
  muro(F, [
    [4.0, 6.9, 0.8, 2.75, 2, 0, OSCURO],
    [7.2, 9.1, 0, 2.6, 2, 2.1, OSCURO],
    [9.3, 12.75, 0.8, 2.75, 2, 0, OSCURO]
  ]);
  muro(D, [
    [1.8, 5.6, 0.75, 2.75, 3, 2.1, OSCURO],
    [6.1, 9.1, 0.12, 2.75, 3, 2.1, OSCURO],
    [9.6, 11.6, 0.75, 2.75, 2, 2.1, OSCURO]
  ]);
  muro(T, []);
  muro(I, []);

  // Roof deck and parapet coping
  cuad([P0[0], HT, P0[1]], [P1[0], HT, P1[1]], [P2[0], HT, P2[1]], [P3[0], HT, P3[1]], 'concreto', 0x9b9c99);
  for (const f of [F, D, T, I]){
    bloque(f, 0, f.L, H - 0.1, H, -0.16, 0.03, 'liso', 0xdcdee0);
    plano(f, 0.1, f.L - 0.1, HT, H - 0.1, -0.16, 'liso', 0xd2d3d3);
  }

  // Low plinth on solid stretches
  bloque(F, 0, 7.15, 0, 0.18, 0, 0.03, 'concreto', ZOCALO);
  bloque(F, 9.15, F.L, 0, 0.18, 0, 0.03, 'concreto', ZOCALO);
  bloque(D, 0, 6.05, 0, 0.12, 0, 0.03, 'concreto', ZOCALO);
  bloque(D, 9.15, D.L, 0, 0.12, 0, 0.03, 'concreto', ZOCALO);
  bloque(I, 0, I.L, 0, 0.18, 0, 0.03, 'concreto', ZOCALO);

  // Blue bands above the openings
  bloque(F, 3.9, 7.4, 2.75, 3.05, 0, 0.06, 'liso', AZUL2);
  bloque(F, 7.75, 12.9, 2.75, 3.05, 0, 0.06, 'liso', AZUL2);
  bloque(D, 1.7, 5.7, 2.75, 3.0, 0, 0.06, 'liso', AZUL2);
  bloque(D, 6.0, 9.2, 2.75, 3.0, 0, 0.06, 'liso', AZUL2);
  bloque(D, 9.5, 11.7, 2.75, 3.0, 0, 0.06, 'liso', AZUL2);

  // Stroke lettering for the oblique signs
  const LETRAS = {
    A: [[0,0,.5,1],[.5,1,1,0],[.2,.35,.8,.35]],
    M: [[0,0,0,1],[0,1,.5,.3],[.5,.3,1,1],[1,1,1,0]],
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.85,.5],[0,0,1,0]],
    R: [[0,0,0,1],[0,1,1,1],[1,1,1,.5],[1,.5,0,.5],[.4,.5,1,0]],
    I: [[.5,0,.5,1]],
    C: [[1,1,0,1],[0,1,0,0],[0,0,1,0]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    D: [[0,0,0,1],[0,1,.7,1],[.7,1,1,.7],[1,.7,1,.3],[1,.3,.7,0],[.7,0,0,0]],
    O: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]],
    L: [[0,1,0,0],[0,0,1,0]],
    H: [[0,0,0,1],[1,0,1,1],[0,.5,1,.5]],
    S: [[1,1,0,1],[0,1,0,.5],[0,.5,1,.5],[1,.5,1,0],[1,0,0,0]]
  };
  function trazo(f, u0, y0, u1, y1, g, d, col){
    const du = u1 - u0, dy = y1 - y0, l = Math.sqrt(du * du + dy * dy);
    const eu = du / l * g / 2, ey = dy / l * g / 2;
    const a = u0 - eu, b = y0 - ey, c = u1 + eu, e = y1 + ey;
    cuad(f.p(a + ey, b - eu, d), f.p(c + ey, e - eu, d), f.p(c - ey, e + eu, d), f.p(a - ey, b + eu, d), 'liso', col);
  }
  function texto(f, s, u0, u1, y0, y1, d, g, col){
    const paso = (u1 - u0) / s.length, w = paso * 0.62;
    for (let i = 0; i < s.length; i++){
      const t = LETRAS[s[i]];
      if (!t) continue;
      const b = u0 + i * paso + paso * 0.19;
      for (const q of t) trazo(f, b + q[0] * w, y0 + q[1] * (y1 - y0), b + q[2] * w, y0 + q[3] * (y1 - y0), g, d, col);
    }
  }
  function logo(f, u0, u1, y0, y1, d){
    const w = u1 - u0, h = y1 - y0, X = t => u0 + t * w, Y = t => y0 + t * h;
    plano(f, u0, u1, y0, y1, d, 'liso', 0xf2f2ee);
    plano(f, X(.05), X(.95), Y(.05), Y(.95), d + 0.008, 'liso', AZUL);
    plano(f, X(.12), X(.88), Y(.77), Y(.89), d + 0.016, 'liso', 0xf2f2ee);
    cuad(f.p(X(.12), Y(.12), d + 0.016), f.p(X(.34), Y(.12), d + 0.016), f.p(X(.5), Y(.55), d + 0.016), f.p(X(.42), Y(.7), d + 0.016), 'liso', AMARILLO);
    cuad(f.p(X(.66), Y(.12), d + 0.016), f.p(X(.88), Y(.12), d + 0.016), f.p(X(.58), Y(.7), d + 0.016), f.p(X(.5), Y(.55), d + 0.016), 'liso', AMARILLO);
  }

  // Main sign
  bloque(F, 3.45, 12.95, 3.2, 4.38, 0, 0.12, 'liso', AZUL);
  logo(F, 3.9, 4.85, 3.32, 4.26, 0.13);
  texto(F, 'AMERICANA DE COLCHONES', 5.05, 12.7, 3.57, 4.01, 0.135, 0.075, 0xf5f5f2);

  // Side sign
  bloque(D, 0.3, 10.0, 3.2, 4.3, 0, 0.1, 'liso', AZUL);
  logo(D, 1.3, 2.2, 3.31, 4.19, 0.108);
  texto(D, 'AMERICANA DE COLCHONES', 2.4, 9.4, 3.55, 3.97, 0.115, 0.07, 0xf5f5f2);

  // Hipped sheet canopy over the entrance
  const a0 = 4.9, a1 = 11.8, yb = 2.7, yf = 2.12, vu = 0.95;
  cuad(F.p(a0 + 0.6, yb, 0.06), F.p(a1 - 0.6, yb, 0.06), F.p(a1, yf, vu), F.p(a0, yf, vu), 'metal', GRIS);
  cuad(F.p(a0, yf, 0), F.p(a0 + 0.6, yb, 0), F.p(a0 + 0.6, yb, 0.06), F.p(a0, yf, vu), 'metal', 0x92918d);
  cuad(F.p(a1, yf, 0), F.p(a1 - 0.6, yb, 0), F.p(a1 - 0.6, yb, 0.06), F.p(a1, yf, vu), 'metal', 0x92918d);
  bloque(F, a0, a1, yf - 0.12, yf, vu - 0.04, vu, 'metal', 0x8b8a86);
  bloque(F, a0, a0 + 0.04, yf - 0.12, yf, 0, vu, 'metal', 0x8b8a86);
  bloque(F, a1 - 0.04, a1, yf - 0.12, yf, 0, vu, 'metal', 0x8b8a86);
  for (let i = 1; i < 10; i++){
    const t = i / 10, s = a0 + 0.6 + (a1 - a0 - 1.2) * t, e = a0 + (a1 - a0) * t;
    cuad(F.p(s - 0.02, yb + 0.012, 0.06), F.p(s + 0.02, yb + 0.012, 0.06), F.p(e + 0.02, yf + 0.012, vu), F.p(e - 0.02, yf + 0.012, vu), 'metal', 0x85847f);
  }

  // Entrance: door pulls and threshold
  bloque(F, 7.2, 9.1, 0, 0.05, -0.18, 0.02, 'concreto', 0x9a9a96);
  bloque(F, 7.98, 8.02, 0.9, 1.4, -0.18, -0.04, 'metal', 0xc8c8c8);
  bloque(F, 8.28, 8.32, 0.9, 1.4, -0.18, -0.04, 'metal', 0xc8c8c8);

  // Small floodlights standing on the parapet above the signs
  for (const u of [4.6, 7.2, 9.8, 12.3]) bloque(F, u, u + 0.16, H, H + 0.15, -0.12, 0.02, 'metal', 0xd0d2d4);
  for (const u of [2.5, 5.5, 8.5]) bloque(D, u, u + 0.16, H, H + 0.15, -0.12, 0.02, 'metal', 0xd0d2d4);
}
