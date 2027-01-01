
/** 
 * @title "It's a Shame About Ray"
 * song @by The Lemonheads
 * script @by Gingersnap
 * @url https://strudel.cc
 */

setcpm(131.3/4)

// This is just for experimenting. I don't have the rights to use this I guess. We can remove it, it will still sound okay.
samples({
  vox: 'ray_vocals.wav'
}, 'https://raw.githubusercontent.com/gingersnap84/strudel-for-weekends/main/samples/')

// notes copied from https://www.hooktheory.com/theorytab/view/the-lemonheads/its-a-shame-about-ray
// the drums based on https://www.songsterr.com/a/wsa/lemonheads-its-a-shame-about-ray-drum-tab-s444331
// bass lines based on https://www.songsterr.com/a/wsa/lemonheads-its-a-shame-about-ray-bass-tab-s936264 

const verseChords = n(`<
  [0,4,7,9,11] [-3,1,4,6,8,11] [3,7,10,12] [3,7,10,12]
  [0,4,7,9,11] [-1,4,8,11] [-1,3,7,10,11] [-2,3,7,10]
>`)
.scale("A2:major")

const chorusChords = n(`<
  [0,4,7] [-3,1,4] [3,7,10] [3,7,10]
  [0,4,7] [-1,4,8] [-1,3,6] [-2,3,7]
>`)
.scale("A2:major")

const leadOutChords = n("[-2,2,4,7]")
.scale("A2:minor")

const introBass = n(`<
  [0@2 0 0@2 0!3]
  [-3@2 -3 -3@2 -3!3]
  [3@2 3 3@2 3!3]
  [3@2 3 3@2 3!3]
  [0@2 0 0@2 0!3]
  [6@2 6 6@2 6!3]
  [6@2 6 6@2 6!3]
  [5@2 5 5@2 4 0 1]
  [0@2 0 7@2 7!3]
  [-3@2 -3 4@2 4!3]
  [3@2 3 3@2 3!3]
  [3@2 3 3@2 3 3 4]
  [0@2 0 0@2 0!3]
  [6@2 -1 6@2 6 -1 -1]
  [6@2 -1 6@2 6!3]
  [5@2 5!6]
>`)
.scale("A1:major")

const verseBass = n(`<
  [0@2 0!6]
  [-3@2 -3!6]
  [3@2 3 3@2 3!3]
  [3@2 3 3@2 3 3 4]
  [0@2 0 0@2 0!3]
  [6@2 6 6@2 6!3]
  [6@2 6 6@2 6!3]
  [5@3 5@2 4 2 1]
  [0@3 0@2 0!3]
  [-3@3 -3@2 -3!3]
  [3@3 3@2 3!3]
  [3@3 3@2 3 3 4]
  [0@2 0 0@2 0!3]
  [-1@2 -1 -1@2 -1!3]
  [-1@2 -1 -1@2 -1!3]
  [-2@2 -2 -2@2 -2!3]
>`)
.scale("A1:major")

const chorusBass = n(`<
  [0@2 0 0@2 0!3]
  [-3@2 -3 -3@2 -3!3]
  [3@2 3 3@2 3!3]
  [3@2 3 3@2 3!3]
  [0@2 0 0@2 0!3]
  [-1@2 -1 -1@2 -1!3]
  [6@3 6@2 6 7 7]
  [5@3 5@2 4 3 2]
  [0@2 0@3 0!3]
  [-3@2 -3 -3@2 -3!3]
  [3@2 3 3@2 3!3]
  [3@2 3!6]
  [0@2 0!6]
  [-1@2 -1!6]
  [-1@2 -1!6]
  [-2@2 -2!6]
>`)
.scale("A1:major")

const leadOutBass = n("-2@2 2 4@2 5 4 2")
.scale("A1:minor")

const instrumentalBass = n(`<
  [0@2 7@3 0 7 -3]
  [-3@2 -3 4@2 4 -3 -3]
  [3@2 3 3@2 3!3]
  [3@2 3 2@2 1@2 -3]
  [0@2 0 0@2 0!3]
  [-1@2 -1 -1@2 -1!3]
  [6@2 6 6@2 6 6 5]
  [5@2 5 5@2 4 2 1]
>`)
.scale("A1:major")

const secondVerseBass = n(`<
  [0@2 0@3 0 0 -3]
  [-3@2 -3@3 -3 -3 2]
  [3@2 3@3 3!3]
  [3@2 3@2 3!4]
  [0@2 0@2 0!4]
  [-1@2 -1@2 -1!4]
  [-1@2 -1@2 -1!4]
  [-2@2 -2@2 -2!4]
  [0@2 0 0@2 0!3]
  [-3@2 -3 -3@2 -3!3]
  [3@2 3 3@2 3!3]
  [3@2 3 3@2 3!3]
  [0@2 0 0@2 0!3]
  [6@2 6 6@2 6!3]
  [6@2 6 6@2 6 6 5]
  5
>`)
.scale("A1:major")

