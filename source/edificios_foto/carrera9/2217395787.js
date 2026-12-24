export const medidas = { ancho: 6.4, fondo: 30.7, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa5694a, BR2 = 0x98603f, GRIS = 0x9a9a90, OSC = 0x55504a, CUB = 0x807a72;
  const VID = 0x8fa3a3, MAR = 0x8d9791, BLA = 0xd8d8d2;

  // ---------- Front volume: tall, almost blank brick wall ----------
  caja(1.2, 6.2, 0, 7.2, 0, 9.5, 'ladrillo', BR);
  // tall part to the right of the corner notch
  const xa = 2.75, xb = 6.2, zf = 0, zb = 9.5, ya = 8.5, yb = 8.1;
  caja(xa, xb, 7.2, 7.9, zf, zb, 'ladrillo', BR);
  // gently sloping top (falls towards the right)
  cuad([xa, 7.9, zf], [xb, 7.9, zf], [xb, yb, zf], [xa, ya, zf], 'ladrillo', BR);
  cuad([xa, 7.9, zb], [xb, 7.9, zb], [xb, yb, zb], [xa, ya, zb], 'ladrillo', BR);
  cuad([xa, 7.9, zf], [xa, 7.9, zb], [xa, ya, zb], [xa, ya, zf], 'ladrillo', BR);
  cuad([xb, 7.9, zf], [xb, 7.9, zb], [xb, yb, zb], [xb, yb, zf], 'ladrillo', BR);
  cuad([xa, ya, zf], [xb, yb, zf], [xb, yb, zb], [xa, ya, zb], 'concreto', CUB);
  // thin dark coping line on the front edge
  cuad([xa, ya - 0.07, -0.02], [xb, yb - 0.07, -0.02], [xb, yb, -0.02], [xa, ya, -0.02], 'liso', OSC);
  cuad([xa, ya, -0.02], [xb, yb, -0.02], [xb, yb, 0], [xa, ya, 0], 'liso', OSC);

  // slender brick chimney blade at the left corner
  caja(1.2, 1.7, 7.2, 8.7, 0, 1.1, 'ladrillo', BR);
  caja(1.2, 1.7, 8.7, 8.75, 0, 1.1, 'concreto', GRIS);

  // corner window directly under the low roof of the notch
  ventana('frente', 1.72, 2.73, 5.15, 7.0, 0, { vidrio: VID, marco: MAR, grosor: 0.06, nx: 2, ny: 1 });
  caja(1.7, 2.75, 7.0, 7.26, -0.08, 0.3, 'metal', MAR);
  caja(1.68, 2.77, 5.05, 5.15, -0.09, 0.05, 'concreto', GRIS);
  techo(1.7, 2.75, 0.3, 9.5, 7.22, 'concreto', CUB);

  // ground floor, hidden behind the fence in the photos
  ventana('frente', 3.2, 5.5, 0.8, 2.3, 0, { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
  caja(3.15, 5.55, 0.7, 0.8, -0.08, 0.05, 'concreto', GRIS);
  caja(1.55, 2.45, 0, 2.15, -0.04, 0.05, 'metal', OSC);
  caja(1.2, 6.2, 0, 0.2, -0.03, 0.05, 'concreto', GRIS);

  // ---------- Low left wing, set back ----------
  caja(0, 1.2, 0, 2.6, 2.8, 9.5, 'ladrillo', BR2);
  caja(0, 1.2, 2.6, 2.75, 2.8, 9.5, 'concreto', GRIS);
  ventana('frente', 0.25, 0.95, 1.0, 2.2, 2.8, { vidrio: VID, marco: BLA });

  // ---------- Middle link beside the side patio ----------
  caja(1.2, 6.2, 0, 5.7, 9.5, 14.7, 'ladrillo', BR);
  caja(1.2, 6.2, 5.7, 6.0, 9.5, 14.7, 'concreto', GRIS);
  techo(1.25, 6.15, 9.55, 14.65, 6.02, 'concreto', CUB);
  for (let f = 0; f < 2; f++) {
    for (let i = 0; i < 2; i++) {
      const z = 10.2 + i * 2.2;
      ventana('izq', z, z + 1.5, 0.8 + f * 2.8, 2.3 + f * 2.8, 1.2, { vidrio: VID, marco: BLA, nx: 2, ny: 1 });
    }
  }

  // ---------- Rear two-storey block ----------
  caja(0.1, 6.28, 0, 6.6, 14.7, 21.7, 'ladrillo', BR);
  caja(0.1, 6.28, 6.6, 6.95, 14.7, 21.7, 'concreto', GRIS);
  techo(0.2, 6.18, 14.8, 21.6, 6.97, 'concreto', CUB);
  caja(4.9, 5.7, 6.95, 8.0, 17.2, 18.0, 'ladrillo', BR);
  caja(4.85, 5.75, 8.0, 8.12, 17.15, 18.05, 'concreto', GRIS);
  ventana('fondo', 1.7, 3.3, 3.9, 5.7, 21.7, { vidrio: VID, marco: BLA, nx: 3, ny: 2 });
  ventana('fondo', 4.1, 5.7, 3.9, 5.7, 21.7, { vidrio: VID, marco: BLA, nx: 3, ny: 2 });
  ventana('frente', 0.3, 1.0, 3.6, 5.4, 14.7, { vidrio: VID, marco: BLA, nx: 1, ny: 2 });

  // ---------- Low rear wings ----------
  caja(1.3, 6.3, 0, 2.7, 21.7, 26.7, 'ladrillo', BR2);
  caja(1.3, 6.3, 2.7, 2.85, 21.7, 26.7, 'concreto', GRIS);
  ventana('izq', 22.6, 25.6, 0.5, 2.3, 1.3, { vidrio: VID, marco: BLA, nx: 4, ny: 1 });

  caja(0.1, 6.35, 0, 2.9, 26.7, 30.5, 'ladrillo', BR);
  caja(0.1, 6.35, 2.9, 3.1, 26.7, 30.5, 'concreto', GRIS);
  ventana('fondo', 0.9, 2.5, 0.9, 2.3, 30.5, { vidrio: VID, marco: BLA, nx: 2, ny: 1 });
  ventana('fondo', 3.8, 5.4, 0.9, 2.3, 30.5, { vidrio: VID, marco: BLA, nx: 2, ny: 1 });
}
