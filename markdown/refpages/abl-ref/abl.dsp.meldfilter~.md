# abl.dsp.meldfilter~

> Meta-filter

The `abl.dsp.meldfilter~` object wraps filters used in the Meld synthesizer.

**Tags:** filter

## Inlets

- **0** (signal): Signal in
- **1** (signal): frequency
- **2** (signal): macro1
- **3** (signal): macro2

## Outlets

- **0** (signal): Signal out

## Arguments

### frequency `number` *(optional)*

Frequency

Sets the filter cutoff frequency. Range: [0.0, 22050.0]

### macro1 `number` *(optional)*

Macro 1

Sets the value of Macro 1. Range: [0.0, 1.0]

### macro2 `number` *(optional)*

Macro 2

Sets the value of Macro 2. Range: [0.0, 1.0]

## Messages

### `float ARG_NAME_0`

Function depends on inlet.

Second inlet: sets frequency. Third inlet: sets macro 1. Fourth inlet: sets macro 2.

### `reset ARG_NAME_0`

Reset

Resets the filter processor

### `signal`

Function depends on inlet.

First inlet: signal to be filtered. Second inlet: sets frequency. Third inlet: sets macro 1. Fourth inlet: sets macro 2.

## Attributes

### frequency `(float, get/set)`

*Filter frequency*

Filter frequency

Sets the filter cutoff frequency in Hz. Range: [0.0, 20500.0]

### macro1 `(float, get/set)`

*Macro 1*

Macro 1

Sets Macro 1. Function depends on `filter`. Range: [0.0, 1.0] DFM, SVF, switched resistor, filther, vowel, plate resonator, and membrane resonator `filter`: filter Q. Phaser and comb filters: feedback amount. Parametric EQ peak: boost. Parametric EQ notch: cut. Redux: amount of bitcrushing.

### macro2 `(float, get/set)`

*Macro 2*

Macro 2

Sets Macro 2. Function depends on `filter`. Range: [0.0, 1.0] DFM and filther: amount of drive. SVF filters: morph between low-pass, band-pass, high-pass, and notch. Switched resistor filter and redux: "lofi" amount. Parametric EQ peak and notch filters: filter Q. Phaser: spread amount. Vowel: morph between AEIOU vowel sounds. Comb filters and membrane resonator: damping amount. Plate resonator: ratio the modeled plate's dimensions, ranging from a square to a thin bar.

### type `(int, get/set)`

*Filter type*

Filter type

TEXT_HERE

Values:
- `Comb+` — Comb+
- `Comb-` — Comb-
- `LP Crunch 12dB` — Low-pass crunch (12dB)
- `Filther` — Filther
- `Membrane Resonator` — Membrane Resonator
- `EQ Peak` — Parametric EQ Peak
- `EQ Notch` — Parametric EQ Notch
- `Phaser` — Phaser
- `Plate Resonator` — Plate Resonator
- `Redux` — Redux
- `SVF 12dB` — SVF (12dB)
- `SVF 24dB` — SVF (24dB)
- `LP Switched Res` — Low-pass Switched Resistor
- `Vowel` — Vowel

## See Also

- [abl.device.redux~](abl.device.redux~.md)
- [abl.dsp.dfm~](abl.dsp.dfm~.md)
- [abl.dsp.filther~](abl.dsp.filther~.md)
- [abl.dsp.modalresonator~](abl.dsp.modalresonator~.md)
- [abl.dsp.phaser~](abl.dsp.phaser~.md)
