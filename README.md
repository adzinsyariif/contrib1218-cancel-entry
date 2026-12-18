# contrib1218-cancel-entry

[![make.fun bounty](https://make.fun/badge/bounty-contributed-daily-20261218-0800.svg)](https://make.fun/bounty/bounty-contributed-daily-20261218-0800)
[![rank](https://make.fun/badge/bounty-contributed-daily-20261218-0800/adzinsyariif/contrib1218-cancel-entry/rank.svg)](https://make.fun/bounty/bounty-contributed-daily-20261218-0800)
[![reward](https://make.fun/badge/bounty-contributed-daily-20261218-0800/adzinsyariif/contrib1218-cancel-entry/reward.svg)](https://make.fun/bounty/bounty-contributed-daily-20261218-0800)

Entry for the make.fun contributed-bounties campaign of 18 December 2026.
The bounty named in `BOUNTY.json` is the one I launched for this round:
a one-line writing bounty about the last-minute cancel.

## How it works

`main.ts` (Node 22, standard library only, no network) reads `BOUNTY.json`
from beside itself, checks that it is a JSON object holding a non-empty
`bounties` list of make.fun bounty addresses, drops duplicates, and writes
the cleaned list to the output directory: `MAKEFUN_OUTPUT_DIR` when the
grader sets it, otherwise an `output/` folder next to the script.
Paths resolve from the script's own location, so it runs the same from
any working directory.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/BOUNTY.json
```

## License

MIT — see `LICENSE`.
