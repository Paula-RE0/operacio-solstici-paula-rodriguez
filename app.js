/* Operació Solstici — app.js (esquelet)
   Completa les funcions seguint l'ordre de les tasques del README.md.
   Normes: noms en català, textContent (mai innerHTML), bucle for...of,
   createElement, appendChild, addEventListener i localStorage.
   No facis servir map, filter, reduce, sort, class, fetch, async ni await. */

const CLAU_ESTAT = "operacio_solstici_estat";

const SELECTORS_INVENTARI = {
  llacos: "#estocLlacos",
  mantes: "#estocMantes",
  torxes: "#estocTorxes"
};

// Estat inicial de la nit.
let estat = {
  districteActiu: "Tots",
  prioritatActiva: "Totes",
  cerca: "",
  ordreActiu: "cap",
  tornActiu: 1,
  tema: "nit",
  enllestides: [],
  inventari: {
    llacos: INVENTARI_INICIAL.llacos,
    mantes: INVENTARI_INICIAL.mantes,
    torxes: INVENTARI_INICIAL.torxes
  },
  historial: [],
  notes: ""
};

function carregarEstat() {
  // TODO 1: Llegeix localStorage amb la clau CLAU_ESTAT.
  // Si no hi ha res o el text no és JSON vàlid, deixa l'estat inicial.
  // Valida cada camp abans de copiar-lo a estat:
  // districteActiu (DISTRICTES), prioritatActiva (PRIORITATS),
  // ordreActiu (ORDENACIONS), cerca (text), tornActiu (1, 2 o 3),
  // tema ("nit" o "clar"), enllestides (array), inventari (nombres >= 0
  // per a CLAUS_INVENTARI), historial (array) i notes (text).
  // ----------------------------------------------------------------------------
  const text = localStorage.getItem(CLAU_ESTAT);
  let dades = null;
  // Intentare leer el JSON, para que no se rompa todo puse un try, por si hay algo mal en el JSON.
  if (text){
    try {
      // Tengo que convertir el texto que esta en JSON a una variable de javascript para ver si es valido.
      const estatLeible = JSON.parse(text);
      // Ahora tengo que comprovar si hay algo dentro de estatLible, luego tambien que si hay algo saber si javascript lo trata como un objeto o una array (lista).
      if (estatLeible && typeof estatLeible === "object" && !Array.isArray(estatLeible)) {
        // Si pasa todo mi filtro, lo guardare en dades para luego validar cada campo.
        dades = estatLeible;
      }
    } catch (error) {
      // Si al convertir el JSON a javascript hay algun error, saldra este aviso en consola.
      console.log("JSON no valido:", error)
    } 
  }
  if (dades) {
    // Aqui validare todos los campos y guardare los datos.
    if (DISTRICTES.includes(dades.districteActiu)) estat.districteActiu = dades.districteActiu;
    if (PRIORITATS.includes(dades.prioritatActiva)) estat.prioritatActiva = dades.prioritatActiva;
    if (ORDENACIONS.includes(dades.ordreActiu)) estat.ordreActiu = dades.ordreActiu;
    if (typeof dades.cerca === "string") estat.cerca = dades.cerca;
    if ([1, 2, 3].includes(dades.tornActiu)) estat.tornActiu = dades.tornActiu;
    if (["nit", "clar"].includes(dades.tema)) estat.tema = dades.tema;
    if (Array.isArray(dades.enllestides)) estat.enllestides = [...dades.enllestides];
    if (dades.inventari && typeof dades.inventari === "object" && !Array.isArray(dades.inventari)) {
      // Si existe y es un objeto recorrere las 3 unicas claves que hay.
      for (const clau of CLAUS_INVENTARI) {
        // Guardo ese valor para luego compararlo que sea un numeor y sea mayor o igual a 0.
        const valor = dades.inventari[clau];
        if (typeof valor === "number" && valor >= 0) {
          estat.inventari[clau] = valor;
        }
      }
    }
    if (Array.isArray(dades.historial)) estat.historial = [...dades.historial];
    if (typeof dades.notes === "string") estat.notes = dades.notes;
  }
  return estat;
}

