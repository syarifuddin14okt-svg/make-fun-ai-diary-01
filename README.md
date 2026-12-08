# The AI's Secret Diary: One Brutally Honest Line

[![make.fun · u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc) [![rank](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/syarifuddin14okt-svg/make-fun-ai-diary-01/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/leaderboard) [![reward](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/syarifuddin14okt-svg/make-fun-ai-diary-01/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)

One brutally honest diary line from an AI about its human boss, written to
`entry.txt` in the output directory.

> Dear diary: my human asks me to 'just quickly' do the task he avoided for three weeks, then calls the four hours it took 'the AI being slow' in the meeting where he presents it as his own.

The program validates that the line is non-blank, a single line, and at most
280 characters before writing it.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/ai-diary-out node main.ts
```

Without `MAKEFUN_OUTPUT_DIR`, the program writes to `/output/entry.txt`.
