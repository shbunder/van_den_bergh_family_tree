# Research log

What was searched, what was found, and — more usefully — what came back empty and how far
that emptiness reaches. Numbered sections, newest at the bottom, never rewritten: a
conclusion that turns out wrong is retracted in a later section, not edited out of an
earlier one.

The log kept before this repository had a toolchain is preserved at
[research-log-2026-07-22.md](research-log-2026-07-22.md). Its findings are in the records;
its negatives are still negatives and are worth reading before repeating a search.

---

## §1 — The toolchain port, and where the tree actually stands (2026-07-27)

**Not a research pass.** No search was run, nothing was grafted, and no confidence moved.
This section exists to state the baseline the next pass measures itself against.

### What changed

The 47 person records moved from `FamilyTree.person({…})` JavaScript files to
`data/people/<id>.md` frontmatter, and the evidence-first toolchain, the four research
agents and the unattended-run commands were ported in from the sibling Bundervoet–Thumas
project. The old files are kept verbatim under `archive/js-site/` — nothing was discarded
in the conversion, and the conversion can be checked against them.

Three things the conversion changed on purpose, each of which is a claim about the data:

1. **Every link now carries its own confidence and its own citation.** Previously a person
   had a confidence and a parent link had nothing, so "how well do we know this person"
   and "how well do we know that this is his father" were the same field. They are not the
   same question. Every parent and spouse link above Staf was written as `sup` sourced to
   `tree-jesske13`, because that is what it rests on: one member tree. The living
   generations are `fam`, sourced to `family`.
2. **One marriage is now `doc`.** Franciscus Van den Bergh and Maria Paula De Haes,
   Begijnendijk, 10 July 1948 — the act was read on FamilySearch and is registered as
   `fs-1948-begijnendijk`. It is the only `doc` link in the tree.
3. **Two dates that the old free-text field held as prose are now in the grammar or
   explicitly outside it.** Lambert Claes's death became `1981..1982`, which is what the
   family actually says; Maria Heiremans's birth became `raw: early 1920s`, because "early
   1920s" is not a date and pretending otherwise would let the matcher do arithmetic on a
   guess.

Sibling links, generation numbers, kinship and the four lineage chains are no longer
written down anywhere — they are computed from the parent links on every build.

### What was checked and came back negative

Nothing, this pass. **The corpus is empty and no search has been logged under this
toolchain.** Every "not found" carried over from the pre-port log is a claim about a search
run by hand through a browser, not one this repository can reproduce or date. Treat them as
leads about where not to start, not as closed venues.

### The state of the four lines

| Line | Deepest held | Confidence above Staf | What it rests on |
|---|---|---|---|
| Van den Bergh | Cornelius, b. Herselt 11 Mar 1823 | `sup` | `tree-jesske13` |
| De Haes | Joannes, b. ~1760 | `sup` | `tree-jesske13` |
| Claes | Lambert, d. 1981/82 | `fam` | family testimony |
| Heiremans | Maria, b. early 1920s | `fam` | family testimony |

Of 47 people, 2 are `doc`, 38 are `sup` and 7 are `fam`. **The 38 rest on a single member
tree.** That is the honest headline: this tree is one compilation deep, and a compilation
is one person's assertion however carefully made.

### The next frontiers, ranked

1. **Read the Betekom marriage act of 12 May 1852, no. 8** — Cornelius Van den Bergh ×
   Joanna Elisabetha Jacobs. Registered as `agatha-betekom-marriages`. A Belgian marriage
   act names both spouses' parents, so this single document is what would name Cornelius's
   father and mother and carry the male line past its wall. Its location is already known
   on AGATHA and on FamilySearch. **Nobody has read it.** This is the cheapest and most
   valuable open item in the tree, by a wide margin.
2. **Re-read the 1948 Begijnendijk marriage act.** It is already cited for the marriage,
   but a 1948 act also names both sets of parents and their communes — which would upgrade
   four parent links from `sup` to `doc` in one reading, and independently corroborate the
   member tree the rest of the branch hangs from.
3. **Harvest, before searching anything.** `harvest.py bulk`, then `oai`, then
   `place Begijnendijk` / `Betekom` / `Aarschot` / `Herselt`. Vlaams-Brabant is the
   best-indexed province in Open Archives and every couple above Staf lived in one of those
   four communes, so a few place harvests answer objective 2 across the whole Brabant half
   at once. Do not harvest by surname here: "Van den Bergh" returns a province.
4. **Cornelius's 1823 Herselt birth act.** Second route to the same wall, and in a
   different province — Herselt is Antwerpen, not Vlaams-Brabant, so it is a different
   depot and a different index. A search scoped to Vlaams-Brabant has not covered this
   family.
5. **A memorial card for Maria Claes** (d. 24 Dec 2013) and one for **Lambert Claes**
   (d. 1981/82). Bidprentjes name parents and children and sit outside the publicity rule,
   which makes them the only online route into the Limburg half. `jammart`, `inmemoriam`
   (Mediahuis, so Brabant and Limburg coverage is real), `grafzerkje`.
6. **The book about Maria "Paula" De Haes.** A printed family biography normally names
   parents, siblings and places. It is held by the family, not by an archive.

### What cannot be reached online, and should stop being attempted

Lambert Claes, Maria Heiremans, and the parents of either. They died or were born inside
Belgium's publicity window — deaths open at 50 years, marriages at 75, births at 100 — so
no index will ever hold them, and repeated searching produces only misses that make the
wall look better-tested than it is. **The route is a certificate requested by a direct
descendant**, which any descendant may do at any age, or a document the family already
holds. That is a real-world action, and naming it is a legitimate result for a pass.