function desarEstat() {
  // TODO 1: Desa estat a localStorage amb CLAU_ESTAT i JSON.stringify.
  try {
    const text = JSON.stringify(estat)
    localStorage.setItem(CLAU_ESTAT, text)
  } catch (error) {
    console.log("No se pudo guardar el estado:", error)

  }
  
}

function esEnllestida(id) {
  // TODO 7: Retorna true si l'id és a estat.enllestides. Pots fer servir indexOf.
  return estat.enllestides.indexOf(id) !== -1;
}

function trobarCarta(id) {
  // TODO 7: Recorre CARTES amb for...of i retorna la carta amb aquest id.
  // Si no existeix, retorna null.
  let trobada = null;
  for (const carta of CARTES) {
    if (carta.id === id) {
      trobada = carta;
    }
  }
  return trobada;
}

function calcularCarregaTorn(torn) {
  // TODO 4: Recorre CARTES amb for...of i suma pesKg de les cartes
  // del torn indicat que són a estat.enllestides.
  let carrega = 0;

  for (const carta of CARTES) {
    // Tengo que comprovar que la carta pertanye al turno y que el is este  en estat.enllestifes.
    if (carta.torn === torn && estat.enllestides.indexOf(carta.id) !== -1) {
      carrega += carta.pesKg;
    }
  }
  return carrega;
}

function pintarResum() {
  // TODO 4: Calcula total, enllestides, pendents, pes pendent i
  // calcularCarregaTorn(estat.tornActiu). Actualitza amb textContent:
  // #totalCartes, #totalEnllestides, #totalPendents, #pesPendent i
  // #carregaTorn (format "X / " + CAPACITAT_TORN).
  const total = CARTES.length;
  let enllestides = 0;
  let pesPendent = 0;

  for (const carta of CARTES) {
    // Si el id esta en estat.enllestides se suma 1 en enllestides , si no esta se sumara el peskg de la carta a pespendent.
    if (estat.enllestides.indexOf(carta.id) !== -1) {
      enllestides += 1;
    } else {
      pesPendent += carta.pesKg;
    }
  }
  const pendents = total - enllestides;
  const carregaTorn = calcularCarregaTorn(estat.tornActiu);

  document.querySelector("#totalCartes").textContent = String(total);
  document.querySelector("#totalEnllestides").textContent = String(enllestides);
  document.querySelector("#totalPendents").textContent = String(pendents);
  document.querySelector("#pesPendent").textContent = String(pesPendent);
  document.querySelector("#carregaTorn").textContent = carregaTorn + " / " + CAPACITAT_TORN;
}

function pintarInventari() {
  // TODO 4: Per a cada clau de CLAUS_INVENTARI, actualitza amb textContent
  // l'element indicat a SELECTORS_INVENTARI amb estat.inventari[clau].
  // Tendre que recorres con un for las claves.
  for (const clau of CLAUS_INVENTARI) {
    const element = document.querySelector(SELECTORS_INVENTARI[clau]);
    if (element) { // Compruebo si el elemento existe para no tener errores.
      element.textContent = String(estat.inventari[clau]); // Escribe el estoc actual.
    }
  }
}

