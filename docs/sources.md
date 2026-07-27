# Sources

<!-- GENERATED from research/sources.json by tools/research.py docs — do not edit. -->

Two levels: **sites** are the base venues, **pages** are the specific trees,
collections and documents inside them that were actually opened. The search log that
references both is `research/searches.jsonl` — see [searching.md](searching.md).

Confidence: **doc** = seen in a primary act or an authoritative index · **sup** = a
single member tree, not checked against the act · **fam** = family testimony.

*Capabilities* say what a venue can be asked, not how good it is — a `name-index`
miss is only a miss for what somebody indexed, and a venue that later gains
`full-text` re-opens every one of them. `uv run tools/research.py stale` lists those.

## Sites

| Site | Kind | Access | Capabilities | Searches run | Covers |
|---|---|---|---|---|---|
| `agatha` <https://agatha.arch.be/> | archive | login | name-index, image-read | 0 | Belgian civil and parish registers by commune and year, with scans. The primary route to 19th-century Belgian acts. |
| `search-arch` <https://search.arch.be/> | archive | offline | name-index, image-read | 0 | Scanned civil registers by commune and year; sibling portal to AGATHA. |
| `familysearch` <https://www.familysearch.org/> | index | login | name-index, image-read, full-text | 0 | Belgian civil and church registration, with act images. |
| `geneanet` <https://www.geneanet.org/> | index | mixed | name-index, tree, image-read | 0 | Member-submitted trees plus an indexed record collection. The member trees are the main lever on a 19th-century frontier — and every documented generation in this tree above Staf currently rests on one of them. |
| `ancestry` <https://www.ancestry.com/> | index | paywall | name-index, image-read | 0 | Brabant and Antwerpen civil-registration indexes, searchable province-wide. |
| `myheritage` <https://www.myheritage.com/> | index | paywall | name-index, tree | 0 | Indexed Belgian civil registration, plus member family trees with automatic Smart Matches against your own uploaded tree. |
| `openarch` <https://www.openarchieven.nl/> | index | open | api, name-index | 0 | About 30 million Belgian person-mentions: the Familiekunde Vlaanderen and Doodsprentjes.be bidprentjes and rouwbrieven, the heemkring collections, and the Rijksarchief civil acts transcribed by the Demogen volunteers. Coverage is uneven by province — and it is uneven in this tree's FAVOUR: Vlaams-Brabant has indexed civil acts with full parent roles, which is exactly where Begijnendijk and Betekom sit. |
| `netradyle` <https://www.netradyle.be/actes/> | index | open | name-index | 0 | 1,353,989 indexed acts for Namur, Liège, Hainaut, Brabant wallon, Luxembourg and VLAAMS-BRABANT: 721,862 births/baptisms, 181,589 marriages, 381,148 deaths/burials. Mostly 1500-1912. Runs on ExpoActes 3.2.4. Free and completely unauthenticated — the login is for administrators only, so everything here is reproducible without a session. |
| `fv-dataindexen` <https://dataindexen.familiekunde-vlaanderen.be/> | index | open | name-index | 0 | Familiekunde Vlaanderen's regional documentation centres, in four collections: the TOTAALINDEX OP DE OUDE PAROCHIEREGISTERS (baptism, marriage and burial indexes per parish, arrondissement by arrondissement), the COD Centrum Oostende Databank, FV-KEMPEN, and Regio Mandelleie, plus klappers on genealogical books. |
| `fs-fulltext` <https://www.familysearch.org/search/full-text> | index | login | full-text, image-read | 0 | Machine transcription of image collections that were never name-indexed: notarial deeds, militia and military registers, land and court records. Reaches back beyond civil registration and beyond most parish indexing. The catalogue is organised as province x record type with a date span each — 'Brabant, Eigendommen, 1273-1964', 'Antwerpen, Rechtsgang, 0190-1995', and the same shape for Migraties, Religieus, Woonplaatsen, Militaire dienst and Biografieen. |
| `vvf` | index | mixed | name-index | 0 | Flemish marriage indexes; the layer beneath several Geneanet trees. |
| `jammart` <https://www.jammart.be/> | obituary | open | name-index | 0 | ~100,000 scanned memorial cards (bidprentjes). |
| `inmemoriam` <https://www.inmemoriam.be/> | obituary | open | name-index | 0 | Digitised Belgian obituary notices. Mediahuis publishes Het Nieuwsblad and Gazet van Antwerpen, so Brabant and Limburg coverage is better here than at the coast. |
| `ingedachten` <https://www.ingedachten.be/> | obituary | open | name-index | 0 | Funeral-home obituary notices. |
| `grafzerkje` <https://www.grafzerkje.be/> | cemetery | open | name-index | 0 | Belgian gravestone and cemetery records. |
| `heemkring-begijnendijk` | web | open | full-text | 0 | Heemkringen and their published parish transcriptions, parenteel booklets and village histories. A Flemish commune usually has more of this in print than online in any index. |
| `web` | web | open | full-text | 0 | Parenteel documents and family sites published outside the big platforms. |
| `family` | family | offline | testimony | 0 | Testimony, memorial cards, photographs and papers held by relatives. The book about Maria 'Paula' De Haes is here. |

