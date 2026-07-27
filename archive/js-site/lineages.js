// Surname chains shown in the "Lineages" tab — one per grandparent surname.
// Each chain is derived automatically by walking father-links up from `head`,
// so it always reflects the data. `origin` holds a short note on where the
// surname comes from (probable etymologies — surname origins are rarely certain).
FamilyTree.lineages([
  {
    key: "Van den Bergh",
    head: "jan",
    caption: "Jan's father's line — Van den Bergh, farmers of Begijnendijk (Vlaams-Brabant). Documented back to Cornelius, born 1823; the wider tree reaches the 1600s.",
    origin: "A locational surname — “from the hill”: van den berg(h) marks someone who lived by, or came from, a rise in the land. Among the commonest toponymic surnames of the Low Countries; the final -h is an old spelling variant of the same name.",
  },
  {
    key: "De Haes",
    head: "maria_dehaes",
    caption: "Staf's mother's line — De Haes of Begijnendijk. “Paula” (1925–2020) is the subject of a book. Documented back to Joannes, born ~1760.",
    origin: "“The hare” — a nickname surname from the animal (Middle Dutch hase), likely for someone thought quick or timid, or taken from a house or inn that bore a hare as its sign. De Haes and De Haas are the same name.",
  },
  {
    key: "Claes",
    head: "maria_claes",
    caption: "Jan's mother's father line — Claes of Sint-Truiden (Limburg). Lambert Claes fought in the Second World War. Family knowledge; walled by privacy.",
    origin: "A patronymic — a short form of Nicolaas (Nicholas), so “son of Claes”. From the Greek Nikolaos, “victory of the people”. Very common across Flanders and Limburg.",
  },
  {
    key: "Heiremans",
    head: "maria_heiremans",
    caption: "Maria Claes's mother's line — Heiremans. Born around the early 1920s. Family knowledge; walled by privacy.",
    origin: "Probably from Middle Dutch heer-man — either “the lord's man” (a retainer or tenant) or “army-man” (heer = host or army, as in German Heer). A byname that hardened into the surname Heirman(s).",
  }
]);
