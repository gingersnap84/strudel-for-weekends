/** 
 * @title "Hog"
 * @url https://strudel.cc
 * @details © 2026 Gingersnap · ℗ 2026 Gingersnap
 */

setcpm(106/4)

const themeChords = n("<[5,7,9,11] [5,7,9,11] [4,6,8,10] [1,3,5,7] [0,2,4,6] [5,7,9,11] [0,2,4,6] [4,6,8,11]>")
const endChords = n("<[0,2,4,6] [5,7,9,11] [5,7,9,11] ~>")

const bass = n("<[0 ~ 0 -2] [-2 ~ 0 -2] [-3 ~ -3 -1] [-6 ~ -6 ~] [0 ~ 0 2] [-2 ~ 0 -2] [0 ~ 0 -3] [-1 ~ -4 -1]>")
.scale("A2:minor")
.s("piano")
.lpf(350)
.gain(0.2)

const firstTheme = n("<[2 7 ~ 0] [7 ~ 5 2] [6 5 4 ~] [3 ~ 5 1] [7 6 ~ 4] [~ 5 7 4] [4 ~ 6 4] [8 ~ 3 1]>")
.scale("A4:minor")
.s("piano")
.gain(0.55).room(0.4)

const secondTheme = n("<[~ 2 ~ 7] [0 ~ 5 ~] [~ 2 ~ 1] [~ ~ 3 ~] [2 ~ 4 ~] [0 ~ 5 ~] [~ 4 ~ 6] [~ 8 ~ 4]>")
.scale("A4:minor")
.s("piano")
.gain(0.7).room(0.5)

const noise = n("<[~ 5 ~ ~] [~ ~ 4 ~] [~ ~ ~ 1] [0 ~ ~ ~] [~ ~ 5 ~] [~ 0 ~ ~] [~ ~ ~ 4] [~ 7 ~ 1]>")
.scale("A4:minor")
.s("piano")
.lpf(sine.range(600, 1800).slow(8)).lpq(4)
.delay(.3).delaytime(.2).delayfeedback(.4)
.gain(.1).room(.6).size(.7)
.sometimes(fast(2))
.off(1/4, x => x.gain(.12))

const chorusFade = n("<[7 6 ~ 4] [~ 5 7 4] [4 ~ ~ ~] ~>")
.scale("A4:minor")
.s("piano")
.gain(0.4).room(0.5)

const lowPad = (chords) => chords.scale("A3:minor")
.s("piano")
.lpf(800).lpq(3)
.attack(0.25).decay(0.4).sustain(0.6).release(0.8)
.gain(0.08).room(0.5).size(0.7)

const highPad = (chords) => chords.scale("A4:minor")
.late(4)
.s("piano")
.lpf(1200)
.attack(0.3).decay(0.5).sustain(0.4).release(1.0)
.gain(0.08).room(0.6).size(0.8)

const verse = (levelA, levelB, levelBass) => stack(
  lowPad(themeChords),
  highPad(themeChords),
  bass.gain(levelBass),
  firstTheme.gain(levelA),
  secondTheme.gain(levelB),
  noise
)

arrange(
  [8, stack(firstTheme, bass.gain(0.3))],
  [16, verse(0.55, 0.7, 0.4)],
  [8, stack(firstTheme, secondTheme, bass, lowPad(themeChords))],
  [8, verse(0.7, 0.85, 0.55)],
  [8, stack(firstTheme.gain(0.5), bass, noise)],
  [4, stack(chorusFade, lowPad(endChords).gain(0.07))]
).color("brown white").punchcard({labels:1, vertical: 1, flipTime: 1, stroke: 1, strokeActive: 1, fill:0, fillActive: 1})
