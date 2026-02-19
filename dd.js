$: sound("<bd bd bd hh> * 9");
// $: note("<70 70 70 80 80 80 50 60 60 50>*10" ).sound("piano").gain(sine);
$: note("<[50 50 50:2 50:2 60:3 60:3 50:3]>*1.3").sound("gm_ocarina").gain(3);
_$: note("<50 60>*4").sound("gm_synth_choir").adsr("2:3:3:2").gain(3);
