/** 
 * @title "A minor bird, Coucal"
 * @url https://strudel.cc
 * @details © 2026 Gingersnap · ℗ 2026 Gingersnap
 */

setcpm(15)

const toHz = (step) => 240 * 2 ** (step / 16)

const noiseStruct = `<
  [-16,0,9] [-21,-5,4] [-16,0,9] [-16,0,9]
  >`.fmap(toHz)

const coucalStruct = `<
  ~@7
  [~@7 5 3 0@2 ~]
  >`.fmap(toHz)

const blipStruct = `<
  [2 3 2 3 3@2 [7 6] 0@2 3 2 [7 6] 0]
  [4 3 4 3 4@2 [10 8] 0@2 10 9 0]
  [0 [2 3] 9@2 9@3 0 0 [2 3 2] [0 0 0]]
  [4 ~ 4 ~ 4 ~ 2 ~ 2 ~ 0 ~]
  >`.fmap(toHz)

const noise = (level) => freq(noiseStruct)
.s("sine")
.attack(1.5).release(2.5)
.gain(perlin.range(0.3, 1).slow(2).mul(level))

const blips = freq(blipStruct)
.s("sine")
.attack(0.003).decay(perlin.range(0.12, 0.3)).sustain(0).release(0.05)
.delay(0.12).delaytime(1/6).delayfeedback(0.2)
.gain(0.7).room(0.2).size(2)

const coucal = freq(coucalStruct)
.s("sine")
.clip(0.45)
.penv(1.1).pdecay(0.05)
.attack(0.02).decay(0.05).sustain(0.85).release(0.05)
.gain(0.4).room(0.35).size(0.7)

const stomp = freq("[110 ~ 110]*2")
.s("sine")
.penv(12).pdecay(0.04)
.decay(0.15).sustain(0)
.gain("[0.7 0 0.45]")

const chirp = freq(4200)
.struct("<~ ~ ~ [~ x*4 ~ x*4 ~ ~]>")
.s("sine")
.attack(0.005).decay(0.04).sustain(0)
.gain(rand.range(0.5, 1).mul(0.05))
.degradeBy(0.3)
.pan("0.1 0.9")

const whop = freq("[0|4|7|9|16]*12".fmap(toHz))
.mul(freq(2))
.s("sine")
.attack(0.002).decay(0.08).sustain(0)
.delay(0.3).delaytime(1/6).delayfeedback(0.3).orbit(3)
.gain(rand.early(40).range(0.4, 1).mul(0.4)).pan(rand.early(80))
.degradeBy(0.5)

const grr = freq("<95 95 120 80>").struct("[~ ~ [x*8 ~]]*2")
.s("sawtooth")
.bpf(500).bpq(4)
.attack(0.003).decay(0.03).sustain(0)
.gain(0.5)

stack(
    noise(0.08),
    arrange(
      [8, stack(blips, stomp, chirp, coucal)],
      [8, stack(whop, grr, stomp, coucal)],
    )
).spectrum()
