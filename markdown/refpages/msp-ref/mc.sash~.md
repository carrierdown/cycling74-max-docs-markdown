# mc.sash~

**Category:** Multichannel

> Sample and Hold with Memory (multichannel)

The `sash~` object performs sample-and-hold operations on an input signal but unlike the `sah~` includes a buffer (the extra "s" in `sash~` is for "storage") that can holds samples of the input. Sample capture and sample output are triggered independently of each other, and `sash~` includes a variety of methods for selecting the output sample from the memory buffer.

**Tags:** MSP

## Inlets

- **0** (signal): Input
  The input signal to be sampled
- **1** (signal, float): Sample Trigger
  Signal that triggers the sampling the input
- **2** (signal, float): Advance Trigger
  Signal that advances to the next sample in the memory buffer

## Outlets

- **0** (signal): Output

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int ARG_NAME_0`

Converted to float

TEXT_HERE

### `float ARG_NAME_0`

Set sample trigger or advance level

A float in the middle inlet sets the sample trigger level. A float in the right set the level for advancing to the next output value from the memory buffer.

### `list ARG_NAME_0`

Set the memory buffer contents

A list of values is assigned to the memory buffer. This is useful when there is no signal connected to the sample trigger (middle) inlet. The size of the list can not be larger than the buffer size (`maxsize` attribute), and the new output size is set to the number of items in the list.

### `signal`

Function depends on inlet

A signal in the left inlet is sampled, triggered by the value of the signal in the middle inlet. The signal connected to the right inlet triggers `sash~` to advance to the next output sample from the memory buffer. This happens when sample exceeds the the `advancelevel` when the `mode` is set to Advance. When the `mode` is set to Index, the output sample changes when the integer value of the input changes. When the `mode` is set to Subdivision, the output sample changes when the input value, divided by the current `size`, reaches the next divisor.

## MC Wrapper Messages

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `exponential`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## Attributes

### advancelevel `(float, get/set)`

*Advance Level*

Advance Level

Sets the level of the signal connected to the right inlet that will cause the next value in the memory buffer to be used. The next index into the buffer is chosen according to the `dir` attribute.

### dir `(int, get/set)`

*Advance Direction*

Advance Direction

Determines how the next memory buffer index is chosen when the advance trigger signal exceeds the advance level.

Values:
- `Forward` — Increment forward
- `Reverse` — Increment backward
- `Random` — Choose index randomly with replacement
- `Urn` — Choose index randomly without replacement

### maxsize `(int, get/set)`

*Max Buffer Size*

Max Buffer Size

Sets the maximum possible value of the `size` attribute. The default is 1000 samples. Note that `maxsize` can only be changed as a typed-in argument.

### mode `(int, get/set)`

*Advance Mode*

Advance Mode

Determines the interpretation of the advance trigger signal

Values:
- `Level` — Signal exceeds a threshold level
- `Index` — Integer value of the advance trigger signal
- `Subdivision` — Phasor subdivision of the advance trigger signal

### samplelevel `(float, get/set)`

*Sampling Level*

Sampling Level

Sets the level of the signal connected to the middle inlet that will cause the next value in the left inlet to be sampled and recorded into the memory buffer.

### size `(int, get/set)`

*Size*

Size

Sets the current size of the memory buffer used for recording and output. The `size` must be greater than 0 and less than or equal to the `maxsize` attribute.

## See Also

- [gate~](gate~.md)
- [phasor~](phasor~.md)
- [sah~](sah~.md)
- [subdiv~](subdiv~.md)
- [thresh~](thresh~.md)
