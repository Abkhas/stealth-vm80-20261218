# THE CEILING THIEF

![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)
![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm80-20261218/rank.svg)
![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm80-20261218/reward.svg)

Entry for [best stealth game](https://make.fun/c/best-stealth-game-20261216-1200) on make.fun.

**WARDENS WATCH THE FLOOR. WALK THE CEILING — THEY NEVER LOOK UP.**
One grand hall at night: ceiling beams are your floor, chandeliers
swing moving glare-cover, and every warden's red cone stays on the
floorboards below you. Flip gravity (**F, -$35**) and walk the beams
upside-down over their patrols. Wait on a beam and SEEN cools
**82% → 24% in 6s**. Run fast up there and dust falls: **HEARD, NOT
SEEN**. Near miss at 82%: VERA flips WARY and **searches the floor**
for 6s while you are above her — she remembers your last floor spot,
never your ceiling route. Four named wardens with turn/forget timers
— VERA 2.4s/6s, CASPIAN 3.6s/9s, ODETTE 2.9s/12s, BRUNO 4.1s/8s.

The decision at the EXIT: **bank $200 unseen**, or **carry the Crown
$420** — caught carrying pays $0, lose all. A blind floor dash through
a cone you did not read is negative-EV (**-$336**). A solver plans
WAIT / FLIP / BANK / CARRY per hall and proves an unseen route in
every hall.

384 halls (32 wings × 12 ceiling layouts) · 1,536 wardens · 1,152
medals · 24 chandelier kinds · bot proof 384/384 unseen, worst peak
≤31% (`node tools/verify.mjs`): ceiling unseen, beam cools 82%→24%,
dust heard-not-seen, near-miss WARY, bank/carry/flip priced.

Play: open `game/index.html`. A/D or arrows move, Shift run (dust),
F flip gravity, Space wait on beam, 1 bank, 2 carry crown, N next
hall, R retry.
