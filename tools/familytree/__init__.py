"""The family tree toolchain.

One package so that "what a person is", "what a date means" and "what counts as a
source" have a single definition rather than one per script.

HOW THE TOOLS FIND THIS. They don't have to. `uv run tools/build.py` is a script run, so
Python puts `tools/` on `sys.path` as `sys.path[0]` before the first import — and pytest
gets the same from `pythonpath = ["tools"]` in pyproject.toml. Every entry point used to
open with `sys.path.insert(0, ...)` anyway, which forced its imports below the first
statement and bought 41 `# noqa: E402` markers to silence the linter about it. Nine
copies of a line that was already true.

WHERE THE WORKED EXAMPLES IN THESE COMMENTS COME FROM. This toolchain was built on a
sibling project — the Bundervoet–Thumas tree of Oostende and Kraainem — and ported here.
Many of the rules below are justified in place by the case that produced them: the graft
that matched a Bundervoet to a Judocus ROTIER, the harvest whose rarity weights inverted,
the two Simonne Vandewalles. **Those cases are that tree's, not this one's**, and they are
kept verbatim rather than reworded because a threshold defended by a measurement is only
defended for as long as the measurement is the real one. The same note, at more length, is
at the top of docs/index.md.

What that means when reading a comment here: the *reasoning* transfers, the *family* does
not. And one thing does not transfer cleanly — that tree leaned on rare surnames, and this
one has almost none (Van den Bergh, De Haes, Claes, Peeters, Jacobs), so the bits of
surprise `match.py` counts will be smaller here and the two-independent-identifiers floor
does more of the work.
"""
