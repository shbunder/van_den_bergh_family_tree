# Family Tree of Jan Van den Bergh

The family history of **Jan Van den Bergh** (Leuven, 14 October 1979). Four grandparent
lines meet in him: **Van den Bergh** and **De Haes** on his father Staf's side, **Claes**
and **Heiremans** on his mother Maria's side. 47 people. The Begijnendijk side is traced
to the 1750s on one member tree and to 1948 on an act actually read; the Sint-Truiden side
is still family knowledge, walled by Belgium's privacy rule. A living draft.

What the project is trying to achieve, and the rules research follows, are in
[CLAUDE.md](CLAUDE.md). **The method — why those rules exist, the prior work it builds
on, and the plan for scaling past a few thousand people — is documented in
[`docs/`](docs/index.md)**, rendered with `uv run --group docs mkdocs serve`:

| | |
|---|---|
| [Overview](docs/index.md) | The problem, and the three commitments the design rests on |
| [Prior work](docs/prior-work.md) | BALSAC, LINKS, the Antwerp COR\* database, Fellegi–Sunter, Splink, LLM transcription — what is borrowed and from whom |
| [The research loop](docs/method/overview.md) | One pass, and the four agents that run it |
| [Rules of evidence](docs/method/evidence.md) | Two independent identifiers, confidence codes, what the validator enforces |
| [The corpus](docs/method/corpus.md) | Acts read as events rather than as people |
| [Record linkage](docs/method/linkage.md) | Blocking, Flemish phonetics, rarity in bits, the vetoes |
| [Verification](docs/method/verification.md) | Adversarial refutation, and the gold standard it produces |
| [Scaling to Flanders](docs/method/scaling.md) | The ordered plan, and what gives way first |
| [Reproducing this](docs/reproducing.md) | Running it, and adapting it to another family or region |

The method pages, the toolchain and the agents came from a sibling project — the
Bundervoet–Thumas tree — and **their worked examples are that tree's**, kept because a
rule without the failure that produced it is a rule nobody follows under pressure. See
the note at the top of [docs/index.md](docs/index.md). Everything under `data/`,
`research/` and `docs/research-log.md` is this tree's own.

You can just double-click `index.html` — it works straight off disk, with no server and
no internet connection.

## Layout

Three things are kept apart, because they change for different reasons and are checked by
different rules:

- **`data/`** — the facts. JSON and Markdown, nothing executable. A name or a date only
  ever lives here.
- **`site/`** — the wording the page shows: headings, labels, the footer, in every
  language it offers them in. Editing it can never change what the tree claims.
- **`assets/`** — how it looks and behaves. Contains no names and no dates at all.

`dist/` and `exports/` are generated from those and are never edited by hand.
`archive/js-site/` holds the previous version of this repository — the hand-written
JavaScript person files and their validator — kept verbatim so the conversion into the
current format can be checked against its input.

The file-by-file listing is in the method docs, under
[Data model → Where everything lives](docs/data-model.md). It is not repeated here.

Nothing is compiled and the site has no dependencies. There is one generation step,
`uv run tools/build.py`, which turns `data/` into `dist/bundle.js` and refreshes the
GEDCOM export. The page reads the bundle so it makes one request instead of one per
person, which is what lets the tree grow past a few hundred people.

