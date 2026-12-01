# abl.dsp.bitgrunge~

> Bit-grunge oscillator

A gritty, lo-fi oscillator based on the parity of bits in an incrementing count. The number of set bits in an unsigned int switches from odd to even in a self-similar non-repeating pattern. Subsequent powers of two mean each bit will be switching at half the rate. Generating a square wave oscillator from all the bits XORed together produces many sub-oscillators of the phasor frequency.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: depth
- **2**: mult

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### depth `number` *(optional)*

Depth

### mult `number` *(optional)*

Mult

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

### depth `(float, get/set)`

*Depth*

Depth

Limits the maximum speed of bitflips that create the square oscillator shape. [0., 1.]

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the oscillator frequency in Hz. [0., 20500.]

### mult `(float, get/set)`

*Mult*

Mult

Determines how many nested sub-octave flips are generated. [0., 1.]

## See Also

- [abl.dsp.chip~](abl.dsp.chip~.md)
- [abl.dsp.noisyshapes~](abl.dsp.noisyshapes~.md)
