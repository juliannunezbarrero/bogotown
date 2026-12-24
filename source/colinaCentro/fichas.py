"""Ficha por predio de Colina Campestre centro (punto 47b, de la 138 a la 146): tipo, pisos corregidos, cubierta y cerramiento.
Los tipos están en dist/colinaCentro.js, tabla `propios`. Lo visto en la calle lleva dirección y fecha; 'aérea' es la imagen de Esri.
Pisos: Catastro, salvo donde se corrige. La escribe `source/colina/datos.py colinaCentro` en dist/colinaCentroDatos.js."""
_=lambda tipo,ids,**o:{k:(tipo,dict(o)) for k in ids.split()}
TORRES={
 # --- Alrededor del Parque La Colina y el Parque San Lorenzo ---
 # Mirador de San Luis (Cra. 58D # 146-99, ene 2025): ladrillo claro, cajones de balcón con marco crema, buitrones de ladrillo oscuro.
 **_('ccMirador','11874 11875 11876 11877 11878'),
 # Paseo de Santa Catalina (Av. las Villas, ene 2025): 18 pisos, balcones grises corridos al centro y en las esquinas; pérgola y seto.
 **_('ccCatalina','82918 82921'),**_('ccSalon','82919 82920 82923',pisos=1),**_('ccSalon','82922',pisos=2),
 # Los Caminos de San Lorenzo II (Cl. 146 # 58-99, ene 2025): ladrillo con cuerpos ocres rematados en arco de vidrio.
 **_('ccArcos','87019 87020'),
 # Los Caminos de San Lorenzo I (Cl. 146 # 58-13, ene 2025): ladrillo rojo con entrepaños blancos.
 **_('ccLorenzo','87021 87022'),
 # Alameda de Santa Clara I (desde la plazoleta del parque, nov 2025): pañete arena, antepechos blancos y teja verde.
 **_('ccArena','15971',techos=16,mira=(-1,0)),
 # Alameda de Santa Clara II y III (Cra. 57A # 145-80, ene 2025): ladrillo y cuerpos ocres con culata, teja verde.
 **_('ccAlameda','87018 41671 45770 45771',techos=16),**_('ccSalon','45772',pisos=1),
 # --- De la 58D a la 58, al sur de la 145 ---
 # Quintas de la Colina (Cra. 58D # 143-99, ene 2025): tres pisos, culatas con celosía de madera, balcones crema; seto con machones.
 **_('ccQuintas','15968 15969 15970',techos=5),
 # Imoval V (misma vista): ocho pisos de ladrillo, ventana corrida blanca.
 **_('ccImoval','20077'),
 # Colinas de Atenas (Cl. 145 # 58-94, ene 2025): ladrillo, franja ocre y paño crema con ventana de piso a techo.
 **_('ccAtenas','87008 87009 87010'),
 # Eucaliptos (Av. las Villas # 138-99, ene 2025): trece pisos de ladrillo con franjas grises. Urapanes: tres pisos, culatas crema.
 **_('ccEucaliptos','87016'),**_('ccSalon','87017',pisos=1),
 **_('ccUrapanes','87011 87013 87014 87015 91118',techos=1),**_('ccSalon','87012',pisos=1),
 # Ciudad Privada Athenas (aérea) y Acrópolis (Cra. 58C # 142-28, ene 2025): ladrillo rojo, columna de ventanas chicas y paños crema.
 **_('ccAthenas','20079 20080 91112 91113'),**_('ccAcropolis','91114 91115',mira=(-1,0)),**_('ccSalon','91116 91117',pisos=1),
 # Argenta 138 (91119 a 91121) ya tiene modelo desde fotos en source/edificios_foto/torres: no se toca.
 # Apolo, Diana, Venus (Cl. 138, nov 2025): seis pisos de ladrillo rojo, balcones crema en las puntas, buitrones altos y escalinata.
 **_('ccApolo','91109 91110 91111'),**_('ccApolo','91108'),
 # Local de cubierta verde de la 138 con 58D (aérea; OSM: gimnasio).
 **_('ccLocal','20078'),
 # --- Entre la 58 y la 57 ---
 # Quintas de Sevilla (Av. las Villas # 138-99, ene 2025): casas de ladrillo claro detrás de un seto alto.
 **_('ccSevilla','87023 87024 87025 87026 87027 87028 45781 45782 45783',techos=3),
 # Bosques de la Colina (Cl. 145 # 57-1, ene 2025): seis pisos, balcones macizos en la esquina y pérgola de vidrio en la azotea.
 **_('ccBosques','45780'),
 # Suralá II (Cra. 57 # 138-98, ene 2025): cinco pisos de ladrillo rojo, ventanas anchas, machones que suben.
 **_('ccSurala','45761 45762 45765 45766 45767'),**_('ccSalon','45763 45764',pisos=1),
 # Suralá I y Segovia (Cra. 57 # 138-54, ene 2025): seis pisos de ladrillo jaspeado, ventanas en caja y balcones hundidos.
 **_('ccSegovia','49901 49902'),**_('ccSegovia','45760 49903 49898'),**_('ccSalon','49899 49900 49904 49905',pisos=1),
 # Bosque de Casigua (Cra. 57 # 138-12, ene 2025): ladrillo oscuro, vidrio corrido entre losas blancas, buitrones de concreto.
 **_('ccCasigua','49906'),
 # Nogales de la Colina (Cra. 58 # 138-50, ene 2025): doce pisos de ladrillo rojo con hendidura gris.
 **_('ccNogales','91122 91123 49913 49914 49915 49916'),
 # Puerta de Hierro y Arcos de Casigua (Cl. 138, nov 2025): trece pisos con remate almenado; nueve pisos, centro blanco y cubierta verde.
 **_('ccHierro','49909 49910'),**_('ccCasiguaAlto','49907 49908'),**_('ccSalon','49911',pisos=1),**_('ccLocal','49912'),
 # --- Junto al Parque Santa Helena ---
 # Villas de Santa Teresa (Av. las Villas # 146 y Cl. 146A # 56-16, ene 2025): tres pisos, franja azul, torreones de concreto y reja gris.
 **_('ccTeresa','82914 82915 82916 41668 41669 41670 41666 41667',techos=3),**_('ccSalon','82917',pisos=1),
 # Villas de Santa Paula (Cra. 56 # 145-78, ene 2025): ladrillo y pañete gris, balcones de baranda negra.
 **_('ccPaula','41672 41674 41675 45768 45769 45773 45774'),**_('ccSalon','41673',pisos=1),
 # --- Carrera 54C ---
 # Los Libertadores (Cra. 54C # 138-98, feb 2025): pañete crema con antepechos de ladrillo, culatas ciegas, malla eslabonada.
 **_('ccLibertadores','34740 38699 38700 38701 38705 38707 38708 96320'),
 **_('ccSalon','38698 38702 38706 42785 96321',pisos=1),**_('ccSalon','38703 38704 42784',pisos=2),
 # Trigales y Casas Parque del Moral (Cra. 54C # 138-98, feb 2025): hileras de tres pisos, cubierta doble y vigas ocres; seto alto.
 **_('ccTrigales','38714 38715 38716 38717 42786 42787 38709 38710 38711 38712',techos=1),
 # Sólo aérea: Casas de Ámsterdam, de teja roja, y la hilera de la 138.
 **_('ccAmsterdam','38713',techos=4),**_('ccMoreto','42788'),
 # Malbec y Caléndula (Cra. 54C # 143A-40, feb 2025): ladrillo y pañete arena, balcones con baranda gris, reja negra de lanzas.
 **_('ccMalbec','38689 38690 38691 38693 38694 38695 38696 38697'),**_('ccSalon','38692',pisos=2),
 # Barcelona y Plazuela de Moreto (Cra. 54C # 143A-98, feb 2025): costados grises y antepechos rojos; tres pisos de ladrillo claro.
 **_('ccBarcelona','34596 34597'),**_('ccBarcelona','38688'),**_('ccMoreto','34598 34599'),
 # Santa Helena de Baviera IV (Cra. 54C # 143A-98, jun 2023): pañete crema, costados vinotinto, ventana en caja, teja.
 **_('ccBaviera','34719 34721 34722 34724',techos=1),**_('ccSalon','34723 34725',pisos=1),
 # Santa Helena de Baviera III (Cl. 146A # 54C-1, abr 2019): ladrillo salmón, eje crema con arco, teja.
 **_('ccHelena','92226 92228',techos=2),**_('ccSalon','92227',pisos=1),
 # --- Círculo de Suboficiales de las Fuerzas Militares (Cl. 138 # 55-38, nov 2025 y aérea) ---
 '426':('ccHotel',dict(mira=(.64,.77))),'425':('ccHotel',{}),**_('ccNave','96324 96325 45777',pisos=3,mira=(0,1)),**_('ccSalon','427 428 45778 45779',pisos=1),**_('ccSalon','45775 45776 96322 96323',pisos=2),
}
# El predio 426 reúne el hotel (cinco pisos) y el salón de cubierta blanca.
_hotel=[(-3480,-4562),(-3405,-4562),(-3404,-4537),(-3379,-4510),(-3360,-4500),(-3360,-4440),(-3480,-4440)]
_salon=[(-3405,-4600),(-3405,-4537),(-3404,-4537),(-3379,-4510),(-3360,-4500),(-3300,-4500),(-3300,-4600)]
CUERPOS={'426':[(0,5,_hotel),(0,2,_salon)]}
CONJUNTOS={
 281754439:('negra',1),281754440:('seto',1),693976295:('ccMalva',1),693976294:('negra',1),693976296:('ccMachones',1),693976286:('ccSetoNegra',1),531520837:('ccMachones',1),
 682717211:('ccSetoMuro',1),693976298:('negra',1),693976297:('ccMachones',1),693976293:('ccMachones',1),693976292:('seto',1),693976299:('negra',1),693976300:('negra',1),
 693976305:('seto',1),693976287:('ccSetoReja',1),693976288:('ccSetoNegra',1),693976289:('ccMachones',1),258225774:('negra',1),1550665973:('negra',1),1008740197:('seto',1),
 1550665976:('seto',0),1550665975:('setoalto',1),1445295380:('seto',1),1445295376:('ccGris',1),1445295379:('alto',1),
 1079490060:('ccMalla',1),1527291688:('setoalto',1),1527291687:('setoalto',1),1527291686:('negra',1),1527307867:('ccLanzas',1),1527307868:('ccLanzas',1),
 1527307871:('ccGrisMuro',1),1527307869:('ccGrisMuro',0),693976281:('ccTapia',1),1445295374:('negra',1),
}
PATIOS=[281754439,693976296,693976297,693976299,693976300,693976292,693976287,1445295376,1445295379,1527307867,1527307871,693976293]
# En las celdas del canal el mapa no trae el pasto de los conjuntos.
PRADOS=[1079490060,1527291688,1527291687,1527291686,1527307867,1527307868,1527307871,1527307869,693976281]
CIERRE_TIPO={}
HILERAS=[];VILLAS=[(0,0),(1,0),(1,1)]
# Reja del Círculo de Suboficiales sobre la 138, a los lados de la portería.
LINEAS=[('negra',-3374,-4476.8,-3302.5,-4488.6),('negra',-3284.5,-4491.2,-3278.6,-4492),('negra',-3266.5,-4493.6,-3187,-4500)]
PARQUES=[(-3812,-4552,.1),(-3096,-4857,1.4)]
# Parqueadero del Círculo de Suboficiales: pavimento y filas de carros [x, z, X, Z, rumbo] (aérea).
SUELOS=[('asfalto',[(-3302,-4478),(-3303,-4549),(-3293,-4550),(-3286,-4480)]),('asfalto',[(-3386,-4487),(-3379,-4515),(-3350,-4543),(-3306,-4548),(-3305,-4500),(-3309,-4491),(-3372,-4481)]),
 ('asfalto',[(-3290,-4549),(-3246,-4551),(-3246,-4499),(-3281,-4498),(-3289,-4503)]),('asfalto',[(-3243,-4551),(-3192,-4560),(-3189,-4504),(-3243,-4499)])]
FILAS=[(-3352,-4538,-3352,-4492,1.57),(-3341,-4540,-3341,-4491,-1.57),(-3328,-4542,-3328,-4490,1.57),(-3316,-4543,-3316,-4490,-1.57),
 (-3280,-4545,-3280,-4498,1.57),(-3267,-4545,-3267,-4497,-1.57),(-3254,-4545,-3254,-4499,1.57),(-3232,-4548,-3232,-4502,1.57),(-3212,-4550,-3212,-4506,-1.57)]
ZONA=(-4070,-5060,-2935,-4430) # del Parque La Colina al canal y de la Calle 138 a la 146
CELDAS=[f'{i}_{j}' for i in range(-17,-10) for j in range(-20,-15)]
TOPE={**{c:200 for c in CELDAS},'-13_-19':34,'-12_-19':24,'-13_-18':50,'-16_-19':8,'-13_-17':14,'-11_-19':0,'-11_-18':0,'-11_-17':0}
