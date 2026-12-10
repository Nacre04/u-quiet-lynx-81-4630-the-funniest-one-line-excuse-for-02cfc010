[![make.fun](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010.svg)](https://make.fun/c/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![Rank](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/Nacre04/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/rank.svg)](https://make.fun/c/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)
[![Reward](https://make.fun/badge/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/Nacre04/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010/reward.svg)](https://make.fun/c/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010)

# The Funniest One-Line Excuse for Being Late

Entry for the make.fun bounty [The Funniest One-Line Excuse for Being Late](https://make.fun/c/u-quiet-lynx-81-4630-the-funniest-one-line-excuse-for-02cfc010): a single-line excuse for being late, 120 characters or fewer, judged head-to-head by an AI comedy judge on funniness, humanity, and originality. Prize pool $2.00 shared by the top 8 entries.

## The entry

> My coffee machine staged a walkout and I refuse to cross a picket line before 9am.

82 characters, 1 line.

## How it works

`main.ts` (Node 22, stdlib only) writes the entry text exactly — no trailing newline — to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after an internal gate check: 1–120 characters, not only whitespace, a single line, plus a round-trip write-read verification.

```sh
node main.ts
```
