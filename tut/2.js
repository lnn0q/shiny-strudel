// effects
// note("<[c2 c3]*4 [bb1 bb2]*4 [f2 f3]*4 [eb2 eb3]*4>")
//   .sound("sawtooth")
//   .lpf(200);

// note("<[c2 c3]*4 [bb1 bb2]*4 [f2 f3]*4 [eb2 eb3]*4>")
// .sound("sawtooth").lpf("200 1000 200 1000")

// vowel
// note("<[c3,g3,e4] [bb2,f3,d4] [a2,f3,c4] [bb2,g3,eb4]>")
//   .sound("sawtooth")
//   .vowel("<a e i o>");

// gain
// $: sound("hh*16").gain("[.25 1]*4");
// $: sound("bd*4,[~ sd:1]*2");

// adsr - attack, decay, sustain, release
// note("c3 bb2 f3 eb3")
// .sound("sawtooth").lpf(600)
// .attack(.1)
// .decay(.1)
// .sustain(0.25)
// .release(1)
//
// note("c3 bb2 f3 eb3").sound("sawtooth").lpf(600).adsr(".0:.1:.5:1");

// delay
// $: note("[~ [<[d3,a3,f4]!2 [d3,bb3,g4]!2> ~]]*2")
// .sound("gm_electric_guitar_muted").delay(.5)
// $: sound("bd rim").bank("RolandTR707").delay(".5")

// room / reverb
// n("<4 [3@3 4] [<2 0> ~@16] ~>")
// .scale("D4:minor").sound("gm_accordion:2")
// .room(2)

// little dub tune
// $: note("[~ [<[d3,a3,f4]!2 [d3,bb3,g4]!2> ~]]*2")
// .sound("gm_electric_guitar_muted").delay(.5)
//
// $: sound("bd rim").bank("RolandTR707").delay(.5)
//
// $: n("<4 [3@3 4] [<2 0> ~@16] ~>")
// .scale("D4:minor").sound("gm_accordion:2")
// .room(2).gain(.5)

//
// $: note("[~ [<[d3,a3,f4]!2 [d3,bb3,g4]!2> ~]]*2")
// .sound("gm_electric_guitar_muted").delay(.5)
//
// $: sound("bd rim").bank("RolandTR707").delay(.5)
//
// $: n("<4 [3@3 4] [<2 0> ~@16] ~>")
// .scale("D4:minor").sound("gm_accordion:2")
// .room(2).gain(.4)
//
// $: n("[0 [~ 0] 4 [3 2] [0 ~] [0 ~] <0 2> ~]/2")
// .scale("D2:minor")
// .sound("sawtooth,triangle").lpf(800)

// .hush()

// pan
// sound("numbers:1 numbers:2 numbers:3 numbers:4")
// .pan("0 0.3 .6 1")

// speed
// sound("bd rim [~ bd] rim").speed("<1 2 -1 -2>").room(.2)

// fast/slow
// sound("bd*4,~ rim ~ cp").slow(2)
// sound("bd*4,~ rim ~ cp").fast("<1 [2 4]>")

// By the way, inside Mini-Notation, fast is * and slow is /.
// sound("[~ rim ~ cp]*<1 [2 4]>")

// modulation with signals
// sound("hh*16").gain(sine)

// The basic waveforms for signals are sine, saw, square, tri 🌊

// Try also random signals rand and perlin!

// The gain is visualized as transparency in the pianoroll.

// range
// By default, waves oscillate between 0 to 1. We can change that with range:
// sound("hh*16").lpf(saw.range(500, 2000))
