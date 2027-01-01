/** 
 * @title "Pomelo"
 * @url https://strudel.cc
 * @details © 2026 Gingersnap · ℗ 2026 Gingersnap
 */
await initHydra({ feedStrudel: 1 })

setcpm(128/4)

src(s0)
.repeat(H("<0 1 2>"))
.color(0.3, 0.2, 0.1)
.blend(o0, 0.75)
.out(o0)

const introChords = n("<[0,2,4] [5,7,9] [2,4,6] [5,7,9] [0,2,4] [5,7,9] [2,4,6] [5,7,9]>")
.scale("C2:minor")

const verseChords = n(`<
  [0,2,4] [5,7,9] [6,8,10] [2,4,6]
  [0,2,4] [5,7,9] [4,6,8] [5,7,9]
  [3,5,7] [6,8,10] [0,2,4] [2,4,6]
  [5,7,9] [6,8,10] [4,6,8] [0,2,4]
  >`)
.scale("C2:minor")

const preChords = n(`<
  [5,7,9] [5,7,9] [2,4,6] [6,8,10]
  [2,4,6] [4,6,8] [3,5,7] [4,6,8]
  [5,7,9] [6,8,10] [2,4,6] [4,6,8]
  [0,2,4] [4,6,8] [5,7,9] [4,6,8]
  >`)
.scale("C2:minor")

const chorusChords = n(`<
  [0,2,4] [5,7,9] [2,4,6] [6,8,10]
  [0,2,4] [5,7,9] [2,4,6] [5,7,9]
  [6,8,10] [2,4,6] [5,7,9] [0,2,4]
  [3,5,7] [5,7,9] [4,6,8] [0,2,4]
  >`)
.scale("C2:minor")

const introRoots  = n("<0 5 2 5 0 5 2 5>").scale("C1:minor")
const verseRoots  = n("<0 5 6 2 0 5 4 5 3 6 0 2 5 6 4 0>").scale("C1:minor")
const preRoots    = n("<5 5 2 6 2 4 3 4 5 [5 6] [2 5] 4 0 4 5 4>").scale("C1:minor")
const chorusRoots = n("<0 5 2 6 0 5 2 5 6 2 6 [5 0] [3 0] 5 4 0>").scale("C1:minor")

const introRiff = n(`<
  [0 2 2 ~ 4 2 1 0]
  [0 2 2 ~ 3 2 1 0]
  [0 2 2 ~ 4 2 1 0]
  [0 2 2 ~ 2 ~ ~ ~]
  [0 2 2 ~ 4 2 1 0]
  [0 2 2 ~ 3 2 1 0]
  [0 2 2 ~ 4 2 1 0]
  [0 2 2 ~ 3 ~ ~ ~]
  >`)
.scale("C3:minor")
.s("gm_fx_brightness:2")
.lpf(2200)
.decay(0.28).sustain(0.25).release(0.3)
.gain(0.8).room(0.4).size(0.65)
.distort(0.15)

const verseMel = n(`<
  [~@4 4@2 5@2 4@2 2@2 ~@4]
  [0@4 2@2 6@2 ~@4 5@4]
  [~@16]
  [~@4 4@2 5@2 4@2 2@2 ~@4]
  [4@4 2@2 0@2 ~@6 2@2]
  [0@6 ~@10]
  [~@16]
  [~@4 5@2 4@2 5@2 2@2 ~@4]
  [5@4 4@2 2@2 ~@6 5@2]
  [~@16]
  [~@4 5@2 4@2 5@2 4@2 ~@4]
  [5@4 4@2 2@2 ~@6 -1@2]
  [0@8 ~@8]
  [~@16]
  [~@16]
  [~@16]
  >`)
.scale("C4:minor")


const preMel = n(`<
  [~@12 4@2 5@2]
  [5@4 5@2 4@2 5@4 2@4]
  [4@6 4@6 3@4]
  [~@16]
  [~@4 6@4 7@2 6@2 4@4]
  [~@4 4@2 3@6 4@4]
  [5@6 4@6 3@4]
  [~@16]
  [~@10 5@2 2@2 1@2]
  [5@6 4@2 1@4 2@4]
  [6@6 5@6 ~@4]
  [~@16]
  [2@4 2@4 4@2 4@2 3@4]
  [~@4 6@4 7@2 6@2 4@4]
  [5@6 4@6 2@4]
  [~@16]
  >`)
.scale("C4:minor")

  // [0@4 5@2 5@2 4@2 4@6]
  // [3@2 0@4 5@2 4@2 4@2 4@4]
const chorusMel = n(`<
  [2@2 3@2 2@2 3@2 2@2 3@2 2@2 1@2]
  [6@6 5@6 4@2 3@2]
  [3@4 2@8 3@2 3@2]
  [3@2 1@14]
  [~@16]
  [2@2 3@2 2@2 3@2 0@2 1@2 2@4]
  [2@8 2@2 3@2 2@2 3@2]
  [2@8 2@4 2@2 2@2]
  [3@2 1@14]
  [~@16]
  [2@2 3@2 2@2 3@2 2@2 3@2 5@2 3@2]
  [5@6 4@6 3@2 2@2]
  [5@6 4@6 4@2 4@2]
  [3@2 2@14]
  [~@16]
  [~@16]
  >`)
