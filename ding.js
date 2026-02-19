$: note("c1 c2 c3").sound("gm_synth_strings_2").lpf("300 300").ply("<1 2 3 4>");

$: sound("[bd hh] [bd hh]*2")
  .ply("<1 1 1>")
  .off(1 / 16, (x) => x.add(4))
  .bank("RolandTR909")
  .gain(0.25);

// $: note("[55 44 55 44 55 44 55 58 58 58 58 44 55 58 58 59 57 56 55 44 55 44 ]")
//   .slow(2.5)
//   .sound("gm_electric_guitar_muted");

$: note(`< 
 [<[44 55]*2 [44 55] [48 <49 48>]*2 [44 55]*2>]*2 
 [<66 70 [55 55 44 44]>]
 >`).sound("clavisynth");

// $: n("b c d").sound("gm_synth_bass_1");
