/* Modo incrustado (dentro de Camino): ?embed=1&m=dark|light. Sin recorrido, la barra de secciones arriba y el modo lo manda Camino. */
var EMB=/[?&]embed=1(&|$)/.test(location.search),EMBM="";
if(EMB){document.documentElement.classList.add("emb");var _m=(location.search.match(/[?&]m=(dark|light)/)||[])[1];EMBM=_m||"";
  window.addEventListener("message",function(ev){if(ev.origin!==location.origin)return;var d=ev.data;if(d&&d.grnt==="mode"){EMBM=d.m==="dark"||d.m==="light"?d.m:"";try{ajApply()}catch(e){}}})}

/* Datos: fecha, km, club (SCL Santiago, VLD Valdivia, NUB Ñuble, GB Giro Biciados) */
var CL={SR:{n:"Calendario Chile 2027 (Stay Ride)",z:"Chile",t:"SR",s:"Calendario Chile 2027",tp:[]},SCL:{n:"Brevet Chile Santiago",z:"Norte (Santiago)",t:"SCL",s:"Brevet · Santiago",tp:["Ruta","Individual"]},VLD:{n:"Ciclismo en Valdivia",z:"Sur (Valdivia)",t:"VLD",s:"Brevet · Valdivia",tp:["Ruta","Individual"]},NUB:{n:"Ultra Gravel Ñuble",z:"Ñuble",t:"ÑUB",s:"Brevet · Maule",tp:["Gravel","Individual"]},GB:{n:"Giro Biciados",z:"Sin ubicar",t:"GB",s:"Brevet · Giro",tp:["Ruta","Individual"]},BKM:{n:"BikingMan Chile (555 Chile) by Biciados",z:"Norte (Vicuña)",t:"BKM",s:"BikingMan by Biciados",tp:["Dupla"]},ILO:{n:"Rally Iloca (Iloca MTB y Gravel)",z:"Maule (Iloca)",t:"ILO",s:"Rally Iloca · Gravel",tp:["Gravel","MTB"]},LET:{n:"L'Étape Valdivia by Tour de France",z:"Sur (Valdivia)",t:"LÉT",s:"L’Étape · Valdivia",tp:["Ruta"]},VUE:{n:"Desafío Chile by La Vuelta",z:"Colchagua (Santa Cruz)",t:"VUE",s:"La Vuelta · Santa Cruz",tp:["Ruta"]},FFL:{n:"Fireflies Patagonia Final Climb",z:"Santiago (El Colorado)",t:"FFL",s:"Fireflies · El Colorado",tp:[]},DBS:{n:"Desafío Bci Subaru Power Ade",z:"Santiago (cordillera)",t:"DBS",s:"Desafío Subaru · Farellones",tp:["Ruta","MTB"]}};
function isGB(e){return e.c==="GB"||e.c==="BKM"}
var BREV={SCL:1,VLD:1,NUB:1,GB:1};
var PK={Ruta:"Ruta",Gravel:"Grv",XCM:"XCM",XCO:"XCO",DH:"DH",Enduro:"End"};
var E=[["2026-12-12",400,"SCL"],["2026-12-28",600,"VLD"],["2027-01-15",400,"SCL"],["2027-01-15",600,"SCL"],["2027-01-16",200,"SCL"],["2027-01-16",300,"SCL"],["2027-01-30",200,"SCL"],["2027-02-06",400,"VLD"],["2027-02-06",600,"VLD"],["2027-02-07",200,"VLD"],["2027-02-13",300,"SCL"],["2027-02-13",200,"GB"],["2027-02-27",400,"SCL"],["2027-02-27",200,"SCL"],["2027-03-12",200,"SCL"],["2027-03-20",400,"VLD"],["2027-03-21",200,"VLD"],["2027-03-26",600,"SCL"],["2027-03-26",200,"SCL"],["2027-03-27",300,"VLD"],["2027-03-27",200,"NUB"],["2027-03-28",200,"VLD"],["2027-04-03",300,"GB"],["2027-04-24",400,"SCL"],["2027-05-15",300,"SCL"],["2027-05-21",600,"GB"],["2027-06-12",200,"SCL"],["2027-06-19",400,"GB"],["2027-03-06",120,"ILO","Rally Iloca 2027, cuarta edición. Sábado 6 mar 2027, salida a las 8:00 (el evento figura hasta las 15:00). Entradas: 120K $54.000 más cargo de $3.780; 80K $48.000 más cargo de $3.360. El mapa de la página apunta a Licantén. Mismo día: elige 80K o 120K. Lámina Stay Ride (corte 3 dic 2026): Iloca, Licantén, Región del Maule; disciplina Gravel; 4.ª versión."],["2027-03-06",80,"ILO","Rally Iloca 2027, cuarta edición. Sábado 6 mar 2027, salida a las 8:00 (el evento figura hasta las 15:00). Entradas: 120K $54.000 más cargo de $3.780; 80K $48.000 más cargo de $3.360. El mapa de la página apunta a Licantén. Mismo día: elige 80K o 120K. Lámina Stay Ride (corte 3 dic 2026): Iloca, Licantén, Región del Maule; disciplina Gravel; 4.ª versión."],["2027-09-04",200,"SCL"],["2027-11-04",250,"BKM","Salida jueves 4 nov 2027 a las 7:00 en el Race Village de Vicuña (evento del 2 al 6 nov). Inscripción: oferta flash 5–12 dic 2026, early bird 12–31 dic 2026, luego precio normal. La página muestra además una fecha de early bird contradictoria (13 dic 2027): por verificar. Distancia exacta del 250: la página no la da; el GPX del análisis mide 251,5 km."],["2027-10-31",30,"LET","Domingo 31 oct 2027 en Valdivia. Rutas según valdivia.letapeseries.com: Family 30 km (155 m de altitud), Short 60 km (1.015 m) y Long 110 km (1.285 m); la página dice que las inscripciones están abiertas. Precios y punto de partida: por verificar. Mismo día: elige una ruta. Lámina Stay Ride (corte 3 dic 2026): 2.ª edición, Niebla - Valdivia, Región de Los Ríos; disciplina Ruta."],["2027-10-31",60,"LET","Domingo 31 oct 2027 en Valdivia. Rutas según valdivia.letapeseries.com: Family 30 km (155 m de altitud), Short 60 km (1.015 m) y Long 110 km (1.285 m); la página dice que las inscripciones están abiertas. Precios y punto de partida: por verificar. Mismo día: elige una ruta. Lámina Stay Ride (corte 3 dic 2026): 2.ª edición, Niebla - Valdivia, Región de Los Ríos; disciplina Ruta."],["2027-10-31",110,"LET","Domingo 31 oct 2027 en Valdivia. Rutas según valdivia.letapeseries.com: Family 30 km (155 m de altitud), Short 60 km (1.015 m) y Long 110 km (1.285 m); la página dice que las inscripciones están abiertas. Precios y punto de partida: por verificar. Mismo día: elige una ruta. Lámina Stay Ride (corte 3 dic 2026): 2.ª edición, Niebla - Valdivia, Región de Los Ríos; disciplina Ruta."],["2027-01-10",16,"DBS","Domingo 10 ene 2027, fecha reprogramada por razones de fuerza mayor. Cuatro metas: 16K Parador del Ciclista (ruta o MTB), 25K Mirador 1.800 msnm (ruta o MTB), 33K Farellones (ruta, MTB o e-bike), 45K Valle Nevado (solo ruta). Precio, hora de partida y punto de largada: por verificar. Mismo día: elige una meta. La lámina Stay Ride (corte 3 dic 2026) lo lista sin fecha confirmada (Desafío Bci Subaru - Farellones, Ruta); aquí se mantiene el 10 ene 2027 de la página oficial."],["2027-01-10",25,"DBS","Domingo 10 ene 2027, fecha reprogramada por razones de fuerza mayor. Cuatro metas: 16K Parador del Ciclista (ruta o MTB), 25K Mirador 1.800 msnm (ruta o MTB), 33K Farellones (ruta, MTB o e-bike), 45K Valle Nevado (solo ruta). Precio, hora de partida y punto de largada: por verificar. Mismo día: elige una meta. La lámina Stay Ride (corte 3 dic 2026) lo lista sin fecha confirmada (Desafío Bci Subaru - Farellones, Ruta); aquí se mantiene el 10 ene 2027 de la página oficial."],["2027-01-10",33,"DBS","Domingo 10 ene 2027, fecha reprogramada por razones de fuerza mayor. Cuatro metas: 16K Parador del Ciclista (ruta o MTB), 25K Mirador 1.800 msnm (ruta o MTB), 33K Farellones (ruta, MTB o e-bike), 45K Valle Nevado (solo ruta). Precio, hora de partida y punto de largada: por verificar. Mismo día: elige una meta. La lámina Stay Ride (corte 3 dic 2026) lo lista sin fecha confirmada (Desafío Bci Subaru - Farellones, Ruta); aquí se mantiene el 10 ene 2027 de la página oficial."],["2027-01-10",45,"DBS","Domingo 10 ene 2027, fecha reprogramada por razones de fuerza mayor. Cuatro metas: 16K Parador del Ciclista (ruta o MTB), 25K Mirador 1.800 msnm (ruta o MTB), 33K Farellones (ruta, MTB o e-bike), 45K Valle Nevado (solo ruta). Precio, hora de partida y punto de largada: por verificar. Mismo día: elige una meta. La lámina Stay Ride (corte 3 dic 2026) lo lista sin fecha confirmada (Desafío Bci Subaru - Farellones, Ruta); aquí se mantiene el 10 ene 2027 de la página oficial.","",["Ruta"]],["2027-09-05",30,"VUE","Domingo 5 sep 2027 en Santa Cruz, Valle de Colchagua. Tres recorridos: 30, 60 y 90 km (desafiochilebylavuelta.cl). Precios y apertura de inscripciones: por verificar. Mismo día: elige un recorrido. Lámina Stay Ride (corte 3 dic 2026): Santa Cruz, Región de O'Higgins; disciplina Ruta."],["2027-09-05",60,"VUE","Domingo 5 sep 2027 en Santa Cruz, Valle de Colchagua. Tres recorridos: 30, 60 y 90 km (desafiochilebylavuelta.cl). Precios y apertura de inscripciones: por verificar. Mismo día: elige un recorrido. Lámina Stay Ride (corte 3 dic 2026): Santa Cruz, Región de O'Higgins; disciplina Ruta."],["2027-09-05",90,"VUE","Domingo 5 sep 2027 en Santa Cruz, Valle de Colchagua. Tres recorridos: 30, 60 y 90 km (desafiochilebylavuelta.cl). Precios y apertura de inscripciones: por verificar. Mismo día: elige un recorrido. Lámina Stay Ride (corte 3 dic 2026): Santa Cruz, Región de O'Higgins; disciplina Ruta."],["2027-03-14",38,"FFL","Domingo 14 mar 2027, 11.ª edición, según la página del evento (08:30 a 22:00). Lugar: Mall Sport, sector Los Zorros, El Colorado. Recorrido: 38 km con más de 2.000 m de desnivel positivo. Entrada individual early bird: $10.000; maillot oficial 2027 con inscripción gratis: $59.990 (300 cupos). Los primeros 100 inscritos reciben un ticket día de esquí en El Colorado (temporada invierno 2027). Fechas de inscripción, categorías y tipo de bicicleta: por verificar. El enlace que enviaste dice 09-11-2027, pero la página muestra el 14 de marzo: por verificar."],["2027-01-08",0,"SR","6° Desafío de Mar a Cordillera Illapel Verano 2027. Fecha: 8 al 10 de enero de 2027. Sede: Canela / Illapel, Región de Coquimbo. Disciplina: XCM. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"6° Desafío de Mar a Cordillera Illapel Verano 2027","XCM","Canela / Illapel, Región de Coquimbo",10,0],["2027-01-10",0,"SR","13º Rally KingKona MTB 2027. Fecha: 10 de enero de 2027. Sede: Molina, Región del Maule. Disciplina: XCM. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"13º Rally KingKona MTB 2027","XCM","Molina, Región del Maule",0,0],["2027-01-10",0,"SR","Clásica Curicó - Iloca 2027. Fecha: 10 de enero de 2027. Sede: Curicó - Iloca, Región del Maule. Disciplina: Ruta. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Ruta"],"Clásica Curicó - Iloca 2027","Ruta","Curicó - Iloca, Región del Maule",0,0],["2027-01-14",0,"SR","Huilo Huilo Outdoor Experience 2027. Fecha: 14 al 16 de enero de 2027. Sede: Reserva Biológica Huilo Huilo, Panguipulli, Región de Los Ríos. Disciplina: Enduro. Misma sede y fechas que la categoría XCM: elige una. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","Enduro"],"Huilo Huilo Outdoor Experience 2027","Enduro","Reserva Biológica Huilo Huilo, Panguipulli, Región de Los Ríos",16,0],["2027-01-14",0,"SR","Huilo Huilo Outdoor Experience 2027. Fecha: 14 al 16 de enero de 2027. Sede: Reserva Biológica Huilo Huilo, Panguipulli, Región de Los Ríos. Disciplina: XCM. Misma sede y fechas que la categoría Enduro: elige una. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Huilo Huilo Outdoor Experience 2027","XCM","Reserva Biológica Huilo Huilo, Panguipulli, Región de Los Ríos",16,0],["2027-01-17",0,"SR","Gran Fondo Valle del Elqui 2027. Fecha: 17 de enero de 2027. Sede: Coquimbo - Observatorio Mamalluca, Región de Coquimbo. Disciplina: Ruta. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Ruta"],"Gran Fondo Valle del Elqui 2027","Ruta","Coquimbo - Observatorio Mamalluca, Región de Coquimbo",0,0],["2027-01-19",0,"SR","Vuelta Ciclista Maule Centro 2027 (20ª edición). Fecha: 19 al 24 de enero de 2027. Sede: Maule / Talca / Pencahue / Curepto / Vilches, Región del Maule. Disciplina: Ruta. Prueba por etapas según las fechas (seis días); detalle de etapas: por verificar. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Ruta"],"Vuelta Ciclista Maule Centro 2027 (20ª edición)","Ruta","Maule / Talca / Pencahue / Curepto / Vilches, Región del Maule",24,0],["2027-01-23",0,"SR","Conquista Volcán Osorno 2027 (CVO). Fecha: 23 al 24 de enero de 2027. Sede: Las Cascadas, Puerto Octay, Región de Los Lagos. Disciplina: Gravel. Misma sede y fechas que la categoría XCM: elige una. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Gravel"],"Conquista Volcán Osorno 2027 (CVO)","Gravel","Las Cascadas, Puerto Octay, Región de Los Lagos",24,0],["2027-01-23",0,"SR","Conquista Volcán Osorno 2027 (CVO). Fecha: 23 al 24 de enero de 2027. Sede: Las Cascadas, Puerto Octay, Región de Los Lagos. Disciplina: XCM. Misma sede y fechas que la categoría Gravel: elige una. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Conquista Volcán Osorno 2027 (CVO)","XCM","Las Cascadas, Puerto Octay, Región de Los Lagos",24,0],["2027-01-23",0,"SR","Ruta de Los Valles 2027. Fecha: 23 al 24 de enero de 2027. Sede: Futaleufú, Región de Los Lagos. Disciplina: XCM. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Ruta de Los Valles 2027","XCM","Futaleufú, Región de Los Lagos",24,0],["2027-01-24",0,"SR","Valdivia MTB Challenge 2027. Fecha: 24 de enero de 2027. Sede: Valdivia, Región de Los Ríos. Disciplina: XCM. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Valdivia MTB Challenge 2027","XCM","Valdivia, Región de Los Ríos",0,0],["2027-01-29",0,"SR","International Cup XCO - Nevados de Chillán (+ UCI Junior Series). Fecha: 29 al 31 de enero de 2027. Sede: Nevados de Chillán, Región de Ñuble. Disciplina: XCO. Incluye la UCI Junior Series. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCO"],"International Cup XCO - Nevados de Chillán (+ UCI Junior Series)","XCO","Nevados de Chillán, Región de Ñuble",31,0],["2027-01-30",0,"SR","Forest Gravel Race Series - Serie 02: River (Lake to River). Fecha: 30 al 31 de enero de 2027. Sede: Junquillar, San Pedro de la Paz, Región del Biobío. Disciplina: Gravel. Segunda fecha de la serie Forest Gravel Race Series. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Gravel"],"Forest Gravel Race Series - Serie 02: River (Lake to River)","Gravel","Junquillar, San Pedro de la Paz, Región del Biobío",31,0],["2027-01-31",0,"SR","Ramal Contulmo MTB Race 2027 (6ª versión). Fecha: 31 de enero de 2027. Sede: Contulmo, Región del Biobío. Disciplina: XCO. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCO"],"Ramal Contulmo MTB Race 2027 (6ª versión)","XCO","Contulmo, Región del Biobío",0,0],["2027-01-31",0,"SR","Azuda MTB Pichidegua 2027. Fecha: 31 de enero de 2027. Sede: Parque Municipal La Torina, Pichidegua, Región de O'Higgins. Disciplina: XCM. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Azuda MTB Pichidegua 2027","XCM","Parque Municipal La Torina, Pichidegua, Región de O'Higgins",0,0],["2027-02-05",0,"SR","International Cup XCO - Talcahuano by Armada de Chile. Fecha: 5 al 7 de febrero de 2027. Sede: Club Naval de Campo Tumbes, Talcahuano, Región del Biobío. Disciplina: XCO. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCO"],"International Cup XCO - Talcahuano by Armada de Chile","XCO","Club Naval de Campo Tumbes, Talcahuano, Región del Biobío",7,0],["2027-02-06",0,"SR","Vertical Experience DH Pucón 2027 (2ª edición). Fecha: 6 al 7 de febrero de 2027. Sede: El Valle Bike Park, Pucón, Región de La Araucanía. Disciplina: DH. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","DH"],"Vertical Experience DH Pucón 2027 (2ª edición)","DH","El Valle Bike Park, Pucón, Región de La Araucanía",7,0],["2027-02-20",0,"SR","La Vuelta del Puma 2027. Fecha: 20 de febrero de 2027. Sede: Corral (Cordillera de la Costa), Región de Los Ríos. Disciplina: Gravel. Misma sede y fecha que la categoría XCM: elige una. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Gravel"],"La Vuelta del Puma 2027","Gravel","Corral (Cordillera de la Costa), Región de Los Ríos",0,0],["2027-02-20",0,"SR","La Vuelta del Puma 2027. Fecha: 20 de febrero de 2027. Sede: Corral (Cordillera de la Costa), Región de Los Ríos. Disciplina: XCM. Misma sede y fecha que la categoría Gravel: elige una. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"La Vuelta del Puma 2027","XCM","Corral (Cordillera de la Costa), Región de Los Ríos",0,0],["2027-02-21",0,"SR","Desafío El Vuelo del Pato 2027. Fecha: 21 de febrero de 2027. Sede: Hualañé, Región del Maule. Disciplina: XCM. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Desafío El Vuelo del Pato 2027","XCM","Hualañé, Región del Maule",0,0],["2027-02-28",0,"SR","Copa Cascadas Lagos y Cordillera #4. Fecha: 28 de febrero de 2027 (tentativa según la lámina). Sede: Las Cascadas, Puerto Octay, Región de Los Lagos. Disciplina: XCM. Cuarta fecha de la Copa Cascadas Lagos y Cordillera. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Copa Cascadas Lagos y Cordillera #4","XCM","Las Cascadas, Puerto Octay, Región de Los Lagos",0,1],["2027-03-03",0,"SR","Transandes Challenge 2027. Fecha: 3 al 7 de marzo de 2027. Sede: Malalcahuello / Patagonia, Región de La Araucanía. Disciplina: XCM. Prueba por etapas según las fechas (cinco días); detalle de etapas: por verificar. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Transandes Challenge 2027","XCM","Malalcahuello / Patagonia, Región de La Araucanía",7,0],["2027-03-05",0,"SR","UCI Continental Series - International Cup XCO Valdivia Bikefest. Fecha: 5 al 7 de marzo de 2027. Sede: Valdivia, Región de Los Ríos. Disciplina: XCO. Parte de la UCI Continental Series. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCO"],"UCI Continental Series - International Cup XCO Valdivia Bikefest","XCO","Valdivia, Región de Los Ríos",7,0],["2027-03-07",0,"SR","Mountainbike Tour 2027 - Fecha 1. Fecha: 7 de marzo de 2027. Sede: Parque Bienestar Pitama, Casablanca, Región de Valparaíso. Disciplina: XCM. Primera de seis fechas del Mountainbike Tour 2027. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Mountainbike Tour 2027 - Fecha 1","XCM","Parque Bienestar Pitama, Casablanca, Región de Valparaíso",0,0],["2027-03-11",0,"SR","Campeonato Panamericano MTB 2027 (XCO / XCC / XCR / XCE). Fecha: 11 al 14 de marzo de 2027. Sede: Valdivia, Región de Los Ríos. Disciplina: XCO. Incluye las modalidades XCO, XCC, XCR y XCE. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCO"],"Campeonato Panamericano MTB 2027 (XCO / XCC / XCR / XCE)","XCO","Valdivia, Región de Los Ríos",14,0],["2027-03-21",0,"SR","L'Étape Pucón by Tour de France 2027. Fecha: 21 de marzo de 2027. Sede: Pucón, Región de La Araucanía. Disciplina: Ruta. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Ruta"],"L'Étape Pucón by Tour de France 2027","Ruta","Pucón, Región de La Araucanía",0,0],["2027-03-24",0,"SR","Campeonato Mundial UCI MTB Masters 2027. Fecha: 24 al 28 de marzo de 2027. Sede: Nevados de Chillán, Región de Ñuble. Disciplina: DH. Categoría DH; la categoría XCO corre las mismas fechas en la misma sede. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","DH"],"Campeonato Mundial UCI MTB Masters 2027","DH","Nevados de Chillán, Región de Ñuble",28,0],["2027-03-24",0,"SR","Campeonato Mundial UCI MTB Masters 2027. Fecha: 24 al 28 de marzo de 2027. Sede: Nevados de Chillán, Región de Ñuble. Disciplina: XCO. Categoría XCO; la categoría DH corre las mismas fechas en la misma sede. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCO"],"Campeonato Mundial UCI MTB Masters 2027","XCO","Nevados de Chillán, Región de Ñuble",28,0],["2027-04-03",0,"SR","Gran Fondo Puchuncaví (GFP) 2027. Fecha: 3 de abril de 2027. Sede: Puchuncaví, Región de Valparaíso. Disciplina: Ruta. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Ruta"],"Gran Fondo Puchuncaví (GFP) 2027","Ruta","Puchuncaví, Región de Valparaíso",0,0],["2027-04-10",0,"SR","Forest Gravel Race Series - Serie 03: Wild. Fecha: 10 al 11 de abril de 2027. Sede: Saltos del Laja, Cabrero, Región del Biobío. Disciplina: Gravel. Tercera fecha de la serie Forest Gravel Race Series. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Gravel"],"Forest Gravel Race Series - Serie 03: Wild","Gravel","Saltos del Laja, Cabrero, Región del Biobío",11,0],["2027-04-10",0,"SR","Del Fuego Gravel Race 2027. Fecha: 10 al 17 de abril de 2027. Sede: Puerto Natales / Tierra del Fuego, Región de Magallanes. Disciplina: Gravel. Prueba por etapas según las fechas (ocho días); detalle de etapas: por verificar. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Gravel"],"Del Fuego Gravel Race 2027","Gravel","Puerto Natales / Tierra del Fuego, Región de Magallanes",17,0],["2027-04-10",0,"SR","Desafío Al Límite (Desafío Maule) 2027. Fecha: 10 de abril de 2027 (tentativa según la lámina). Sede: Talca (hacia la cordillera), Región del Maule. Disciplina: Ruta. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Ruta"],"Desafío Al Límite (Desafío Maule) 2027","Ruta","Talca (hacia la cordillera), Región del Maule",0,1],["2027-04-16",0,"SR","UCI Mountain Bike Continental Series - Santiago (DHI). Fecha: 16 al 18 de abril de 2027. Sede: Santiago, Región Metropolitana. Disciplina: DH. Parte de la UCI Mountain Bike Continental Series. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","DH"],"UCI Mountain Bike Continental Series - Santiago (DHI)","DH","Santiago, Región Metropolitana",18,0],["2027-04-18",0,"SR","Gran Fondo Curacaví 2027 (6ª edición). Fecha: 18 de abril de 2027. Sede: Curacaví / Casablanca / María Pinto, Región Metropolitana. Disciplina: Ruta. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Ruta"],"Gran Fondo Curacaví 2027 (6ª edición)","Ruta","Curacaví / Casablanca / María Pinto, Región Metropolitana",0,0],["2027-04-19",0,"SR","Atacamaspirits Gravel Race 2027. Fecha: 19 al 26 de abril de 2027. Sede: Desierto de Atacama, Región de Antofagasta. Disciplina: Gravel. Prueba por etapas según las fechas (ocho días); detalle de etapas: por verificar. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Gravel"],"Atacamaspirits Gravel Race 2027","Gravel","Desierto de Atacama, Región de Antofagasta",26,0],["2027-04-24",0,"SR","Campeonato Nacional MTB XCC / XCO 2027. Fecha: 24 al 25 de abril de 2027. Sede: Santiago, Región Metropolitana. Disciplina: XCO. Incluye las modalidades XCC y XCO. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCO"],"Campeonato Nacional MTB XCC / XCO 2027","XCO","Santiago, Región Metropolitana",25,0],["2027-04-25",0,"SR","Mountainbike Tour 2027 - Fecha 2. Fecha: 25 de abril de 2027. Sede: Por definir (Welcu indica San Francisco de Mostazal). Disciplina: XCM. Segunda de seis fechas del Mountainbike Tour 2027. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Mountainbike Tour 2027 - Fecha 2","XCM","Por definir (Welcu indica San Francisco de Mostazal)",0,0],["2027-05-21",0,"SR","El Atacama Challenger 2027. Fecha: 21 al 23 de mayo de 2027. Sede: San Pedro de Atacama, Región de Antofagasta. Disciplina: XCM. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"El Atacama Challenger 2027","XCM","San Pedro de Atacama, Región de Antofagasta",23,0],["2027-05-30",0,"SR","Mountainbike Tour 2027 - Fecha 3. Fecha: 30 de mayo de 2027 (tentativa según la lámina). Sede: Por definir (Welcu indica San Francisco de Mostazal). Disciplina: XCM. Tercera de seis fechas del Mountainbike Tour 2027. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Mountainbike Tour 2027 - Fecha 3","XCM","Por definir (Welcu indica San Francisco de Mostazal)",0,1],["2027-07-11",0,"SR","Mountainbike Tour 2027 - Fecha 4. Fecha: 11 de julio de 2027 (tentativa según la lámina). Sede: Por definir (Welcu indica San Francisco de Mostazal). Disciplina: XCM. Cuarta de seis fechas del Mountainbike Tour 2027. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Mountainbike Tour 2027 - Fecha 4","XCM","Por definir (Welcu indica San Francisco de Mostazal)",0,1],["2027-07-17",0,"SR","Campeonato Nacional DHI 2027. Fecha: 17 al 18 de julio de 2027. Sede: Licantén, Región del Maule. Disciplina: DH. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","DH"],"Campeonato Nacional DHI 2027","DH","Licantén, Región del Maule",18,0],["2027-09-10",0,"SR","Copa Internacional XCO - Santiago. Fecha: 10 al 12 de septiembre de 2027. Sede: Parque Padre Hurtado (La Chilenidad), Santiago, Región Metropolitana. Disciplina: XCO. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCO"],"Copa Internacional XCO - Santiago","XCO","Parque Padre Hurtado (La Chilenidad), Santiago, Región Metropolitana",12,0],["2027-09-26",0,"SR","GFNY Chile 2027. Fecha: 26 de septiembre de 2027. Sede: Viñedos Veramonte, Casablanca, Región de Valparaíso. Disciplina: Ruta. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Ruta"],"GFNY Chile 2027","Ruta","Viñedos Veramonte, Casablanca, Región de Valparaíso",0,0],["2027-10-03",0,"SR","Mountainbike Tour 2027 - Fecha 5. Fecha: 3 de octubre de 2027. Sede: Por definir (Welcu indica San Francisco de Mostazal). Disciplina: XCM. Quinta de seis fechas del Mountainbike Tour 2027. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Mountainbike Tour 2027 - Fecha 5","XCM","Por definir (Welcu indica San Francisco de Mostazal)",0,0],["2027-10-08",0,"SR","International Cup XCO - CMPC Angol. Fecha: 8 al 10 de octubre de 2027. Sede: Angol, Región de La Araucanía. Disciplina: XCO. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCO"],"International Cup XCO - CMPC Angol","XCO","Angol, Región de La Araucanía",10,0],["2027-10-16",0,"SR","Gran Fondo Matanzas 2027 (4ª edición). Fecha: 16 de octubre de 2027. Sede: Caleta de Matanzas, Navidad, Región de O'Higgins. Disciplina: Ruta. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Ruta"],"Gran Fondo Matanzas 2027 (4ª edición)","Ruta","Caleta de Matanzas, Navidad, Región de O'Higgins",0,0],["2027-11-07",0,"SR","Mountainbike Tour 2027 - Fecha 6. Fecha: 7 de noviembre de 2027 (tentativa según la lámina). Sede: Por definir (Welcu indica San Francisco de Mostazal). Disciplina: XCM. Última de seis fechas del Mountainbike Tour 2027. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Mountainbike Tour 2027 - Fecha 6","XCM","Por definir (Welcu indica San Francisco de Mostazal)",0,1],["2027-11-21",0,"SR","Giro del Lago 2027 (10ª edición). Fecha: 21 de noviembre de 2027. Sede: Playa Venado, Puerto Varas, Región de Los Lagos. Disciplina: Ruta. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Ruta"],"Giro del Lago 2027 (10ª edición)","Ruta","Playa Venado, Puerto Varas, Región de Los Lagos",0,0],["2027-11-21",0,"SR","Across Andes 2027 (Volcano Edition). Fecha: 21 al 26 de noviembre de 2027. Sede: Pucón / Araucanía, Región de La Araucanía. Disciplina: Gravel. Prueba por etapas según las fechas (seis días); detalle de etapas: por verificar. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Gravel"],"Across Andes 2027 (Volcano Edition)","Gravel","Pucón / Araucanía, Región de La Araucanía",26,0],["2027-11-27",0,"SR","Campeonato Panamericano de Gravel 2027. Fecha: 27 al 28 de noviembre de 2027. Sede: Santiago, Región Metropolitana. Disciplina: Gravel. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["Gravel"],"Campeonato Panamericano de Gravel 2027","Gravel","Santiago, Región Metropolitana",28,0],["2027-12-04",0,"SR","Campeonato Nacional XCM 2027. Fecha: 4 al 5 de diciembre de 2027. Sede: Santiago, Región Metropolitana. Disciplina: XCM. Fuente: lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance y t.ruedlinger.cycling.coach (Instagram, corte 3 dic 2026; las fechas pueden cambiar). Precio, hora de partida e inscripción: por verificar.","",["MTB","XCM"],"Campeonato Nacional XCM 2027","XCM","Santiago, Región Metropolitana",5,0]]
.sort(function(a,b){return a[0]<b[0]?-1:a[0]>b[0]?1:0})
.map(function(r,i){var p=r[0].split("-").map(Number);return{nm:r[6]||"",lb:r[7]||"",pl:r[8]||"",fin:r[9]||0,ten:r[10]||0,pk:PK[r[7]]||"",note:r[3]||"",who:r[4]||"",tg:r[5]||null,id:i,iso:r[0],y:p[0],m:p[1],d:p[2],km:r[1],c:r[2],dt:new Date(p[0],p[1]-1,p[2])}});
var MES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
var DIA=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
var F={km:{},club:{},bike:{},fmt:{}};
var DISC=["Ruta","Gravel","MTB","XCM","XCO","DH","Enduro","Ciclocross"],AJ={pal:"",modo:"",lay:"masonry",disc:null,sr:false};
function lsg(k){try{return localStorage.getItem(k)}catch(x){return null}}
function lss(k,v){try{if(v==null||v==="")localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(x){}}
(function(){var p=lsg("grnt_pal");AJ.pal=p==="1"||p==="3"||p==="4"?p:"";var m=lsg("grnt_theme");AJ.modo=m==="light"||m==="dark"?m:"";AJ.lay=lsg("grnt_lay")==="bento"?"bento":"masonry";var d=lsg("grnt_disc");if(d){try{var a=JSON.parse(d);if(Array.isArray(a))AJ.disc=a.filter(function(x){return DISC.indexOf(x)>=0})}catch(x){}}AJ.sr=lsg("grnt_sr")==="1"})();
function tags(e){return e.tg||CL[e.c].tp||[]}
function nmE(e){return e.nm||CL[e.c].n}
function plc(e){return e.pl||CL[e.c].z}
function kl(k){return /^\d+$/.test(String(k))?k+"K":k}
function tpok(e){var t=tags(e),b=Object.keys(F.bike).filter(function(k){return F.bike[k]}),f=Object.keys(F.fmt).filter(function(k){return F.fmt[k]});return(!b.length||b.some(function(x){return t.indexOf(x)>=0}))&&(!f.length||f.some(function(x){return t.indexOf(x)>=0}))}
function kms(){var s={};E.forEach(function(e){s[e.km]=1});return Object.keys(s).map(Number).sort(function(a,b){return a-b})}
var SEL=null,TAB="cards",OPEN=0,MI=0;
function today(){var t=new Date();return new Date(t.getFullYear(),t.getMonth(),t.getDate())}
function until(e){return Math.round((e.dt-today())/864e5)}
function when(e){var n=until(e);return n<0?"ya pasó":n===0?"hoy":n===1?"mañana":"en "+n+" días"}
function kmT(e){return e.km?e.km+" km":(e.lb||"distancia por confirmar")}
function org(e){return BREV[e.c]?"Brevet · "+CL[e.c].n:nmE(e)}
function ttl(e){return BREV[e.c]?"Brevet "+kmT(e)+" · "+CL[e.c].n:nmE(e)+" · "+kmT(e)}
function fmt(e){return DIA[e.dt.getDay()]+" "+e.d+(e.fin?" al "+DIA[new Date(e.y,e.m-1,e.fin).getDay()]+" "+e.fin:"")+" de "+MES[e.m-1]+" de "+e.y+(e.ten?" (fecha tentativa)":"")}
function gcal(e){var s=e.iso.replace(/-/g,""),n=new Date(e.y,e.m-1,(e.fin||e.d)+1),en=""+n.getFullYear()+String(n.getMonth()+1).padStart(2,"0")+String(n.getDate()).padStart(2,"0");
 return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(ttl(e))+"&dates="+s+"/"+en+"&details="+encodeURIComponent(ttl(e)+". "+(e.note||"Horario de partida e inscripción por confirmar."))}
function icsEsc(t){return String(t).replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}
function icsFile(e){
  var p2=function(n){return String(n).padStart(2,"0")},s0=e.iso.replace(/-/g,""),n=new Date(e.y,e.m-1,(e.fin||e.d)+1),en=""+n.getFullYear()+p2(n.getMonth()+1)+p2(n.getDate()),st=new Date(),ds=""+st.getUTCFullYear()+p2(st.getUTCMonth()+1)+p2(st.getUTCDate())+"T"+p2(st.getUTCHours())+p2(st.getUTCMinutes())+p2(st.getUTCSeconds())+"Z";
  return ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//GRNT//Calendario//ES","CALSCALE:GREGORIAN","BEGIN:VEVENT","UID:"+s0+"-"+gk(e)+"@grnt","DTSTAMP:"+ds,"DTSTART;VALUE=DATE:"+s0,"DTEND;VALUE=DATE:"+en,"SUMMARY:"+icsEsc(ttl(e)),"DESCRIPTION:"+icsEsc(e.note||"Horario de partida e inscripción por confirmar."),"END:VEVENT","END:VCALENDAR"].join("\r\n")+"\r\n"
}
function icsDown(e){
  var b=new Blob([icsFile(e)],{type:"text/calendar;charset=utf-8"}),u=URL.createObjectURL(b),a=document.createElement("a");
  a.href=u;a.download="grnt-"+e.iso+".ics";document.body.appendChild(a);a.click();document.body.removeChild(a);setTimeout(function(){URL.revokeObjectURL(u)},4000)
}
function addCal(e){
  /* Android: abre directo la pantalla «nuevo evento» del calendario del teléfono con todo cargado (sin descargar nada). Otros equipos: archivo .ics. */
  if(/Android/i.test(navigator.userAgent)){
    var b0=Date.UTC(e.y,e.m-1,e.d),b1=Date.UTC(e.y,e.m-1,(e.fin||e.d)+1),q=encodeURIComponent,gone=false,onv=function(){if(document.hidden)gone=true};
    document.addEventListener("visibilitychange",onv);
    var it="intent:#Intent;action=android.intent.action.INSERT;type=vnd.android.cursor.dir/event;S.title="+q(ttl(e))+";S.description="+q(e.note||"Horario de partida e inscripción por confirmar.")+";l.beginTime="+b0+";l.endTime="+b1+";B.allDay=true;end";
    location.href=it;
    setTimeout(function(){document.removeEventListener("visibilitychange",onv);if(!gone&&!document.hidden)icsDown(e)},1800);
    return
  }
  icsDown(e)
}
document.addEventListener("click",function(ev){var t=ev.target.closest&&ev.target.closest("[data-cal]");if(!t)return;ev.preventDefault();ev.stopPropagation();var id=t.getAttribute("data-cal"),e=E.filter(function(x){return String(x.id)===id})[0];if(e)addCal(e)},true);
function dtags(e){var t=tags(e).filter(function(x){return DISC.indexOf(x)>=0});if(t.some(function(x){return x==="XCM"||x==="XCO"||x==="DH"||x==="Enduro"}))t=t.filter(function(x){return x!=="MTB"});return t}
function pdok(e){if(AJ.disc===null)return true;var t=dtags(e);return !t.length||t.some(function(x){return AJ.disc.indexOf(x)>=0})}
var Q="";
function nrm(s){return String(s==null?"":s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function qtxt(e){return e._q||(e._q=nrm([nmE(e),ttl(e),CL[e.c].n,CL[e.c].s,plc(e),e.note||"",e.lb||"",tags(e).join(" "),e.km?e.km+" km":"",fmt(e),MES[e.m-1]].join(" ")))}
function qok(e){if(!Q)return true;var t=qtxt(e);return Q.split(/\s+/).every(function(w){return t.indexOf(w)>=0})}
function vis(e){return qok(e)&&F.km[e.km]&&F.club[e.c]&&tpok(e)&&pdok(e)}
function same(e){return E.filter(function(x){return x.iso===e.iso&&x.id!==e.id})}
function el(t,c,h){var x=document.createElement(t);if(c)x.className=c;if(h!=null)x.innerHTML=h;return x}

function renderTop(){
  var n=E.filter(function(e){return e.km===600&&until(e)>=0})[0];
  document.getElementById("sr-days").textContent="El 600 del SR 2026 es el "+E[1].d+"/"+E[1].m+" ("+when(E[1])+").";
  var h=document.getElementById("hero"),e=E[1];
  h.innerHTML='<div class="k">Única fecha de 600 que cuenta para el SR 2026</div><div class="big">'+DIA[e.dt.getDay()]+' 28 dic</div><div class="sub">'+CL[e.c].s+' · '+when(e)+'</div><div class="note">Es el único 600 de 2026 en tu lista y corre en Valdivia. Si no calza, el siguiente 600 ya es de 2027 (15 ene en Santiago) y sirve para armar el SR 2027.</div><div class="row"><button class="btn" data-cal="'+e.id+'">Agregar al calendario</button></div>';
  var g=document.getElementById("gbstrip");g.innerHTML="";
  E.filter(function(x){return isGB(x)}).forEach(function(x){var b=el("button","s600 gbc"+(until(x)<0?" past":""),'<span class="d">'+x.d+' '+MES[x.m-1].slice(0,3)+" "+String(x.y).slice(2)+'</span><span class="w">'+DIA[x.dt.getDay()]+'</span><span class="km">'+x.km+' km</span><span class="n">'+when(x)+'</span>');b.onclick=function(){SEL=x.id;OPEN=1;render()};g.appendChild(b)});
  var s=document.getElementById("strip");s.innerHTML="";
  E.filter(function(x){return x.km===600}).forEach(function(x){
    var b=el("button","s600"+(until(x)<0?" past":""),'<span class="d">'+x.d+' '+MES[x.m-1].slice(0,3)+(x.y===2027?" 27":"")+'</span><span class="w">'+DIA[x.dt.getDay()]+'</span><span class="c">'+CL[x.c].z+'</span><span class="n">'+when(x)+'</span>');
    b.onclick=function(){SEL=x.id;OPEN=1;render()};
    s.appendChild(b)})
}
function chips(){
  function sg(id,keys,lab,st){var c=document.getElementById(id);c.innerHTML="";keys.forEach(function(v){var b=el("button","sb");b.textContent=lab(v);b.setAttribute("aria-pressed",st[v]?"true":"false");b.onclick=function(){st[v]=st[v]?0:1;PRE=null;render()};c.appendChild(b)});if(keys.length%2)c.appendChild(el("div","fillc"))}
  sg("f-club",Object.keys(CL),function(v){return CL[v].s},F.club);
  var ks=Object.keys(CL),on=ks.filter(function(k){return F.club[k]});document.getElementById("clubn").textContent=on.length===ks.length?"":on.length===1?CL[on[0]].s:on.length+" de "+ks.length;
  sg("f-bike",["Gravel","Ruta","MTB","XCM","XCO","DH","Enduro","Ciclocross"],function(v){return v},F.bike);
  sg("f-fmt",["Individual","Dupla"],function(v){return v},F.fmt);
  function sm(id,st){var on=Object.keys(st).filter(function(k){return st[k]});document.getElementById(id).textContent=on.join(", ")}
  sm("siken",F.bike);sm("fmtn",F.fmt);
  document.getElementById("fmt-h").textContent="Tipo y formato de los brevets están por verificar; las disciplinas XCM, XCO, DH, Enduro, Ruta y Gravel de las pruebas del calendario Stay Ride vienen de su lámina. BikingMan y Fireflies aún no tienen tipo de bicicleta, así que no aparecen al filtrar por Gravel o Ruta. Dupla: solo BikingMan, con Diego y Bruno."
}
var PRE="p-all";

var DK=[],DN={},BARV=null;
function initBar(){
  DK=kms().filter(function(k){return k>0});E.forEach(function(e){DN[e.km]=(DN[e.km]||0)+1});
  var n=DK.length-1,h='<div class="dr"><div class="out"><b id="dn"></b><span id="dc"></span></div><div class="rg"><div class="tr"></div><div class="fl" id="dfl"></div><input type="range" id="dr1" min="0" max="'+n+'" step="1" aria-label="Distancia mínima"><input type="range" id="dr2" min="0" max="'+n+'" step="1" aria-label="Distancia máxima"></div><div class="dtk" id="dtk">';
  DK.forEach(function(d,i){h+='<span data-i="'+i+'" style="left:'+(i*100/n)+'%">'+d+'</span>'});
  document.getElementById("f-km").innerHTML=h+'</div></div>';
  function chg(){var a=+dr1.value,b=+dr2.value,x=Math.min(a,b),y=Math.max(a,b);PRE=null;F.km={};kms().forEach(function(k){var i=DK.indexOf(k);F.km[k]=(k===0||(i>=x&&i<=y))?1:0});F.km[0]=(x===0&&y===n)?1:0;render()}
  dr1.oninput=chg;dr2.oninput=chg
}
function syncBar(){
  var n=DK.length-1,x=n+1,y=-1;DK.forEach(function(k,i){if(F.km[k]){x=Math.min(x,i);y=Math.max(y,i)}});if(y<0){x=0;y=n}
  var a=document.getElementById("dr1"),b=document.getElementById("dr2");
  if(document.activeElement!==a&&document.activeElement!==b){a.value=x;b.value=y}
  else{x=Math.min(+a.value,+b.value);y=Math.max(+a.value,+b.value)}
  var t=0;for(var i=x;i<=y;i++)t+=DN[DK[i]]||0;if(x===0&&y===n)t+=DN[0]||0;
  document.getElementById("dn").textContent=x===y?DK[x]+" km":DK[x]+" a "+DK[y]+" km";
  document.getElementById("dc").textContent=t+(t===1?" carrera":" carreras");
  document.getElementById("dfl").style.left=(x*100/n)+"%";document.getElementById("dfl").style.width=((y-x)*100/n)+"%";
  document.querySelectorAll("#dtk span").forEach(function(e){var k=+e.getAttribute("data-i");e.className=k>=x&&k<=y?"on":""})
}
function setF(kf,cf,id){PRE=id||null;F.km={};F.club={};kms().forEach(function(k){F.km[k]=kf(k)?1:0});Object.keys(CL).forEach(function(c){F.club[c]=cf(c)?1:0});render()}
function detail(){
  var d=document.getElementById("detail");d.innerHTML="";var ov=document.getElementById("ov");ov.hidden=!OPEN;
  var e=E.filter(function(x){return x.id===SEL})[0];if(!e||!OPEN)return;
  var o=same(e),w=o.length?'<div class="warn">Mismo día: '+o.map(function(x){return x.nm?x.nm+" ("+x.lb+")":x.km+" km ("+CL[x.c].t+")"}).join(", ")+(o.some(function(x){return gk(x)===gk(e)})?". Mismo evento, elige una.":".")+'</div>':"";
  var x=el("div","det",'<div class="dtop"><div><div class="t">'+(BREV[e.c]?"Brevet "+kmT(e)+" · "+CL[e.c].n:nmE(e)+" · "+kmT(e))+' · '+fmt(e)+'</div><div class="s">'+nmE(e)+' · '+plc(e)+' · '+when(e)+'</div>'+'<div class="s" style="margin-top:6px">'+(e.nm?'Fuente: ':'Organiza: ')+CL[e.c].n+(tags(e).length?(e.nm?' · Disciplina: ':' · Tipo: ')+tags(e).join(", ")+(e.nm?'':' (por verificar)'):'')+'</div>'+(e.who?'<div class="s" style="margin-top:6px"><b>Asiste: '+e.who+'</b></div>':"")+(e.note?'<div class="s" style="margin-top:6px;max-width:56ch">'+e.note+'</div>':"")+w+'</div><span class="calw"><button class="btn" data-cal="'+e.id+'">📅 Calendario del teléfono</button><a class="btn calg" target="_blank" rel="noopener" href="'+gcal(e)+'">Google Calendar</a></span></div>');
  x.appendChild(teamBlock(e));
  if(e.km===600)x.style.borderLeftColor="var(--m600)";else x.style.borderLeftColor=e.km===200?"var(--d200)":e.km===300?"var(--d300)":e.km===400?"var(--d400)":"var(--d250)";
  d.appendChild(x)
}
function months(){
  var v=document.getElementById("view");v.innerHTML="";
  var g=el("div","months");g.style.gridTemplateColumns="1fr";
  var yy=2026+Math.floor((11+MI)/12),mm=(11+MI)%12,nv=el("div","nav");
  var pv=el("button","","‹");pv.setAttribute("aria-label","Mes anterior");pv.disabled=MI<=0;pv.onclick=function(){MI--;render()};
  var nx=el("button","","›");nx.setAttribute("aria-label","Mes siguiente");nx.disabled=MI>=12;nx.onclick=function(){MI++;render()};
  var md=el("button","mid","Hoy · "+MES[mm]+" "+yy);md.textContent=MES[mm][0].toUpperCase()+MES[mm].slice(1)+" "+yy;md.onclick=function(){MI=0;render()};
  nv.appendChild(pv);nv.appendChild(md);nv.appendChild(nx);v.appendChild(nv);
  for(var i=MI;i<=MI;i++){
    var y=2026+Math.floor((11+i)/12),m=(11+i)%12;
    var ev=E.filter(function(e){return e.y===y&&e.m===m+1&&vis(e)});
    var all=E.filter(function(e){return e.y===y&&e.m===m+1});
    var box=el("div","mon",'<h3>'+MES[m][0].toUpperCase()+MES[m].slice(1)+' '+y+'<small>'+(ev.length?ev.length+" carrera"+(ev.length>1?"s":""):"sin carreras")+(ev.length!==all.length?" (filtrado)":"")+'</small></h3>');
    var gr=el("div","gr");
    ["L","M","M","J","V","S","D"].forEach(function(t){gr.appendChild(el("div","dow",t))});
    var first=(new Date(y,m,1).getDay()+6)%7,nd=new Date(y,m+1,0).getDate();
    for(var k=0;k<first;k++)gr.appendChild(el("div","day off"));
    for(var d=1;d<=nd;d++){
      var es=ev.filter(function(e){return e.d===d}).sort(function(a,b){return b.km-a.km});
      var c=el("div","day"+(es.length?" has":""),'<span class="n">'+d+'</span>');
      es.forEach(function(e){var p=el("button","pill p"+e.km+(isGB(e)?" gb":""),(e.km||e.pk||'?')+'<small>'+(e.nm?'':CL[e.c].t)+'</small>');p.setAttribute("aria-pressed",SEL===e.id?"true":"false");p.setAttribute("aria-label",ttl(e)+", "+fmt(e));p.onclick=function(){SEL=e.id;OPEN=1;render()};c.appendChild(p)});
      var mc=dayChips(y,m,d);if(mc)c.appendChild(mc);
      gr.appendChild(c)}
    box.appendChild(gr);box.appendChild(monthAct(y,m));g.appendChild(box)}
  v.appendChild(g);
  v.appendChild(el("div","leg",'<span><i style="background:var(--m600)"></i>600 km</span><span><i style="background:var(--d400)"></i>400 km</span><span><i style="background:var(--d250)"></i>otras distancias (16 a 120 y 250 km) y pruebas del calendario Stay Ride (disciplina en la etiqueta)</span><span><i style="background:var(--d300)"></i>300 km</span><span><i style="background:var(--d200)"></i>200 km</span><span>SR Calendario Chile 2027 (Stay Ride) · SCL Santiago · VLD Valdivia · ÑUB Ñuble · GB Giro Biciados · BKM BikingMan · ILO Iloca · LÉT L’Étape · DBS Desafío Bci Subaru · VUE Desafío Chile by La Vuelta · FFL Fireflies</span><span><i style="background:transparent;border:2px dashed var(--gb)"></i>Giro Biciados</span><span>Las etiquetas de color con las iniciales son las carreras que marcó cada integrante («?» = tal vez).</span>'))
}
function list(){
  var v=document.getElementById("view");v.innerHTML="";
  var es=E.filter(vis);
  if(!es.length){v.appendChild(el("div","empty","Ningún brevet con estos filtros."));return}
  var l=el("div","list"),cur="";
  es.forEach(function(e){
    var key=e.y+"-"+e.m;
    if(key!==cur){cur=key;l.appendChild(el("div","mh",MES[e.m-1][0].toUpperCase()+MES[e.m-1].slice(1)+" "+e.y))}
    var o=same(e).length?" · mismo día con otra distancia":"";
    var r=el("div","li l"+e.km+(isGB(e)?" gbrow":""),'<div class="dt">'+e.d+'<small>'+DIA[e.dt.getDay()].slice(0,3)+'</small></div><div><span class="km" style="color:'+(e.km===600?'var(--m600)':'inherit')+'">'+(e.km?e.km+' km':'distancia por confirmar')+'</span><div class="cl">'+(isGB(e)?'<span class="gbtag">'+CL[e.c].s+'</span> ':CL[e.c].s+' · '+CL[e.c].z)+o+(e.who?' · <b>Asiste '+e.who+'</b>':'')+goers(e)+'</div></div><div class="ac"><span>'+when(e)+'</span><button class="calx" data-cal="'+e.id+'">Agregar al calendario</button></div>');
    r.onclick=function(ev){if(!ev.target.closest("a,[data-cal]")){SEL=e.id;OPEN=1;render()}};
    l.appendChild(r)});
  v.appendChild(l)
}


/* Pruebas sin fecha confirmada (lámina Stay Ride, corte 3 dic 2026) */
var UND=[["Ciclocross",["Ciclocross"],["Campeonato Nacional de Ciclocross (CX)","Campeonato Metropolitano de Ciclocross (CMCX)","Copa Chile CX / Gran Prix Club Ciclocross Chile (CXCL)","Radio Rueda Libre CX / GP Salvaocross"]],["Gravel",["Gravel"],["Saga Gravel Race (Paredones)","La Minga Gravel Experience (Puerto Varas)","Gravel del Cobre / Choike / Bikingman 250k / Karukinka / Ultra Maipo / Hiver Coast"]],["Ruta",["Ruta"],["Campeonato Nacional Ruta (Elite, Menores, Máster) y Copa Chile Ruta","Grand Prix Lago Ranco (Scotiabank)","UCI Gran Fondo World Series & UCI Gravel World Series - Lago Ranco","Desafío Bci Subaru - Farellones (ya está en el calendario con fecha: 10 ene 2027)","Curicó Tour / Clásicas Curicó / Gran Fondo Nevados de Chillán / Giro de Rigo Chile","Canadela Ruta / Master Climbing Cycles / Clásica Pichidegua / Ruta Tour Maule"]],["XCO",["MTB","XCO"],["Copa Chile XCO (fechas zonales/nacionales)","Campeonato Metropolitano XCO (fechas 1-7)","Campeonato Zona Sur XCO","XCO Series AMT (Araucanía)","XCO O'Higgins / El Noviciado XCO / Copa Everest XCO"]],["XCM",["MTB","XCM"],["Copa Chile XCM (fechas zonales/nacionales)","Race XCM Arica","Araucanía Mountainbike Tour (AMT XCM)","Campeonato Regional O'Higgins XCM (CRO)","Campeonato Intercomunal Pueblos del Maule XCM","Raid Nahuelbuta / Copa MTB Aillinco Galvarino / Desafío Las Minas"]],["DH",["MTB","DH"],["Red Bull Valparaíso Cerro Abajo","Deache Series / Copa Chile DH (fechas zonales/nacionales)"]],["Enduro",["MTB","Enduro"],["Montenbaik Enduro Series / Enduro Series Chile (nombre «Montenbaik» tal como se lee en la lámina: por verificar)","Andes Pacífico"]]];
function undated(){
  var b=Object.keys(F.bike).filter(function(k){return F.bike[k]});
  if(!F.club.SR)return null;
  var gs=UND.filter(function(g){return !b.length||b.some(function(x){return g[1].indexOf(x)>=0})});
  if(!gs.length)return null;
  var n=0;gs.forEach(function(g){n+=g[2].length});
  var d=el("details","ud"),sm=el("summary","","Pruebas sin fecha confirmada ("+n+")");d.appendChild(sm);
  var bd=el("div","udb");
  bd.appendChild(el("div","hint","Lámina «Calendario de ciclismo Chile 2027» de Stay Ride Performance (corte 3 dic 2026): estas pruebas siguen por confirmar. Cuando tengan fecha se pasan al calendario."));
  gs.forEach(function(g){var h=el("h4","",g[0]);bd.appendChild(h);var u=document.createElement("ul");g[2].forEach(function(t){var li=document.createElement("li");li.textContent=t;u.appendChild(li)});bd.appendChild(u)});
  d.appendChild(bd);return d
}
function addUnd(){var v=document.getElementById("view"),u=undated();if(u)v.appendChild(u)}

/* ===== Capa de equipo (datos compartidos en db) ===== */
var MEM=[{k:"gerardo",n:"Gerardo",s:"Ger",c:"#12755D"},{k:"bruno",n:"Bruno",s:"Bru",c:"#2459C4"},{k:"gabriel",n:"Gabriel",s:"Gab",c:"#B85F0B"},{k:"diego",n:"Diego",s:"Die",c:"#A62B7C"}];
var ME=null,DB=null,DBST="wait",AINF={},ATT={},FIC={},PRF={},ST={voy:"Voy",tal:"Tal vez",no:"No voy"},ONLY2=false;

if(!MEM.some(function(m){return m.k===ME}))ME=null;
function gk(e){return e.nm?e.iso+"_"+e.c+"_"+e.nm.toLowerCase().replace(/[^a-z0-9]+/g,"-"):e.iso+"_"+e.c}
function mname(k){var m=MEM.filter(function(x){return x.k===k})[0];return m?m.n:k}
function att(g,m){return ATT[g+"__"+m]||null}
function groups(){var o={},l=[];E.forEach(function(e){var k=gk(e);if(!o[k]){o[k]={k:k,iso:e.iso,e:e,evs:[]};l.push(o[k])}o[k].evs.push(e)});return l}
function gname(g){return g.e.nm||CL[g.e.c].s}
function gkms(g){return g.evs.map(function(x){return x.km?x.km+"K":(x.lb||"?")}).join(" / ")}
function goers(e){var g=gk(e),h="";MEM.forEach(function(m){var a=att(g,m.k);if(a&&a.st==="voy")h+='<span class="ini">'+m.s+'</span>';else if(a&&a.st==="tal")h+='<span class="ini t">'+m.s+'?</span>'});return h?'<div class="cl">'+h+'</div>':""}
function setAtt(g,st,km,sv){
  if(!DB||!ME)return;
  var id=g+"__"+ME,cur=att(g,ME);
  if(cur&&cur.st===st&&!km&&sv==null){DB.doc("asistencia/"+id).delete().catch(function(){});return}
  var d={g:g,m:ME,st:st,km:km!=null?km:(cur?cur.km||0:0),t:Date.now()},ss=sv!=null?sv:(cur&&cur.s?cur.s:0);
  if(ss>0)d.s=ss;
  DB.doc("asistencia/"+id).set(d).catch(function(){DBST="err";picker()})
}
function setStars(g,n){var cur=att(g,ME);setAtt(g,cur?cur.st:"voy",null,cur&&cur.s===n?0:n)}
function starTxt(n){return n>0?" "+"★".repeat(n):""}
function starsEl(g,member,own){
  var a=att(g,member),n=a&&a.s||0,w=el("span","stars"),can=own&&member===ME&&DB;
  w.setAttribute("role","group");w.setAttribute("aria-label","Prioridad: "+n+" de 5 estrellas");
  for(var i=1;i<=5;i++){(function(i){var b=el(can?"button":"span","star"+(i<=n?" on":""));b.textContent=i<=n?"★":"☆";if(can){b.setAttribute("aria-label",i+(i===1?" estrella":" estrellas"));b.setAttribute("aria-pressed",i<=n?"true":"false");b.onclick=function(ev){ev.stopPropagation();setStars(g,i)}}w.appendChild(b)})(i)}
  return w
}
function stBtns(g,member,evs){
  var w=el("span","stw"),row=el("span","grp"),mine=member===ME&&DB,a=att(g,member);
  if(!mine){row.appendChild(el("span","sv",a?ST[a.st]+(a.km?" · "+kl(a.km):""):"Sin responder"));w.appendChild(row);if(a&&a.s)w.appendChild(starsEl(g,member,false));return w}
  ["voy","tal","no"].forEach(function(s){var b=el("button","st "+s,ST[s]);b.setAttribute("aria-pressed",a&&a.st===s?"true":"false");b.onclick=function(){setAtt(g,s)};row.appendChild(b)});
  if(evs.length>1){var sel=el("select","st");sel.setAttribute("aria-label","Meta");var o0=el("option","","Meta…");o0.value="0";sel.appendChild(o0);evs.forEach(function(x){var o=el("option","",x.km?x.km+"K":x.lb);o.value=x.km||x.lb;sel.appendChild(o)});sel.value=a&&a.km?String(a.km):"0";sel.onchange=function(){var kv=/^\d+$/.test(sel.value)?Number(sel.value):sel.value;if(a)setAtt(g,a.st,kv);else setAtt(g,"voy",kv)};row.appendChild(sel)}
  w.appendChild(row);w.appendChild(starsEl(g,member,true));return w
}
function teamBlock(e){
  var g=gk(e),evs=E.filter(function(x){return gk(x)===g}),box=el("div","tb");
  box.appendChild(el("h4","","Quiénes van"));
  MEM.forEach(function(m){var r=el("div","mr");var b=el("b");b.textContent=m.n;r.appendChild(b);r.appendChild(stBtns(g,m.k,evs));var ib=invBtn(g,m.k,e);if(ib)r.appendChild(ib);box.appendChild(r)});
  if(!ME)box.appendChild(el("div","hint","Entra con Google (botón superior) para marcar tu asistencia."));
  var ibk=DB&&ME?inviteBlock(g,e):null;if(ibk)box.appendChild(ibk);
  var f=FIC[g]||{};
  var fi=el("div","fi");
  [["precio","Valor / inscripción"],["lugar","Lugar de la carrera"],["nota","Notas del equipo"]].forEach(function(c){
    var l=el("label"),t=document.createElement("span");t.textContent=c[1];var i=document.createElement(c[0]==="nota"?"textarea":"input");i.value=f[c[0]]||"";i.setAttribute("data-f",c[0]);if(c[0]==="nota")i.rows=2;i.placeholder="por completar";if(!DB)i.disabled=true;l.appendChild(t);l.appendChild(i);fi.appendChild(l)});
  box.appendChild(fi);
  if(!DB){var av=el("div","inv"),ap=el("div","hint",DBST==="denied"?"Esta cuenta de Google no está autorizada en el equipo. Pídele a Diego que la agregue.":DBST==="off"?"Esta copia no tiene base de datos del equipo: la ficha es solo de lectura.":"Para editar la ficha tienes que entrar con Google. Solo los 4 integrantes pueden editarla.");av.appendChild(ap);
    if(DBST!=="off"&&window.GRNT_BACKEND){var eb=el("button","sm","Entrar con Google");eb.onclick=function(){openGis()};av.appendChild(eb)}
    box.appendChild(av)}
  var sv=el("button","sm","Guardar ficha");sv.disabled=!DB;
  sv.onclick=function(){var d={t:Date.now()};fi.querySelectorAll("[data-f]").forEach(function(i){d[i.getAttribute("data-f")]=i.value.slice(0,600)});DB.doc("fichas/"+g).set(d).then(function(){sv.textContent="Guardado"}).catch(function(){sv.textContent="No se pudo guardar"})};
  box.appendChild(sv);
  return box
}
function upcoming(){return groups().filter(function(g){return until(g.e)>=0&&g.evs.some(pdok)})}
function raceHead(g){var h=el("div","h"),b=document.createElement("b");b.textContent=g.e.d+" "+MES[g.e.m-1].slice(0,3)+" "+g.e.y+" · "+gname(g);h.appendChild(b);var s=document.createElement("span");s.className="s";s.style.cssText="color:var(--mute);font-size:14px";s.textContent=DIA[g.e.dt.getDay()]+" · "+gkms(g)+" · "+when(g.e);h.appendChild(s);return h}
function openRace(g){SEL=g.e.id;OPEN=1;render()}

function cards(){
  var v=document.getElementById("view");v.innerHTML="";
  var gs=groups().filter(function(g){return g.evs.some(vis)});
  if(!gs.length){v.appendChild(el("div","empty",(Q?"Ninguna carrera coincide con «"+document.getElementById("q").value.trim()+"». Prueba con otra palabra o borra la búsqueda.":"Ninguna carrera con estos filtros.")));return}
  var items=[],bigDone=0;
  gs.forEach(function(g){
    var mx=Math.max.apply(null,g.evs.map(function(x){return x.km})),col=isGB(g.e)?"var(--gb)":mx===600?"var(--m600)":mx===400?"var(--d400)":mx===300?"var(--d300)":mx===200?"var(--d200)":"var(--d250)";
    var b=el("button","rc"+(until(g.e)<0?" past":""));b.style.borderTopColor=col;b.style.setProperty("--cc",col);if(!bigDone&&until(g.e)>=0){b.className+=" b";bigDone=1}var pri=g.evs.some(function(x){return isGB(x)||x.pk==="Ruta"||x.pk==="Grv"||x.km>0});if(pri)b.className+=" pri";if(b.className.split(" ").indexOf("b")<0&&pri)b.className+=" w";
    var t=el("div","top2"),ic=el("span","ic");ic.textContent=mx||g.e.pk||"?";var tt=el("span","tt");tt.textContent=gname(g);t.appendChild(ic);t.appendChild(tt);b.appendChild(t);
    if(b.className.indexOf(" b")>0){var u=until(g.e),bd=el("div","bigd");bd.innerHTML="<b>"+(u<=0?"Hoy":u)+"</b><span>"+(u<=0?"":(u===1?"día":"días"))+"</span>";b.appendChild(bd)}
    var d=el("div","dd");d.textContent=DIA[g.e.dt.getDay()]+" "+g.e.d+(g.e.fin?" al "+g.e.fin:"")+" de "+MES[g.e.m-1]+" "+g.e.y+(g.e.ten?" (tentativa)":"")+" · "+when(g.e);b.appendChild(d);
    var k=el("div","dd");k.textContent=gkms(g)+" · "+plc(g.e);b.appendChild(k);
    var f=FIC[g.k];if(f&&f.precio){var pr=el("div","dd");pr.textContent="Valor: "+f.precio;b.appendChild(pr)}
    var gh=goers(g.e);var go=el("div","go");go.innerHTML=gh?gh.replace('<div class="cl">','').replace('</div>',''):"";
    var me=ME&&att(g.k,ME);if(!gh)go.textContent="Nadie anotado todavía";else if(me){var sp=document.createElement("span");sp.textContent=" · Tú: "+ST[me.st]+starTxt(me.s);go.appendChild(sp)}
    b.appendChild(go);
    b.onclick=function(){SEL=g.e.id;OPEN=1;render()};items.push(b)});
  if(LAY==="bento"){NC=0;var bw=el("div","cards bento");items.forEach(function(b){bw.appendChild(b)});v.appendChild(bw);return}
  var n=mcols();NC=n;var w=el("div","cards"),cs=[];for(var i=0;i<n;i++){var c=el("div","mcol");w.appendChild(c);cs.push(c)}
  v.appendChild(w);
  items.forEach(function(b){var m=cs[0];cs.forEach(function(c){if(c.offsetHeight<m.offsetHeight)m=c});m.appendChild(b)})
}
var NC=0,LAY=(function(){try{return localStorage.getItem("grnt_lay")==="bento"?"bento":"masonry"}catch(x){return"masonry"}})();function mcols(){var w=document.getElementById("view").clientWidth||360;return Math.max(2,Math.floor((w+10)/170))}
window.addEventListener("resize",function(){if(TAB==="cards"&&LAY!=="bento"&&mcols()!==NC)render()});
function mine(){
  var v=document.getElementById("view");v.innerHTML="";
  if(!ME){v.appendChild(el("div","empty","Entra con Google (botón superior) para ver tu agenda."));return}
  var gs=upcoming(),yes=gs.filter(function(g){var a=att(g.k,ME);return a&&a.st!=="no"}),pend=gs.filter(function(g){return !att(g.k,ME)});
  v.appendChild(el("h3","mh","Mi agenda · "+mname(ME)));
  if(!yes.length)v.appendChild(el("div","empty","Aún no marcas ninguna carrera como «Voy» o «Tal vez»."));
  var byd={};yes.forEach(function(g){var a=att(g.k,ME);if(a.st==="voy"){byd[g.iso]=(byd[g.iso]||0)+1}});
  yes.forEach(function(g){var c=el("div","cm"+(att(g.k,ME).st==="voy"?" hot":""));c.appendChild(raceHead(g));
    if(byd[g.iso]>1&&att(g.k,ME).st==="voy"){var w=el("span","badge w","Choque: dos «Voy» el mismo día");c.appendChild(w)}
    var o=MEM.filter(function(m){var a=att(g.k,m.k);return m.k!==ME&&a&&a.st==="voy"}).map(function(m){return m.n});
    if(o.length){var p=el("div","s");p.style.cssText="color:var(--mute);font-size:14px";p.textContent="También van: "+o.join(", ");c.appendChild(p)}
    c.appendChild(stBtns(g.k,ME,g.evs));var bt=el("button","sm","Ver ficha");bt.onclick=function(){openRace(g)};c.appendChild(bt);v.appendChild(c)});
  v.appendChild(el("h3","mh","Pendientes de responder ("+pend.length+")"));
  pend.forEach(function(g){var c=el("div","cm");c.appendChild(raceHead(g));c.appendChild(stBtns(g.k,ME,g.evs));v.appendChild(c)})
}
function common(){
  var v=document.getElementById("view");v.innerHTML="";
  var tb=el("div","grp"),b=el("button","chip","Solo carreras con 2 o más");b.setAttribute("aria-pressed",ONLY2?"true":"false");b.onclick=function(){ONLY2=!ONLY2;render()};tb.appendChild(b);v.appendChild(tb);
  var rows=upcoming().map(function(g){var vo=MEM.filter(function(m){var a=att(g.k,m.k);return a&&a.st==="voy"}),ta=MEM.filter(function(m){var a=att(g.k,m.k);return a&&a.st==="tal"});return{g:g,vo:vo,ta:ta}}).filter(function(r){return r.vo.length+r.ta.length>0&&(!ONLY2||r.vo.length>=2)});
  rows.sort(function(a,b){return b.vo.length-a.vo.length||(a.g.iso<b.g.iso?-1:1)});
  if(!rows.length)v.appendChild(el("div","empty",ONLY2?"Todavía no hay carreras con dos o más «Voy».":"Nadie ha marcado carreras todavía."));
  rows.forEach(function(r){var c=el("div","cm"+(r.vo.length>=2?" hot":""));c.appendChild(raceHead(r.g));
    var l=el("div","mr");if(r.vo.length){l.appendChild(el("span","badge",r.vo.length+" van"))}if(r.ta.length)l.appendChild(el("span","badge w",r.ta.length+" tal vez"));
    var t=document.createElement("span");t.textContent=(r.vo.length?"Van: "+r.vo.map(function(m){return m.n}).join(", "):"")+(r.ta.length?(r.vo.length?" · ":"")+"Tal vez: "+r.ta.map(function(m){return m.n}).join(", "):"");l.appendChild(t);c.appendChild(l);
    var bt=el("button","sm","Ver ficha");bt.onclick=function(){openRace(r.g)};c.appendChild(bt);v.appendChild(c)})
}
function team(){
  var v=document.getElementById("view");v.innerHTML="";
  var g=el("div","tcs");
  MEM.forEach(function(m){
    var c=el("div","tc"),h=el("h3");h.textContent=m.n;h.style.cursor="pointer";h.onclick=function(){openMember(m.k)};c.appendChild(h);
    var p=PRF[m.k]||{},own=m.k===ME&&DB;
    var voy=upcoming().filter(function(x){var a=att(x.k,m.k);return a&&a.st==="voy"});
    var n=el("div","s");n.style.cssText="color:var(--mute);font-size:14px";n.textContent=voy.length+" carrera"+(voy.length===1?"":"s")+" con «Voy»";c.appendChild(n);
    if(voy.length){var u=document.createElement("ul");voy.forEach(function(x){var li=document.createElement("li");li.textContent=x.e.d+" "+MES[x.e.m-1].slice(0,3)+" · "+gname(x)+" "+(att(x.k,m.k).km?kl(att(x.k,m.k).km):gkms(x))+starTxt(att(x.k,m.k).s);u.appendChild(li)});c.appendChild(u)}
    [["obj","Objetivo de temporada"],["bici","Bicicleta"],["nota","Notas"]].forEach(function(f){var l=el("label");l.style.cssText="display:flex;flex-direction:column;gap:3px;font-size:12px;color:var(--mute);font-weight:600";var t=document.createElement("span");t.textContent=f[1];var i=document.createElement(f[0]==="nota"?"textarea":"input");i.value=p[f[0]]||"";i.placeholder=own?"por completar":"—";i.disabled=!own;i.setAttribute("data-f",f[0]);l.appendChild(t);l.appendChild(i);c.appendChild(l)});
    if(own){var s=el("button","sm","Guardar mi perfil");s.onclick=function(){var x={};c.querySelectorAll("[data-f]").forEach(function(i){x[i.getAttribute("data-f")]=i.value.slice(0,400)});DB.doc("perfiles/"+m.k).set(profDoc(x)).then(function(){s.textContent="Guardado"}).catch(function(){s.textContent="No se pudo guardar"})};c.appendChild(s)}
    else c.appendChild(el("div","hint","Solo "+m.n+" edita su perfil."));
    var vb=el("button","sm","Ver todas sus carreras");vb.onclick=function(){openMember(m.k)};c.appendChild(vb);
    g.appendChild(c)});
  v.appendChild(g)
}
var GISM=null;
function closeGis(){if(GISM){GISM.remove();GISM=null}}
function openGis(){
  if(GISM||!window.GRNT_BACKEND)return;
  var o=el("div","gn"),c=el("div","gn-c","<div class=\"gn-ic\">🔐</div><h2 class=\"gn-t\">Entrar a GRNT</h2><p class=\"gn-s\">Elige tu cuenta de Google. Debe ser la que está registrada en el equipo.</p><div id=\"gis-host\" style=\"display:flex;justify-content:center;min-height:44px;margin:10px 0\"></div><p class=\"gn-s\" id=\"gis-msg\" role=\"status\"></p><div class=\"gn-row\"><button class=\"btn\" id=\"gis-alt\">Probar otro método</button><button class=\"btn\" id=\"gis-x\">Cerrar</button></div>");
  o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.appendChild(c);document.body.appendChild(o);GISM=o;
  var msg=function(t){var m=document.getElementById("gis-msg");if(m)m.textContent=t},
      fail=function(code){msg("No se pudo entrar (código: "+code+"). Prueba «otro método».")};
  document.getElementById("gis-x").onclick=closeGis;
  o.addEventListener("click",function(ev){if(ev.target===o)closeGis()});
  document.getElementById("gis-alt").onclick=function(){msg("Abriendo Google…");window.GRNT_BACKEND.signIn().catch(function(x){var cd=(x&&x.code)||"error";msg(cd==="auth/popup-closed-by-user"||cd==="auth/cancelled-popup-request"?"Cerraste la ventana de Google.":"No se pudo entrar (código: "+cd+").")})};
  window.GRNT_BACKEND.signInButton(document.getElementById("gis-host"),fail)
}
function picker(){
  var ws=["who","who2"].map(function(i){var w=document.getElementById(i);if(w)w.innerHTML="";return w}).filter(Boolean);
  var t=document.getElementById("dbmsg"),t2=document.getElementById("pf-h"),bi=document.getElementById("b-in"),msg;
  bi.hidden=true;
  function doIn(btn){btn.disabled=false;openGis()}
  if(DBST==="ok"&&ME){
    var m=MEM.filter(function(x){return x.k===ME})[0];
    ws.forEach(function(w){if(w.id!=="who2"){var sp=el("span","");sp.style.cssText="font-weight:700;margin-right:8px";sp.textContent="Sesión: "+(m?m.n:ME);w.appendChild(sp)}var so=el("button","chip","Salir");so.onclick=function(){if(window.GRNT_BACKEND)window.GRNT_BACKEND.signOut().then(function(){location.reload()})};w.appendChild(so)});
    msg="Conectado: lo que marques lo ven los otros tres al instante, también sin conexión (se sincroniza al volver)."
  }else{
    if(DBST==="out"||DBST==="denied"||DBST==="err"){
      var lab=DBST==="out"?"Entrar":DBST==="denied"?"Cambiar cuenta":"Reintentar",lab2=DBST==="out"?"Entrar con Google":DBST==="denied"?"Cambiar de cuenta de Google":"Reintentar conexión";
      var act=function(btn){if(DBST==="err"){location.reload();return}if(DBST==="denied"&&window.GRNT_BACKEND){btn.disabled=true;window.GRNT_BACKEND.signOut().then(function(){doIn(btn)},function(){doIn(btn)});return}doIn(btn)};
      bi.hidden=false;bi.disabled=false;bi.textContent=lab;bi.setAttribute("aria-label",lab2);bi.onclick=function(){act(bi)};
      ws.forEach(function(w){var si=el("button","chip",lab2);si.onclick=function(){act(si)};w.appendChild(si)})
    }
    msg=DBST==="wait"?"Conectando con los datos del equipo…":DBST==="out"?"Entra con tu cuenta de Google para marcar asistencia y editar fichas. El calendario se ve sin entrar."+(window.GRNT_AUTHERR?" (Error al volver de Google: "+window.GRNT_AUTHERR+")":""):DBST==="denied"?"La cuenta "+(AINF.email||"de Google")+" no está autorizada en el equipo. Pídele a Diego que la agregue o usa «Cambiar cuenta».":DBST==="off"?"Esta copia aún no tiene configurada la base de datos del equipo: puedes mirar el calendario, pero no guardar asistencia.":"Tu sesión de Google está activa"+(AINF.email?" ("+AINF.email+")":"")+", pero no se pudo leer la lista del equipo"+(AINF.code?" (código: "+AINF.code+")":"")+". Revisa tu conexión y pulsa «Reintentar»."
  }
  if(t)t.textContent=msg;
  if(t2)t2.textContent=DBST==="ok"?"Tus ajustes se guardan en tu cuenta y te siguen a cualquier teléfono.":"Sin sesión: tus ajustes se guardan solo en este teléfono."
}
var _rt=null;function later(){clearTimeout(_rt);_rt=setTimeout(function(){if(document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){later();return}render()},300)}
var INV={},AJL=false,SHP=null,MBK=null;
function adoptProf(fc){
  if(AJL||!ME)return;var p=PRF[ME],has=p&&("sr" in p);
  if(fc&&!has)return;
  AJL=true;
  if(has){AJ.pal=p.pal==="1"||p.pal==="3"||p.pal==="4"?p.pal:"";AJ.modo=p.modo==="light"||p.modo==="dark"?p.modo:"";AJ.lay=p.lay==="bento"?"bento":"masonry";AJ.disc=(p.dall===false&&Array.isArray(p.disc))?p.disc.filter(function(x){return DISC.indexOf(x)>=0}):null;AJ.sr=!!p.sr;ajSaveLocal();ajApply()}
  else saveProf({})
}
function listen(db){
  db.collection("asistencia").onSnapshot(function(s){ATT={};s.docs.forEach(function(d){ATT[d.id]=d.data()});if(window.grntSplashReady)window.grntSplashReady();later()},function(){DBST="err";picker()});
  db.collection("fichas").onSnapshot(function(s){FIC={};s.docs.forEach(function(d){FIC[d.id]=d.data()});if(!document.activeElement||!/INPUT|TEXTAREA/.test(document.activeElement.tagName))later()},function(){});
  db.collection("perfiles").onSnapshot(function(s){PRF={};s.docs.forEach(function(d){PRF[d.id]=d.data()});adoptSec();adoptProf(!!(s.metadata&&s.metadata.fromCache));if(TAB==="team"&&document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;later()},function(){});
  db.collection("invitaciones").onSnapshot(function(s){INV={};s.docs.forEach(function(d){INV[d.id]=d.data()});later()},function(){})
}
function startDb(){
  var B=window.GRNT_BACKEND,cfg=window.GRNT_FIREBASE;
  if(!B||!cfg||!cfg.apiKey||/PEGAR/.test(cfg.apiKey)){DBST="off";picker();if(window.grntSplashReady)window.grntSplashReady();return}
  var tm=setTimeout(function(){if(DBST==="wait"){DBST="err";picker()}},15000);
  B.start(cfg,{onState:function(st,info){
    clearTimeout(tm);closeGis();
    if(st==="in"){ME=info.key;DB=info.db;DBST="ok";listen(DB);render();return}
    DB=null;ME=null;DBST=st;AINF=info||{};picker();render();if(window.grntSplashReady)window.grntSplashReady()
  }})
}
(function(){var q=document.getElementById("q"),x=document.getElementById("q-x");if(!q)return;var tm=0;
  q.addEventListener("input",function(){clearTimeout(tm);tm=setTimeout(function(){Q=nrm(q.value).trim();x.hidden=!q.value;var fn=document.getElementById("filn");if(fn)fn.textContent=Q?"«"+q.value.trim()+"»":"";render()},180)});
  x.addEventListener("click",function(){q.value="";Q="";x.hidden=true;var fn=document.getElementById("filn");if(fn)fn.textContent="";render();q.focus()})})();
function render(){
  chips();syncBar();detail();
  ["cards","cal","team","common","prof"].forEach(function(t){document.getElementById("t-"+t).setAttribute("aria-selected",TAB===t||(t==="prof"&&TAB==="mine")?"true":"false")});
  document.querySelectorAll("[data-v]").forEach(function(x){x.style.display=x.getAttribute("data-v")===TAB?"":"none"});
  document.getElementById("calsec").style.display=TAB==="prof"?"none":"";
  document.getElementById("pfsec").style.display=TAB==="prof"?"":"none";document.body.classList.toggle("on-prof",TAB==="prof");
  var H={cards:"Tarjetas",cal:"Calendario",team:"Integrantes",common:"En común",mine:"Mi agenda"};document.getElementById("h-cal").textContent=H[TAB]||"";
  document.getElementById("filt").style.display=(TAB==="cal"||TAB==="cards")?"":"none";
  if(TAB==="cal")months();else if(TAB==="cards")cards();
  if(TAB==="cal"||TAB==="cards")addUnd();else if(TAB==="mine")mine();else if(TAB==="common")common();else if(TAB==="team")team();
  document.getElementById("pren").textContent=PRE==="p-all"?"":PRE?document.getElementById(PRE).textContent:"Personalizado";
  ["p-all","p-600","p-n","p-n600","p-gb"].forEach(function(i){document.getElementById(i).setAttribute("aria-pressed",PRE===i?"true":"false")});
  picker();renderSecs();drawSecEdit();renderObj();renderMchips();renderBadge();renderSheets();
  if(TAB==="prof"){var mm=MEM.filter(function(x){return x.k===ME})[0];document.getElementById("pf-t").textContent="Perfil"+(mm?" · "+mm.n:"");pfShow();drawPfHead();drawGoals();ajDraw()}
}
document.getElementById("p-all").onclick=function(){setF(function(){return 1},function(){return 1},"p-all")};
document.getElementById("p-600").onclick=function(){setF(function(k){return k===600},function(){return 1},"p-600")};
document.getElementById("p-n").onclick=function(){setF(function(){return 1},function(c){return c==="SCL"||c==="BKM"||c==="DBS"||c==="FFL"},"p-n")};
document.getElementById("p-gb").onclick=function(){setF(function(){return 1},function(c){return c==="GB"||c==="BKM"},"p-gb")};
document.getElementById("p-n600").onclick=function(){setF(function(k){return k===600},function(c){return c==="SCL"||c==="BKM"||c==="DBS"||c==="FFL"},"p-n600")};
document.getElementById("mx").onclick=function(){OPEN=0;render()};
document.getElementById("ov").onclick=function(ev){if(ev.target.id==="ov"){OPEN=0;render()}};
document.addEventListener("keydown",function(ev){if(ev.key==="Escape"){if(SHP)closeSheet();else if(OPEN){OPEN=0;render()}}});
["cards","cal","team","common","prof"].forEach(function(t){document.getElementById("t-"+t).onclick=function(){TAB=t;window.scrollTo(0,0);render()}});
document.getElementById("b-agenda").onclick=function(){TAB="mine";window.scrollTo(0,0);render()};
document.getElementById("b-not").onclick=function(){openSheet("nf")};
document.getElementById("shx").onclick=closeSheet;
document.getElementById("sh").onclick=function(ev){if(ev.target.id==="sh")closeSheet()};
initBar();setF(function(){return 1},function(){return 1},"p-all");SEL=1;renderTop();startDb();

/* ===== Perfil: ajustes personales (se guardan en el dispositivo y en perfiles/<yo>) ===== */
function ajSaveLocal(){lss("grnt_pal",AJ.pal);lss("grnt_theme",AJ.modo);lss("grnt_lay",AJ.lay);lss("grnt_disc",AJ.disc===null?null:JSON.stringify(AJ.disc));lss("grnt_sr",AJ.sr?"1":null)}
function profDoc(extra){var p=PRF[ME]||{},d={t:Date.now()};["obj","bici","nota"].forEach(function(f){if(typeof p[f]==="string")d[f]=p[f]});d.pal=AJ.pal;d.modo=AJ.modo;d.lay=AJ.lay;d.dall=AJ.disc===null;d.disc=AJ.disc||[];d.sr=!!AJ.sr;if(SECS)d.sec=JSON.stringify(SECS);for(var k in extra)d[k]=extra[k];return d}
function saveProf(extra){if(!DB||!ME)return;DB.doc("perfiles/"+ME).set(profDoc(extra)).catch(function(){})}
function ajApply(){
  var h=document.documentElement;
  if(AJ.pal)h.setAttribute("data-pal",AJ.pal);else h.removeAttribute("data-pal");
  var _mo=EMBM||AJ.modo;if(_mo)h.setAttribute("data-theme",_mo);else h.removeAttribute("data-theme");
  LAY=AJ.lay;
  document.getElementById("srbox").style.display=AJ.sr?"":"none";document.getElementById("herowrap").style.display=AJ.sr?"":"none";
  ajDraw();if(AJL||!ME)render()
}
function ajSet(k,v){AJ[k]=v;ajSaveLocal();saveProf({});ajApply();render()}
var DISCO=false,APAO=false;
function ajDraw(){
  function grp(id,ops,on,fn,seg){var w=document.getElementById(id);if(!w)return;w.innerHTML="";ops.forEach(function(o){var b=el("button",seg?"sb":"chip");b.type="button";b.textContent=o[1];b.setAttribute("aria-pressed",on(o[0])?"true":"false");b.onclick=function(){fn(o[0])};w.appendChild(b)})}
  grp("palsel",[["","Actual"],["1","Verde y rosa"],["3","Gris y amarillo"],["4","Cielo y escarlata"]],function(v){return v===AJ.pal},function(v){ajSet("pal",v)},1);
  grp("modesel",[["","Automático"],["light","Claro"],["dark","Oscuro"]],function(v){return v===AJ.modo},function(v){ajSet("modo",v)},1);
  grp("laysel",[["masonry","Masonry"],["bento","Bento"]],function(v){return v===AJ.lay},function(v){ajSet("lay",v)},1);
  grp("splsel",[["0","Simple"],["1","Logotipo animado"]],function(v){return v===(lsg("grnt_splash")==="0"?"0":"1")},function(v){lss("grnt_splash",v==="1"?null:"0");ajDraw()},1);
  grp("discsel",DISC.map(function(d){return[d,d]}),function(d){return AJ.disc===null||AJ.disc.indexOf(d)>=0},function(d){var cur=AJ.disc===null?DISC.slice():AJ.disc.slice(),i=cur.indexOf(d);if(i>=0)cur.splice(i,1);else cur.push(d);ajSet("disc",cur.length===DISC.length?null:cur)});
  var ds=document.getElementById("discsel");if(ds){ds.className="lng";[].forEach.call(ds.children,function(b){b.className="lb"})}
  var ap=document.getElementById("aph");if(ap){var PL={"":"Actual","1":"Verde y rosa","3":"Gris y amarillo","4":"Cielo y escarlata"},MO={"":"Automático",light:"Claro",dark:"Oscuro"};
    document.getElementById("apv").textContent=PL[AJ.pal||""]+" · "+MO[AJ.modo||""]+" · "+(AJ.lay==="bento"?"Bento":"Masonry");
    document.getElementById("apbox").hidden=!APAO;ap.setAttribute("aria-expanded",APAO?"true":"false");document.getElementById("apar").textContent=APAO?"⌃":"⌄";ap.onclick=function(){APAO=!APAO;ajDraw()}}
  var dv=document.getElementById("discv");if(dv){var on=AJ.disc===null?DISC:AJ.disc;dv.textContent=on.length===DISC.length?"Todas":on.length?on.join(", "):"Ninguna"}
  var dh=document.getElementById("disch");if(dh){document.getElementById("discbox").hidden=!DISCO;dh.setAttribute("aria-expanded",DISCO?"true":"false");document.getElementById("discar").textContent=DISCO?"⌃":"⌄";dh.onclick=function(){DISCO=!DISCO;ajDraw()}}
  var sw=document.getElementById("srsel");if(sw){sw.innerHTML="";var b=el("button","sw"+(AJ.sr?" on":""));b.type="button";b.setAttribute("role","switch");b.setAttribute("aria-checked",AJ.sr?"true":"false");b.setAttribute("aria-label","Mostrar mi Super Randonneur y «Tu 600»");b.onclick=function(){ajSet("sr",!AJ.sr)};sw.appendChild(b)}
}



/* ===== Perfil en subsecciones ===== */
var PFT="p";
function pfShow(){
  ["p","s","a"].forEach(function(t){var b=document.getElementById("pt-"+t),p=document.getElementById("pp-"+t);if(b)b.setAttribute("aria-selected",t===PFT?"true":"false");if(p)p.hidden=t!==PFT})
}
function drawPfHead(){
  var m=MEM.filter(function(x){return x.k===ME})[0];
  document.getElementById("pf-nm").textContent=m?m.n:"Perfil";
  document.getElementById("pf-av").textContent=m?m.n.charAt(0).toUpperCase():"?";
  document.getElementById("pf-st").textContent=DBST==="ok"&&ME?"Sesión activa":"Sin sesión";
  var st=document.getElementById("pf-stats");st.innerHTML="";
  if(ME){
    var voy=0,tal=0;upcoming().forEach(function(g){var x=att(g.k,ME);if(x&&x.st==="voy")voy++;else if(x&&x.st==="tal")tal++});
    var inv=0;Object.keys(INV).forEach(function(id){var i=INV[id];if(i&&i.to===ME&&i.st==="pend"){var g=grp(i.g);if(g&&until(g.e)>=0)inv++}});
    [[voy,"Voy"],[tal,"Tal vez"],[inv,inv===1?"Invitación":"Invitaciones"]].forEach(function(x){var d=el("div");d.innerHTML="<b>"+x[0]+"</b><span>"+x[1]+"</span>";st.appendChild(d)})
  }
  var f=document.getElementById("pf-fields");
  if(f.contains(document.activeElement)&&document.activeElement.tagName==="INPUT")return;
  f.innerHTML="";
  if(!ME){f.appendChild(el("div","hint","Entra con Google para completar tu temporada."));return}
  var p=PRF[ME]||{};
  [["obj","Objetivo del año","Por completar"],["bici","Bici","Por completar"],["nota","Nota","Por completar"]].forEach(function(c,i){
    var r=el("label","se-fr se-in"),k=el("span","k");k.textContent=c[1];var inp=el("input");inp.type="text";inp.maxLength=400;inp.value=p[c[0]]||"";inp.placeholder=c[2];inp.setAttribute("aria-label",c[1]);
    var tm=null;inp.oninput=function(){clearTimeout(tm);tm=setTimeout(function(){var x={};x[c[0]]=inp.value.slice(0,400);if(!PRF[ME])PRF[ME]={};PRF[ME][c[0]]=x[c[0]];saveProf(x)},700)};
    r.appendChild(k);r.appendChild(inp);f.appendChild(r)})
}
['p','s','a'].forEach(function(t){var b=document.getElementById("pt-"+t);if(b)b.onclick=function(){PFT=t;pfShow();window.scrollTo(0,0);if(t==="s")drawSecEdit()}});

/* ===== Mis secciones (hasta 3 por integrante, se guardan en perfiles/<yo>.sec como texto JSON) ===== */
var SECS=null,SECN=["Mi sección 1","Mi sección 2","Mi sección 3"],SECI=0,SECT=0,SEC_OBJ=[["","Cualquiera"],["voy","Voy"],["tal","Tal vez"],["s4","★ 4 o más"],["sin","Sin responder"]];
function secClean(x){
  if(!x||typeof x!=="object")return null;
  var n=typeof x.n==="string"?x.n.slice(0,40):"",ar=function(v,f){return Array.isArray(v)?v.filter(f).slice(0,20):[]};
  return{n:n,d:ar(x.d,function(i){return DISC.indexOf(i)>=0}),k:ar(x.k,function(i){return typeof i==="number"}),m:ar(x.m,function(i){return typeof i==="number"&&i>=1&&i<=12}),o:["voy","tal","s4","sin"].indexOf(x.o)>=0?x.o:"",x:ar(x.x,function(i){return typeof i==="string"&&!!CL[i]}),f:ar(x.f,function(i){return i==="Individual"||i==="Dupla"})}
}
function secParse(s){try{var v=JSON.parse(s);if(!Array.isArray(v))return null;return v.map(secClean).filter(Boolean).slice(0,3)}catch(e){return null}}
function secDefaults(){return ME==="diego"?[{n:"Los 600",d:[],k:[600],m:[],o:"",x:[],f:[]},{n:"Giro Biciados",d:[],k:[],m:[],o:"",x:["GB","BKM"],f:[]}]:[]}
function secList(){if(SECS)return SECS;var l=ME?lsg("grnt_sec_"+ME):null;if(l){var p=secParse(l);if(p)return p}return secDefaults()}
function secOk(e,s){
  var t=tags(e);
  if(s.d.length&&!s.d.some(function(x){return t.indexOf(x)>=0}))return false;
  if(s.k.length&&s.k.indexOf(e.km)<0)return false;
  if(s.m.length&&s.m.indexOf(e.m)<0)return false;
  if(s.x.length&&s.x.indexOf(e.c)<0)return false;
  if(s.f.length&&!s.f.some(function(x){return t.indexOf(x)>=0}))return false;
  if(s.o){if(!ME)return false;var a=att(gk(e),ME);
    if(s.o==="voy"&&!(a&&a.st==="voy"))return false;
    if(s.o==="tal"&&!(a&&a.st==="tal"))return false;
    if(s.o==="s4"&&!(a&&a.st!=="no"&&(a.s||0)>=4))return false;
    if(s.o==="sin"&&a)return false}
  return true
}
function secEvents(s){return E.filter(function(e){return secOk(e,s)}).sort(function(x,y){return x.iso<y.iso?-1:x.iso>y.iso?1:0})}
function secSave(){
  if(ME)lss("grnt_sec_"+ME,JSON.stringify(SECS));
  clearTimeout(SECT);SECT=setTimeout(function(){saveProf({})},500)
}
function secMut(fn){if(!SECS)SECS=secList().map(secClean);fn();SECS=SECS.slice(0,3);secSave();renderSecs();drawSecEdit()}
function renderSecs(){
  var w=document.getElementById("mysec");if(!w)return;w.innerHTML="";
  var l=secList();
  if(!l.length){var h=el("div","hint");h.textContent=ME?"Crea tus secciones en Perfil › Secciones: elige disciplina, distancia, mes y más, y verás aquí tus carreras.":"Entra con Google para ver y configurar tus secciones.";w.appendChild(h);return}
  l.forEach(function(s,i){
    var all=secEvents(s),up=all.filter(function(e){return until(e)>=0}),sec=el("div","msec"),hd=el("div","msh"),t=el("h2","sec");
    t.textContent=s.n||SECN[i];hd.appendChild(t);var c=el("span","msn");c.textContent=up.length+(up.length===1?" carrera":" carreras");hd.appendChild(c);sec.appendChild(hd);
    var st=el("div","strip");
    if(!up.length){var em=el("div","hint");em.textContent="Ninguna carrera próxima con estos criterios. Cámbialos en Perfil › Secciones.";sec.appendChild(em)}
    else{
      up.slice(0,14).forEach(function(x){var b=el("button","s600"+(isGB(x)?" gbc":""),'<span class="d">'+x.d+' '+MES[x.m-1].slice(0,3)+" "+String(x.y).slice(2)+'</span><span class="w">'+DIA[x.dt.getDay()]+'</span><span class="km">'+(x.km?x.km+" km":(x.lb||"?"))+'</span><span class="n">'+when(x)+'</span>');b.onclick=function(){SEL=x.id;OPEN=1;render()};st.appendChild(b)});
      sec.appendChild(st);
      if(up.length>14){var mo=el("div","hint");mo.textContent="Y "+(up.length-14)+" más: búscalas en Tarjetas con el Filtro.";sec.appendChild(mo)}
    }
    w.appendChild(sec)
  })
}
var SECO={},SECMORE=false,SECV="list";
function secSum(s,k){
  var L={d:function(){return s.d.join(", ")},k:function(){return s.k.join(", ")},m:function(){return s.m.map(function(i){return MES[i-1].slice(0,3)}).join(", ")},x:function(){return s.x.map(function(c){return CL[c]?CL[c].s:c}).join(", ")},f:function(){return s.f.join(", ")},o:function(){var r=SEC_OBJ.filter(function(o){return o[0]===s.o})[0];return r?r[1]:""}};
  var t=L[k]();return t
}
function secDesc(s){
  var p=[];if(s.d.length)p.push(s.d.join(", "));if(s.k.length)p.push(s.k.join(", ")+" km");if(s.m.length)p.push(s.m.map(function(i){return MES[i-1].slice(0,3)}).join(", "));
  if(s.o)p.push(secSum(s,"o"));if(s.x.length)p.push(secSum(s,"x"));if(s.f.length)p.push(s.f.join(", "));
  return p.length?p.join(" · "):"Todas las carreras"
}
function drawSecList(w,l){
  var lab=el("div","pf-lab");lab.textContent="Tus secciones en Tarjetas · "+l.length+" de 3";w.appendChild(lab);
  if(l.length){var c=el("div","se-lst");
    l.forEach(function(s,i){var up=secEvents(s).filter(function(e){return until(e)>=0}).length,b=el("button","se-sec");b.type="button";
      b.innerHTML='<span class="n"></span><span class="t"><b></b><span></span></span><span class="ct"><b></b><small>próximas</small></span><span class="ar">›</span>';
      b.querySelector(".n").textContent=i+1;b.querySelector(".t b").textContent=s.n||SECN[i];b.querySelector(".t span").textContent=secDesc(s);b.querySelector(".ct b").textContent=up;
      b.onclick=function(){SECI=i;SECV="edit";drawSecEdit();window.scrollTo(0,0)};c.appendChild(b)});
    w.appendChild(c)}
  else{var e0=el("p","hint");e0.textContent="Aún no tienes secciones. Agrega una y elige qué carreras quieres ver en Tarjetas.";w.appendChild(e0)}
  if(l.length<3){var ad=el("button","se-add");ad.type="button";ad.textContent="+ Agregar sección · "+(l.length?"queda"+(3-l.length===1?"":"n")+" "+(3-l.length):"hasta 3");ad.onclick=function(){secMut(function(){SECS.push({n:"",d:[],k:[],m:[],o:"",x:[],f:[]});SECI=SECS.length-1});SECV="edit";drawSecEdit();window.scrollTo(0,0)};w.appendChild(ad)}
}
function drawSecEdit(){
  var w=document.getElementById("secedit");if(!w)return;
  if(document.activeElement&&w.contains(document.activeElement)&&document.activeElement.tagName==="INPUT")return;
  w.innerHTML="";
  if(!ME){var h=el("p","hint");h.textContent="Entra con Google para configurar tus secciones.";w.appendChild(h);return}
  var l=secList();if(SECI>=Math.max(l.length,1))SECI=0;
  if(SECV==="list"||!l.length){drawSecList(w,l);return}
  var bk=el("button","se-back");bk.type="button";bk.textContent="‹ Mis secciones";bk.onclick=function(){SECV="list";drawSecEdit()};w.appendChild(bk);
  var tb=el("div","se-seg");
  l.forEach(function(s,i){var b=el("button",i===SECI?"on":"");b.textContent=(i+1)+" · "+(s.n||SECN[i]);b.onclick=function(){SECI=i;drawSecEdit()};tb.appendChild(b)});
  if(l.length<3){var ad=el("button","add");ad.setAttribute("aria-label","Agregar sección");ad.textContent="+";ad.onclick=function(){secMut(function(){SECS.push({n:"",d:[],k:[],m:[],o:"",x:[],f:[]});SECI=SECS.length-1})};tb.appendChild(ad)}
  w.appendChild(tb);
  if(!l.length){var e0=el("p","hint");e0.textContent="Aún no tienes secciones. Pulsa + y elige qué carreras quieres ver en Tarjetas.";w.appendChild(e0);return}
  var s=l[SECI];
  var nm=el("div","se-nm"),sp=el("span");sp.textContent="Nombre";var inp=el("input");inp.type="text";inp.maxLength=40;inp.value=s.n;inp.placeholder="Nombre de la sección";inp.setAttribute("aria-label","Nombre de la sección");
  inp.oninput=function(){var v=inp.value.slice(0,40);if(!SECS)SECS=secList().map(secClean);SECS[SECI].n=v;secSave();renderSecs();var tbn=tb.querySelectorAll("button")[SECI];if(tbn)tbn.textContent=(SECI+1)+" · "+(v||SECN[SECI])};
  nm.appendChild(sp);nm.appendChild(inp);w.appendChild(nm);
  var up=secEvents(s).filter(function(e){return until(e)>=0}),pv=el("div","se-pv"),pt=el("div","se-pt");
  pt.innerHTML='<b>'+up.length+'</b><span>'+(up.length===1?"carrera próxima":"carreras próximas")+'</span>';pv.appendChild(pt);
  var ap=el("div","se-ap");
  var NMS={d:"Disciplina",k:"Distancia",m:"Mes",x:"Organizador",f:"Formato"};
  function pill(txt,fn){var p=el("span","se-pill");p.appendChild(document.createTextNode(txt));var x=el("button");x.type="button";x.textContent="✕";x.setAttribute("aria-label","Quitar "+txt);x.onclick=fn;p.appendChild(x);ap.appendChild(p)}
  ["d","k","m","x","f"].forEach(function(k){s[k].forEach(function(v){var lab=k==="m"?MES[v-1].slice(0,3):k==="x"?(CL[v]?CL[v].s:v):k==="k"?v+" km":v;pill(lab,function(){secMut(function(){var a=SECS[SECI][k];a.splice(a.indexOf(v),1)})})})});
  if(s.o)pill(secSum(s,"o"),function(){secMut(function(){SECS[SECI].o=""})});
  if(ap.childNodes.length)pv.appendChild(ap);
  if(up.length){var mi=el("div","se-mini");up.slice(0,3).forEach(function(x){var c=el("div","se-mc");c.innerHTML="<b>"+x.d+" "+MES[x.m-1].slice(0,3)+"</b>"+(x.km?x.km+" km":(x.lb||""));mi.appendChild(c)});pv.appendChild(mi)}
  w.appendChild(pv);
  var lst=el("div","se-lst");
  function rowOf(key,lab,build,single){
    var r=el("div","se-row"+(SECO[key]?" open":"")),hd=el("button","se-rh");hd.type="button";hd.setAttribute("aria-expanded",SECO[key]?"true":"false");
    var sm=single?secSum(s,"o"):secSum(s,key);
    hd.innerHTML='<span class="k"></span><span class="v'+(sm?" s":"")+'"></span><span class="ar">⌄</span>';
    hd.querySelector(".k").textContent=lab;hd.querySelector(".v").textContent=sm||(key==="m"?"Todos":(single?"Cualquiera":"Todas"));
    hd.onclick=function(){SECO[key]=!SECO[key];drawSecEdit()};r.appendChild(hd);
    if(SECO[key]){var b=el("div","se-rb");b.appendChild(build());r.appendChild(b)}
    lst.appendChild(r)
  }
  function chips(key,opts,cls){
    return function(){var box=el("div",cls||"se-ch");opts.forEach(function(o){var v=o[0],b=el("button",cls==="lng"?"lb":"se-c");b.type="button";b.textContent=o[1];b.setAttribute("aria-pressed",s[key].indexOf(v)>=0?"true":"false");
      b.onclick=function(){secMut(function(){var a=SECS[SECI][key],i=a.indexOf(v);if(i>=0)a.splice(i,1);else a.push(v)})};box.appendChild(b)});return box}
  }
  function segOf(key,opts){
    return function(){var box=el("div","se-seg2");opts.forEach(function(o){var v=o[0],b=el("button",s[key]===v?"on":"");b.type="button";b.textContent=o[1];b.onclick=function(){secMut(function(){SECS[SECI][key]=v})};box.appendChild(b)});return box}
  }
  rowOf("d","Disciplina",chips("d",DISC.map(function(d){return[d,d]}),"lng"));
  rowOf("k","Distancia",chips("k",kms().filter(function(k){return k>0}).map(function(k){return[k,String(k)]})));
  rowOf("m","Mes",chips("m",MES.map(function(m,i){return[i+1,m.slice(0,3)]}),"se-mg"));
  var more=el("button","se-more");more.type="button";more.setAttribute("aria-expanded",SECMORE?"true":"false");
  more.innerHTML='<span>Más criterios</span><small>objetivo, organizador, formato</small><span class="ar">'+(SECMORE?"⌃":"⌄")+'</span>';
  more.onclick=function(){SECMORE=!SECMORE;drawSecEdit()};lst.appendChild(more);
  if(SECMORE||s.o||s.x.length||s.f.length){
    if(!SECMORE){SECMORE=true;more.setAttribute("aria-expanded","true");more.querySelector(".ar").textContent="⌃"}
    rowOf("o","Objetivo",segOf("o",[["","Todos"],["voy","Voy"],["tal","Tal vez"],["s4","★ 4+"],["sin","Sin resp."]]),true);
    rowOf("x","Organizador",chips("x",Object.keys(CL).filter(function(c){return c!=="SR"}).map(function(c){return[c,CL[c].s]})));
    rowOf("f","Formato",chips("f",[["Individual","Individual"],["Dupla","Dupla"]]));
  }
  w.appendChild(lst);
  var ft=el("div","se-ft"),rm=el("button","se-rm");rm.type="button";rm.textContent="Quitar sección";rm.onclick=function(){secMut(function(){SECS.splice(SECI,1);SECI=0});SECV="list";drawSecEdit()};
  var ok=el("button","se-ok");ok.type="button";ok.textContent="Listo";ok.onclick=function(){SECO={};SECV="list";drawSecEdit();window.scrollTo(0,0)};
  ft.appendChild(rm);ft.appendChild(ok);w.appendChild(ft)
}
function adoptSec(){
  if(!ME)return;var p=PRF[ME];if(!p||typeof p.sec!=="string")return;
  if(p.sec===JSON.stringify(SECS))return;
  if(document.activeElement&&document.getElementById("secedit")&&document.getElementById("secedit").contains(document.activeElement))return;
  var v=secParse(p.sec);if(v){SECS=v;lss("grnt_sec_"+ME,JSON.stringify(v))}
}

/* ===== Objetivos, equipo, hojas y notificaciones ===== */
function grp(k){return groups().filter(function(x){return x.k===k})[0]}
function goalsOf(k){return groups().filter(function(g){var a=att(g.k,k);return until(g.e)>=0&&a&&a.st!=="no"}).map(function(g){return{g:g,a:att(g.k,k)}}).sort(function(x,y){return(y.a.s||0)-(x.a.s||0)||(x.g.iso<y.g.iso?-1:x.g.iso>y.g.iso?1:0)})}
function goalRow(x,own){
  var b=el("div","gl"),t=el("div","gt"),n=document.createElement("b");n.textContent=gname(x.g);
  var sm=document.createElement("small");sm.textContent=x.g.e.d+" "+MES[x.g.e.m-1].slice(0,3)+" "+x.g.e.y+" · "+gkms(x.g)+" · "+when(x.g.e)+" · "+ST[x.a.st];
  t.appendChild(n);t.appendChild(sm);b.appendChild(t);b.appendChild(starsEl(x.g.k,x.a.m,own));
  var o=el("button","sm","Ver ficha");o.onclick=function(){closeSheet();openRace(x.g)};b.appendChild(o);return b
}
function renderObj(){
  var b=document.getElementById("obj");b.innerHTML="";b.style.cssText="display:flex;flex-direction:column;align-items:stretch;gap:6px";
  var h=document.createElement("b");h.textContent="Mis objetivos";b.appendChild(h);
  if(!ME){b.appendChild(el("div","hint","Entra con Google para ver tus objetivos."));return}
  var l=goalsOf(ME);
  if(!l.length){b.appendChild(el("div","hint","Marca carreras con «Voy» y ponles estrellas (1 a 5) para armar tus objetivos."));return}
  l.slice(0,5).forEach(function(x){b.appendChild(goalRow(x,false))});
  if(l.length>5){var m=el("button","sm","Ver los "+l.length+" objetivos");m.onclick=function(){openMember(ME)};b.appendChild(m)}
}
function drawGoals(){
  var w=document.getElementById("pf-goals");w.innerHTML="";
  if(!ME){w.appendChild(el("div","hint","Entra con Google para ver y priorizar tus carreras."));return}
  var l=goalsOf(ME);if(!l.length){w.appendChild(el("div","hint","Aún no tienes carreras marcadas. Marca «Voy» en una tarjeta y pon sus estrellas."));return}
  l.forEach(function(x){w.appendChild(goalRow(x,true));w.lastChild.style.marginBottom="6px"})
}
function renderMchips(){
  var w=document.getElementById("mchips");w.innerHTML="";
  MEM.forEach(function(m){var n=goalsOf(m.k).length,b=el("button","chip");b.style.borderColor=m.c;var a=document.createElement("b");a.textContent=m.n;var sm=document.createElement("small");sm.textContent=n+(n===1?" carrera":" carreras");b.appendChild(a);b.appendChild(sm);b.onclick=function(){openMember(m.k)};w.appendChild(b)})
}
function openMember(k){MBK=k;openSheet("mb")}
function drawMember(){
  var w=document.getElementById("mb");w.innerHTML="";if(!MBK)return;
  var h=el("h3");h.textContent=mname(MBK);w.appendChild(h);
  var p=PRF[MBK]||{};
  [["obj","Objetivo de temporada"],["bici","Bicicleta"]].forEach(function(f){if(p[f[0]]){var d=el("div","hint");d.textContent=f[1]+": "+p[f[0]];w.appendChild(d)}});
  var l=goalsOf(MBK);w.appendChild(el("h4","",l.length?"Sus carreras, de mayor a menor prioridad":"Sin carreras marcadas por ahora"));
  l.forEach(function(x){var r=goalRow(x,false);r.style.marginBottom="6px";w.appendChild(r)})
}
function openSheet(id){SHP=id;["nf","mb"].forEach(function(x){document.getElementById(x).hidden=x!==id});document.getElementById("sh").hidden=false;renderSheets();if(id==="nf"){lss("grnt_seen_"+ME,String(Date.now()));renderBadge()}}
function closeSheet(){SHP=null;document.getElementById("sh").hidden=true}
function renderSheets(){if(SHP==="mb")drawMember();else if(SHP==="nf")drawNotif()}
function invId(g,f,t){return g+"__"+f+"__"+t}
function notifs(){
  var l=[];if(!ME)return l;
  Object.keys(INV).forEach(function(id){
    var i=INV[id],g=grp(i.g);if(!g||until(g.e)<0)return;var gn=gname(g),a=mname(i.f),b=mname(i.to);
    var q=i.du?"competir en dupla en ":"correr ",aMe=i.f===ME,bMe=i.to===ME;
    if(i.st==="pend"){
      if(bMe)l.push({id:id,i:i,t:i.t,act:1,txt:a+" te invita a "+q+gn+"."});
      else if(aMe)l.push({id:id,t:i.t,txt:"Invitaste a "+b+" a "+q+gn+": pendiente.",cancel:1})
    }else if(i.st==="ok"){
      if(aMe)l.push({id:id,t:i.t,txt:b+" aceptó tu invitación a "+q+gn+"."});
      else if(bMe)l.push({id:id,t:i.t,own:1,txt:"Aceptaste la invitación de "+a+" a "+q+gn+"."});
      else l.push({id:id,t:i.t,txt:b+" aceptó la invitación de "+a+" a "+q+gn+"."})
    }else if(i.st==="no"){
      if(aMe)l.push({id:id,t:i.t,txt:b+" rechazó tu invitación a "+q+gn+"."});
      else if(bMe)l.push({id:id,t:i.t,own:1,txt:"Rechazaste la invitación de "+a+" a "+q+gn+"."});
      else l.push({id:id,t:i.t,txt:b+" rechazó la invitación de "+a+" a "+q+gn+"."})
    }
  });
  return l.sort(function(x,y){return(y.act||0)-(x.act||0)||y.t-x.t})
}
function renderBadge(){
  var b=document.getElementById("nbad"),seen=+lsg("grnt_seen_"+ME)||0,n=notifs().filter(function(x){return x.act||(!x.own&&x.t>seen)}).length;
  b.hidden=!n;b.textContent=n>9?"9+":String(n)
}
function drawNotif(){
  var w=document.getElementById("nf-l");w.innerHTML="";
  if(!ME){w.appendChild(el("div","hint","Entra con Google para ver tus notificaciones."));return}
  var seen=+lsg("grnt_seen_"+ME)||0,l=notifs();
  if(!l.length)w.appendChild(el("div","empty","Sin notificaciones. Aquí verás invitaciones a carreras y quién aceptó."));
  l.forEach(function(n){
    var c=el("div","nt"+((n.act||n.t>seen)?" new":"")),p=document.createElement("div");p.textContent=n.txt;c.appendChild(p);
    var tm=document.createElement("time");tm.textContent=new Date(n.t).toLocaleString("es-CL",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});c.appendChild(tm);
    if(n.act){var r=el("div","acts2"),ok=el("button","sm","Aceptar"),no=el("button","sm","Rechazar");ok.onclick=function(){answerInv(n.id,true)};no.onclick=function(){answerInv(n.id,false)};r.appendChild(ok);r.appendChild(no);c.appendChild(r)}
    if(n.cancel){var r2=el("div","acts2"),cx=el("button","sm","Retirar invitación");cx.onclick=function(){DB.doc("invitaciones/"+n.id).delete().catch(function(){})};r2.appendChild(cx);c.appendChild(r2)}
    w.appendChild(c)})
}
function sendInv(g,to,du){
  if(!DB||!ME||!to)return;var id=invId(g,ME,to),cur=INV[id];if(cur&&cur.st==="pend")return;
  DB.doc("invitaciones/"+id).set({g:g,f:ME,to:to,st:"pend",t:Date.now(),du:!!du}).catch(function(){});
  if(!att(g,ME))setAtt(g,"voy")
}
function answerInv(id,ok){
  var i=INV[id];if(!i||!DB||i.to!==ME)return;
  DB.doc("invitaciones/"+id).set({g:i.g,f:i.f,to:i.to,st:ok?"ok":"no",t:Date.now(),du:!!i.du}).catch(function(){});
  var a=att(i.g,ME);if(ok&&(!a||a.st==="no"))setAtt(i.g,"voy")
}
function invBtn(g,to,e){
  if(!DB||!ME||to===ME)return null;
  var a=att(g,to);if(a&&a.st==="voy")return null;
  var du=tags(e).indexOf("Dupla")>=0,cur=INV[invId(g,ME,to)],st=cur&&cur.st,b=el("button","sm inv1");
  if(st==="pend"){b.textContent="Invitación pendiente";b.disabled=true}
  else if(st==="ok"){b.textContent="Aceptó tu invitación";b.disabled=true}
  else{b.textContent=st==="no"?"Rechazó · volver a invitar":du?"Invitar a dupla":"Invitar";b.onclick=function(){sendInv(g,to,du);b.textContent="Invitación pendiente";b.disabled=true}}
  return b
}
function inviteBlock(g,e){
  var rec=Object.keys(INV).filter(function(id){var i=INV[id];return i.g===g&&i.to===ME&&i.st==="pend"});
  if(!rec.length)return null;
  var b=el("div","inv");
  rec.forEach(function(id){var i=INV[id],d=el("div","row"),t=document.createElement("span");t.textContent=mname(i.f)+(i.du?" te invita a competir en dupla.":" te invita a esta carrera.");d.appendChild(t);
    var ok=el("button","sm","Aceptar"),no=el("button","sm","Rechazar");ok.onclick=function(){answerInv(id,true)};no.onclick=function(){answerInv(id,false)};d.appendChild(ok);d.appendChild(no);b.appendChild(d)});
  return b
}
function dayChips(y,m,d){
  var iso=y+"-"+String(m+1).padStart(2,"0")+"-"+String(d).padStart(2,"0"),seen={},w=null;
  E.forEach(function(e){if(e.iso!==iso)return;var k=gk(e);if(seen[k])return;seen[k]=1;
    MEM.forEach(function(mm){var a=att(k,mm.k);if(a&&(a.st==="voy"||a.st==="tal")){if(!w)w=el("div","mchips");var b=el("button","mchip");b.textContent=mm.s+(a.st==="tal"?"?":"");b.style.background=mm.c;b.setAttribute("aria-label",mm.n+": "+gname(grp(k))+(a.st==="tal"?" (tal vez)":""));b.onclick=function(ev){ev.stopPropagation();SEL=e.id;OPEN=1;render()};w.appendChild(b)}})});
  return w
}
function monthAct(y,m){
  var w=el("div","mact"),rows=[],seen={};
  E.forEach(function(e){if(e.y!==y||e.m!==m+1)return;var k=gk(e);if(seen[k])return;seen[k]=1;MEM.forEach(function(mm){var a=att(k,mm.k);if(a&&(a.st==="voy"||a.st==="tal"))rows.push({e:e,k:k,m:mm,a:a})})});
  if(!rows.length)return w;
  rows.sort(function(x,z){return x.e.iso<z.e.iso?-1:x.e.iso>z.e.iso?1:0});
  var h=el("h4","","Actividades del equipo este mes");w.appendChild(h);
  rows.forEach(function(r){var d=el("div","ma"),i=document.createElement("i");i.style.background=r.m.c;d.appendChild(i);var t=document.createElement("span");t.textContent=r.e.d+" "+MES[r.e.m-1].slice(0,3)+" · "+r.m.n+(r.a.st==="tal"?" (tal vez)":"")+" · "+gname(grp(r.k))+" "+(r.a.km?kl(r.a.km):gkms(grp(r.k)))+starTxt(r.a.s);d.appendChild(t);d.style.cursor="pointer";d.onclick=function(){SEL=r.e.id;OPEN=1;render()};w.appendChild(d)});
  return w
}
ajApply();render();
(function(){var last=window.pageYOffset||0,tk=false,h=document.documentElement;
  function f(){tk=false;var y=window.pageYOffset||0,d=y-last,fin=window.innerHeight+y>=document.documentElement.scrollHeight-40;
    if(y<80||fin||d<-6)h.classList.remove("navh");else if(d>8)h.classList.add("navh");
    if(Math.abs(d)>6||y<80)last=y}
  window.addEventListener("scroll",function(){if(!tk){tk=true;requestAnimationFrame(f)}},{passive:true})})();

if("serviceWorker" in navigator){window.addEventListener("load",function(){navigator.serviceWorker.register("sw.js").catch(function(){})})}

/* Compartir GRNT: hoja de compartir del teléfono o, si no hay, copiar el enlace (siempre el de la app, sin ?embed). */
(function(){var b=document.getElementById("b-share");if(!b)return;var v=document.getElementById("sharev"),tm=0;
  function note(t){v.textContent=t;clearTimeout(tm);tm=setTimeout(function(){v.textContent="Copiar enlace"},2500)}
  function copy(u){try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(u).catch(function(){return old(u)})}catch(e){}return old(u)}
  function old(u){return new Promise(function(ok,no){var t=document.createElement("textarea");t.value=u;t.setAttribute("readonly","");t.style.cssText="position:fixed;top:0;left:0;opacity:0";document.body.appendChild(t);t.select();var r=false;try{r=document.execCommand("copy")}catch(e){}document.body.removeChild(t);r?ok():no()})}
  b.onclick=function(){var u=location.origin+location.pathname;
    if(navigator.share){navigator.share({title:"GRNT",text:"Calendario de carreras del equipo GRNT",url:u}).catch(function(e){if(e&&e.name==="AbortError")return;copy(u).then(function(){note("Enlace copiado ✓")},function(){note("No se pudo copiar")})});return}
    copy(u).then(function(){note("Enlace copiado ✓")},function(){note("No se pudo copiar")})}})();
