export const medidas = { ancho: 12.7, fondo: 6.2, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd9d6cc, LATERAL = 0xc6c2b7, ZOCALO = 0x85868a, BORDE = 0xb9b7b0;
  const MARCO = 0xe6e6e2, VIDRIO = 0x4d5b66, OSCURO = 0x55595e, TEJA = 0x9a9c9b;
  const X0 = 0.1, X1 = 12.6, Z1 = 6.1, ZA = 1.95;   // main body
  const F0 = 1.25, F1 = 10.65, ZF = 0.2;            // projecting front body
  const H = 8.7, HP = 9.2;

  // Massing
  caja(X0, X1, 0, H, ZA, Z1, 'concreto', MURO);
  caja(F0, F1, 0, H, ZF, ZA + 0.05, 'concreto', MURO);

  // Parapets
  caja(F0, F1, H, HP, ZF, ZF + 0.15, 'concreto', MURO);
  caja(F0, F0 + 0.15, H, HP, ZF + 0.15, ZA + 0.15, 'concreto', MURO);
  caja(F1 - 0.15, F1, H, HP, ZF + 0.15, ZA + 0.15, 'concreto', MURO);
  caja(X0, F0, H, HP, ZA, ZA + 0.15, 'concreto', MURO);
  caja(F1, X1, H, HP, ZA, ZA + 0.15, 'concreto', MURO);
  caja(X0, X0 + 0.15, H, HP, ZA + 0.15, Z1, 'concreto', LATERAL);
  caja(X1 - 0.15, X1, H, HP, ZA + 0.15, Z1, 'concreto', LATERAL);
  caja(X0 + 0.15, X1 - 0.15, H, HP, Z1 - 0.15, Z1, 'concreto', LATERAL);

  // Parapet coping
  caja(F0 - 0.05, F1 + 0.04, HP, HP + 0.08, ZF - 0.08, ZF + 0.2, 'concreto', BORDE);
  caja(X0 - 0.05, X0 + 0.2, HP, HP + 0.08, ZA, Z1 + 0.05, 'concreto', BORDE);
  caja(X1 - 0.2, X1 + 0.05, HP, HP + 0.08, ZA, Z1 + 0.05, 'concreto', BORDE);
  caja(X0 + 0.2, X1 - 0.2, HP, HP + 0.08, Z1 - 0.2, Z1 + 0.05, 'concreto', BORDE);

  // Roof: front terrace and low-pitched corrugated sheets
  techo(F0 + 0.15, F1 - 0.15, ZF + 0.15, ZA + 0.15, H + 0.02, 'concreto', 0x8d8d89);
  inclinado(X0 + 0.15, X1 - 0.15, H + 0.03, ZA + 0.15, H + 0.4, Z1 - 0.15, 'metal', TEJA);
  for (let i = 1; i < 16; i++) {
    const x = X0 + 0.15 + i * (X1 - X0 - 0.3) / 16;
    inclinado(x - 0.04, x + 0.04, H + 0.06, ZA + 0.15, H + 0.43, Z1 - 0.15, 'metal', 0x7f8283);
  }

  // Roof stacks seen above the bridge
  for (const x of [3.1, 4.5, 8.4]) {
    caja(x, x + 0.5, H, 9.95, 3.4, 3.9, 'concreto', 0xcbc7bc);
    caja(x - 0.07, x + 0.57, 9.95, 10.1, 3.33, 3.97, 'concreto', 0x8b8781);
  }

  // Plinth and floor bands
  caja(F0 - 0.03, F1 + 0.03, 0, 0.5, ZF - 0.05, ZF + 0.05, 'concreto', ZOCALO);
  for (const y of [3.05, 5.9]) {
    caja(F0 - 0.03, F1 + 0.03, y, y + 0.16, ZF - 0.08, ZF + 0.05, 'concreto', BORDE);
    caja(X0, F0, y, y + 0.16, ZA - 0.04, ZA + 0.05, 'concreto', BORDE);
    caja(F1, X1, y, y + 0.16, ZA - 0.04, ZA + 0.05, 'concreto', BORDE);
  }

  // Ground floor: shutter, entrance and shop windows
  pano('frente', 1.7, 4.3, 0.05, 2.65, ZF - 0.07, 'metal', 0x8c9298);
  for (let i = 0; i < 12; i++) {
    const y = 0.15 + i * 0.21;
    caja(1.7, 4.3, y, y + 0.05, ZF - 0.1, ZF + 0.02, 'metal', 0x72787e);
  }
  caja(1.6, 4.4, 2.65, 2.85, ZF - 0.13, ZF + 0.02, 'metal', OSCURO);
  caja(4.95, 6.05, 0, 2.4, ZF - 0.09, ZF + 0.02, 'metal', OSCURO);
  ventana('frente', 5.05, 5.95, 1.2, 2.3, ZF - 0.09, {vidrio: VIDRIO, marco: MARCO, saliente: 0.04});
  caja(5.8, 5.88, 0.9, 1.1, ZF - 0.13, ZF - 0.08, 'metal', 0xc0c0bc);
  ventana('frente', 6.6, 8.25, 0.8, 2.55, ZF, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  ventana('frente', 8.65, 10.3, 0.8, 2.55, ZF, {vidrio: VIDRIO, marco: MARCO, nx: 2});

  // Upper floors of the main facade
  for (const y of [3.95, 6.75]) {
    rejilla(F0 + 0.2, F1 - 0.2, y, y + 1.4, 4, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, ZF, {vidrio: VIDRIO, marco: MARCO, nx: 2});
      caja(a0 - 0.06, a1 + 0.06, y0 - 0.1, y0, ZF - 0.1, ZF + 0.02, 'concreto', BORDE);
    }, {margenX: 0.3, margenY: 0});
  }

  // Set-back side bays
  for (const y of [1.1, 3.95, 6.75]) {
    ventana('frente', 0.4, 0.98, y, y + 1.3, ZA, {vidrio: VIDRIO, marco: MARCO});
    ventana('frente', 11.05, 12.2, y, y + 1.3, ZA, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }

  // Side facades: mostly blank, small windows
  for (const y of [4.1, 6.9]) {
    ventana('izq', 3.4, 4.5, y, y + 1.1, X0, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    ventana('der', 3.4, 4.5, y, y + 1.1, X1, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }

  // Back facade
  for (const y of [1.2, 4.05, 6.85]) {
    for (let i = 0; i < 4; i++) {
      if (y < 2 && i === 1) continue;
      const a = 1.0 + i * 3.05;
      ventana('fondo', a, a + 1.5, y, y + 1.2, Z1, {vidrio: VIDRIO, marco: MARCO, nx: 2});
    }
  }
  caja(4.3, 5.3, 0, 2.2, Z1 - 0.02, Z1 + 0.05, 'metal', OSCURO);

  // Downpipes
  caja(F1 + 0.02, F1 + 0.12, 0, H, ZA - 0.1, ZA + 0.02, 'metal', 0xa4a6a5);
  caja(6.6, 6.7, 0, H, Z1 - 0.02, Z1 + 0.08, 'metal', 0xa4a6a5);
}