The tools are Python, run through [uv](https://docs.astral.sh/uv/), which fetches the
interpreter on first use — so `uv run tools/build.py` works in a fresh clone with nothing
installed. `pyproject.toml` declares no dependencies and that is deliberate: the
frontmatter parser, the date grammar, the GEDCOM writer and the Open Archives client are
all standard library, because a dependency is something that has to still resolve in ten
years for this tree to stay readable. `uv run --group dev pytest` runs the tests.

## A person file

`data/people/<id>.md` — strict fields on top, free prose underneath. This is a real
record from this tree:

```markdown
---
id: vandenbergh_cornelius_1823
name: Cornelius Van den Bergh
surname: Van den Bergh
sex: m
birth:
  date: 1823-03-11
  place: Herselt
death:
  date: 1863-04-27
  place: Betekom
confidence: sup
line: van-den-bergh
spouses:
  - id: jacobs_joanna_1826
    name: Joanna Elisabetha Jacobs
    confidence: sup
    source: tree-jesske13
    place: Betekom
    married: 1852-05-12
sources:
  - tree-jesske13
  - agatha-betekom-marriages
---

The deepest Van den Bergh in the direct male line. HIS OWN PARENTS ARE THE WALL: they are
named in that 1852 Betekom marriage act, which has not been read…
```

Only `id`, `name` and `confidence` are required. `father` and `mother` are the ids of
other person files — that is how the tree is linked; everything else (children,
generations, whether someone is an aunt) is worked out from those links on load.

The body is the part no field can hold: what a document actually said, why an identity
was accepted or rejected, and what to pull next. It is never a second copy of a field —
a relationship written into the prose is a copy of the tree that nothing validates.

### Dates

A small fixed grammar, so dates sort and compare instead of needing to be re-read:

| | |
|---|---|
| `1876-11-12` | a day |
| `1876-11` | a month |
| `1876` | a year |
| `~1682` | about |
| `<1727` / `>1900` | before / after |
| `1575..1587` | between |

There is deliberately no syntax for "probably March". A format for a guess is an
invitation to record one — if a source did not say it, the field is absent. Where a record
says something the grammar genuinely cannot express, it goes in `raw` and is explained in
the prose rather than rounded into a year. Both cases in this tree are on the maternal
side: Lambert Claes died `1981..1982` (the family is not sure which), and Maria Heiremans
was born `raw: early 1920s`, which is not a date and is not treated as one.

The display line under each name is generated from these, so there is no hand-written copy
to fall out of step.

### Other fields

`confidence` drives the colour coding: `doc` documented record · `fam` family knowledge ·
`sup` strongly supported · `unk` unknown, still to research.

Today this tree is 2 `doc`, 38 `sup` and 7 `fam` — and **the 38 all rest on one member
tree**. Turning those into `doc` by reading the acts it points at is worth more than
adding a generation on top of them.

### Links carry their own confidence

`father`, `mother`, `siblings` and `spouses` are **links**, and a link is a fact in its own
right. A bare id is accepted when you write one by hand:

```yaml
father: vandenbergh_victor_1882
```

…but `uv run tools/build.py` writes it out in full, so records on disk always state what a
link is worth. Anything you put there yourself is kept:

```yaml
father:
  id: vandenbergh_victor_1882
  confidence: sup
  source: tree-jesske13
  note: one member tree, no act read
```

`confidence` here is the **same vocabulary as a person's**, because it is the same
question asked of a different object: how well is this known. On a person it grades their
own facts; on a link it grades whether the two ends really belong together — and a parent
documented to the day can still be the wrong parent. One extra code, `asm` (assumed), for
a link entered on a single identifier where the rules want two. `unk` is not valid on a
link: a link whose existence is unknown is an absent link.

The generated value is the **weaker of the link's two ends** — a link between a documented
person and one known only from family testimony is not documented, because the weaker end
is what a reader would have to accept in order to accept the join. It is symmetric, so a
marriage written on two records gets the same answer from both. A sibling edge is graded on
the two parent links it rests on, not on the two people, because that is what actually makes
them siblings.

`source` is an id from `research/sources.json`, exactly like `sources` on the person. It
is what makes "every parent link cites a source" checkable at all: while the only citation
was a person-level list, nothing could say *which* source established the mother.

**An `asm` link is evidence for nothing.** The scorer cannot see it in either direction —
not as a parent, and not as a child reaching back. That is what makes it safe to draw one:
the tree's own guess can never come back as one of the two independent identifiers that
licenses the next graft. `uv run tools/research.py weak` lists every one of them, ordered
by how many people would leave the tree with it, and the page draws them red.

### `siblings` — the one relationship that is stored

Everything else about a relationship is derived; siblinghood usually is too, from shared
parents. `siblings` exists for the case the parent links cannot state at all — an act
naming two people brother and sister without naming a parent either can be grafted to:

```yaml
siblings:
  - id: some_person
    confidence: asm
    source: agatha-betekom-marriages
    note: same parent pair named in two acts; the father's forename disagrees in both
```

**Sibling edges are generated, not hand-kept.** `uv run tools/edges.py sync` writes every
derived sibship out as edges and `build.py` runs it; the validator then fails on any record
that disagrees with what it would write. That is what makes the redundancy safe rather than
reckless — the edges are a projection of the parent links, checked on every build, exactly
like `dist/bundle.js`. Change a parent link and the sibling edges resting on it go stale
loudly instead of quietly describing a family that changed.

A stated sibship the parent links **contradict** — both pairs fully recorded, sharing
nobody — is an error. Entries are mutual and agree field for field, like a marriage.

Downstream, a stated sibship behaves as a sibship: the page derives **one anonymous shared
parent** for it — never written anywhere — so the two read as siblings, their children as
first cousins, and the index counts them blood. A stated sibship never reads as "half-",
because an act calling two people brother and sister says nothing about the other parent.

`occupation` is what someone did (`landbouwer`), kept in the language of the record with a
gloss where one helps. `nickname` is what they were called — `Staf`, `Paula`,
`Flup of Don`. Neither ever holds a relationship.

`sex` is `"f"` or `"m"`, and is only needed when it cannot be worked out from the links:
being recorded as someone's `father` or `mother` already settles it. It matters because
relations are named from it — without it the tree says "sibling" rather than "sister".
Fill it in only from what a record actually says, never from a forename. The Latin
registers make that trap concrete: *Ludovicus* and *Ludovica*, *Franciscus* and
*Francisca* are a brother and his sister, and no similarity measure separates them.

`spouses` is a list, oldest marriage first. Each entry needs a `name`; give it an `id` too
when that spouse has a record, and the tree becomes walkable sideways.

A marriage is an event, so it is stored like one. `married` and `divorced` take dates in
the grammar above; `place` is where the act was passed; `kind` is `partnership` for a
couple who had children without a recorded marriage, and is otherwise omitted. `detail` is
left for what none of those can hold — and only that. It may not carry a date, a place, or
which marriage in a sequence this was, because those are fields now, or are what the list
order already says.

Five rules the validator enforces:

- **Marriage is mutual.** If A lists B as a spouse, B must list A.
- **A shared child proves a couple.** If a record has `father: A` and `mother: B`, then A
  and B must each list the other.
- **One marriage, one set of facts.** The two records must give the same `kind`,
  `confidence`, `source`, `married`, `place` and `divorced`. `confidence` and `source` are
  in that list because a marriage is one link written on two records: without them the same
  act could be `doc` on his and `asm` on hers, and whichever the reader opened first would
  decide whether the page drew it red.
- **Oldest first.** Where both entries are dated, the list order must match them — so the
  order carries the sequence and nothing has to write "his 2nd marriage" anywhere.
- **A marriage never names a child.** Which children came from which marriage is already in
  the data: every child names its own father and mother.

`sources` is a list of ids from `research/sources.json` — `tree-jesske13`,
`fs-1948-begijnendijk`. The records cite the registry rather than describing it, so
"Agnes van Herck (jesske13) tree, Geneanet" is written once, in one place, instead of on
38 people. The validator rejects an id that isn't registered. Leave it out and the person
inherits `defaultSource` from `data/meta.json`.

`line` names which Index heading the person belongs under, keyed to `site/labels.json`.
The five keys are `immediate`, `van-den-bergh`, `de-haes`, `claes` and `heiremans`. The
person says it once; there is no membership list anywhere.

Write plain text, not HTML: `&` and `é`, not `&amp;` and `&eacute;`. The renderer escapes
on the way out.

## Adding or changing someone

1. **Check they are not already there.** `uv run tools/identify.py "<name as the source
   writes it>" --surname "<X>" --birth <year> --place <commune> --suggest-id`. Two records
   for one person do not look broken — they look like two people, and the branch quietly
   splits with the children on one copy and the parents on the other.
2. Add or edit `data/people/<id>.md`. Creating the file is the whole job: the roster is the
   directory listing and the Index groups itself from `line`, so there is nothing to
   register anywhere.
3. `uv run tools/build.py` — it validates first and refuses to generate from a broken tree.

## The four lineages

The "Lineages" tab shows one chain per grandparent surname — Van den Bergh, De Haes,
Claes, Heiremans. Each chain is derived by walking father-links up from a `head` person in
`data/lineages.json`, so it always reflects the data. As ancestors are added, the chains
deepen on their own.

## The Index

Everyone in the tree, cut into groups by whichever question you ask of it. **Group by**
offers four: family line (from each person's own `line`), first letter (from the folded
family key, so "De Haes", "Dehaes" and "De Haas" land where you would look), century (from
the birth date), and ancestor / blood / other (from the parent and marriage links). **Sort
by** orders inside each card: by generation, by family name, or by birth date.

Every one of those is *derived*, which is the whole reason the controls can exist: adding
someone to `data/` files them correctly under all four groupings at once, and there is no
list anywhere that regrouping would have to rewrite.

## Relations

Its own tab, because it answers a different question: the Index says who is in the tree,
this says **what any two of them are to each other**. Pick two names and it gives the
relation, the ancestor they share, and the route between them drawn as an arch. It works
from the lowest common ancestor of the pair rather than from the root, so it can relate
anyone to anyone, and it falls back to one step through marriage when there is no blood
link. It stops there: beyond one step a wrong in-law label is the same class of error as a
wrong graft.

## Two languages

The flag under the theme switch turns the page between English and Dutch. It opens in
whichever of the two the browser asks for, and remembers a choice made against that.
Switching is not a reload: the reader keeps their place, their focus, their search and
their index grouping. That is only possible because **no word is written in `assets/`** —
every one of them comes from `site/labels.json` through the bundle.

## The GEDCOM export

`exports/family-tree.ged` is the whole tree in **GEDCOM 7** — the open interchange format
genealogy programs read. Import it into Gramps, Geneanet, Ancestry or MyHeritage.

GEDCOM 7 rather than the older 5.5.1 because it is UTF-8 throughout and has no line-length
limit, so the long research notes survive whole instead of being chopped into
continuations.

It is generated — edit `data/people/` and re-run `uv run tools/export_gedcom.py`. The
exporter will not write a file that does not read back as the same tree: it reparses its
own output, rebuilds every parent and marriage link from that alone, and stops if any of
them disagree with the source records.

## Why the generated bundle is `.js` and not `.json`

So that opening the HTML from disk works. Browsers block `fetch()` and ES modules on
`file://` URLs, but they still load ordinary `<script>` tags — so `dist/bundle.js` is a
script that registers itself with `FamilyTree.person({…})` rather than JSON that has to be
fetched. That one constraint is why the whole site works by double-clicking a file with no
server and no network.

The person records themselves are Markdown, which a browser cannot read at all. That is
what the build step is for. Keeping the authored format and the delivered format separate
is what lets the records be pleasant to write and review in git while the page still loads
in one request.

Nothing else is JavaScript. The person records are Markdown and the config is JSON, so
`data/` can be read by any tool — `jq`, grep, another language — without running anything.

**Repository:** <https://github.com/shbunder/van_den_bergh_family_tree>

Code is MIT; data and documentation are CC BY 4.0 ([LICENSE-DATA](LICENSE-DATA)).
[CONTRIBUTING.md](CONTRIBUTING.md) states the bar for adding a person.
