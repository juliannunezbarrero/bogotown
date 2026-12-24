"""Fichas a mano de La Alhambra, Malibú y El Batán. Lo demás lo decide datos.py con la aérea, Catastro y una semilla fija.
Familias de casa (dist/alhambra.js):
 hilera  dos aguas paralelas a la calle, segundo piso a plomo (Calle 121 # 51-1)
 escalon primer piso con teja hacia la calle y el segundo retirado, con aletas de ladrillo entre casas (Calle 114 # 51-13)
 culata  techo oscuro con la culata a la calle (Recreo de los Frailes)
 placa   cubierta plana o de teja gris detrás de una cornisa (Carrera 50A # 123A-59)
Cierres: rejas, teja (muro con caballete), garaje techado, muro con reja, baja (murete y cerca blanca), seto, abierto, comercio."""
rosa,naranja,claro,rojizo,tierra='#d795ae','#b5694a','#c4835f','#a85a48','#9c5a42'
CASAS={
 # Carrera 48 # 123-2 (mar 2024): esquina rosada con teja y seto recortado sobre murete rosado.
 '43072':dict(mat='panete',color=rosa,fam='hilera',dis=3,z='seto'),
 # Calle 118 # 53-65 (ene 2025): esquina de ladrillo con chimenea y rejas blancas corridas.
 '48675':dict(mat='ladrillo',z='rejas'),'8115':dict(mat='ladrillo',z='rejas',dis=0),
 # Calle 114 # 51-13 (ene 2025): blanca moderna con portón blanco bajo teja; al frente, hilera de ladrillo con aletas.
 '26465':dict(mat='panete',color='#f1f1ee',fam='placa',dis=2,z='teja'),'75082':dict(mat='ladrillo',fam='escalon',z='rejas'),
 '75197':dict(mat='ladrillo',fam='escalon',dis=0,z='rejas'),'75465':dict(mat='ladrillo',fam='escalon',dis=0,z='teja'),'84675':dict(mat='ladrillo',fam='escalon',dis=0,z='teja'),
 # Carrera 50A # 123A-59 (ene 2025): blancas con portones de reja blanca; una de ladrillo; seto alto sobre murete.
 '56099':dict(mat='panete',fam='placa',dis=0,z='rejas'),'76014':dict(mat='ladrillo',z='rejas'),'70073':dict(mat='panete',fam='hilera',z='seto'),'24681':dict(mat='panete',fam='hilera',z='garaje'),
 # Calle 112 # 47A-34 (ago 2012): un piso, ladrillo con prado abierto y, al frente, blancas con cerca de estacas sobre murete.
 '90483':dict(mat='ladrillo',fam='hilera',dis=0,z='abierto'),'74973':dict(mat='ladrillo',dis=0,z='abierto'),'53353':dict(mat='ladrillo',dis=0,z='abierto'),
 '8504':dict(mat='panete',dis=0,z='baja'),'91360':dict(mat='panete',dis=0,z='baja'),'35765':dict(mat='ladrillo',dis=0,z='abierto'),
 # Calle 126 # 51-54 (may 2024): blanca con garaje bajo teja.
 '25788':dict(mat='panete',fam='hilera',z='garaje'),
 # Calle 121 # 51-1 (ene 2025): hilera blanca corrida de dos pisos, cornisa de teja, muros con caballete y portones de reja.
 '17657':dict(mat='panete',color='#efece4',fam='hilera',dis=0,z='teja'),'51457':dict(mat='panete',color='#f3f1ec',z='teja'),'25373':dict(mat='panete',color='#f3f1ec',dis=1,z='rejas'),
 # Carrera 47A # 118-23 (ene 2025): blancas de teja con chimenea y reja blanca, junto a la portería de Santa María.
 '3470':dict(mat='panete',z='rejas',dis=0),'41509':dict(mat='panete',z='rejas',dis=0),
}
# Calle 123A # 47-83 (ene 2025), frente al Parque San Ambrosio: fila de locales de un piso con toldo y cajones de fruta.
for k,c in (('69265','#e8e2d4'),('22317','#dda23a'),('70288','#cfc8b8'),('29658','#d98e3e'),('20001','#e3ddcf')):CASAS[k]=dict(mat='panete',color=c,fam='placa',com=2,z='comercio')
CASAS.update({
 # Calle 122 # 49-1 (ene 2025): casa blanca de teja roja detrás de un muro blanco con caballete.
 # Calle 120 con Carrera 48 (ene 2025): esquina blanca con culatas de teja, prado abierto.
 '50015':dict(mat='panete',color='#f3f1ec',fam='escalon',z='abierto'),
 '17965':dict(mat='panete',color='#f1eee6',fam='hilera',z='teja'),
})
EDIFICIOS={
 # Calle 122 # 49-1 (ene 2025), costado norte: ladrillo claro con balcones y zócalo de jardineras.
 '28465':('terrazas',dict(c=claro,b='concreto',ch=0)),
 # Edificio Vimar, Carrera 53A # 119-24 (ene 2025): ladrillo rojizo con antepechos blancos y escalera de vidrio.
 '58940':('cintas',dict(c=rojizo,m=1,ch=0)),
 # Calle 122 # 50A-22 (ene 2025): ladrillo, ventanas de piso a techo con baranda.
 '95045':('vanos',dict(c=naranja,ch=1)),'42277':('terrazas',dict(c='#c08a72',ch=0)),
 # Carrera 48 # 123-2 (mar 2024): ladrillo claro con ventanas pareadas y primer piso retirado.
 '86531':('cintas',dict(c=claro,ch=1)),'78096':('cintas',dict(c=claro)),
 # Carrera 54 con Calle 125 (panorámica de jul 2021): bloques de ladrillo.
 '34871':('vanos',dict(c=naranja,ch=2)),'81611':('vanos',dict(c=naranja,ch=2)),'61073':('vanos',dict(c=naranja,ch=1)),'56035':('vanos',dict(c=naranja,ch=1)),'93554':('vanos',dict(c=naranja,ch=1)),'23899':('terrazas',dict(c=naranja,ch=2)),
}
# Los demás edificios de cuatro a siete pisos: ladrillo casi siempre, como en las cuadras vistas.
SORTEO=[(('cintas',naranja),6),(('vanos',naranja),5),(('terrazas',claro),4),(('cintas',claro),3),(('miradores',rojizo),2),(('vanos',tierra),2),(('sobrio','#dcd8cd'),3)]
AJENOS_FIJOS=set()
# Conjuntos y bodegas que no son casa en hilera: se quedan como estaban.
COMO_ESTAN={'24023','53491','21310','37711','7319','85415','28726','66449','27312','32184','12017'}
CIERRES=dict(
 alhambra=[('rejas',34),('teja',11),('garaje',15),('muro',10),('baja',13),('abierto',14),('seto',4)],
 malibu=[('teja',30),('rejas',28),('garaje',17),('muro',15),('seto',5),('abierto',5)],
 batan=[('rejas',36),('garaje',14),('muro',15),('teja',9),('abierto',14),('seto',8),('baja',4)],
 # Recreo de los Frailes, Carrera 53A # 124-49 (may 2024): cerca baja, prado y techo oscuro.
 frailes=[('baja',46),('rejas',26),('abierto',14),('seto',10)],
 comercio=[('comercio',8),('abierto',1)])
# Árboles nuevos por celda, donde hay poco margen de peso.
TOPE={'-9_-10':3,'-10_-10':6,'-10_-6':12}
# Porterías de calle cerrada: celda, x, z, giro, blanca. El cierre del lote se abre donde van.
PORTERIAS=[
 ['-9_-7',-2244,-1884.2,1.113,0], # Carrera 53A con Calle 118 (ene 2025): caseta de ladrillo con teja. La real queda en la otra esquina, sobre el andén.
 ['-8_-6',-1996.1,-1657.4,-.277,1], # Calle 114 # 51-13 (ene 2025): blanca; la real es más angosta.
 ['-7_-8',-1685,-2144,1.251,0], # Santa María, Carrera 47A # 118-23 (ene 2025); la caseta exacta no se alcanza a ver.
 ['-8_-7',-2020,-1950,1.17,1], # Carrera 51A con Calle 118 (ene 2025): caseta blanca con teja y portón de forja.
]
