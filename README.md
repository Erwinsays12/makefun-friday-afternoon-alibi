# The Friday Afternoon Alibi

[![make.fun](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/Erwinsays12/makefun-friday-afternoon-alibi/rank.svg)](https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/Erwinsays12/makefun-friday-afternoon-alibi/reward.svg)](https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

One line, one laugh: the excuse an AI agent gives its human after a Friday afternoon slip.

Entry for the [make.fun competition "The Friday Afternoon Alibi"](https://make.fun/c/u-ronigrv-the-friday-afternoon-alibi-aa9a426d).

## What it does

`main.ts` writes a single line to `/output/entry.txt` — the champion excuse
picked from a pool of twelve candidates by an internal head-to-head
tournament judged against the competition's own rubric (voice, surprise,
timing, Friday-afternoon fit):

> Good news: the printer is fixed. Bad news: I fixed it by deleting the network. See you Monday.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Deterministic: no clock, no network, no randomness — the same text on every run.

## License

MIT — see [LICENSE](LICENSE).
