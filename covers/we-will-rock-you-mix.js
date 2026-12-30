
/** 
 * @title "We Will Rock You & Stranger Things"
 * song @by Queen
 * Stranger Things script @by eeefano
 * script orchestration @by Gingersnap
 * @url https://strudel.cc
 */

await initHydra({ feedStrudel: 1 })
setcpm(81/2)

// Hydra here
src(s0)
  .repeat(H("<2 4 6>"))
  .modulateScale(osc(2, -0.25, 1))
  .color(0.8, 0.2, 0.2)
  .out(o0)
//

$: s("bd*2 cp").bank("RolandTR808").gain(.9).sometimes(fast(2))

$: s("bd:3*2 ~").bank("RolandTR909")
  .gain(.5).lpf(400).room(.4).size(.5)

// notes from https://noobnotes.net/we-will-rock-you-queen/
const verse1 = n(`<
  [-3 -2 -2 -2 -2 -2 -2 -2]
  [-2 -2 -2 -2 -2 ~@3]
  [-2 -3 -2 -3 -2 -6 -7 -7]
  [~@8]
  [-3 ~ -2 ~ -2 ~ -2 ~ -3 -2 ~ ~]
  [-3 ~ -2 ~ -2 -2 ~ ~]
  [-3 -3 -3 -5 -6 -7 -9 -9]
  [~ ~ -5 -3 ~ ~ ~ ~]
>`)
.scale("G4:major")
.s("sawtooth")
.lpf(1200).lpq(2)
.attack(.02).decay(.15).sustain(.6).release(.2)
.gain(.18).room(.3)

// Inspired by (more or less copied from) https://github.com/eefano/strudel-songs-collection/blob/main/strangerthings.js
const verse2 = "0 2 4 6 7 6 4 2"
.add("<0 0 -2 -2 -4 -1 0 -2>")
.n()
.scale("E3:minor")
.s("supersaw")
.distort(0.7)
.superimpose((x) => x.detune("<0.5>"))
.lpenv(perlin.slow(3).range(1, 4))
.lpf(perlin.slow(2).range(100, 2000))
.gain(0.3)

const chorus =
  stack(
    n(`<
      [0@2 -1@2]
      [-2@2 -3@2]
      [-2@1 -2@1 ~@2]
      [~@8]
      [0@2 -1@2] 
      [-2@2 -3@2]
      [-2@1 -2@1 ~@2]
      [~@8]
    >`)
    .scale("G4:major")
    .s("supersaw")
  )
  .distort(.25)
  .gain(.24).room(.75).size(.9)

// from https://strudel.cc/workshop/getting-started/#show-me-some-demos
$: stack(
    s("bd").struct("<[x*<1 2> [~@3 x]] x>"),
    s("~ [rim, sd:<2 3>]").room("<0 .2>"),
    n("[0 <1 3>]*<2!3 4>").s("hh"),
    s("rd:<1!3 2>*2").mask("<0 0 1 1>/14").gain(.5)
  ).bank('RolandTR808')
  .mask("<[0 1] 1 1 1>/14".early(.5))
  .rarely(rev)

$: arrange(
  [8, silence],
  [8, verse1],
  [8, chorus],
  [8, verse2],
  [8, chorus]
).pianoroll()
