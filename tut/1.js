// setcpm(90/4)
// sound(`
// [-  -  oh - ] [-  -  -  - ] [-  -  -  - ] [-  -  -  - ],
// [hh hh -  - ] [hh -  hh - ] [hh -  hh - ] [hh -  hh - ],
// [-  -  -  - ] [cp -  -  - ] [-  -  -  - ] [cp -  -  - ],
// [bd -  -  - ] [-  -  -  bd] [-  -  bd - ] [-  -  -  bd]
// `)

// notes - start
// note("55 60 55 58 [- 50 70], 20*2 24 45.5*5 30*2").sound("piano");

// note("<55 60 55 58 [- 50 70], [- 68 65]>*6").sound("piano");

// note("c e g b").sound("piano");

// note("c o f f e a n x i o u s p l a y").sound("piano");

// note("<t e s t p i n g, s e q u e n c e, e x p l o r e>*8").sound("piano");

// add flats or sharps to play the black keys:
// note("db eb gb ab bb").sound("piano");

// combine

// note("60 55 60 55, 60 [50 55]*2 50").sound("gm_electric_guitar_muted");

// divide
// note("[36 34 41 39]/4").sound("gm_acoustic_bass");

// note("<[36 48]*4 [34 46]*4 [41 53]*4 [39 51]*4>")
// .sound("gm_acoustic_bass")

// alternate:
// note("60 <63 62 65 63>")
// .sound("gm_xylophone")

// sound("bd*4, [~ <sd cp>]*2, [~ hh]*4")
// .bank("RolandTR909")

// scales!!!:
//
// C:major
// A2:minor
// D:dorian
// G:mixolydian
// A2:minor:pentatonic
// F:major:pentatonic
//
// setcpm(60)
// n("0 2 4 <[6,8] [7,9]>")
// .scale("C:minor").sound("piano")

// setcpm(60)
// n("<0 -3>, 2 4 <[6,8] [7,9]>")
// .scale("<C:major D:mixolydian>/4")
// .sound("piano")

// elongated:
// note("c@3 eb").sound("gm_acoustic_bass")

// setcpm(60)
// n("<[4@2 4] [5@2 5] [6@2 6] [5@2 5]>*2")
// .scale("<C2:mixolydian F2:mixolydian>/4")
// .sound("gm_acoustic_bass")

// setcpm(60);
// note("c*2 [eb,<g a bb a>]").sound("piano");

// $: s("bd sd <bd sd ciso@3>").sound("gm_acoustic_bass");
// $: note("<c@3 [eb g]/2 [aa cc dd]/3>*8").sound("piano");
// $: note("c@3 eb").sound("gm_acoustic_bass");

// note("<[c2 c3]*4 [bb1 bb2]*4 [f2 f3]*4 [eb2 eb3]*4>/2")
//   .sound("gm_synth_bass_1")
//   .lpf(300); // <-- we'll learn about this soon

// n(`<
// [~ 0] 2 [0 2] [~ 2]
// [~ 0] 1 [0 1] [~ 1]
// [~ 0] 3 [0 3] [~ 3]
// [~ 0] 2 [0 2] [~ 2]
// >*4`).scale("C4:minor")
// .sound("gm_synth_strings_1")

// sound("bd*4, [~ <sd cp>]*2, [~ hh]*4")
// .bank("RolandTR909")