const secondChorusBass = n(`<
  [0@2 0 0@2 0!3]
  [-3@2 -3 -3@2 -3!3]
  [3@2 3!6]
  [3@2 3!6]
  [0@2 0!6]
  [-1@2 -1!6]
  [-1@2 -1!6]
  [5!8]
  [0!8]
  [-3!8]
  [3!8]
  [3!8]
  [0@2 0 0@2 0!3]
  [-1@2 -1 -1@2 -1!3]
  [-1@2 -1 -1@2 -1!3]
  [-2@2 -2 -2@2 -2!3]
>`)
.scale("A1:major")

const endBass = n("0@2 ~").slow(3)
.scale("A1:major")

const verseMel = n(`<
  [~@3 -3 -3 2@2 1@2 1@2 1@2 2@2 0@3 ~@14]
  [~@3 -3 -3 2@2 1@3 1 1@2 2@2 3@2 2@2 1@2 0@2 -2@2 -3@2 -5@2 -6@2 ~]
  [~@3 -3 -3 2@2 1@2 1@2 1@2 2@2 0@3 ~@14]
  [~@3 -3 -3 2@2 1@2 1@2 1@2 2@2 3@2 2@2 1@2 0@2 -2@2 -3@2 -5@2 -6@2 ~]
>`)
.slow(4)
.scale("A3:major")

const chorusMel = n(`<
  [~@4 4 4@2 4@5 0 0@2 0@3 ~@14]
  [~@4 4 4@2 4@2 0@2 1@3 2 3@2 2@2 1@2 0@2 -2@2 -3@2 -5@2 -6@2 ~]
  [~@4 4 4@2 4@3 0 0@3 0 0@3 ~@14]
  [~@4 4 4@2 4@6 0 0@2 0@2 ~@14]
>`)
.slow(4)
.scale("A3:major")

const leadOutRiff = n("-2@2 2 4@2 5 4 2")
.scale("A2:minor")

const verseHits = "x ~ x x ~ x x x"
const chorusHits = "x*8"

const acousticGuitar = (chords, hits) => chords
.struct(hits)
.s("gm_acoustic_guitar_steel")
.hpf(150).lpf(4500)
.release(0.2)
.gain("0.8 0.5 0.7 0.55 0.75 0.5 0.7 0.55").room(0.2).pan(0.35).postgain(0.4)

const lead = (mel) => mel
.s("gm_electric_guitar_jazz")
.hpf(100).lpf(3200)
.attack(0.01).release(0.28)
.gain(0.7).room(0.35).size(0.6)
.pan(0.6)

const pickBass = (bass) => bass
.s("gm_electric_bass_pick")
.lpf(900)
.release(0.08)
.postgain(0.55)

const vocalLen = 186.1486
const vocalOff = 0.45 / vocalLen
const vocalBar = 240 / 131.3 / vocalLen

const vocals = (starts, bars) => s("vox")
.begin(starts.mul(vocalBar).add(vocalOff))
.end(starts.add(bars).mul(vocalBar).add(vocalOff))
.slow(4)
.gain(0.9)

const mainDrums = stack(
  s("bd sd bd sd").gain(0.8),
  s("~ hh ~ hh").gain(0.4)
).postgain(0.65)

const leadOutDrums = stack(
  s("bd sd bd [sd sd sd sd]").gain(0.8),
  s("~ hh ~ hh").gain(0.4)
).postgain(0.65)

const endDrums = s("<[bd,sd,hh] ~ ~>").gain(0.8).postgain(0.65)

arrange(
  [16, stack(
    vocals("<0 ~ ~ ~>", "1"),
    acousticGuitar(verseChords, verseHits),
    pickBass(introBass),
    mainDrums
  )],

  [2, stack(
    lead(leadOutRiff).hpf(60),
    acousticGuitar(leadOutChords, "x"),
    pickBass(leadOutBass),
    leadOutDrums
  )],

  [16, stack(
    vocals("<18 22 26 30>", "4"),
    lead(verseMel),
    acousticGuitar(verseChords, verseHits),
    pickBass(verseBass),
    mainDrums
  )],

  [16, stack(
    vocals("<34 38 42 46>", "<4 4 4 8>"),
    lead(chorusMel).gain(0.8),
    acousticGuitar(verseChords, verseHits),
    pickBass(chorusBass),
    mainDrums.postgain(0.8)
  )],

  [4, stack(
    lead(leadOutRiff).hpf(60),
    acousticGuitar(leadOutChords, "x"),
    pickBass(leadOutBass),
    leadOutDrums
  )],

  [8, stack(
    vocals("<54 ~>", "12"),
    acousticGuitar(verseChords, verseHits),
    pickBass(instrumentalBass),
    mainDrums
  )],

  [16, stack(
    vocals("<~ 66 70 74>", "4"),
    lead(verseMel),
    acousticGuitar(verseChords, verseHits),
    pickBass(secondVerseBass),
    mainDrums
  )],

  [16, stack(
    vocals("<78 82 86 90>", "<4 4 4 8>"),
    lead(chorusMel).gain(0.8),
    acousticGuitar(verseChords, verseHits),
    pickBass(secondChorusBass),
    mainDrums.postgain(0.8)
  )],

  [4, stack(
    lead(leadOutRiff).hpf(60),
    acousticGuitar(leadOutChords, "x"),
    pickBass(leadOutBass),
    leadOutDrums
  )],

  [3, stack(
    pickBass(endBass),
    endDrums
  )]
)._pianoroll()
