# sarahnautics-stats

Live follower numbers for sarahnautics.com.

Once a day, `update.mjs` reads Sarah's public CreatorsJet media kit
(https://www.creatorsjet.com/Sarahnautics) and writes `stats.json`. Her site loads:

https://raw.githubusercontent.com/oryxeleven/sarahnautics-stats/main/stats.json

If a read looks wrong (platforms missing, or a count halves overnight), the job fails
and the last good `stats.json` stays in place. Run it by hand from the Actions tab
("Update stats" → Run workflow).
