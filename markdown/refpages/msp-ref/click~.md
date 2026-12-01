# click~

**Module:** msp · **Category:** MSP Synthesis

> Create an impulse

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

## See Also

- [buffer~](buffer~.md)
- [buffir~](buffir~.md)
- [line~](line~.md)
