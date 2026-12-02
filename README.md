# Nonogram solver

A small, deterministic nonogram solver for the make.fun "Build the best
nonogram solver" bounty. Exact per-line DP solving (forward/backward
placement tables) iterated to a fixpoint, then backtracking search that
branches on the most constrained line's placements. Work is budgeted by
search-node count, never by the clock, so two runs give byte-identical
output. Every instance always gets a valid-format `solution.txt`, even if
the search budget runs out.

Run (Node 22+):

```
MAKEFUN_INPUT_DIR=<input dir> MAKEFUN_OUTPUT_DIR=<output dir> node main.ts
```

Test on the kit practice set (from the kit directory):

```
mkdir -p out && MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```