**`agatha`** — Go straight to commune + year + act number; 19th-c. acts are handwritten but formulaic, and the parents are named in the opening lines ('zoon/dochter van … en …'). For this tree the relevant depots are Leuven (Begijnendijk, Betekom, Aarschot), Antwerpen/Beveren (Herselt) and Hasselt (Sint-Truiden). Publicity: births open at 100 years, marriages 75, deaths 50 — so the 1948 Begijnendijk marriage is public and the 1949 birth is not.

**`search-arch`** — RETIRED. search.arch.be now redirects to an end-of-life notice and is replaced by agatha.arch.be. Act links in the harvested Open Archives corpus still point here, so they must be translated: a search.arch id like HUBRA_00221638_0 is HUVLB_HUBRA_00221638_0 on AGATHA, or the act can be found by searching name + commune + year.

**`familysearch`** — Deeper than AGATHA or Ancestry for Belgium, and it is where the 1948 Begijnendijk marriage act of Franciscus Van den Bergh and Maria Paula De Haes was read. Try it before concluding an act is unindexed.

**`myheritage`** — The free/paid boundary matters for planning: SMART MATCHES against other members' trees are FREE to read — names, relationships and counts all visible. RECORD MATCHES are not: the field values are replaced server-side with decoy strings behind a Data subscription. Treat record matches as a TARGETING LIST — they say which document exists for whom, and Belgian civil acts can then be pulled free from AGATHA or FamilySearch. Never work around the redaction.

**`openarch`** — The only venue in this registry with a free, unauthenticated API, so it is harvested rather than searched: tools/harvest.py pulls acts once and keeps them, and every frontier is then answered against the local corpus. Records carry structured roles — Vader, Moeder, Kind, Bruidegom, Bruid, Vader van de bruid — so a parent link is a field rather than prose, and each act links to its scan and to its search.arch.be page. START HERE on every frontier, before any logged-in venue. RATE LIMITING, measured here on 2026-07-27 and not what the documented '4 requests a second' suggests: it is the MENTION SEARCH that gets cut off, not the act fetches. `place` harvests at --max 200 and --max 4000 went through; --max 25000 and --max 40000 came back `blocked` on every attempt, at the paging stage, before a single act was fetched. Roughly 130 consecutive paging requests is over the line. So take a big commune in SLICES of about 4000 mentions with a rest between them — the cache is authoritative, so each slice resumes where the last stopped instead of re-fetching it. A `blocked` here means nothing was read and nothing is exhausted; never log it as a miss.

**`netradyle`** — HOW TO QUERY WITHOUT A BROWSER, all plain GET: tables are /actes/tab_naiss.php, /actes/tab_mari.php and /actes/tab_deces.php with ?args=<Commune>,<SURNAME>. Commune strings are the venue's own, not the modern name — check the commune list before reading a nil result as a miss. Tables page at 100 rows with &pg=2, and there is NO 'next' link, so a 100-row table is a truncated one and must be paged or it silently reads as complete. THE ASYMMETRY THAT MATTERS: birth detail pages carry the father's forename and the mother's full name; MARRIAGE detail pages carry only the two spouses' names and the date — no parents. So this venue can corroborate a parent link from a birth but can never substitute for reading a marriage act. Index-level throughout, with visible transcription noise — sup, never doc.

**`fv-dataindexen`** — THE ROUTE TO THE PRE-1796 LAYER, where civil registration does not exist and where this tree's Jacobs, Van Goolen, Van Houtvinck, Van Heurck, Van Espen and Van Calster people sit. FV-KEMPEN is the collection to check first: Begijnendijk, Betekom, Aarschot and Herselt sit on the Brabant/Kempen edge. Read the static 'Lijst van bewerkte parochies' page first — it is plain HTML, needs no session, and says which parishes and which year ranges are actually done. INTERFACE: a legacy PHP site; the arrondissement links call gotoDB2(db, table) which sets two hidden fields and submits a form, so it needs real clicks rather than an injected script.

**`fs-fulltext`** — Reaches the pre-1796 half of a Flemish tree by searching the manuscript itself. Search by surname alone and read the snippets, then OPEN THE PAGE — the snippets run adjacent surnames together and get dates and places wrong. LIMITATION: it is a discovery tool, not a lookup. Multi-word queries are ORed rather than phrased, and the collection and year filters are a dynamic widget that resists scripting. It will tell you a family is present in a body of records; it will not hand you one named person's document. WARNING for this tree specifically: 'Van den Bergh' is far too common to search here by name alone — always pair it with a commune, and expect to page.

**`jammart`** — Memorial cards name parents and children and sit OUTSIDE the civil-registration publicity rules — which makes them the key to the 20th-century walls this tree is stuck behind: Maria Claes (d. 2013), Lambert Claes (d. 1981/82) and Maria Heiremans. Match on place, never on surname alone.

**`inmemoriam`** — Maria Claes died 24 Dec 2013, which is inside the digitised window — this is a live lead, not a formality.

