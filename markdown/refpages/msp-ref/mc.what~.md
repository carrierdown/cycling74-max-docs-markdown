# mc.what~

**Category:** Multichannel

> Generate Impulses for a List of Audio Values (multichannel)

The `what~` object generates an impulse -- a signal value of 1 for one sample -- when its input signal crosses a value threshold. The object accepts a list of threshold values and will generate impulses for all of them. Connect a `phasor~` to `what~` to create a repeating rhythm. For example, when sending in a list of `0 0.25 0.5 and 0.75`, `what~` will output an impulse four times for each `phasor~` ramp.

The `what~` object is sample-accurate when Scheduler in Audio Interrupt is enabled. More details [here](sample_accurate_messages).

**Tags:** MSP

## Inlets

- **0** (signal): Input
  A signal containing or ramping through values you want to detect

## Outlets

- **0** (signal): Impulse if Values Detect, 0 Otherwise
  `what` outputs 0 until it detects a matching value in its input, then it outputs 1 for one sample.
- **1** (int): Index of Matched Item

## Arguments

### values `list` *(optional)*

One or more values to detect

If one or more values are arguments to `what~` they define the initial list of values.

## Messages

### `int ARG_NAME_0`

Define a single value

An `int` sets a single value to detect, replacing any existing values.

### `float ARG_NAME_0`

Define a single value

An `float` sets a single value to detect, replacing any existing values.

### `list ARG_NAME_0`

Define values to detect

`list` sets the new values to detect, replacing any existing values. A list message is alternative to setting the `matches` attribute. If `syncupdate` is enabled, the new values are not used until the input phasor resets.

### `clear`

Clear list of values

The `clear` message removes all values that have been added to the what~ object. If `syncupdate` is enabled, the values are not cleared until the input phasor resets.

### `signal`

Input Signal

The input signal used for theshold analysis, usually a `phasor`, though any signal can be used.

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

### matches `(atom, get/set)`

*List of Values to Detect*

List of Values to Detect

Sets the values to detect

### syncupdate `(int, get/set)`

*Sync Value Changes*

Sync Value Changes

When `syncupdate` is enabled, messages to change the values to detect do not take effect until the input phasor resets. A *reset* is defined as a direction reversal in the signal.

### triggermode `(int, get/set)`

*Trigger Mode*

Trigger Mode

Determines how `what~` matches values in the signal input.

Default: `2`

Values:
- `Ascending` — Detect value in an ascending ramp
- `Descending` — Detect value in an descending ramp
- `Ascending or Descending` — Detect value in an asecending or descending ramp
- `Equals` — Detect exact value

## See Also

- [click~](click~.md)
- [edge~](edge~.md)
- [delta~](delta~.md)
- [phasor~](phasor~.md)
- [sah~](sah~.md)
- [stash~](stash~.md)
- [where~](where~.md)
