export const medidas = { ancho: 20.2, fondo: 32.6, alto: 22.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xbab1a3, PIEDRA2 = 0xa9a093, MARCO = 0xc9d0d8, VID = 0x4a6078, VIDOSC = 0x2c3c52;
  const NEGRO = 0x24262a, TOLDO = 0x9c3446, TOLDO2 = 0x6e1f30, BLANCO = 0xe2e2e0, ROJO = 0xa8492f;
  const X0 = 3.4, X1 = 16.4, Z0 = 5, Z1 = 27;
  const YB = 4.5, H = 3.25, NP = 5, YT = 19.8, YP = 20.8;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, YT, Z0, Z1, 'concreto', PIEDRA);
  caja(X1, 19.6, 0, 4.3, Z0, Z1, 'concreto', PIEDRA2);
  caja(0.5, 15, 0, 4.2, Z1, 32.3, 'concreto', PIEDRA2);
  // stone band above the ground floor
  caja(X0 - 0.1, X1 + 0.1, 3.3, YB, Z0 - 0.1, Z0 + 0.1, 'concreto', PIEDRA);
  caja(X0 - 0.1, X0 + 0.1, 3.3, YB, Z0 + 0.1, Z1, 'concreto', PIEDRA);
  for (let i = 1; i < 9; i++) {
    const x = X0 + i * (X1 - X0) / 9;
    pano('frente', x - 0.012, x + 0.012, 3.8, YB, Z0 - 0.115, 'liso', 0x91897d);
  }
  pano('frente', X0, X1, 4.13, 4.15, Z0 - 0.115, 'liso', 0x91897d);
  pano('frente', 8.3, 11.55, 3.42, 3.76, Z0 - 0.12, 'vidrio', 0x23272c);

  // ---------- Office glazing: five floors ----------
  const fuera = { frente: -1, izq: -1, fondo: 1, der: 1 };
  function franja(cara, a0, a1, p, n, antepecho) {
    for (let f = 0; f < NP; f++) {
      const y = YB + f * H;
      ventana(cara, a0, a1, y + 0.03, y + 0.36, p, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.07, nx: n, ny: 1 });
      ventana(cara, a0, a1, y + 0.36, y + 2.25, p, { vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.07, nx: n, ny: 1 });
      if (antepecho && f < NP - 1) {
        ventana(cara, a0, a1, y + 2.25, y + H + 0.03, p, { vidrio: VIDOSC, marco: MARCO, grosor: 0.035, saliente: 0.05, nx: Math.max(1, Math.round(n / 2)), ny: 1 });
      }
    }
  }
  // main facade: 4 panes + louvred core + 4 panes
  franja('frente', X0 + 0.04, 8.3, Z0, 4, true);
  franja('frente', 11.55, X1 - 0.04, Z0, 4, true);
  // a few open hopper sashes
  const abiertas = [[1, 0, 11.55], [0, 2, 11.55], [2, 4, X0 + 0.04], [1, 4, X0 + 0.04], [2, 2, X0 + 0.04]];
  for (const [i, f, b] of abiertas) {
    const w = 1.2, xa = b + i * w + 0.08, y = YB + f * H;
    cuad([xa, y + 0.34, Z0 - 0.06], [xa + w - 0.12, y + 0.34, Z0 - 0.06], [xa + w - 0.12, y + 0.1, Z0 - 0.3], [xa, y + 0.1, Z0 - 0.3], 'metal', MARCO);
  }
  // left side: glazed corner, piers with narrow window strip, rear glazed bay
  franja('izq', Z0 + 0.04, 14.5, X0, 8, true);
  franja('izq', 15.7, 17.9, X0, 2, false);
  franja('izq', 19.1, Z1 - 0.5, X0, 6, true);
  caja(X0 - 0.25, X0 + 0.05, 3.3, YP, 14.5, 15.6, 'concreto', PIEDRA);
  caja(X0 - 0.25, X0 + 0.05, 3.3, YP, 18.0, 19.1, 'concreto', PIEDRA);
  // glazed corner posts
  caja(X0 - 0.07, X0 + 0.04, YB, YT, Z0 - 0.07, Z0 + 0.04, 'metal', MARCO);
  caja(X1 - 0.04, X1 + 0.07, YB, YT, Z0 - 0.07, Z0 + 0.04, 'metal', MARCO);
  // right side
  franja('der', Z0 + 0.04, 9.5, X1, 4, true);
  franja('der', 14.5, 16.7, X1, 2, false);
  franja('der', 20.5, 25.5, X1, 4, false);
  // back
  franja('fondo', X0 + 0.6, 8.3, Z1, 4, false);
  franja('fondo', 11.5, X1 - 0.6, Z1, 4, false);

  // ---------- Central core with louvres ----------
  caja(8.3, 11.55, 4.4, 22.8, 4.8, 9, 'concreto', PIEDRA);
  caja(8.3, 8.65, 4.4, 22.8, 4.5, 4.8, 'concreto', PIEDRA);
  caja(11.2, 11.55, 4.4, 22.8, 4.5, 4.8, 'concreto', PIEDRA);
  caja(8.65, 11.2, 20.9, 22.8, 4.5, 4.8, 'concreto', PIEDRA);
  pano('frente', 8.65, 11.2, 4.4, 20.9, 4.78, 'liso', 0x484d58);
  for (let y = 4.45; y < 20.8; y += 0.17) {
    caja(8.65, 11.2, y, y + 0.09, 4.63, 4.8, 'metal', 0x878d99);
  }

  // ---------- Parapet and roof ----------
  techo(X0 + 0.25, X1 - 0.25, Z0 + 0.25, Z1 - 0.25, YT + 0.02, 'concreto', 0x807d77);
  caja(X0 - 0.1, 8.3, YT, YP, Z0 - 0.12, Z0 + 0.25, 'concreto', PIEDRA);
  caja(11.55, X1 + 0.1, YT, YP, Z0 - 0.12, Z0 + 0.25, 'concreto', PIEDRA);
  caja(X0 - 0.1, X0 + 0.25, YT, YP, Z0 + 0.25, Z1, 'concreto', PIEDRA);
  caja(X1 - 0.25, X1 + 0.1, YT, YP, Z0 + 0.25, Z1, 'concreto', PIEDRA);
  caja(X0 + 0.25, X1 - 0.25, YT, YP, Z1 - 0.25, Z1, 'concreto', PIEDRA);
  baranda('frente', X0 + 0.1, 8.25, YP, Z0 + 0.08, { alto: 0.35, color: 0x8f949b, cada: 1.2 });
  baranda('frente', 11.6, X1 - 0.1, YP, Z0 + 0.08, { alto: 0.35, color: 0x8f949b, cada: 1.2 });
  baranda('izq', Z0 + 0.3, Z1 - 0.3, YP, X0 + 0.08, { alto: 0.35, color: 0x8f949b, cada: 1.8 });
  caja(8.3, 11.55, YT, 22.2, 9, 13, 'concreto', PIEDRA2);
  pano('der', 10.2, 11.2, YT + 0.05, YT + 2.1, 11.57, 'metal', 0x5c6066);
  for (let i = 0; i < 3; i++) {
    caja(5.2, 6.8, YT, YT + 1.1, 15 + i * 2.6, 16.6 + i * 2.6, 'metal', 0xa5a8aa);
    caja(12.6, 14, YT, YT + 0.9, 16 + i * 2.6, 17.4 + i * 2.6, 'metal', 0x999c9e);
  }

  // ---------- Ground floor behind the terrace ----------
  ventana('frente', 3.6, 9.2, 0.85, 3.1, Z0, { vidrio: 0x2b3134, marco: 0x3a3a3a, nx: 5, ny: 1 });
  ventana('frente', 9.3, 11.3, 0.85, 3.1, Z0, { vidrio: 0x343b3e, marco: 0x55504a, grosor: 0.1, nx: 2, ny: 1 });
  ventana('frente', 11.4, 19.4, 0.85, 3.1, Z0, { vidrio: 0x2b3134, marco: 0x3a3a3a, nx: 7, ny: 1 });
  for (let i = 0; i < 3; i++) {
    ventana('izq', 6 + i * 2.8, 8.3 + i * 2.8, 0.9, 3, X0, { vidrio: 0x2e363a, marco: 0x55585c, nx: 2 });
    ventana('izq', 19.3 + i * 2.4, 21.3 + i * 2.4, 0.9, 3, X0, { vidrio: 0x2e363a, marco: 0x55585c, nx: 2 });
    ventana('der', 9 + i * 6, 11 + i * 6, 1.6, 2.9, 19.6, { vidrio: 0x2e363a, marco: 0x55585c, nx: 2 });
    ventana('fondo', 1.8 + i * 4.4, 4.4 + i * 4.4, 1.1, 3, 32.3, { vidrio: 0x2e363a, marco: 0x55585c, nx: 3 });
  }
  techo(0.6, 14.9, Z1 + 0.05, 32.2, 4.22, 'concreto', 0x807d77);

  // right wing: coping and black slatted screen on top
  caja(X1 + 0.1, 19.65, 4.2, 4.38, Z0 - 0.08, Z0 + 0.3, 'concreto', PIEDRA);
  for (let i = 0; i < 12; i++) {
    const x = 16.65 + i * 0.25;
    caja(x, x + 0.1, 4.3, 5.75, Z0 + 0.12, Z0 + 0.24, 'metal', NEGRO);
  }
  caja(16.5, 19.55, 5.65, 5.77, Z0 + 0.1, Z0 + 0.26, 'metal', NEGRO);
  for (let i = 0; i < 16; i++) {
    const z = 5.4 + i * 0.35;
    caja(19.42, 19.54, 4.3, 5.75, z, z + 0.12, 'metal', NEGRO);
  }
  caja(19.4, 19.55, 5.65, 5.77, 5.2, 10.8, 'metal', NEGRO);

  // ---------- Front terrace ----------
  caja(0.3, 18.4, 0, 0.14, 0.22, 0.55, 'ladrillo', 0x7c4a3a);
  caja(0.3, 18.2, 0.14, 0.3, 0.34, 0.55, 'liso', ROJO);
  caja(0.3, 19.7, 0, 0.82, 0.55, Z0, 'liso', NEGRO);
  caja(18.5, 19.7, 0, 0.32, 0.25, 0.55, 'liso', 0x303236);
  techo(0.35, 19.65, 1.4, Z0, 0.835, 'liso', 0x6b5a4c);
  // ventilation grilles in the plinth
  for (let g = 0; g < 2; g++) {
    for (let i = 0; i < 4; i++) {
      pano('frente', 5.6 + g * 6.4, 8.8 + g * 6.4, 0.4 + i * 0.09, 0.44 + i * 0.09, 0.535, 'metal', 0x3d4045);
    }
  }
  caja(18.1, 18.35, 0.36, 0.72, 0.49, 0.56, 'liso', 0xd5d5d0);
  // frosted glass panels
  caja(0.35, 19.3, 0.82, 1.38, 0.66, 0.7, 'vidrio', 0x93a5a3);
  caja(0.35, 19.3, 1.37, 1.41, 0.64, 0.72, 'metal', 0xb4bcbc);
  for (let i = 0; i <= 12; i++) {
    const x = 0.35 + i * 18.91 / 12;
    caja(x, x + 0.04, 0.82, 1.4, 0.63, 0.7, 'metal', 0xc3c8c8);
  }
  // planter hedge
  for (let i = 0; i < 38; i++) {
    const x = 0.4 + i * 0.495;
    const t = 2.02 + ((i * 7) % 5) * 0.035;
    const d = ((i * 3) % 4) * 0.025;
    caja(x, x + 0.495, 0.82, t, 0.76 + d, 1.25, 'liso', [0x2f3d24, 0x37462a, 0x293620][(i * 5) % 3]);
  }
  // terrace sides
  baranda('izq', 0.7, Z0, 0.82, 0.38, { alto: 1.5, color: 0xb4bcbc, vidrio: 0x93a5a3 });
  baranda('der', 0.7, Z0, 0.82, 19.62, { alto: 1.5, color: 0xb4bcbc, vidrio: 0x93a5a3 });
  caja(19.35, 19.6, 0.82, 2.75, 0.62, 0.85, 'liso', BLANCO);

  // ---------- Burgundy awning ----------
  const tx0 = 2.6, tx1 = 19.4, tzF = 1.3, tyF = 2.72, tzB = 4.9, tyB = 3.42;
  cuad([tx0, tyF, tzF], [tx1, tyF, tzF], [tx1, tyB, tzB], [tx0 + 0.5, tyB, tzB], 'liso', TOLDO);
  for (let i = 1; i < 12; i++) {
    const x = tx0 + i * (tx1 - tx0) / 12;
    const xb = tx0 + 0.5 + i * (tx1 - tx0 - 0.5) / 12;
    cuad([x, tyF + 0.012, tzF], [x + 0.035, tyF + 0.012, tzF], [xb + 0.035, tyB + 0.012, tzB], [xb, tyB + 0.012, tzB], 'liso', 0x842a3a);
  }
  caja(tx0, tx1, tyF - 0.09, tyF + 0.03, tzF - 0.08, tzF + 0.04, 'metal', BLANCO);
  pano('frente', tx0, tx1, tyF - 0.45, tyF - 0.08, tzF - 0.04, 'liso', TOLDO2);
  pano('fondo', tx0, tx1, tyF - 0.45, tyF - 0.08, tzF - 0.03, 'liso', TOLDO2);
  caja(tx0 + 0.4, 19.6, tyB - 0.04, tyB + 0.14, 4.7, 5.0, 'metal', BLANCO);
  // side arms and posts
  cuad([tx1, tyF, tzF], [tx1, tyB, tzB], [tx1, tyB - 0.16, tzB], [tx1, tyF - 0.16, tzF], 'metal', BLANCO);
  cuad([tx0, tyF, tzF], [tx0 + 0.5, tyB, tzB], [tx0 + 0.5, tyB - 0.16, tzB], [tx0, tyF - 0.16, tzF], 'metal', BLANCO);
  for (let i = 0; i < 5; i++) {
    const x = tx0 + 0.05 + i * (tx1 - tx0 - 0.18) / 4;
    caja(x, x + 0.08, 0.82, tyF, tzF - 0.02, tzF + 0.06, 'metal', 0xb9bcbd);
  }
}