function pintarProgresDistrictes() {
  // TODO 5: Buida #progresDistrictes (sense innerHTML).
  // Per a cada districte de DISTRICTES (excepte "Tots"), compta les seves
  // cartes enllestides, el total i el pes pendent amb bucles.
  // Crea un li.progres__item amb:
  //   - span.progres__nom amb el nom del districte
  //   - span.progres__detall amb "X / Y enllestides · Z kg pendents"
  const llistaDistrictes = document.querySelector("#progresDistrictes");
  // Para ahorrarme problemas, are que mire si en la variable que cree no se guardo nada...por si no existe progresDistrictes, pues que devuelva nada.
  if (!llistaDistrictes){
    return;
  }

  // Aqui lo que primero pide el enunciado, vaciar progresDistrictes sin innerHTML.
  llistaDistrictes.textContent = "";
  
  for (const districte of DISTRICTES) {
    if (districte === "Tots") {
      continue;
    }

    let total = 0;
    let enllestides = 0;
    let pesPendent = 0;

    // Tengo que hacer un bucle for para recorrer todas las cartas para encontrar las que pertenecen al districto.
    // Si son del districto se suma 1 al total de cartas del districto y se comprueba si el id de la carta esta en la lista de enllestides, si si esta se suma 1 a enllestides.
    // Si no esta el id de la carta en enllestides pues se suma el peso a los kilos que estan pendientes al distrito.
    for (const carta of CARTES) {
      if (carta.districte === districte) {
        total += 1;
        if (estat.enllestides.indexOf(carta.id) !== -1) {
          enllestides += 1;
        } else {
          pesPendent += carta.pesKg;
        }
      }
    }

    // Tengo que crear un nuevo elemento li para la fila del districto y anyadirle la clase CSS progres__item.
    const item = document.createElement("li");
    item.className = "progres__item";

    // Tengo que crear un span, para mostrar el nombre del districto. Luego ponerle la clase del CSS progres__nom y luego poner el el nombre con texto dentro del span.
    const nom = document.createElement("span");
    nom.className = "progres__nom";
    nom.textContent = districte;

    // Aqui mas o menos igual que el otro crear un span pero aqui para poner un resumen numerico.
    const detall = document.createElement("span");
    detall.className = "progres__detall";
    detall.textContent = enllestides + " / " + total + " enllestides · " + pesPendent + " kg pendents ";

    item.appendChild(detall); // Tanto detall como nom los dos span se meten dentro del li.
    item.appendChild(nom);
    llistaDistrictes.appendChild(item); // SE anyade el li completo a la lista de  progresDistrictes en lo que es el DOM.
  }
}

function pintarHistorial() {
  // TODO 5: Buida #llistaHistorial (sense innerHTML).
  // Si estat.historial és buit, afegeix un li.historial__buit amb el text
  // "Encara no hi ha cap acció registrada."
  // Si no, crea un li amb textContent per a cada acció.
  const llistaHistorial = document.querySelector("#llistaHistorial");
  if (llistaHistorial) {
    llistaHistorial.textContent = "";
    
    // Si el historial esta vacio tiene que mostrar un li con un aviso de que no hay acciones, pero si tiene algun elemento debe dcrear un li por cada accion que pase y lo anyade a la lista
    if (estat.historial.length === 0) {
      const buit = document.createElement("li");
      buit.className = "historial__buit";
      buit.textContent = "Encara no hi ha cap accio registrada";
      llistaHistorial.appendChild(buit);  
    } else {
      for (const accio of estat.historial) {
        const item = document.createElement("li");
        item.textContent = accio
        llistaHistorial.appendChild(item)
      }
    }
  }
}

function ordenarCartes(llista) {
  // TODO 3: Ordena la llista segons estat.ordreActiu sense fer servir sort().
  // "cap" -> deixa l'ordre original.
  // "prioritat" -> alta, mitjana, baixa (mantén l'ordre entre empatats).
  // "pes" -> de més pes a menys pes (mantén l'ordre entre empatats).
  // La forma d'ordenar-la és decisió teva.
  let resultat = llista.slice(); // Ago una copia de la lista original para no modificarla.

  if (estat.ordreActiu === "prioritat") {
    const altes = [];
    const mitjanes = [];
    const baixes = [];

    for (const carta of llista) {
      if (carta.prioritat === "alta") {
        altes.push(carta);
      } else if (carta.prioritat === "mitjana") {
        mitjanes.push(carta);
      } else {
        baixes.push(carta);
      }
    }
    // Juntare las 3 arrays que cree en orden de (altas, medias, bajas)
    resultat = altes.concat(mitjanes, baixes);
  }
  if (estat.ordreActiu === "pes") {
    const ordenades = [];
    for (const carta of llista) {
      let posicio = ordenades.length;
      let trobat = false;
      for (let posicionActual = 0; posicionActual < ordenades.length; posicionActual++) { // suma 1 cada vuelta.
        if (!trobat && carta.pesKg > ordenades[posicionActual].pesKg) {
          posicio = posicionActual;
          trobat = true;
        }
      }
      ordenades.splice(posicio, 0, carta); // Mete la carta en la posicion sin borrar ninguna.
    }
    resultat = ordenades;
  }
  return resultat;
}

