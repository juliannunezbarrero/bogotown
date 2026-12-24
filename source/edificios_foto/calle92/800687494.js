export const medidas = { ancho: 24.9, fondo: 24.4, alto: 33.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0x98583f, L2 = 0xa3614a, L3 = 0x8a4e3a;
  const MARCO = 0x2b2623, OSC = 0x25323a, AZUL = 0x4f6f98, CLARO = 0xb9c5cb, GRIS = 0x8d8880;
  const G = 3.2, F = 2.75, N = 10;
  const R = G + N * F;   // roof slab, 30.7
  const P = R + 0.8;     // parapet, 31.5
  const B = 1.15;        // brick spandrel height
  const W = 1.2;         // main wall plane; the bays project up to z = 0
  const ZB = 23.85;

  // ---------- Main volumes ----------
  // Ground floor of the front slab, with the entrance recess
  caja(5.0, 12.8, 0, 2.7, W, 4.7, 'ladrillo', L);
  caja(16.2, 24.6, 0, 2.7, W, 4.7, 'ladrillo', L);
  caja(12.8, 16.2, 0, 2.7, 3.0, 4.7, 'ladrillo', L3);
  // Front slab, upper floors
  caja(5.0, 24.6, 2.7, R, W, 4.7, 'ladrillo', L);
  // Middle body, stepped in on the right
  caja(5.0, 23.6, 0, R, 4.7, 18.1, 'ladrillo', L);
  // Rear volumes, stepping outwards
  caja(2.6, 23.6, 0, R, 18.1, 19.7, 'ladrillo', L);
  caja(0.3, 24.6, 0, R, 19.7, ZB, 'ladrillo', L);
  // Taller blank brick block at the right front corner
  caja(22.3, 24.6, R, 32.3, W, 4.7, 'ladrillo', L);

  // ---------- Parapets ----------
  const par = (x0, x1, z0, z1) => caja(x0, x1, R, P, z0, z1, 'ladrillo', L);
  par(5.0, 22.3, W, 1.45);
  par(5.0, 5.25, 1.45, 18.1);
  par(2.6, 5.25, 18.1, 18.35);
  par(2.6, 2.85, 18.35, 19.7);
  par(0.3, 2.85, 19.7, 19.95);
  par(0.3, 0.55, 19.95, 23.6);
  par(0.3, 24.6, 23.6, ZB);
  par(24.35, 24.6, 19.7, 23.6);
  par(23.6, 24.35, 19.7, 19.95);
  par(23.35, 23.6, 4.7, 19.7);

  // ---------- Roof ----------
  techo(5.25, 22.3, 1.45, 4.7, R + 0.03, 'concreto', GRIS);
  techo(5.25, 23.35, 4.7, 18.35, R + 0.03, 'concreto', GRIS);
  techo(2.85, 23.35, 18.35, 19.95, R + 0.03, 'concreto', GRIS);
  techo(0.55, 24.35, 19.95, 23.6, R + 0.03, 'concreto', GRIS);
  caja(11.0, 17.0, R, 33.55, 9.0, 15.0, 'ladrillo', L3);
  caja(10.9, 17.1, 33.55, 33.7, 8.9, 15.1, 'concreto', GRIS);
  pano('frente', 13.4, 14.4, R + 0.05, R + 2.15, 8.97, 'metal', 0x55524e);

  // ---------- Projecting bays: solid cores ----------
  const A0 = 6.7, A1 = 11.4, D0 = 17.0, D1 = 22.3;
  caja(A0 + 0.2, A1 - 0.2, 2.95, P, 0.25, W, 'ladrillo', L3);
  caja(D0 + 0.2, D1 - 0.2, 2.95, P, 0.25, W, 'ladrillo', L3);
  // Pier between the centre and the right bay
  caja(16.6, 17.2, 2.7, P, 0.7, W, 'ladrillo', L);
  // Top bands
  caja(A0, A1, R, P, 0, W, 'ladrillo', L2);
  caja(D0, D1, R, P, 0, W, 'ladrillo', L2);
  caja(A1, 16.6, R, P, 0.8, W, 'ladrillo', L2);

  // Glass tones, from the lowest upper floor to the top
  const vIzq = [CLARO, OSC, OSC, OSC, OSC, AZUL, OSC, AZUL, OSC, CLARO];
  const vCen = [OSC, OSC, OSC, AZUL, AZUL, CLARO, AZUL, OSC, OSC, AZUL];
  const vDer = [OSC, OSC, OSC, OSC, AZUL, CLARO, AZUL, OSC, AZUL, OSC];

  for (let i = 0; i < N; i++) {
    const b = G + i * F;
    const y0 = b + B, y1 = b + F;
    const yb = i === 0 ? 2.95 : b;

    // Brick spandrels
    caja(A0, A1, yb, y0, 0, W, 'ladrillo', L2);
    caja(D0, D1, yb, y0, 0, W, 'ladrillo', L2);
    caja(A1, 16.6, i === 0 ? 2.7 : b, y0, 0.8, W, 'ladrillo', L2);

    // Ribbon windows of the main facade
    ventana('frente', A0 + 0.2, A1 - 0.2, y0, y1, 0.25, { vidrio: vIzq[i], marco: MARCO, nx: 2 });
    ventana('frente', A1 + 0.05, 16.6, y0, y1, W, { vidrio: vCen[i], marco: MARCO, nx: 2 });
    ventana('frente', D0 + 0.2, D1 - 0.2, y0, y1, 0.25, { vidrio: vDer[i], marco: MARCO, nx: 2 });
    // Glass returning around the bay corners
    ventana('izq', 0.28, W - 0.03, y0, y1, A0 + 0.2, { vidrio: vIzq[i], marco: MARCO });
    ventana('der', 0.28, W - 0.03, y0, y1, A1 - 0.2, { vidrio: vIzq[i], marco: MARCO });
    ventana('der', 0.28, W - 0.03, y0, y1, D1 - 0.2, { vidrio: vDer[i], marco: MARCO });

    // White curtains at the ends of the lower right windows
    if (i < 2) {
      pano('frente', D0 + 0.3, D0 + 0.85, y0 + 0.08, y1 - 0.08, 0.2, 'vidrio', 0xd5d5cf);
      pano('frente', D1 - 0.85, D1 - 0.3, y0 + 0.08, y1 - 0.08, 0.2, 'vidrio', 0xd5d5cf);
    }

    // Left side: large windows, small ones, then the rear volume
    const s0 = b + 0.8, s1 = b + 2.45;
    ventana('izq', 5.4, 7.7, s0, s1, 5.0, { vidrio: i % 3 === 1 ? AZUL : CLARO, marco: MARCO });
    ventana('izq', 11.0, 12.0, b + 1.2, b + 2.3, 5.0, { vidrio: OSC, marco: MARCO });
    ventana('izq', 20.9, 22.5, b + 0.95, b + 2.35, 0.3, { vidrio: i % 2 ? OSC : CLARO, marco: MARCO });

    // Right side
    ventana('der', 5.6, 8.1, s0, s1, 23.6, { vidrio: i % 3 === 0 ? AZUL : CLARO, marco: MARCO });
    ventana('der', 11.6, 12.9, b + 1.0, b + 2.35, 23.6, { vidrio: OSC, marco: MARCO });
    ventana('der', 21.0, 22.4, b + 0.95, b + 2.35, 24.6, { vidrio: OSC, marco: MARCO });

    // Back
    rejilla(2.0, 23.0, b + 0.95, b + 2.4, 4, 1, (a0, a1, c0, c1, k) => {
      ventana('fondo', a0, a1, c0, c1, ZB, { vidrio: (i + k) % 3 ? OSC : AZUL, marco: MARCO });
    }, { margenX: 1.2, margenY: 0 });
  }

  // ---------- Ground floor ----------
  // Recessed entrance, steps and glass doors
  caja(12.8, 16.2, 0, 0.3, 1.0, 3.0, 'concreto', 0x77706a);
  caja(12.6, 16.4, 0, 0.15, 0.5, 1.0, 'concreto', 0x837b74);
  ventana('frente', 12.9, 16.1, 0.3, 2.65, 3.0, { vidrio: 0x1c2529, marco: 0x1f1c1a, nx: 4 });
  // Brick jambs framing the entrance
  caja(12.4, 12.8, 0, 2.7, 0.9, W, 'ladrillo', L2);
  caja(16.2, 16.6, 0, 2.7, 0.9, W, 'ladrillo', L2);
  aviso('frente', 13.8, 15.2, 2.95, 3.3, 0.77, '42-39', { fondo: L2, tinta: 0x1d1512 });

  // Name lettering and dark service opening under the left bay
  aviso('frente', 7.0, 9.0, 1.85, 2.45, W - 0.03, 'El Cangual', { fondo: L, tinta: 0x18110f });
  ventana('frente', 9.5, 10.7, 0.1, 2.3, W, { vidrio: 0x171c1f, marco: 0x211d1b });

  // Low brick planters against the base
  const jardin = (x0, x1) => {
    caja(x0, x1, 0, 0.5, 0.35, W, 'ladrillo', L3);
    caja(x0 + 0.12, x1 - 0.12, 0.5, 0.8, 0.5, W, 'liso', 0x3c5230);
  };
  jardin(5.1, 9.2);
  jardin(20.2, 24.4);

  // Ground-floor openings on the sides and back
  ventana('der', 5.7, 7.6, 0.9, 2.5, 23.6, { vidrio: OSC, marco: MARCO, nx: 2 });
  ventana('der', 11.6, 12.9, 1.2, 2.4, 23.6, { vidrio: OSC, marco: MARCO });
  ventana('izq', 5.5, 7.6, 0.9, 2.5, 5.0, { vidrio: OSC, marco: MARCO, nx: 2 });
  ventana('izq', 11.0, 12.0, 1.2, 2.3, 5.0, { vidrio: OSC, marco: MARCO });
  pano('fondo', 10.8, 12.0, 0, 2.2, ZB + 0.03, 'metal', 0x4a4541);
  ventana('fondo', 14.0, 17.0, 1.0, 2.4, ZB, { vidrio: OSC, marco: MARCO, nx: 2 });

  // ---------- Rooftop railing over the left bay ----------
  baranda('frente', A0 + 0.1, A1 - 0.1, P, 0.15, { alto: 0.9, color: 0x4b4d4e, cada: 0.4 });
  baranda('izq', 1.4, 7.5, P, 5.12, { alto: 0.9, color: 0x4b4d4e, cada: 0.5 });
}
