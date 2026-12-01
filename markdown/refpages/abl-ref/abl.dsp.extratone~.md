# abl.dsp.extratone~

> Granular-esque kick drum tone oscillator

An oscillator created by retriggering a kick at the rate of the oscillator frequency. It produces granular-esque kick drum tones found in Extratone music.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: pitch
- **2**: envamount

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Trigger frequency

### pitch `number` *(optional)*

Base pitch

### envamount `number` *(optional)*

Envelope amount

## Messages

### `float ARG_NAME_0`

Function depends on inlet

TEXT_HERE

### `reset ARG_NAME_0`

Reset

### `signal`

Function depends on inlet

TEXT_HERE

## Attributes

### envamount `(float, get/set)`

*Envelope Amount*

Envelope Amount

Sets the amount of envelope by adjusting resonance, frequency modulation depth, and the modulation shape of the kick oscillator. [0., 1.]

### frequency `(float, get/set)`

*Trigger Frequency*

Trigger Frequency

Sets the retrigger frequency in Hz. [0., 20500.]

### pitch `(float, get/set)`

*Base Pitch*

Base Pitch

Sets the base pitch of the kick oscillator as a macro. Internally, this is mapped from 20 Hz to 100 Hz. [0., 1.]

## See Also

- [abl.dsp.shepard~](abl.dsp.shepard~.md)
- [abl.dsp.tarp~](abl.dsp.tarp~.md)
