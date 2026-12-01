# mc.subdiv~

**Category:** Multichannel

> Integer Subdivision of a Phasor (multichannel)

The `subdiv~` object evenly subdivides an input phasor signal into any integer number of output phasor signals.

The `subdiv~` object is sample-accurate when Scheduler in Audio Interrupt is enabled. More details [here](sample_accurate_messages).

**Tags:** MSP, MSP Functions

## Inlets

- **0** (signal): Phasor Input
  Drive a `subdiv~` object with a signal that ramps from 0 to 1.

## Outlets

- **0** (signal): Output
  Output phasor signals occurring at a rate that is an integer multiple of the input.
- **1** (signal): Step Number
  A constant signal corresponding to the current step number of the output (starting at 0).
- **2** (int):
  `subdiv~` 0 when the first step begins and continues outputting the step number as each output ramp begins. Note that these outputs are not synchronized with the audio signal.

## Arguments

### subdivisions `int`

Subdivisions

A typed-in argument sets the initial number of subdivisions of the input.

## Messages

### `int subdivisions`

Subdivisions

Sets the number of subdivisions (from 1 to 16384)

### `float subdivisions`

Converted to `int`

TEXT_HERE

### `signal`

Phasor Input

Drive a `subdiv~` object with a signal that ramps from 0 to 1.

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

## Attributes

### div `(int, get/set)`

*Subdivisions*

Subdivisions

Sets the number of subdivisions (from 1 to 16384)

### lockprob `(int, get/set)`

*Lock Probabilities*

Lock Probabilities

When `lockprob` is enabled, the cyclic probability pattern is locked to the cyclic duration pattern, so a probability decision is made per duration event. When `lockprob` is disabled, the probabilities follow the subdivided phasor output. Stated another way, when `lockprob` is disabled, the probabilities maintain their position within a cyclic duration pattern.

### pattern `(atom, get/set)`

*Pattern*

Pattern

Establishes a cyclic duration pattern that can modify the duration the phasor output of each step. Patterns consist of integers 1 and above, permitting you to break up the input into unequal durations. For example, if you are subdividing the input by 3, setting the `pattern` to `1 2`, which will output a phasor that takes 1/3 of the input time followed by a second phasor of 2/3 of the input time. Note that `subdiv~` does not support duration patterns that do not line up with the current input subdivision. As an example, a `pattern` of `2 2 2` will not produce expected results because the middle element crosses the point where the input resets. You can often avoid this limitation by increasing the subdvision and reducing the rate of the input phasor. In general, patterns can span multiples of the current subdivision and will work properly as long as they always reset when the input resets. For example, with a subdivision of 3, you will see expected results with a `pattern` of `2 1 1 2 1 1 1` because the output ramps will always reset when the input resets. If the `pattern` does not end at input reset boundary, it is padded with a last element. For example, if the subdivision is 5, setting the `pattern` to `1 2` will result in a third step of `2` before the pattern resets.

### prob `(atom, get/set)`

*Probabilities*

Probabilities

With the `prob` you can set a pattern of probabilities for each output ramp. Patterns consist of 0, 1, or a float between 0 and 1. When the pattern value is 0, the output of `subdiv~` will be a constant 0 for that step. When the pattern value is 1, the output of `subdiv~` is the normal phasor ramp. When the value is between 0 and 1, it is taken as a probability of the phasor occurring for that step. The pattern does not have to have the same length as the number of subdivisions. Example: a pattern of 0 1 0.5 will, over a cycle of three steps, never output the first time, always output the second time, and output the third step half the time. To clear the pattern (and always output every step), send the message `prob` the argument `none` or no arguments. When both `prob` probability pattern and a `pattern` duration multiplier pattern are in use, the `prob` pattern is consulted whenver a new step in the duration pattern is started.

### silentmode `(int, get/set)`

*Silent Step Output*

Silent Step Output

Determines index output for when phasor output is skipped

Values:
- `Hold Previous Step` — Don't change step number
- `Output -1` — Output -1

### syncupdate `(int, get/set)`

*Sync Updates to Subdivisiona*

Sync Updates to Subdivisiona

If `syncupdate` is enabled, changes to the subdivision value will only take effect when either the input or output resets, according to the value of the enum.

Values:
- `Off` — No Update Synchronization
- `Output Reset` — Update on Output Reset
- `Input Reset` — Update on Input Reset

## See Also

- [phasor~](phasor~.md)
- [kink~](kink~.md)
- [line~](line~.md)
- [mc.snowphasor~](mc.snowphasor~.md)
- [pong~](pong~.md)
- [rate~](rate~.md)
- [swing~](swing~.md)
- [wrap~](wrap~.md)