**`grafzerkje`** — Franciscus Van den Bergh (d. 1997) and Maria Paula De Haes (d. 2020) are both buried at Begijnendijk — a stone gives a death date to the day, which is a second identifier where only a year is held.

**`heemkring-begijnendijk`** — Untried. This is where a Van den Bergh parenteel for Herselt/Betekom would surface if one exists — and Cornelius (b. Herselt 1823) is the wall a parenteel would break.

**`family`** — The only key to the sealed 20th-century links, and the decisive move on the Claes/Heiremans wall rather than more online searching: a DIRECT DESCENDANT MAY REQUEST a relative's birth, marriage or death certificate at any age, whatever the publicity rule says. Lambert Claes's death act and his marriage act to Maria Heiremans are both obtainable that way, and each names a set of parents.

## Pages

### Rijksarchief AGATHA — Belgian State Archives search robot

#### `agatha-begijnendijk` — AGATHA — Begijnendijk & Betekom civil registers
- **Kind:** collection · <https://agatha.arch.be/>
- **Covers:** Births, marriages and deaths for Begijnendijk and Betekom, Vlaams-Brabant, from 1796.
- **Yielded:** *nothing yet*

#### `agatha-betekom-marriages` — Betekom marriage register 1843–1880 — act no. 8 of 12 May 1852, Cornelius Van den Bergh & Joanna Elisabetha Jacobs
- **Kind:** record
- **Covers:** The marriage that sits directly below the deepest wall in the male line.
- **Yielded:** The date, place and act number are held from the member tree. THE ACT ITSELF HAS NOT BEEN READ — and a Belgian marriage act names both spouses' parents, so reading it is what would name Cornelius's father and mother. This is the single most valuable open lead in the tree.

#### `agatha-herselt` — AGATHA — Herselt civil registers (province of Antwerpen)
- **Kind:** collection · <https://agatha.arch.be/>
- **Covers:** Births, marriages and deaths for Herselt, where Cornelius Van den Bergh was born on 11 March 1823.
- **Yielded:** *nothing yet*
- **Note:** A different province from the rest of this tree, and therefore a different depot and a different provincial index. A search scoped to Vlaams-Brabant misses it entirely.

#### `agatha-sint-truiden` — AGATHA — Sint-Truiden civil registers (Limburg)
- **Kind:** collection · <https://agatha.arch.be/>
- **Covers:** The Claes and Heiremans commune.
- **Yielded:** *nothing yet*
- **Note:** Everything wanted here is inside the publicity wall — Lambert Claes died 1981/82, Maria Heiremans was born in the early 1920s. The route is a descendant's request through `family`, not this index.

### FamilySearch

#### `fs-1948-begijnendijk` — Marriage act — Franciscus Van den Bergh & Maria Paula De Haes, Begijnendijk, 10 July 1948
- **Kind:** record
- **Covers:** The civil marriage of Staf's parents. Marriages open to the public at 75 years, so this act is consultable.
- **Yielded:** The marriage date and place, and the `doc` confidence on both spouses. NOT YET RE-READ under this toolchain: the act names both sets of parents and their communes, which would upgrade four parent links from `sup` to `doc` in one reading. That is the cheapest documented win on the board.
- **Confidence:** doc

### Geneanet

#### `tree-jesske13` — jesske13 (Agnes van Herck)
- **Kind:** tree · <https://gw.geneanet.org/jesske13>
- **Covers:** The Begijnendijk / Betekom families: Van den Bergh, De Haes, Jacobs, Van Goolen, Van Houtvinck, Van Heurck, Van Espen, Van Calster, Pardon, Peeters.
- **Yielded:** Every generation in this tree above Staf, on both paternal lines — the Van den Bergh male line to Cornelius (b. Herselt 1823) and the De Haes male line to Joannes (b. ~1760), with the collateral surnames reaching the 1730s. One person's compilation, so `sup` throughout: it is a lead to the acts, not a substitute for reading them.

#### `tree-jesske13-vdb-ancestors` — jesske13 — ancestor chart of Franciscus Van den Bergh (6 generations)
- **Kind:** index-page · <https://gw.geneanet.org/jesske13?lang=nl&m=A&n=van+den+bergh&p=franciscus&t=T&v=6>
- **Covers:** The paternal ancestor fan for Franciscus Van den Bergh.
- **Yielded:** The Jacobs, Van Goolen, Van Houtvinck, Van Woensel, Van Heurck, De Hoef and Cornelis generations, 1735 onwards.

#### `tree-jesske13-dehaes-ancestors` — jesske13 — ancestor chart of Maria Paula De Haes (6 generations)
- **Kind:** index-page · <https://gw.geneanet.org/jesske13?lang=nl&m=A&n=de+haes&p=maria+paula&t=T&v=6>
- **Covers:** The maternal ancestor fan for Maria Paula De Haes.
- **Yielded:** The De Haes line to Joannes (b. ~1760), plus Van Espen, De Bie, Van Calster, Heremans, Van Eldere and Van Casteren.
