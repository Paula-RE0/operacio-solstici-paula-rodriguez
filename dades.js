/* Operació Solstici — dades de la nit
   18 cartes, 6 districtes i 3 torns. No cal modificar aquest fitxer. */

const CARTES = [
  {
    id: 1,
    codi: "SOL-2026-0142",
    destinatari: "Família Ferrer",
    districte: "Centre",
    prioritat: "alta",
    torn: 1,
    pesKg: 4,
    requereix: "llacos"
  },
  {
    id: 2,
    codi: "SOL-2026-0187",
    destinatari: "Forn de la Plaça",
    districte: "Centre",
    prioritat: "mitjana",
    torn: 1,
    pesKg: 2,
    requereix: "llacos"
  },
  {
    id: 3,
    codi: "SOL-2026-0203",
    destinatari: "Biblioteca del Nord",
    districte: "Nord",
    prioritat: "baixa",
    torn: 1,
    pesKg: 3,
    requereix: "mantes"
  },
  {
    id: 4,
    codi: "SOL-2026-0218",
    destinatari: "Merceria Can Vidal",
    districte: "Centre",
    prioritat: "alta",
    torn: 2,
    pesKg: 3,
    requereix: "llacos"
  },
  {
    id: 5,
    codi: "SOL-2026-0231",
    destinatari: "Escola dels Pins",
    districte: "Nord",
    prioritat: "mitjana",
    torn: 1,
    pesKg: 5,
    requereix: "mantes"
  },
  {
    id: 6,
    codi: "SOL-2026-0244",
    destinatari: "Pescadors del Port",
    districte: "Port",
    prioritat: "alta",
    torn: 1,
    pesKg: 1,
    requereix: "torxes"
  },
  {
    id: 7,
    codi: "SOL-2026-0259",
    destinatari: "Taller de Fusteria",
    districte: "Mercat",
    prioritat: "baixa",
    torn: 2,
    pesKg: 5,
    requereix: "mantes"
  },
  {
    id: 8,
    codi: "SOL-2026-0263",
    destinatari: "Farmàcia del Port",
    districte: "Port",
    prioritat: "mitjana",
    torn: 3,
    pesKg: 2,
    requereix: "llacos"
  },
  {
    id: 9,
    codi: "SOL-2026-0277",
    destinatari: "Parròquia del Mercat",
    districte: "Mercat",
    prioritat: "alta",
    torn: 2,
    pesKg: 4,
    requereix: "torxes"
  },
  {
    id: 10,
    codi: "SOL-2026-0284",
    destinatari: "Centre Cívic del Nord",
    districte: "Nord",
    prioritat: "baixa",
    torn: 2,
    pesKg: 2,
    requereix: "llacos"
  },
  {
    id: 11,
    codi: "SOL-2026-0291",
    destinatari: "Estanc de l'Estació",
    districte: "Estació",
    prioritat: "alta",
    torn: 2,
    pesKg: 3,
    requereix: "torxes"
  },
  {
    id: 12,
    codi: "SOL-2026-0305",
    destinatari: "Mirador del Turó",
    districte: "Turó",
    prioritat: "mitjana",
    torn: 3,
    pesKg: 4,
    requereix: "mantes"
  },
  {
    id: 13,
    codi: "SOL-2026-0312",
    destinatari: "Magatzem del Moll",
    districte: "Port",
    prioritat: "baixa",
    torn: 3,
    pesKg: 6,
    requereix: "torxes"
  },
  {
    id: 14,
    codi: "SOL-2026-0326",
    destinatari: "Fruiteria de la Plaça",
    districte: "Mercat",
    prioritat: "mitjana",
    torn: 2,
    pesKg: 2,
    requereix: "llacos"
  },
  {
    id: 15,
    codi: "SOL-2026-0338",
    destinatari: "Refugi del Turó",
    districte: "Turó",
    prioritat: "baixa",
    torn: 3,
    pesKg: 4,
    requereix: "mantes"
  },
  {
    id: 16,
    codi: "SOL-2026-0345",
    destinatari: "Taller de Rellotgeria",
    districte: "Estació",
    prioritat: "alta",
    torn: 3,
    pesKg: 3,
    requereix: "llacos"
  },
  {
    id: 17,
    codi: "SOL-2026-0352",
    destinatari: "Cafeteria de l'Estació",
    districte: "Estació",
    prioritat: "mitjana",
    torn: 1,
    pesKg: 2,
    requereix: "torxes"
  },
  {
    id: 18,
    codi: "SOL-2026-0367",
    destinatari: "Escola del Turó",
    districte: "Turó",
    prioritat: "alta",
    torn: 2,
    pesKg: 3,
    requereix: "llacos"
  }
];

const DISTRICTES = ["Tots", "Centre", "Nord", "Port", "Mercat", "Estació", "Turó"];
const PRIORITATS = ["Totes", "alta", "mitjana", "baixa"];
const ORDENACIONS = ["cap", "prioritat", "pes"];
/* Capacitat per torn: 25 kg. Pesos dels torns: 17, 22 i 19 kg.
   Les 18 cartes es poden completar.
   Estoc global: 8 llaços, 5 mantes i 5 torxes (exacte per a les 18 cartes). */
const CAPACITAT_TORN = 25;
const INVENTARI_INICIAL = { llacos: 8, mantes: 5, torxes: 5 };
const CLAUS_INVENTARI = ["llacos", "mantes", "torxes"];
const NOMS_INVENTARI = { llacos: "Llaços", mantes: "Mantes", torxes: "Torxes" };