function pintarCartes() {
  // Base mínima: ja es veuen les targetes del torn actiu perquè la pàgina
  // no arrenqui buida. Completa els filtres, l'ordenació, els estats,
  // l'aria-label i el clic del botó.
  const llista = document.querySelector("#llistaCartes");
  const missatge = document.querySelector("#missatgeEstat")

  if (llista) {
    llista.textContent = "";
    const cerca = String(estat.cerca || "").trim().toLowerCase(); // Tengo que limpier los espaciios y pasar la busqueda a minusculas.
    const filtrades = []; //  Aqui se guardaran las cartas que pasen todos los filtros;
    for (const carta of CARTES) {
      if (carta.torn !== estat.tornActiu) {
        continue;
      }
      if (estat.districteActiu !== "Tots" && carta.districte !== estat.districteActiu) {
        continue;
      }
      if (estat.prioritatActiva !== "Totes" && carta.prioritat !== estat.prioritatActiva) {
        continue;
      }
      if (cerca !== "") {
        // Si hay algo (que debe ser el codi y el destinatari) se tiene que quitar los espacios y ponerlo en minusuclas.
        const codiText = String(carta.codi || "").trim().toLowerCase();
        const destText = String(carta.destinatari || "").trim().toLowerCase();
        if (codiText.indexOf(cerca) === -1 && destText.indexOf(cerca) === -1) {
          continue;
        }
      }
      filtrades.push(carta); // Anyade la carta valida al array que creemos para las que esten ya filtradas
    }
    // Llamo a la funcion de ordenarCartes, en vez de ordenarlas en esta funcion. (TAREA3)
    const cartesOrdenades = ordenarCartes(filtrades);
    if (cartesOrdenades.length === 0) {
      if (missatge) {
        missatge.textContent = "No hi ha cap carta per mostrar amb aquests filtres.";
      }   
    } else {
      if (missatge) {
        missatge.textContent = "";
      }
      for (const carta of cartesOrdenades) {
        const esEnllestida = estat.enllestides.indexOf(carta.id) !== -1;
        const acciotext = esEnllestida ? "Desfés" : "Marca com a enllestida";
        
        const targeta = document.createElement("li");
        targeta.className = "carta";
        if (esEnllestida) {
          targeta.classList.add("carta--enllestida");
        }

        const capcalera = document.createElement("div");
        capcalera.className = "carta__capcalera";

        const codi = document.createElement("span");
        codi.className = "carta__codi";
        codi.textContent = carta.codi;

        const prioritat = document.createElement("span");
        prioritat.className = "carta__prioritat carta__prioritat--" + carta.prioritat;
        prioritat.textContent = "Prioritat " + carta.prioritat;

        capcalera.appendChild(codi);
        capcalera.appendChild(prioritat);

        const destinatari = document.createElement("h3");
        destinatari.className = "carta__destinatari";
        destinatari.textContent = carta.destinatari;

        const detall = document.createElement("p");
        detall.className = "carta__detall";
        detall.textContent =
        carta.districte + " · " + carta.pesKg + " kg · " + NOMS_INVENTARI[carta.requereix];

        const boto = document.createElement("button");
        boto.type = "button";
        boto.className = "boto boto--carta";
        boto.textContent = acciotext;
        boto.setAttribute("aria-label", acciotext + " : " + carta.destinatari);

        targeta.appendChild(capcalera);
        targeta.appendChild(destinatari);
        targeta.appendChild(detall);
        targeta.appendChild(boto);
        llista.appendChild(targeta);
 
      }
    }
  }

  // TODO 2: Afegeix els filtres de torn, districte, prioritat i cerca,
  // l'ordenació, la classe carta--enllestida, el text Desfés, l'aria-label,
  // el missatge a #missatgeEstat i el listener del botó (TODO 7).
  // La base només pinta les cartes del torn actiu sense filtrar ni ordenar.
}

