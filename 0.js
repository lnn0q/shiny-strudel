// $: note("[a e eb]*2 [e b a]").sound("piano").lpf("600").jux(rev);
// $: n("<[1 2] 3 4 [5 6]>*8 <[1 2] 3 4 [5 6]>*2 ").sound("piano");

$: note("[a e eb]*2 [e b a]").sound("piano").lpf("600").jux(rev).gain(".25");
$: n("<[1 2] 3 4 [5 6]>*6 <[1 2] 3 4 [5 6]>*2 [ee aa gg bb]")
  .sound("piano")
  .gain(".25");
