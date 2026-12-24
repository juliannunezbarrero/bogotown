export const medidas = { ancho: 9.1, fondo: 24.1, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e3, BLANCO2 = 0xd6d6d2, LATERAL = 0xcfcdc7;
  const MADERA = 0x3f2723, MADERA2 = 0x4d302a, OSCURO = 0x2a1b19;
  const VIDRIO = 0x8c9aa0, REJA = 0xe4e2da, GRIS = 0x85847f;
  const W = 9.0, ZF = 15.3, ZB = 24.1, WB = 4.2;

  // ---------- Main massing ----------
  caja(0, W, 0, 2.5, 1.0, ZF, 'concreto', LATERAL);          // recessed ground floor
  caja(0, W, 2.5, 3.88, 0.1, ZF, 'concreto', BLANCO);        // rough white band, overhanging
  caja(0, W, 3.88, 5.45, 0.55, ZF, 'concreto', LATERAL);     // upper floor
  caja(0, W, 5.45, 5.65, 0.3, ZF, 'concreto', LATERAL);      // roof slab
  techo(0.2, W - 0.2, 0.4, ZF - 0.2, 5.67, 'concreto', GRIS);

  // Party walls beside the recessed ground floor
  caja(0, 0.14, 0, 2.5, 0.12, 1.0, 'concreto', BLANCO);
  caja(W - 0.14, W, 0, 2.5, 0.12, 1.0, 'concreto', BLANCO);

  // ---------- Front parapet and cornice ----------
  caja(0, W, 5.45, 6.02, 0.03, 0.3, 'concreto', BLANCO);
  caja(0, W, 6.02, 6.12, 0.0, 0.34, 'concreto', BLANCO2);
  caja(0.02, W - 0.02, 5.38, 5.45, 0.1, 0.55, 'liso', OSCURO);

  // Side and rear parapets
  caja(0, 0.16, 5.65, 5.95, 0.34, ZF, 'concreto', LATERAL);
  caja(W - 0.16, W, 5.65, 5.95, 0.34, ZF, 'concreto', LATERAL);
  caja(0.16, W - 0.16, 5.65, 5.95, ZF - 0.16, ZF, 'concreto', LATERAL);

  // ---------- Upper floor: continuous dark timber strip ----------
  const zu = 0.38;
  caja(0, W, 3.88, 5.38, zu, 0.55, 'liso', MADERA);
  caja(0, W, 3.86, 3.97, 0.02, zu + 0.02, 'concreto', BLANCO2);  // white sill
  caja(0.12, W - 0.12, 5.2, 5.28, zu - 0.05, zu, 'liso', MADERA2);
  caja(0, 0.1, 3.97, 5.38, 0.14, zu, 'liso', MADERA);
  caja(W - 0.1, W, 3.97, 5.38, 0.14, zu, 'liso', MADERA);

  // Three panes + timber panel + three panes
  const grupos = [0.3, 5.0];
  for (let g = 0; g < 2; g++) {
    const x0 = grupos[g];
    for (let i = 0; i < 3; i++) {
      const a = x0 + i * 1.235, b = a + 1.2;
      ventana('frente', a, b, 4.0, 5.18, zu, {
        vidrio: g === 0 ? VIDRIO : 0xa7aaa5, marco: MADERA2, grosor: 0.07, saliente: 0.07
      });
      // White security grille
      const n = 8;
      for (let k = 0; k < n; k++) {
        const x = a + 0.07 + (k + 0.5) * (1.06 / n);
        caja(x - 0.009, x + 0.009, 4.07, 5.11, zu - 0.045, zu, 'liso', REJA);
        const y = k % 2 === 0 ? 4.36 : 4.72;
        caja(x - 0.028, x + 0.028, y, y + 0.09, zu - 0.052, zu, 'liso', REJA);
      }
      // Pale horizontal blinds behind the right-hand group
      if (g === 1) {
        for (let k = 0; k < 6; k++) {
          const y = 4.14 + k * 0.165;
          caja(a + 0.07, b - 0.07, y, y + 0.06, zu - 0.03, zu, 'liso', 0xc5c3b9);
        }
      }
    }
  }
  // Joints of the central timber panel
  for (let k = 0; k < 4; k++) {
    const x = 4.13 + k * 0.245;
    caja(x - 0.012, x + 0.012, 3.97, 5.2, zu - 0.02, zu, 'liso', OSCURO);
  }

  // Small spouts on the white band
  caja(2.68, 2.74, 3.42, 3.5, 0.0, 0.1, 'liso', BLANCO2);
  caja(7.2, 7.26, 3.42, 3.5, 0.0, 0.1, 'liso', BLANCO2);
  // Downpipe at the left edge
  caja(0.03, 0.1, 0, 3.86, 0.03, 0.12, 'liso', BLANCO2);

  // ---------- Ground floor: timber garage front and entrance ----------
  caja(0.14, 5.45, 0, 2.5, 0.92, 1.0, 'liso', OSCURO);
  for (let k = 0; k < 28; k++) {
    const x = 0.2 + k * 0.162;
    caja(x, x + 0.105, 0.06, 2.32, 0.87, 0.92, 'liso', k % 2 ? MADERA : MADERA2);
  }
  caja(0.14, W - 0.14, 2.34, 2.5, 0.84, 0.92, 'liso', OSCURO);
  caja(2.4, 2.46, 0, 2.34, 0.84, 0.92, 'liso', OSCURO);
  // Entrance door
  caja(4.76, 5.4, 0.03, 2.3, 0.86, 0.92, 'liso', MADERA2);
  caja(4.84, 4.89, 0.95, 1.2, 0.81, 0.86, 'metal', 0xa8a49a);
  caja(4.95, 5.25, 2.37, 2.47, 0.82, 0.84, 'liso', 0xb9b5a8); // house number plate

  // Large living-room window
  caja(5.45, W - 0.14, 2.3, 2.5, 0.92, 1.0, 'liso', OSCURO);
  ventana('frente', 5.55, 8.8, 0.6, 2.3, 1.0, {
    vidrio: 0xa3aaa8, marco: OSCURO, grosor: 0.09, saliente: 0.08, nx: 3, ny: 1
  });
  // Stone planter
  caja(5.5, W - 0.14, 0, 0.5, 0.5, 1.0, 'concreto', 0xa39a86);
  caja(5.46, W - 0.14, 0.5, 0.56, 0.46, 1.0, 'concreto', 0xb9b09c);

  // ---------- Rear wing ----------
  caja(0, WB, 0, 5.4, ZF, ZB, 'concreto', LATERAL);
  techo(0.15, WB - 0.15, ZF + 0.05, ZB - 0.15, 5.42, 'concreto', GRIS);
  caja(0, 0.15, 5.4, 5.65, ZF, ZB, 'concreto', LATERAL);
  caja(WB - 0.15, WB, 5.4, 5.65, ZF, ZB, 'concreto', LATERAL);
  caja(0.15, WB - 0.15, 5.4, 5.65, ZB - 0.15, ZB, 'concreto', LATERAL);

  // Rear windows (set slightly inside the lot line by a small projection)
  const atras = { vidrio: VIDRIO, marco: MADERA2, nx: 2, saliente: 0.03 };
  ventana('fondo', 0.8, 3.4, 3.7, 5.0, ZB - 0.0, { ...atras, saliente: 0.01 });
  ventana('fondo', 0.8, 3.4, 0.9, 2.2, ZB - 0.0, { ...atras, saliente: 0.01 });
  // Patio-facing walls
  ventana('fondo', 5.2, 8.2, 3.7, 5.0, ZF, { ...atras, nx: 3 });
  ventana('fondo', 5.2, 8.2, 0.08, 2.3, ZF, { ...atras, nx: 3 });
  for (let k = 0; k < 3; k++) {
    const z = 16.2 + k * 2.6;
    ventana('der', z, z + 1.7, 3.7, 5.0, WB, atras);
    ventana('der', z, z + 1.7, 0.9, 2.2, WB, atras);
  }

  // ---------- Satellite dish ----------
  const cx = 1.05, cy = 6.62, cz = 0.62, r = 0.36;
  caja(cx - 0.14, cx + 0.14, 5.65, 5.71, cz - 0.14, cz + 0.14, 'metal', 0x77756f);
  caja(cx - 0.025, cx + 0.025, 5.65, cy + 0.01, cz - 0.025, cz + 0.025, 'metal', 0x6b6863);
  const pt = (ang) => [cx + r * Math.cos(ang), cy + r * 0.32 * Math.sin(ang), cz + r * 0.94 * Math.sin(ang)];
  for (let k = 0; k < 6; k++) {
    const t = k * Math.PI / 3;
    cuad([cx, cy, cz], pt(t), pt(t + Math.PI / 6), pt(t + Math.PI / 3), 'liso', 0xd9d9d4);
  }
  caja(cx - 0.012, cx + 0.012, cy - 0.02, 6.92, cz - 0.012, cz + 0.012, 'metal', 0x55524d);
  caja(cx - 0.05, cx + 0.07, 6.9, 6.99, cz - 0.05, cz + 0.05, 'liso', 0xa07a3c);
}