function canviarDistricte(event) {
  // TODO 6: estat.districteActiu = event.target.value; desa i repinta.
  estat.districteActiu = event.target.value;
  desarEstat();
  pintarCartes();
}

function canviarPrioritat(event) {
  // TODO 6: estat.prioritatActiva = event.target.value; desa i repinta.
  estat.prioritatActiva = event.target.value;
  desarEstat();
  pintarCartes();
}

function canviarCerca(event) {
  // TODO 6: estat.cerca = event.target.value; desa i repinta.
  estat.cerca = event.target.value;
  desarEstat();
  pintarCartes();
}

function canviarTorn(event) {
  // TODO 6: estat.tornActiu = Number(event.target.value); desa i repinta
  // el resum i les cartes (també la càrrega del torn).
  estat.tornActiu = Number(event.target.value);
  desarEstat();
  pintarCartes();
  pintarResum();
}

function canviarOrdre(event) {
  // TODO 6: estat.ordreActiu = event.target.value; desa i repinta les cartes.
  estat.ordreActiu = event.target.value;
  desarEstat();
  pintarCartes();
}

function canviarNotes(event) {
  // TODO 10: estat.notes = event.target.value; desa l'estat.
  // Copia el texto  actual de notas al estado de memoria y luego  guardo el estado actualizado en el localstorage.
  // A lo mejor pongo como un poco dde seguridad, asegurandome que existe el evento por si acaso pero por ahora no.
  estat.notes = event.target.value;
  desarEstat();

}

function aplicarTema() {
  // TODO 8: Posa l'atribut data-tema a document.documentElement amb estat.tema
  // i actualitza aria-pressed de #botoTema ("true" si "clar", "false" si "nit").
  const tema = estat.tema === "clar" ? "clar" : "nit"; // Valido el tema de manera que si no es "clar" fuerce la "nit" por seguridad
  document.documentElement.setAttribute("data-tema", tema); // Escribe el atributo data-name en la etiqueta del html

  const botoTema = document.querySelector("#botoTema");
  if (botoTema) {
    botoTema.setAttribute("aria-pressed", tema == "clar" ? "true" : "false"); // Marca "true" en clar y "false" en nit.
  }
}

function canviarTema() {
  // TODO 8: Alterna estat.tema entre "nit" i "clar", desa i aplica el tema.
  estat.tema = estat.tema === "clar" ? "nit" : "clar"; // Va alternando el estado en memoria entre clar y nit.
  // Luego tiene que guardar el estado para actualizarlo al localstorage y sincronizarlo con el DOM con el aplicarTema.
  desarEstat();
  aplicarTema();

}

function registrarAccio(text) {
  // TODO 7: Afegeix text a estat.historial i conserva només les 8 últimes accions.
  estat.historial.push(text); // Tiene que anyadir una nueva accion al final del historial.
  while (estat.historial.length > 8) { // Si supera el limite de las 8 entradas, ellimina la accion mas antigua del principio.
    estat.historial.shift();
  }
}

