// 9000_mt(1)
// $: s("[bd <hh oh>]*2").bank("tr909").dec(0.4);
// sound("casio");
// sound("casio casio:1 bd hh casio casio:1 rim sd hh casio:3 casio:4 hh sd");
// $: s("[mt <hh oh>]*2").bank("tr9009").dec(0.4);

// -- basics - start

// drum-machines:
// AkaiLinn
// RhythmAce
// RolandTR808
// RolandTR707
// ViscoSpaceDrum

// sound("bd hh sd oh").bank("RolandTR909");

// sound("bd bd hh bd rim bd hh bd");

// sound("<bd bd hh bd rim bd hh bd> * 5");

// sound("<bd bd hh bd rim bd hh bd> * 8");

// cycles per minute
// setcpm(90 / 4);
// sound("<bd hh rim hh>*8");

// rest
// sound("bd hh - rim - bd hh rim");

// sub-sequences
// sound("bd [hh hh] sd [hh bd] bd - [hh sd] cp")

// multiplication
// sound("bd hh*2 rim hh*3 bd [- hh*2] rim hh*2");

// sound("bd [hh rim]*2 bd [hh rim]*1.5");

// sound("bd hh*32 rim hh*16");

// Sub-sub-sequences
// sound("bd [[rim rim] hh] bd cp")

// parallel
// sound("hh hh hh, bd casio");
// sound("hh hh hh, bd bd, - casio")
// sound("hh hh hh, bd [bd,casio]")

// sound(`bd*2, - cp,
// - - - oh, hh*4,
// [- casio]*2`);

// sound("jazz:0 jazz:1 [jazz:4 jazz:2] jazz:3*2")
// n("0 1 [4 2] 3*2").sound("jazz")

// -- end
