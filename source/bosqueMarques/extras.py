"""Ajustes hechos mirando, aparte de los volúmenes."""
# Corrimiento del frente de una casa cuya huella de Catastro no cae sobre la que muestra la aérea: [a lo ancho, hacia atrás].
FRENTES={2219132422:(-6.5,0)}
ARRIBA_COLOR=['#b97a58','#c08a68','#b0694c','#bb8260','#c08a68','#b97a58']
# Lindero: lotes de Catastro con placa de la Calle 138 Bis; al norte queda Montearroyo (placas de la Calle 140).
LINDERO=[(470,-4928),(480,-4890),(538,-4908),(556,-4922),(606,-5010),(640,-5030),(692,-5029),(740,-5140),(762,-5158),(790,-5160),(784,-5105),(816,-5082),(862,-5086),(900,-5096),(897,-5170),(866,-5232),(842,-5248),(778,-5243),(700,-5205),(640,-5172),(568,-5142),(478,-5104),(404,-5085),(441,-4993),(452,-4975)]
PORTERIA=[(439,-4992),(449,-4998),(466,-4985),(468,-4974),(456,-4970)]
# Material, color, x, z, giro, ancho, fondo: patios de tableta y la cancha del llano bajo la vía (aérea y relieve).
PATIOS=[['pavers','#c0785e',551,-5121.2,-.05,22,3.2],['pavers','#c0785e',827.5,-5141,-1.45,0.1,0.1]]
PATIOS[1]=['pavers','#c0785e',815.6,-5120,.17,13,18]
CLAROS=[[(703,-5100),(721,-5100),(727,-5146),(709,-5148)],[(470,-4985),(560,-4985),(560,-4962),(470,-4962)]]
BOSQUE={'3_-19':110,'3_-20':40,'2_-19':20}
# Seto alto en el borde del talud, detrás de las casas del norte, y setos bajos frente a las torres.
SETOS=[([(474,-5077.5),(492,-5069),(512,-5060.5),(531,-5054.5),(551,-5050.6),(582,-5049.8),(612,-5052.4),(640,-5060.5)],1,1.5),([(612,-5117.6),(632,-5123.4),(650,-5129)],.9,.9)]
# Muro de piedra al fondo de la portería (mar 2024).
MUROS=[[469.2,-5000.2,466.4,-5006.4,1.1],[466.4,-5006.4,463.6,-5012.6,1.1]]
