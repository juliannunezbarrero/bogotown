export const medidas = { ancho: 19.6, fondo: 42.1, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xad6b4c, LAD2 = 0x99593f, BEI = 0xbfa07c, COP = 0xa88a70;
  const VID = 0x9fb4bd, VOS = 0x55636a, MAR = 0xcbbfa8, OSC = 0x3a322d;
  const H = 2.75, N = 5, R = 13.55, T = 14.1;
  const F = 0.6, Z1 = 5.65, Z2 = 36.5, B = 41.5;
  const L = 0.3, D = 19.5, l = 1.75, d = 18.05;
  const c0 = 8.1, c1 = 11.9, FC = 1.15;

  // ---- main volumes ----
  caja(L, D, 0, R, Z1, Z2, 'ladrillo', LAD);
  caja(l, c0, 0, R, F, Z1, 'ladrillo', LAD);
  caja(c1, d, 0, R, F, Z1, 'ladrillo', LAD);
  caja(c0, c1, 0, R, FC, Z1, 'ladrillo', LAD);
  caja(l, d, 0, R, Z2, B, 'ladrillo', LAD);

  // ---- parapets with coping ----
  const g = 0.22;
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, R, T - 0.08, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, T - 0.08, T, z0, z1, 'concreto', COP);
  };
  par(l, d, F, F + g);
  par(l, l + g, F + g, Z1);
  par(d - g, d, F + g, Z1);
  par(L, l + g, Z1, Z1 + g);
  par(d - g, D, Z1, Z1 + g);
  par(L, L + g, Z1 + g, Z2 - g);
  par(D - g, D, Z1 + g, Z2 - g);
  par(L, l + g, Z2 - g, Z2);
  par(d - g, D, Z2 - g, Z2);
  par(l, l + g, Z2, B - g);
  par(d - g, d, Z2, B - g);
  par(l, d, B - g, B);

  // ---- roof finish, stair head and skylights ----
  techo(L + g, D - g, Z1 + g, Z2 - g, R + 0.02, 'concreto', 0x8b8780);
  techo(l + g, d - g, F + g, Z1 + g, R + 0.03, 'concreto', 0x8b8780);
  techo(l + g, d - g, Z2 - g, B - g, R + 0.03, 'concreto', 0x8b8780);
  caja(8, 11.6, R, 15.15, 17, 22, 'ladrillo', LAD2);
  caja(7.9, 11.7, 15.15, 15.3, 16.9, 22.1, 'concreto', COP);
  pano('frente', 9.2, 10.1, R + 0.05, 15.05, 16.98, 'metal', 0x5b5650);
  caja(4, 6, R, R + 0.4, 12, 14, 'vidrio', VID);
  caja(13.6, 15.6, R, R + 0.4, 27, 29, 'vidrio', VID);

  // ---- main facade: brick wings with small windows ----
  const chica = (a0, a1, yc) => {
    ventana('frente', a0, a1, yc - 0.4, yc + 0.4, F, { vidrio: VOS, marco: MAR, grosor: 0.09, nx: 2, ny: 1 });
    caja(a0 - 0.08, a1 + 0.08, yc - 0.5, yc - 0.4, F - 0.09, F + 0.05, 'concreto', BEI);
  };
  for (let k = 0; k < N; k++) {
    const yc = k * H + 1.3;
    chica(3.7, 4.85, yc);
    chica(15.0, 16.15, yc);
  }
  // vertical joints / downpipes beside the windows
  caja(5.35, 5.45, 0, R, F - 0.06, F + 0.02, 'ladrillo', LAD2);
  caja(14.4, 14.5, 0, R, F - 0.06, F + 0.02, 'ladrillo', LAD2);

  // ---- central bay: beige pilasters, recessed glazing ----
  caja(c0 - 0.05, c0 + 0.35, 0, R, F - 0.12, FC + 0.05, 'concreto', BEI);
  caja(c1 - 0.35, c1 + 0.05, 0, R, F - 0.12, FC + 0.05, 'concreto', BEI);
  caja(9.8, 10.2, H, R, FC - 0.25, FC + 0.05, 'ladrillo', LAD);
  for (let k = 1; k < N; k++) {
    const y = k * H;
    ventana('frente', 8.5, 9.75, y + 0.6, y + 2.4, FC, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
    ventana('frente', 10.25, 11.5, y + 0.6, y + 2.4, FC, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });
    caja(8.45, 11.55, y + 0.46, y + 0.58, FC - 0.12, FC + 0.03, 'concreto', BEI);
  }
  // roof-edge floodlight
  caja(11.2, 11.5, 13.62, 13.82, F - 0.25, F + 0.02, 'metal', 0x6b5a4c);

  // ---- entrance ----
  caja(8.35, 11.65, 2.5, 2.72, F - 0.5, FC + 0.03, 'concreto', BEI);
  caja(8.45, 11.55, 0, 0.12, F - 0.1, FC + 0.03, 'concreto', 0x9a948a);
  ventana('frente', 8.55, 9.95, 0.12, 2.4, FC, { vidrio: 0x39434a, marco: OSC, grosor: 0.1, nx: 2, ny: 1 });
  ventana('frente', 10.15, 11.45, 0.7, 2.4, FC, { vidrio: VOS, marco: OSC, nx: 2, ny: 1 });
  caja(9.2, 9.24, 0.9, 1.4, FC - 0.12, FC + 0.02, 'metal', 0xb0aca4);
  // low plinth on the brick wings
  caja(l, c0 - 0.05, 0, 0.35, F - 0.05, F + 0.02, 'concreto', 0x8f7f70);
  caja(c1 + 0.05, d, 0, 0.35, F - 0.05, F + 0.02, 'concreto', 0x8f7f70);

  // ---- side facades (inferred) ----
  const lados = [['izq', L, l], ['der', D, d]];
  for (const [cara, p, pn] of lados) {
    for (let k = 0; k < N; k++) {
      const y = k * H;
      for (let i = 0; i < 6; i++) {
        const c = Z1 + 2.6 + i * 5.13;
        const w = i % 3 === 1 ? 0.6 : 1.25;
        const y0 = i % 3 === 1 ? y + 1.2 : y + 0.85;
        ventana(cara, c - w, c + w, y0, y + 2.3, p, { vidrio: VOS, marco: MAR, nx: i % 3 === 1 ? 1 : 3, ny: 1 });
      }
      ventana(cara, 2.5, 3.9, y + 0.9, y + 2.3, pn, { vidrio: VOS, marco: MAR, nx: 2, ny: 1 });
      ventana(cara, 38.2, 39.8, y + 0.9, y + 2.3, pn, { vidrio: VOS, marco: MAR, nx: 2, ny: 1 });
    }
    // beige vertical piers
    for (const z of [Z1 + 10.3, Z1 + 20.55]) {
      if (cara === 'izq') caja(p - 0.08, p + 0.02, 0, R, z - 0.15, z + 0.15, 'concreto', BEI);
      else caja(p - 0.02, p + 0.08, 0, R, z - 0.15, z + 0.15, 'concreto', BEI);
    }
  }

  // ---- back facade (inferred) ----
  for (let k = 0; k < N; k++) {
    const y = k * H;
    ventana('fondo', 3.0, 6.2, y + 0.75, y + 2.35, B, { vidrio: VOS, marco: MAR, nx: 3, ny: 1 });
    ventana('fondo', 13.6, 16.8, y + 0.75, y + 2.35, B, { vidrio: VOS, marco: MAR, nx: 3, ny: 1 });
    ventana('fondo', 8.0, 9.2, y + 1.1, y + 2.3, B, { vidrio: VOS, marco: MAR });
    ventana('fondo', 10.6, 11.8, y + 1.1, y + 2.3, B, { vidrio: VOS, marco: MAR });
  }
  caja(7.2, 7.5, 0, R, B - 0.02, B + 0.06, 'concreto', BEI);
  caja(12.3, 12.6, 0, R, B - 0.02, B + 0.06, 'concreto', BEI);
}