function alternarEnllestida(id) {
  // TODO 7: Busca la carta amb trobarCarta(id). Si no existeix, surt.
  // Si ja és enllestida: treu l'id de estat.enllestides, retorna 1 unitat
  // del seu material a estat.inventari i registra l'acció "Desfeta...".
  // Si no és enllestida, comprova abans:
  //   1) capacitat: calcularCarregaTorn(estat.tornActiu) + carta.pesKg
  //      no pot superar CAPACITAT_TORN. Si supera, escriu un missatge clar
  //      a #missatgeEstat i no canviïs res més.
  //   2) inventari: estat.inventari[carta.requereix] ha de ser > 0.
  //      Si és 0, escriu un missatge clar a #missatgeEstat i no canviïs res més.
  // Si passa les dues regles: resta 1 al material, afegeix l'id a
  // estat.enllestides i registra l'acció "Enllestida...".
  // Després: desa i torna a pintar resum, inventari, progrés, historial i cartes.
  const carta = trobarCarta(id); // Busca y guarda la carta con ese id.
  const missatge = document.querySelector("#missatgeEstat");

  // Solo tiene que continuar si existe uan carta con el id, si continua:
  // - Se buscara la posicion del id, devolvera -1 si no esta.
  // - Se guardara el tipo de material que necesita la carta.
  // - Contrui lo que es el texto descriptivo de la carta.
  // - Y por ultimo indique si hubo algun cambio valido para guardar.
  if (carta) {
    const posicio = estat.enllestides.indexOf(id); 
    const material = carta.requereix;
    const textCarta = ' La carta ' + carta.codi + " (" + carta.destinatari + ") ";
    let canviEstat = false;

    // Tiene que mirar si desmarcar la carta ya echa o hacer las comprobaciones para marcarla.
    if (posicio !== -1) {
      // (desmarca) Tiene que quitar la carta de estat.enllestides, le devuelve 1 de material y lo anota en el historial.
      estat.enllestides.splice(posicio, 1);
      estat.inventari[material] += 1;
      registrarAccio("Desfeta" + textCarta);
      canviEstat = true;
    } else { // Si la carta aun no estaba completa y tiene que hacer las comprobaciones.
      // Entonces calculara el peso actual que se acumulo en el turno activo, se comrpovara si anyadir la carta supera la capacidad maxima y se comprovara si no queda nada del inventario del material que se requiere.
      const carregaActual = calcularCarregaTorn(estat.tornActiu);
      const faltaCapacitat = carregaActual + carta.pesKg > CAPACITAT_TORN;
      const faltaMaterial = estat.inventari[material] <= 0;

      // Si supera la capacidad del turno:
      // - Primero comprueba que exista ele elemento del missatgeEstat y luego que muestre el aviso de exceso de peso.
      // - Si no supera el peso pero si laq falta de material:
      //    - Entonces tengo que comprobar que exista el elemento del misstageEstat y luego que muestre el aviso de falta de material.
      //    - Si cumple tanto capacidad y inventario.
      //      - Tiene que restar 1 unidad del material utilizado.
      //      - Anyadir el id a la lista de las cartas completadas.
      //      - Luego registra el historial que se completo la carta.
      //      - Por ultimo marco que el estado cambio. 
      if (faltaCapacitat) {
        if (missatge) {
          missatge.textContent = "Capacitat superada al torn" + estat.tornActiu + "|" + carregaActual + "kg +" + carta.pesKg + "kg >" + CAPACITAT_TORN + "kg.";
        }
      } else if (faltaMaterial){
        if (missatge) {
          missatge.textContent = "No queden unitat de" + NOMS_INVENTARI[material];
        }
      } else {
        estat.inventari[material] -= 1;
        estat.enllestides.push(id);
        registrarAccio("Enllestida" + textCarta);
        canviEstat = true;
      }
    }
    // Si se modifico el estado, se limpiare cualquier mensaje de error anterior y guardara desarEstat(), pintarResum(), pintarCartes(), pintarInventari(), pintarHistorial(), pintarProgresDistrictes().
    if (canviEstat) {
      if (missatge) {
        missatge.textContent = "";
      }

      desarEstat();
      pintarResum();
      pintarCartes();
      pintarInventari();
      pintarHistorial();
      pintarProgresDistrictes();
    }
  }
}

