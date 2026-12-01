# abl.dsp.tarp~

> Kick/bass oscillator

A kick/bass oscillator for creating 808 style sounds.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: tone
- **2**: decay

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### tone `number` *(optional)*

Tone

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

### decay `(float, get/set)`

*Decay Shape*

Decay Shape

Sets the frequency ramp decay shape. [0., 1.]

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the oscillator frequency in Hz. [0., 20500.]

### tone `(float, get/set)`

*Tone*

Tone

Sets the aggressiveness by setting the resonance, drive, noise gain, ramp depth, and ramp shape of the kick oscillator. [0., 1.]

## See Also

- [abl.dsp.extratone~](abl.dsp.extratone~.md)
- [abl.dsp.fmbass~](abl.dsp.fmbass~.md)
