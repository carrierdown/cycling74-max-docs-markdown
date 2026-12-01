# stepdiv~

> Generate Phasors for Each Step of a Function

The `stepdiv~` object produces a signal output consisting of a sequence of phasors according to the delta times in a breakpoint function list produced by the `function` object. When a phasor signal is connected to the left inlet, `stepdiv~` subdivides the phasor according to the relative times of the breakpoints. When no signal input is connected, `stepdiv~` produces phasors over the specified delta times. Connect the left and right outputs of `stepdiv~` to `stepfun~` to generate the actual function data.

**Tags:** MSP

## Inlets

- **0** (signal): Input
  Phasor input

## Outlets

- **0** (signal): Output
  A sequence of phasors that ramp over the time of each step of a function
- **1** (signal): Step Number
  The step number (starting at 0) corresponding to the current ramp output

## Messages

### `bang`

Start the phasor output

When a signal is not connected to the input, a `bang` messages starts the phasor output. If the `loop` attribute is enabled, output will restart from the beginning after all steps of the function have been sent out. The start of the output is sample-accurate when scheduler in audio interrupt is enabled.

### `int ARG_NAME_0`

In left inlet: converted to `float` In right inlet: if no signal inlet is connected, sets the current step number

TEXT_HERE

### `float ARG_NAME_0`

In left inlet: sets a pattern of one step with the specified time.

TEXT_HERE

### `list ARG_NAME_0`

Set function

A list is interpreted as a breakpoint function in `line~` format as produced by `function`. The time values are used for absolute or relative phasor durations.

### `signal`

Phasor input

If a signal is connected, `stepdiv~` divides the input phasor into a sequence of output phasors whose duration time reflects the time of each step as a proportion of the entire function. For example, times of 50 and 25 would produce two phasors; the first will last the first 2/3 of the input phasor duration and the second the final 1/3.

### `what ARG_NAME_0`

Define phasor sequence with absolute values

The message `what` followed a one or more numbers, creates a sequence of phasors defined by treating the values as offsets from the beginning rather than delta times. For example `what 0.25 0.5 0.75` will generate a sequence of three phasors that will reset at 25%, 50%, and 75% of the input phasor.

## Attributes

### curvemode `(int, get/set)`

*Curve Mode*

Curve Mode

Determine how list input is interpreted

Default: `2`

Values:
- `Off` — No curve data
- `On` — Always interpret curve data
- `Auto` — Use connected function object's curve mode

### loop `(int, get/set)`

*Loop*

Loop

When there is no signal input to `stepdiv~` the `loop` attribute, if enabled, loops the phasor sequence once it has been triggered with a `bang` message.

### pattern `(atom, get/set)`

*Delta Times*

Delta Times

You can set the relative or absolute durations of each output phasor~ by assigning one or more times to the `pattern` attribute. The `pattern` is also set via the `list` and `what` messages.

### syncupdate `(int, get/set)`

*Sync Update*

Sync Update

When `syncupdate` is enabled, changes to the `pattern` do not take effect until the input phasor resets (if a signal is connected to the left inlet) or the output sequence completes (if no signal is connected).

## See Also

- [stepfun~](stepfun~.md)
- [phasor~](phasor~.md)
- [subdiv~](subdiv~.md)
- [function](function.md)
- [shape~](shape~.md)
