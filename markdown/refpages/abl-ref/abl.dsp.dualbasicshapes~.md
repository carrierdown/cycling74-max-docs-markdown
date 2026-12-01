# abl.dsp.dualbasicshapes~

> Dual basic shape oscillator

A dual oscillator which fades between basic shapes (sine, triangle, saw, square).

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: shape
- **2**: detune

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### shape `number` *(optional)*

Wave shape

### detune `number` *(optional)*

Detune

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

### detune `(float, get/set)`

*Detune*

Detune

Sets the amount the second oscillator is detuned from the first. For a value of 0, the second oscillator chases the phase of the first oscillator so that they line up again. [0., 1.]

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the oscillator frequency in Hz. [0., 20500.]

### shape `(float, get/set)`

*Wave Shape*

Wave Shape

Fade between sine, triangle, saw, and pulse wave shapes. [0., 1.]

## See Also

- [abl.dsp.basicshapes~](abl.dsp.basicshapes~.md)
- [abl.dsp.noisyshapes~](abl.dsp.noisyshapes~.md)
