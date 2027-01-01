/** 
 * @title "Soursop"
 * @url https://strudel.cc
 * @details © 2026 Gingersnap · ℗ 2026 Gingersnap
 */
await initHydra({ feedStrudel: 1 })

setcpm(131/4)

src(s0)
.kaleid(H("<2 4 6>"))
.color(0.1, 0.2, 0.3)
.blend(o0, 0.75)
.out(o0)

const introChords = n(`<
  [5,7,9,11]
  [[3,5,7,10] [5,7,9,11]]
  [[4,6,8,9] [4,7,9,11]]
  [[4,7,9,11] [5,7,9,11]]
  [[4,7,9,11] [5,7,9,11]]
  [[3,5,7,10] [5,7,9,11]]
  [-1,4,8,11]
  [0,4,7,11]
>`)
.scale("A2:major")

const introBass = n(`<
  [5@4 ~@4]
  [3@4 5@4]
  [2@2 1@2 0@4]
  [0@2 2@2 5@4]
  [0@4 5@4]
  [3@4 5@4]
  [1@2 3@2 4@4]
  [1@2 2@2 0@4]
>`)
.scale("A1:major")

const verseChords = n(`<
  [-2,2,5]
  [[0,3,7] [-2,2,5]]
  [[-1,2,6] [0,4,7]]
  [[0,4,7] [-2,2,5]]
  [[0,4,7] [-2,2,5]]
  [[0,3,7] [-2,2,5]]
  [1,4,8]
  [0,4,7]
>`)
.scale("A2:major")

const verseBass = n(`<
  [5@4 ~@2 5@2]
  [3@4 5@4]
  [2@4 0@4]
  [0@4 5@4]
  [0@4 5@4]
  [3@4 5@4]
  [4@4 ~@2 4@2]
  [0@4 1@2 2@2]
>`)
.scale("A1:major")

const chorusChords = n(`<
  [0,4,7,9]
  [[0,4,7,9]@5 [1,4,6,8]@3]
  [[-2,2,5,7]@5 [2,4,6,9]@3]
  [[0,4,7,9]@5 [0,3,5,7]@3]
  [-2,2,5,7]
  [[0,4,7,9] [-2,2,5,7]]
  [2,4,6,9]
  [[0,4,7,9] [0,3,5,7]]
>`)
.scale("A2:major")

const chorusBass = n(`<
  [0@3 0 0@3 0]
  [0@3 0@2 4@3]
  [5@3 5@2 2@3]
  [0@3 0@2 3@3]
  [5@3 5 5@2 4@2]
  [0@3 0 5@2 5@2]
  [2@3 2 2@3 0]
  [0@3 0 3@2 3@2]
>`)
.scale("A1:major")

const verseMel = n(`<
  [2 3 0@0.25 2@0.75 2 [0,2,5] -2 [5,7]@2 0@3 [5,7] [5,7] 9 [5,7]@2]
  [[4,6]@4 0@0.25 2@0.75 2 0 2 [0,2,4]@4 [5,7]@0.25 7@0.75 9 [5,7]@2]
  [2 2 3@2 [5,7] 2 [0,2,4] 0 [-2,0]@2 0@3 9 [5,7]@2]
  [[4,6]@2 6@0.25 5@0.75 [4,6]@2 4@2 [4,5,7]@2 [0,2,4]@2 0@2 3 [0,2]@2]
>`)
.slow(2)
.scale("A3:major")

const chorusMel = n(`<
  [2 3 [7,9]@2 6@0.25 7@0.75 7@2 [4,7,9]@3 [7,9] 9@2 [4,6]@3]
  [2@2 [7,9] 5@2 [4,6]@3 [2,4] 9@2 [2,4]@2 [0,3,5]@3]
  [5 7 [7,9]@3 9@3 9@0.25 [9,11]@2.75 9 [7,9]@2 5@2]
  [6@4 6 4 2 [4,7,9]@3 [7,9] 4 [0,3,5]@3 0]
>`)
.slow(2)
.scale("A3:major")

const introHits = `<
[x x x x x ~ x x]
[x x x x x ~ x x]
[x x ~ ~ x x x x]
[x x ~ ~ x x ~ x]
>`

const verseHits = `<
[x@4 x@4]
[x@2 x@2 x@4]
[x@2 x@2 x@4]
[x@4 x@4]
>`

const chorusHits = "x*8"

const acousticGuitar = (chords, hits) => chords
.struct(hits)
.s("gm_acoustic_guitar_steel")
.hpf(150).lpf(4500)
.release(0.2)
.gain("0.8 0.5 0.7 0.55 0.75 0.5 0.7 0.55").room(0.2)
.pan(0.35)
.postgain(0.7)

const bassGuitar = (notes) => notes
.s("gm_electric_guitar_clean")
.lpf(1000)
.release(0.4)
.gain(0.5).room(0.3).size(2)

const lead = (mel) => mel
.s("gm_electric_guitar_jazz")
.hpf(100).lpf(3200)
.attack(0.01).release(0.28)
.gain(0.7).room(0.35).size(0.6)
.pan(0.6)

const introDrums = stack(
  s("<[bd ~ ~ ~ bd ~ ~ ~]!7 [bd ~ ~ ~ bd ~ sd sd]>").gain(0.7),
  s("~ hh ~ hh").gain(0.35)
).postgain(0.45)

const verseDrums = stack(
  s("<[bd ~ sd ~ ~ bd sd ~]!3 [bd ~ sd ~ ~ rim sd bd]>").gain(0.8),
  s("hh*8").gain("0.4 0.25 0.35 0.25 0.4 0.25 0.35 0.25")
).postgain(0.45)

const chorusDrums = stack(
  s("<[bd ~ sd bd bd ~ sd ~]!7 [bd ~ sd bd rim sd [sd rim] [sd rim]]>").gain(0.8),
  s("hh*8").gain("0.45 0.3"),
  s("<cr ~ ~ ~>").gain(0.4)
).postgain(0.65)

const leadOutDrums = stack(
  s("bd sd bd [sd sd sd sd]").gain(0.8),
  s("~ hh ~ hh").gain(0.4)
).postgain(0.65)

const endDrums = s("<[bd,sd,hh] ~ ~>").gain(0.8).postgain(0.65)

arrange(
  [8, stack(
    acousticGuitar(introChords, introHits),
    bassGuitar(introBass),
    introDrums
  )],

  [16, stack(
    lead(verseMel).gain(0.8),
    acousticGuitar(verseChords, verseHits).gain(0.3),
    bassGuitar(verseBass),
    verseDrums
  )],

  [16, stack(
    lead(chorusMel).gain(0.8),
    acousticGuitar(chorusChords, chorusHits).gain(0.3),
    bassGuitar(chorusBass),
    chorusDrums
  )],

  [3, stack(
    bassGuitar(n("<0 ~ ~>").scale("A1:major")),
    endDrums
  )]
).pianoroll()
