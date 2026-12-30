
/** 
 * @title "This Is What It Feels Like"
 * song @by Armin van Buuren
 * script @by Gingersnap
 * @url https://strudel.cc
 */

setcpm(128/4)

// notes from https://www.hooktheory.com/theorytab/view/armin-van-buuren/this-is-what-it-feels-like

const introChords = n("<[0,2,4] [5,7,9] [2,4,6]!2 [0,2,4] [5,7,9] [2,4,6]!2>")
.scale("F3:minor")

const verseChords = n("<[0,2,4] [5,7,9] [2,4,6]!2 [0,2,4] [5,7,9] [2,4,6]!2 [0,2,4] [5,7,9] [2,4,6]!2 [6,8,10] [0,2,4] [5,7,9] [2,4,6]>")
.scale("F3:minor")

const preChords = n("<[2,4,6]!2 [0,2,4] [5,7,9] [2,4,6] [1,3,6] [0,2,4] [5,7,9] [2,4,6] [1,3,6] [0,2,4] [5,7,9] [2,4,6] [6,8,10] [0,2,4] [5,7,9]>")
.scale("F3:minor")

const chorusChords = n("<[0,2,4] [5,7,9] [2,4,6] [1,3,6] [0,2,4] [5,7,9] [2,4,6] [6,8,11] [0,2,4] [5,7,9] [2,4,6] [6,8,10] [0,2,4] [5,7,9] [2,4,6]!2>")
.scale("F3:minor")

const introRoots  = n("<0 5 2!2 0 5 2!2>").scale("F1:minor")
const verseRoots  = n("<0 5 2!2 0 5 2!2 0 5 2!2 6 0 5 2>").scale("F1:minor")
const preRoots    = n("<2!2 0 5 2 1 0 5 2 1 0 5 2 6 0 5>").scale("F1:minor")
const chorusRoots = n("<0 5 2 1 0 5 2 6 0 5 2 6 0 5 2!2>").scale("F1:minor")

const introRiff = n(`<
  [0!3 2 0!3 2]
  [-1!3 2 -1!3 2]
  [-1!3 2 -1!3 2]
  [-1!3 2 0!3 2]
  [0!3 2 -1!3 2]
  [-1!3 2 -1!3 2]
  [-1!3 2 -1!3 2]
  [-1!3 2 -1!3 2]
>`).scale("F4:minor")
.s("piano")
.lpf(2800)
.decay(0.22).sustain(0.1).release(0.25)
.gain(0.85).room(0.45).distort(0.6)

const verseMel = n(`<
  [~@2 2@2 2@2 4@2 6@4 4@2 2@2]
  [2@2 4@4 4@6 ~@4]
  [~@16]
  [~@10 6@2 4@2 2@2]
  [6@2 4@2 2@2 -1@2 4@4 2@2 2@2]
  [2@8 ~@8]
  [~@16]
  [~@2 6@2 6@2 4@2 7@4 6@2 ~@2]
  [6@3 6@3 5@2 5@3 4@5]
  [~@16]
  [~@6 6@6 4@2 2@2]
  [6@4 4@2 2@2 5@3 4@3 2@2]
  [2@10 ~@6]
  [~@16]
  [~@16]
  [~@16]
>`)
.scale("F4:minor")

const preMel = n(`<
  [~@12 7@2 8@2]
  [9@4 9@2 9@2 9@4 4@4]
  [7@6 6@2 4@8]
  [4@12 ~@4]
  [~@2 7@2 8@4 9@2 9@2 9@2 9@2]
  [9@4 4@2 7@6 6@4]
  [4@16]
  [~@12 7@2 8@2]
  [9@4 9@2 9@2 9@4 4@4]
  [7@6 6@2 4@8]
  [4@12 ~@2 6@2]
  [5@2 4@2 3@2 2@2 3@6 2@2]
  [2@8 5@2 5@2 5@2 5@2]
  [5@2 4@4 2@10]
  [~@16]
  [~@16]
>`)
.scale("F4:minor")

const chorusMel = n(`<
  [~@12 9@2 8@2]
  [7@6 6@6 4@4]
  [4@12 ~@4]
  [~@16]
  [~@4 9@2 8@2 7@6 6@2]
  [6@12 ~@4]
  [~@16]
  [~@12 9@2 8@2]
  [7@6 6@6 4@4]
  [4@12 ~@4]
  [~@16]
  [~@4 9@2 8@2 7@6 6@2]
  [6@12 ~@4]
  [~@16]
  [~@16]
  [~@16]
>`)
.scale("F4:minor")

const padLayer = (chords, cutoff) => chords
.s("sawtooth")
.superimpose(x => x.detune(0.15))
.lpf(cutoff).lpq(3)
.attack(0.15).release(0.6)
.gain(0.2) .room(0.6).size(0.8)

const supersawLead = (mel) => mel
.s("gm_oboe")
.superimpose(x => x.detune(0.15))
.lpf(3600).lpq(2)
.decay(0.95)
.delay(0.3).delaytime(0.234).delayfeedback(0.45)
.gain(0.42).room(0.7).size(0.85)

const rollingBass = (roots) => roots
.struct("x*8")
.s("sawtooth")
.lpf(420).lpq(4)
.decay(0.14).sustain(0.15)
.gain(saw.range(0.25, 0.85).fast(4))

const subBass = (roots) => roots
.s("triangle")
.lpf(220)
.gain(0.65)

const lightDrums = stack(
  s("bd*4").lpf(1400).gain(0.75),
  s("[~ hh]*4").gain(0.25)
).bank("RolandTR909")

const buildFX = stack(
  s("sd*16").bank("RolandTR909").lpf(sine.range(400, 4000).gain(saw.range(0.05, 0.7).slow(16)).slow(16)),
  s("hh*16").bank("RolandTR909").hpf(5000).gain(saw.range(0.02, 0.3).slow(16))
)

const dropDrums = stack(
  s("bd*4").gain(0.95),
  s("[~ cp]*2").gain(0.55).room(0.4),
  s("[~ oh]*4").decay(0.18).gain(0.4),
  s("hh*16").hpf(6000).gain(rand.range(0.1, 0.25))
).bank("RolandTR909")

arrange(
  [8, stack(introRiff, subBass(introRoots))],

  [16, stack(
    supersawLead(verseMel).gain(0.32),
    subBass(verseRoots),
    lightDrums
  )],

  [16, stack(
    padLayer(preChords, sine.range(600, 1000).slow(16)),
    supersawLead(preMel),
    rollingBass(preRoots)
  )],

  [16, stack(
    padLayer(chorusChords, 2800).gain(saw.range(0.1, 0.2).fast(4)),
    supersawLead(chorusMel).gain(0.5),
    rollingBass(chorusRoots),
    dropDrums
  )]
)._pianoroll()