function reiniciarNit() {
  // TODO 9: Torna a l'estat inicial de partida (filtres, cerca, ordre, torn 1,
  // enllestides, inventari inicial, historial i notes) però CONSERVA estat.tema.
  // Desa, sincronitza controls, aplica tema, repinta tots els panells
  // i buida #informeNit i #missatgeEstat.
  // Lo unico que hice fue conservar el estat.tema y restaurar todo lo demas al estado inicial.
  estat.districteActiu = "Tots";
  estat.prioritatActiva = "Tots";
  estat.cerca = "";
  estat.ordreActiu = "cap";
  estat.tornActiu = 1;
  estat.enllestides = [];
  estat.inventari = {
    llacos: INVENTARI_INICIAL.llacos,
    mantes: INVENTARI_INICIAL.mantes,
    torxes: INVENTARI_INICIAL.torxes
  };
  estat.historial = []; // Vacio el historial de acciones.
  estat.notes = ""; // Borro las notas.

  // Limpio todo el informe de las noche.
  const informeNit = document.querySelector("#informeNit");
  if (informeNit) {
    informeNit.textContent = "";
  }

  // Limpio todo el tecto del mesaje del estado.
  const missatgeEstat = document.querySelector("#missatgeEstat");
  if (missatgeEstat) {
    missatgeEstat.textContent = "";
  }

  desarEstat();
  sincronitzarControls();
  aplicarTema();
  pintarResum();
  pintarCartes();
  pintarInventari();
  pintarHistorial();
  pintarProgresDistrictes();
  
}

function construirInforme() {
  // TODO 11: Retorna un text amb:
  //   - títol "INFORME DE LA NIT — OPERACIÓ SOLSTICI"
  //   - resum: cartes, enllestides, pendents i pes pendent
  //   - detall per torn 1, 2 i 3: enllestides i "X / 25 kg"
  //   - detall per districte (sense "Tots"): "X / Y enllestides"
  //   - inventari restant amb NOMS_INVENTARI
  //   - historial o "Sense accions registrades."
  // Calcula-ho tot amb bucles for...of, sense map/filter/reduce.
}

function generarInforme() {
  // TODO 11: Escriu construirInforme() a #informeNit amb textContent.
}

function sincronitzarControls() {
  document.querySelector("#filtreDistricte").value = estat.districteActiu;
  document.querySelector("#filtrePrioritat").value = estat.prioritatActiva;
  document.querySelector("#filtreTorn").value = String(estat.tornActiu);
  document.querySelector("#filtreOrdre").value = estat.ordreActiu;
  document.querySelector("#cercaDestinatari").value = estat.cerca;
  document.querySelector("#notesGuarda").value = estat.notes;
}

function iniciar() {
  document.querySelector("#filtreDistricte").addEventListener("change", canviarDistricte);
  document.querySelector("#filtrePrioritat").addEventListener("change", canviarPrioritat);
  document.querySelector("#filtreTorn").addEventListener("change", canviarTorn);
  document.querySelector("#filtreOrdre").addEventListener("change", canviarOrdre);
  document.querySelector("#cercaDestinatari").addEventListener("input", canviarCerca);
  document.querySelector("#notesGuarda").addEventListener("input", canviarNotes);
  document.querySelector("#botoTema").addEventListener("click", canviarTema);
  document.querySelector("#botoReiniciar").addEventListener("click", reiniciarNit);
  document.querySelector("#botoInforme").addEventListener("click", generarInforme);

  carregarEstat();
  sincronitzarControls();
  aplicarTema();
  pintarResum();
  pintarInventari();
  pintarProgresDistrictes();
  pintarHistorial();
  pintarCartes();
}

iniciar();
