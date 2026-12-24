export const medidas = { ancho: 82.2, fondo: 180, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c553b, LAD2 = 0x8d4b35, CON = 0xaaa698, CON2 = 0x8f8c80;
  const VID = 0x6f7770, VID2 = 0x7d8279, MET = 0x8e9294, MET2 = 0x83888a, OSC = 0x4a4a48;
  const S = 0.70710678;
  // Local axes of the hall, rotated 45 degrees:
  // u follows the sloping brick wall, v follows the tall glazed facade
  const P = (u, y, v) => [43.9 + S * (u - v), y, S * (u + v)];
  const bloque = (u0, u1, y0, y1, v0, v1, m, c) => {
    cuad(P(u0,y0,v0), P(u1,y0,v0), P(u1,y1,v0), P(u0,y1,v0), m, c);
    cuad(P(u0,y0,v1), P(u1,y0,v1), P(u1,y1,v1), P(u0,y1,v1), m, c);
    cuad(P(u0,y0,v0), P(u0,y0,v1), P(u0,y1,v1), P(u0,y1,v0), m, c);
    cuad(P(u1,y0,v0), P(u1,y0,v1), P(u1,y1,v1), P(u1,y1,v0), m, c);
    cuad(P(u0,y1,v0), P(u1,y1,v0), P(u1,y1,v1), P(u0,y1,v1), m, c);
    cuad(P(u0,y0,v0), P(u1,y0,v0), P(u1,y0,v1), P(u0,y0,v1), m, c);
  };

  // ---------- MAIN HALL: high on the glazed side, falling to the right ----------
  const U0 = 0.6, U1 = 28.4, U2 = 45.4, V0 = 0.35, V1 = 60;
  const h1 = u => 13 - 5.5 * u / 28.4;
  const h2 = u => 8.2 - 3.6 * (u - U1) / (U2 - U1);
  const W0 = 10.5, W1 = 41.6;

  // Blank brick walls with sloping tops
  for (const v of [V0, V1]) {
    cuad(P(U0,0,v), P(U1,0,v), P(U1,h1(U1),v), P(U0,h1(U0),v), 'ladrillo', LAD);
  }
  cuad(P(U1,0,V0), P(U1,0,V1), P(U1,h1(U1),V1), P(U1,h1(U1),V0), 'ladrillo', LAD2);

  // Hall roof in metal sheets with translucent strips
  const nr = 24;
  for (let i = 0; i < nr; i++) {
    const a = V0 + (V1 - V0) * i / nr, b = V0 + (V1 - V0) * (i + 1) / nr;
    cuad(P(0.15,h1(0.15)+0.06,a), P(U1,h1(U1)+0.06,a), P(U1,h1(U1)+0.06,b), P(0.15,h1(0.15)+0.06,b),
      'metal', i % 2 ? MET : MET2);
    if (i % 4 === 2) {
      cuad(P(6,h1(6)+0.1,a+0.6), P(23,h1(23)+0.1,a+0.6), P(23,h1(23)+0.1,b-0.6), P(6,h1(6)+0.1,b-0.6),
        'liso', 0xb9c0bd);
    }
  }
  // Coping on the sloping edges
  const remate = (ua, ub, h, v, d) => {
    cuad(P(ua,h(ua)-0.25,v+d), P(ub,h(ub)-0.25,v+d), P(ub,h(ub)+0.15,v+d), P(ua,h(ua)+0.15,v+d), 'concreto', CON2);
    cuad(P(ua,h(ua)+0.15,v+d), P(ub,h(ub)+0.15,v+d), P(ub,h(ub)+0.15,v-d*3), P(ua,h(ua)+0.15,v-d*3), 'concreto', CON2);
    cuad(P(ua,h(ua)-0.25,v-d*3), P(ub,h(ub)-0.25,v-d*3), P(ub,h(ub)+0.15,v-d*3), P(ua,h(ua)+0.15,v-d*3), 'concreto', CON2);
  };
  remate(0.15, U1, h1, V0, -0.08);
  remate(0.15, U1, h1, V1, 0.08);
  bloque(U1-0.2, U1+0.08, h1(U1)-0.3, h1(U1)+0.15, V0, V1, 'concreto', CON2);

  // Tall facade: brick base, glazing, slender concrete fins
  const YB = 3.6, YT = 12.25;
  cuad(P(0.5,0,V0), P(0.5,0,V1), P(0.5,YB,V1), P(0.5,YB,V0), 'ladrillo', LAD);
  bloque(0.2, 0.65, YB-0.15, YB+0.15, V0, V1, 'concreto', CON);
  bloque(0.12, 0.7, YT, 12.95, V0, V1, 'concreto', CON);
  const n = 24, G0 = 1.15, G1 = 59.5, paso = (G1 - G0) / n;
  for (let i = 0; i < n; i++) {
    const a = G0 + i * paso, b = a + paso;
    cuad(P(0.6,YB,a), P(0.6,YB,b), P(0.6,YT,b), P(0.6,YT,a), 'vidrio', i % 3 === 1 ? VID2 : VID);
    // Fine central mullion
    bloque(0.45, 0.62, YB, YT, (a+b)/2-0.05, (a+b)/2+0.05, 'metal', CON2);
  }
  for (let i = 0; i <= n; i++) {
    const v = G0 + i * paso;
    bloque(0.15, 0.62, YB, YT, v-0.13, v+0.13, 'concreto', CON);
  }
  for (const y of [5.7, 7.9, 10.1]) {
    bloque(0.42, 0.62, y-0.06, y+0.06, G0, G1, 'metal', CON2);
  }
  // Concrete columns at both ends
  bloque(0.12, 0.75, 0, YT, V0, G0, 'concreto', CON);
  bloque(0.12, 0.75, 0, YT, G1, V1, 'concreto', CON);
  // Doors in the brick base
  for (const v of [29, 52]) {
    bloque(0.3, 0.55, 0, 2.9, v, v+3.4, 'concreto', CON);
    cuad(P(0.27,0,v+0.2), P(0.27,0,v+3.2), P(0.27,2.7,v+3.2), P(0.27,2.7,v+0.2), 'metal', OSC);
    bloque(0.22, 0.3, 0, 2.7, v+1.66, v+1.74, 'metal', CON2);
  }

  // ---------- SET-BACK EXTENSION of the hall, continuing the slope ----------
  for (const v of [W0, W1]) {
    cuad(P(U1,0,v), P(U2,0,v), P(U2,h2(U2),v), P(U1,h2(U1),v), 'ladrillo', LAD);
  }
  cuad(P(U2,0,W0), P(U2,0,W1), P(U2,h2(U2),W1), P(U2,h2(U2),W0), 'ladrillo', LAD2);
  cuad(P(U1,7,W0), P(U1,7,W1), P(U1,h2(U1),W1), P(U1,h2(U1),W0), 'liso', OSC);
  for (let i = 0; i < 12; i++) {
    const a = W0 + (W1-W0)*i/12, b = W0 + (W1-W0)*(i+1)/12;
    cuad(P(U1,h2(U1)+0.05,a), P(U2,h2(U2)+0.05,a), P(U2,h2(U2)+0.05,b), P(U1,h2(U1)+0.05,b),
      'metal', i % 2 ? MET : MET2);
  }
  remate(U1, U2, h2, W0, -0.08);
  remate(U1, U2, h2, W1, 0.08);
  for (let i = 0; i < 9; i++) {
    const a = W0 + 1.2 + i * 3.3, b = a + 2.2;
    cuad(P(U2+0.03,2.1,a-0.1), P(U2+0.03,2.1,b+0.1), P(U2+0.03,3.8,b+0.1), P(U2+0.03,3.8,a-0.1), 'concreto', CON);
    cuad(P(U2+0.06,2.2,a), P(U2+0.06,2.2,b), P(U2+0.06,3.7,b), P(U2+0.06,3.7,a), 'vidrio', VID);
  }

  // ---------- LOW REAR VOLUMES ----------
  const p3 = (p, y) => [p[0], y, p[1]];
  const xz = (u, v) => { const p = P(u, 0, v); return [p[0], p[2]]; };
  const C = xz(U0, V1), PP = xz(U1, V1), Q = xz(U1, W1), J = xz(U2, W1);
  const D = [0.6,122.6], E = [56.7,179.2], F = [76.2,160.3], G = [69.1,153.1], H = [81.4,140.4], I = [46.1,104.2];
  const HC = 4.6;
  const plano = () => HC;
  const ala = p => 8 - 0.07 * S * (p[0] - (p[1] - 122.9));

  const muro = (a, b, h, vent, y0, y1) => {
    const ha = h(a), hb = h(b);
    cuad(p3(a,0), p3(b,0), p3(b,hb), p3(a,ha), 'ladrillo', LAD);
    const dx = b[0]-a[0], dz = b[1]-a[1], L = Math.sqrt(dx*dx + dz*dz);
    const nx = -dz/L, nz = dx/L;
    const q = (t, y, o) => [a[0]+dx*t+nx*o, y, a[1]+dz*t+nz*o];
    // Concrete edge beam
    cuad(q(0,ha-0.4,0.06), q(1,hb-0.4,0.06), q(1,hb+0.2,0.06), q(0,ha+0.2,0.06), 'concreto', CON2);
    cuad(q(0,ha+0.2,0.06), q(1,hb+0.2,0.06), q(1,hb+0.2,-0.25), q(0,ha+0.2,-0.25), 'concreto', CON2);
    cuad(q(0,ha,-0.25), q(1,hb,-0.25), q(1,hb+0.2,-0.25), q(0,ha+0.2,-0.25), 'concreto', CON2);
    for (let i = 0; i < vent; i++) {
      const t0 = (i+0.16)/vent, t1 = (i+0.84)/vent, e = 0.1/L, m = (t0+t1)/2;
      cuad(q(t0-e,y0-0.1,0.04), q(t1+e,y0-0.1,0.04), q(t1+e,y1+0.1,0.04), q(t0-e,y1+0.1,0.04), 'concreto', CON);
      cuad(q(t0,y0,0.07), q(t1,y0,0.07), q(t1,y1,0.07), q(t0,y1,0.07), 'vidrio', VID);
      cuad(q(m-e/2,y0,0.1), q(m+e/2,y0,0.1), q(m+e/2,y1,0.1), q(m-e/2,y1,0.1), 'metal', CON2);
    }
  };

  // Connecting block between the two halls
  muro(C, D, plano, 22, 1.3, 3.6);
  muro(I, J, plano, 11, 1.3, 3.6);
  cuad(p3(C,HC), p3(PP,HC), p3(I,HC), p3(D,HC), 'metal', MET2);
  cuad(p3(PP,HC), p3(Q,HC), p3(J,HC), p3(I,HC), 'metal', MET2);

  // Rear hall with a gentle single-pitch roof
  muro(D, E, ala, 22, 3.6, 6.8);
  muro(E, F, ala, 0, 0, 0);
  muro(F, G, ala, 0, 0, 0);
  muro(G, H, ala, 4, 1.4, 3.6);
  muro(H, I, ala, 13, 1.4, 3.6);
  cuad(p3(I,0), p3(D,0), p3(D,ala(D)), p3(I,ala(I)), 'ladrillo', LAD2);
  cuad(p3(D,ala(D)), p3(E,ala(E)), p3(F,ala(F)), p3(G,ala(G)), 'metal', MET);
  cuad(p3(D,ala(D)), p3(G,ala(G)), p3(H,ala(H)), p3(I,ala(I)), 'metal', MET);

  // Low skylights on the connecting roof, resting on it
  for (let i = 0; i < 5; i++) {
    const z = 70 + i * 8;
    caja(9, 21, HC - 0.05, HC + 0.65, z, z + 2.2, 'metal', MET);
    techo(9.2, 20.8, z + 0.2, z + 2, HC + 0.68, 'vidrio', VID2);
  }
}
