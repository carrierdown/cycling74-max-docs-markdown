# abl.dsp.bubble~

> Bubble generator

A simulation of the sound of bubbles in water.

**Tags:** oscillator

## Inlets

- **0**: frequency
- **1**: rate
- **2**: randomness

## Outlets

- **0** (signal): Output

## Arguments

### frequency `number` *(optional)*

Frequency

### rate `number` *(optional)*

Rate

### randomness `number` *(optional)*

Randomness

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

### frequency `(float, get/set)`

*Frequency*

Frequency

Sets the average size of bubbles which is roughly equivalent to the fundamental frequency. [0., 20500.]

### randomness `(float, get/set)`

*Randomness*

Randomness

Sets the randomness of bubble size [0., 1.]. Note that 0.0 will still have some randomness.

### rate `(float, get/set)`

*Rate*

Rate

Sets the rate of bubble generation. [0., 1.]

## See Also

- [abl.dsp.crackle~](abl.dsp.crackle~.md)
- [abl.dsp.filterednoise~](abl.dsp.filterednoise~.md)
- [abl.dsp.rain~](abl.dsp.rain~.md)
