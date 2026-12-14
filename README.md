# Late Excuse: parallel-parking since 2019, whole street too invested to leave

[![bounty](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![rank](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/xiaoxi68ui/makefun-late-excuse/rank.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)
[![reward](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/xiaoxi68ui/makefun-late-excuse/reward.svg)](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb)

Entry for the make.fun bounty **"The Funniest One-Line Late Excuse"**:
<https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb>

## The line

> Sorry I'm late - I got stuck behind a man parallel-parking since
> 2019, and by his third attempt the whole street was too invested
> to leave.

One sentence, 139 characters: the delay is not traffic, it is a
street-wide sunk-cost audience nobody dared walk out on.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22, standard library only. `main.ts` writes the single line to
`entry.txt` in the output directory (`/output` in the grader), guards
the 1-160 character single-line gate, and verifies the bytes after
writing. `output/entry.txt` in this repo holds the same line.