.scale("C4:minor")

// [x ~ x x x x ~ ~]
// [x x ~ x x x x ~]
const chorusHits = `<
  [x x x x x x x x]
  [x ~ ~ x ~ ~ x x]
  [x ~ x ~ ~ ~ x x]
  [x x ~ ~ ~ ~ ~ ~]
  [~ ~ ~ ~ ~ ~ ~ ~]
  [x x x x x x x ~]
  [x ~ ~ ~ x x x x]
  [x ~ ~ ~ x ~ x x]
  [x x ~ ~ ~ ~ ~ ~]
  [~ ~ ~ ~ ~ ~ ~ ~]
  [x x x x x x x x]
  [x ~ ~ x ~ ~ x x]
  [x ~ ~ x ~ ~ x x]
  [x x ~ ~ ~ ~ ~ ~]
  [~ ~ ~ ~ ~ ~ ~ ~]
  [~ ~ ~ ~ ~ ~ ~ ~]
  >`

const padLayer = (chords, cutoff) => chords
.s("sawtooth")
.superimpose(x => x.detune(0.08))
.lpf(cutoff).lpq(1.2)
.attack(0.06).release(0.22)
.gain(0.09).room(0.055).size(0.75)
  
// const supersawLead = (mel, pluck = 0.5) => mel
// .s("supersaw")
// .det(0.2)
// .hpf(240).lpf(1450).lpq(1.8)
// .lpenv(1 + pluck * 2.4).lpd(0.26 - pluck * 0.14).lps(0.1)
// .attack(0.005).decay(0.32).sustain(0.7).release(0.25)
// .gain(0.45).room(0.45).size(0.7)

const supersawLead = (mel) => mel
.s("gm_electric_guitar_jazz")
.hpf(200).lpf(2400).lpq(1.2)
.attack(0.012).release(0.28)
.gain(0.78).room(0.4).size(0.65)

const rollingBass = (roots) => roots
.struct("x*8")
.s("sawtooth")
.lpf(320).lpq(1.5)
.decay(0.14).sustain(0.15)
.gain(saw.range(0.25, 0.26).fast(4))

const subBass = (roots) => roots
.s("triangle")
.lpf(220)
.gain(0.65)

const lightDrums = stack(
  s("bd*4").lpf(1400).gain(0.45),
  s("[~ hh] [hh ~] [~ hh] [~ oh]").gain(0.22)
).bank("RolandTR909")

const buildFX = stack(
  s("bd*4").bank("RolandTR909")
  .lpf(saw.range(350, 1800))
  .gain(saw.range(0.01, 0.28)),

  s("[~ hh]*4").bank("RolandTR909")
  .hpf(5500)
  .gain(saw.range(0.01, 0.14)),

  s("~ ~ ~ [cp*2]").bank("RolandTR909")
  .hpf(900)
  .gain(saw.range(0.03, 0.35)).room(0.5),

  s("bd*4").bank("RolandTR909")
  .lpf(saw.range(250, 900))
  .gain(0.35)
)

const dropDrums = stack(
  s("bd").struct(chorusHits),
  s("~ [rim, sd:<2 3>] ~ [rim, sd:<2 3>]")
  .mask("<1 1 1 1 0 1 1 1 1 0 1 1 1 1 0 0>")
  .room("<0 .2>"),
  n("[0 <1 3>]*4").s("hh").struct("<[x*8]>"),
  s("rd:<1!3 2>*2")
  .mask("<0 0 0 0 0 0 0 0 0 0 1 1 1 1 0 0>")
  .gain(.5)
).bank("RolandTR808")

arrange(
  [8, stack( 
    introRiff, 
    subBass(introRoots))],

  [16, stack(
    supersawLead(verseMel).delay(0.15).delaytime(0.352).delayfeedback(0.3).gain(0.32),
    subBass(verseRoots),
    lightDrums
  )],

  [16, stack(
    padLayer(preChords, sine.range(500, 950).slow(4)).gain(saw.range(0.03, 0.06).slow(16)),
    supersawLead(preMel).gain(0.42),
    subBass(preRoots).gain(0.35).mask("<1!15 0>"),
    buildFX
  )],

  [16, stack(
    padLayer(chorusChords, 1600).hpf(180).gain(0.04),
    supersawLead(chorusMel).delay(0.2).delaytime(0.352).delayfeedback(0.3).gain(0.5),
    rollingBass(chorusRoots),
    subBass(chorusRoots).gain(0.4),
    dropDrums
  )],

  [16, stack(
    padLayer(preChords, sine.range(500, 950).slow(4)).gain(saw.range(0.03, 0.06).slow(16)),
    supersawLead(preMel).gain(0.42),
    subBass(preRoots).gain(0.35).mask("<1!15 0>"),
    rollingBass(preRoots),
    buildFX
  )],

  [16, stack(
    padLayer(chorusChords, 1600).hpf(180).gain(0.04),
    supersawLead(chorusMel).delay(0.2).delaytime(0.352).delayfeedback(0.3).gain(0.5),
    rollingBass(chorusRoots),
    subBass(chorusRoots).gain(0.4),
    dropDrums
  )]
).pianoroll()

