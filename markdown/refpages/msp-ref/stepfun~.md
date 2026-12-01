# stepfun~

> Generate a Function Sequenced by Input Phasors

The `stepfun~` object generates a breakpoint function whose timing is determined by a seqeuence of input phasor ramps. If the input ramps are non-linear, the output of `stepfun~` will be similarly non-linear.

**Tags:** MSP

## Inlets

- **0** (signal): Input
  Phasor input sequence
- **1** (signal, int): Step Number
  If an input signal is connected to the right inlet of `stepfun~`, it determines the step number to use for the function output. Typically you would connect the right outlet of `stepdiv~` to the right inlet of `stepfun~` to keep the two objects in sync. If no signal inlet is connected the right inlet can be used to change the step number, and the functon output advances to the next step and/or resets back to the beginning each time the input phasor resets.

## Outlets

- **0** (signal): Output
  A breakpoint function ramping between the current sequence of values (set via the `list` message or via the `pattern` attribute).
- **1** (signal): Step Number
  A constant signal that reflects the current step number in the sequence of values.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Reset sequence

`bang` resets the sequence step to the beginning

### `int ARG_NAME_0`

Define sequence or set step number

In left inlet: converted to `float` In right inlet: sets the current step number; this message has no effect if a signal is connected to the right inlet.

### `float ARG_NAME_0`

Define sequence

`float` received in the left inlet sets the sequence to a single constant value; if a `float` is followed by a list, it will be interpreted as the initial value of the sequence reflecting the convention of the breakpoint function format sent by the `function` object.

### `list ARG_NAME_0`

Set function output sequence

`list` sets the sequence of output values; if the list has curve data and the `curvemode` attribute is set to parse curve values, the curve parameter will also be set for the corresponding step. The curve parameter varies between -1 and 1, a value of 0 means no curve. For more information see the `function` object.

### `signal`

In left inlet: Phasor sequence input In right inlet: Step number

### `step ARG_NAME_0`

Sets the current step number

The message `step` followed by a number sets the current step. Steps are numbered starting at 0. If a signal is connected to the right inlet, the `step` message has no effect.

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

### curvepattern `(atom, get/set)`

*Curve Parameters*

Curve Parameters

An optional sequence of curve parameters for each step

### pattern `(atom, get/set)`

*Values*

Values

The sequence of output values; `stepfun~` will generate ramps between these values.

### syncupdate `(int, get/set)`

*Sync Update*

Sync Update

When `syncupdate` is enabled, changes to the `pattern` do not take effect until either the input resets or output sequence completes.

Values:
- `Off` — Change Immediately
- `Input Reset` — Change When Input Resets
- `After End Step` — Change When Output Sequence Completes

## See Also

- [stepdiv~](stepdiv~.md)
- [function](function.md)
- [phasor~](phasor~.md)
- [subdiv~](subdiv~.md)
- [shape~](shape~.md)
