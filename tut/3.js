// reverse
// n("0 1 [4 3] 2 0 2 [~ 3] 4").sound("jazz").rev()

// play pattern left and modify it right with jux
// n("0 1 [4 3] 2 0 2 [~ 3] 4").sound("jazz").jux(rev);

// $: n("0 1 [4 3] 2 0 2 [~ 3] 4").sound("jazz").pan(0).color("cyan");
// $: n("0 1 [4 3] 2 0 2 [~ 3] 4").sound("jazz").pan(1).color("magenta").rev();

// multiple tempos:
// note("c2, eb3 g3 [bb3 c4]").sound("piano").slow("0.5,1,1.5")

// like doing this:
// $: note("c2, eb3 g3 [bb3 c4]").s("piano").slow(0.5).color('cyan')
// $: note("c2, eb3 g3 [bb3 c4]").s("piano").slow(1).color('magenta')
// $: note("c2, eb3 g3 [bb3 c4]").s("piano").slow(1.5).color('yellow')

// add
//setcpm(60)
// note("c2 [eb3,g3] ".add("<0 <1 -1>>"))
// .color("<cyan <magenta yellow>>").adsr("[.1 0]:.2:[1 0]")
// .sound("gm_acoustic_bass").room(.5)

// --
// setcpm(60)
// note("c2 [eb3,g3]".add("<0 <1 -1>>").add("0,7"))
// .color("<cyan <magenta yellow>>").adsr("[.1 0]:.2:[1 0]")
// .sound("gm_acoustic_bass").room(.5)

// add with a scale:
// n("0 [2 4] <3 5> [~ <4 1>]".add("<0 [0,2,4]>"))
// .scale("C5:minor").release(.5)
// .sound("gm_xylophone").room(.5)

// stacked
// $: n("0 [2 4] <3 5> [~ <4 1>]".add("<0 [0,2,4]>"))
// .scale("C5:minor")
// .sound("gm_xylophone")
// .room(.4).delay(.125)
// $: note("c2 [eb3,g3]".add("<0 <1 -1>>"))
// .adsr("[.1 0]:.2:[1 0]")
// .sound("gm_acoustic_bass")
// .room(.5)
// $: n("0 1 [2 3] 2").sound("jazz").jux(rev)

// ply (like x2 for each note?)
// sound("hh hh, bd rim [~ cp] rim").bank("RolandTR707").ply(2)
//
// same:
// sound("hh*2 hh*2, bd*2 rim*2 [~ cp*2] rim*2").bank("RolandTR707")

// off - offset
// s("bd sd [rim bd] sd,[~ hh]*4").bank("CasioRZ1")
// .off(2/16, x=>x.speed(1.5).gain(.25)
// .off(3/16, y=>y.vowel("<a e i o>*8")))
