# mc.click~

**Module:** msp · **Category:** MSP Synthesis, Multichannel

> Create an impulse (multichannel)

Use the `click~` to create and output an impulse which can be used as an impulse-trigger.

The `click~` object is sample-accurate when Scheduler in Audio Interrupt is enabled. More details [here](sample_accurate_messages).

**Tags:** MSP, MSP Synthesis

## Inlets

- **0**: bang to Trigger Impulse

## Outlets

- **0** (signal): (signal) Impulse Signal Out

## Arguments

### wavetable-values `list` *(optional)*

Define the wavetable contents

A list of floating-point values in the range 0.0-1.0, can be used to specify an impulse (i.e., a small wavetable) whose length is determined by the number of list elements. The maximum size for the list is 256 items.

## Messages

### `bang`

Output an audio impulse

Sends an impulse out the `click~` object's outlet. The default impulse consists of a single value (1.0), followed by zero values.

### `int scale`

Output a scaled impulse

Sends an impulse scaled by the value of the number.

### `float scale`

Output a scaled impulse

Sends an impulse scaled by the value of the number. The default impulse consists of a the value of the input number followed by zero values. If an impulse wavetable has been defined with the `set` message, the values in the table will be scaled by the input.

### `set wavetable-values`

Define the wavetable contents

The word `set`, followed by a list of floating-point values in the range 0.0-1.0, specifies a impulse (i.e., a small wavetable) whose length is determined by the number of list elements. The maximum size for the list is 256 items.

### `signal`

Trigger on zero transitions

A signal will trigger clicks on zero to non-zero transitions.

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## See Also

- [buffer~](buffer~.md)
- [buffir~](buffir~.md)
- [line~](line~.md)
