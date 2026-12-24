export const medidas = { ancho: 11.6, fondo: 40.1, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xc9c8c1, OCRE = 0xc99a55, BASE = 0x8d8c86, BLANCO = 0xe4e3dc;
  const VID = 0x3f4f59, ROJO = 0xa84b40, CUB = 0x85837d, OSC = 0x4a4d4f;
  const X0 = 0.2, X1 = 10.0, Z0 = 0.95, ZM = 24.8, Z1 = 39.0, H = 6.8;

  // Main volumes: pale front body, ochre rear body
  caja(X0, X1, 0, H, Z0, ZM, 'liso', GRIS);
  caja(X0, X1, 0, H, ZM, Z1, 'liso', OCRE);
  // Shallow volumes on the right side
  caja(X1, 10.8, 0, H, 10.3, 14.6, 'liso', GRIS);
  caja(X1, 10.8, 0, H, 25.0, 30.8, 'liso', OCRE);

  // Roof and parapets
  techo(X0, X1, Z0, Z1, H + 0.02, 'concreto', CUB);
  const P = H + 0.65;
  caja(X0, X1, H, P, Z0, Z0 + 0.2, 'liso', GRIS);
  caja(X0, X1, H, P, Z1 - 0.2, Z1, 'liso', OCRE);
  caja(X0, X0 + 0.2, H, P, Z0 + 0.2, ZM, 'liso', GRIS);
  caja(X0, X0 + 0.2, H, P, ZM, Z1 - 0.2, 'liso', OCRE);
  caja(X1 - 0.2, X1, H, P, Z0 + 0.2, ZM, 'liso', GRIS);
  caja(X1 - 0.2, X1, H, P, ZM, Z1 - 0.2, 'liso', OCRE);
  // Copings
  caja(X0 - 0.08, X1 + 0.08, P, P + 0.12, Z0 - 0.08, Z0 + 0.26, 'concreto', BLANCO);
  caja(X0 - 0.08, X1 + 0.08, P, P + 0.12, Z1 - 0.26, Z1 + 0.08, 'concreto', BLANCO);
  caja(X0 - 0.08, X0 + 0.26, P, P + 0.12, Z0 + 0.26, Z1 - 0.26, 'concreto', BLANCO);
  caja(X1 - 0.26, X1 + 0.08, P, P + 0.12, Z0 + 0.26, Z1 - 0.26, 'concreto', BLANCO);

  // Stair housing and rooftop equipment
  caja(3.4, 6.6, H, 9.1, 17, 21, 'liso', GRIS);
  caja(3.3, 6.7, 9.1, 9.2, 16.9, 21.1, 'concreto', BLANCO);
  pano('frente', 4.5, 5.4, H + 0.05, 8.85, 16.98, 'metal', OSC);
  caja(6.5, 8.0, H, 7.9, 28, 29.6, 'metal', 0xa7aaa9);

  // Plinth and floor bands
  caja(X0 - 0.06, 3.9, 0, 0.5, Z0 - 0.06, Z0, 'concreto', BASE);
  caja(6.3, X1 + 0.06, 0, 0.5, Z0 - 0.06, Z0, 'concreto', BASE);
  caja(X0 - 0.06, X0, 0, 0.5, Z0, Z1, 'concreto', BASE);
  caja(X1, X1 + 0.06, 0, 0.5, Z0, Z1, 'concreto', BASE);
  caja(X0, X1, 0, 0.5, Z1, Z1 + 0.06, 'concreto', BASE);
  caja(X0 - 0.06, X1 + 0.06, 3.3, 3.5, Z0 - 0.07, Z0, 'concreto', BLANCO);
  caja(X0 - 0.07, X0, 3.3, 3.5, Z0, Z1, 'concreto', BLANCO);
  caja(X1, X1 + 0.07, 3.3, 3.5, Z0, Z1, 'concreto', BLANCO);
  caja(X0, X1, 3.3, 3.5, Z1, Z1 + 0.07, 'concreto', BLANCO);

  const vent = (cara, a, b, y0, y1, p) => {
    ventana(cara, a, b, y0, y1, p, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  };

  // Main facade
  const ejes = [1.7, 3.95, 6.25, 8.5];
  for (let i = 0; i < ejes.length; i++) {
    const c = ejes[i];
    vent('frente', c - 0.75, c + 0.75, 4.25, 5.95, Z0);
    caja(c - 0.88, c + 0.88, 4.1, 4.22, Z0 - 0.12, Z0, 'concreto', BLANCO);
  }
  vent('frente', 0.9, 3.1, 1.0, 2.7, Z0);
  vent('frente', 7.1, 9.3, 1.0, 2.7, Z0);
  caja(0.78, 3.22, 0.86, 0.98, Z0 - 0.12, Z0, 'concreto', BLANCO);
  caja(6.98, 9.42, 0.86, 0.98, Z0 - 0.12, Z0, 'concreto', BLANCO);

  // Entrance and small red canopy
  ventana('frente', 4.1, 6.1, 0.12, 2.65, Z0, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  caja(3.9, 6.3, 0, 0.12, 0.3, Z0, 'concreto', BASE);
  caja(3.8, 6.4, 2.8, 2.92, 0.05, Z0, 'metal', ROJO);
  inclinado(3.8, 6.4, 2.92, 0.05, 3.25, Z0, 'metal', ROJO);

  // Side facades
  for (let i = 0; i < 11; i++) {
    const c = 2.8 + i * 3.44;
    vent('izq', c - 0.75, c + 0.75, 1.0, 2.7, X0);
    vent('izq', c - 0.75, c + 0.75, 4.25, 5.95, X0);
    const enA = c > 9.4 && c < 15.5;
    const enB = c > 24.1 && c < 31.7;
    if (!enA && !enB) {
      vent('der', c - 0.75, c + 0.75, 1.0, 2.7, X1);
      vent('der', c - 0.75, c + 0.75, 4.25, 5.95, X1);
    }
  }
  const salientes = [12.45, 26.5, 29.3];
  for (let i = 0; i < salientes.length; i++) {
    const c = salientes[i];
    vent('der', c - 0.75, c + 0.75, 1.0, 2.7, 10.8);
    vent('der', c - 0.75, c + 0.75, 4.25, 5.95, 10.8);
  }

  // Rear facade
  for (let i = 0; i < ejes.length; i++) {
    const c = ejes[i];
    vent('fondo', c - 0.7, c + 0.7, 4.25, 5.95, Z1);
    if (i !== 1) vent('fondo', c - 0.7, c + 0.7, 1.0, 2.7, Z1);
  }
  pano('fondo', 3.45, 4.45, 0.05, 2.45, Z1 + 0.08, 'metal', OSC);

  // Downpipes
  caja(X0 - 0.1, X0, 0, H, ZM - 0.06, ZM + 0.06, 'metal', 0x9b9d9b);
  caja(X1, X1 + 0.1, 0, H, 20.7, 20.82, 'metal', 0x9b9d9b);
}
