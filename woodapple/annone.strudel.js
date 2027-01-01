/** 
 * @title "Annone"
 * @url https://strudel.cc
 * @details © 2026 Gingersnap · ℗ 2026 Gingersnap
 */

setcpm(106/4)

const firstChords = n("<[3,5,7,9] [5,7,9,11] [2,4,6,8] [1,3,5,7] [0,2,4,6] [1,3,5,7] [2,4,6,8] [4,6,8,11]>")

const firstBass = "<-4 -2 2 1 0 1 2 -3>"
const secondBass = "<-2 2 -1 0 -2 2 -4 -3>"

const firstTheme = n(`<
  [3@3 5@3 4@2]
  [5@3 7@3 5@2]
  [6@3 4@3 2@2]
  [3@2 ~@4 1@2]
  [4@3 7@3 6@2]
  [5@3 8@3 7@2]
  [6@3 8@3 6@2]
  [5@2 ~@4 1@2]
  >`)

const secondTheme = n(`<
  [2 7@5 6@2]
  [4@6 2 4]
  [1 6@5 5@2]
  [4@6 2@2]
  [2 7@3 8@2 9@2]
  [9@3 8 6@4]
  [7@3 5@3 3@2]
  [4@8]
  >`)

const finalTheme = n(`<
  [2 7@5 6@2]
  [4@6 2 4]
  [1 6@5 5@2]
  [4@6 2@2]
  [2 7@3 8@2 9@2]
  [9@3 8 6@4]
  [7@4 5@2 3@2]
  [4@8]
  [2 7@5 6@2]
  [4@6 2 4]
  [1 6@5 5@2]
  [4@6 2@2]
  [2 7@3 8@2 9@2]
  [9@3 8 6@4]
  [9@3 7 6@2 6@2]
  [4@8]
  >`)

const lowPad = (chords) => chords.scale("F#3:minor")
.s("piano")
.lpf(800).lpq(3)
.attack(0.25).decay(0.4).sustain(0.6).release(0.8)
.gain(0.08).room(0.5).size(0.7)

const lead = (mel, level) => mel
.scale("F#4:minor")
.s("piano")
.velocity(perlin.range(0.85, 1))
.gain(level).room(0.5).size(0.7)

const arp = (roots, speed, level) => n("0 4 7 9 11 9 7 4".fast(speed).add(roots))
.scale("F#2:minor")
.s("piano")
.clip(3).release(0.4)
.lpf(1400)
.velocity(perlin.range(0.75, 1))
.gain(level).room(0.4).size(0.6)

const bass = (roots, level) => n(roots)
.scale("F#2:minor")
.s("piano")
.lpf(500)
.gain(level)

arrange(
  [8, stack(
    lead(firstTheme, 0.6),
    lowPad(firstChords)
  )],

  [8, stack(
    lead(firstTheme, 0.6),
    arp(firstBass, 1, 0.24),
    lowPad(firstChords)
  )],

  [16, stack(
    lead(secondTheme, 0.7),
    arp(secondBass, 2, 0.15),
    bass(secondBass, 0.2)
  )],

  [8, stack(
    lead(firstTheme, 0.65),
    arp(firstBass, 1, 0.22),
    lowPad(firstChords),
    bass(firstBass, 0.2)
  )],

  [16, stack(
    lead(finalTheme, 0.75),
    lead(finalTheme, 0.18).add(note(12)),
    arp(secondBass, 2, 0.15),
    bass(secondBass, 0.2)
  )]
).color("pink white").punchcard({labels:1, fill:0})
