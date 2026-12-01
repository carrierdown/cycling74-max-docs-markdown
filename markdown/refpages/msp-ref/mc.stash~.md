# mc.stash~

**Category:** Multichannel

> Store and Recall Audio Signal Values (multichannel)

Use the `stash~` object to store and recall a buffer of signal values. In one mode, `stash~` can perform sample-and-hold operations on an input signal but unlike the `sah~`, `stash~` reads from a buffer rather than holds a single sample. `stash~` can be a simple interpolating lookup table or audio-rate step sequencer.

**Tags:** MSP

## Inlets

- **0** (signal, float): Input
  Values from a signal are captured when `store~` triggers a write. Float values are written to the object's buffer at the current write index.
- **1** (signal, float): Sample Trigger
  In the second inlet, a signal can trigger a sample capture. A float sets the threshold level for signal capture.
- **2** (signal, float): Advance Trigger or Index
  In the third inlet, a signal triggers advancing the playback to the next value in the buffer according to the current playback direction, or serves as an index into the buffer for table-based playback. A float sets the threshold level for advancing to the next value.
- **3** (signal, float): Write Index
  In the right inlet, both a signal and float set the position (write index) where the next input value will be stored.

## Outlets

- **0** (signal): Output
  The left outlet produces a signal of stepped or interpolated values from the buffer.
- **1** (signal): Index
  The right outlet outputs the buffer index for the current value of the left outlet.

## Arguments

### sample-thresh `float` *(optional)*

Sampling Threshold

If present, a `float` sets the initial threshold value for writing a signal value into the buffer (`samplelevel`).

### advance-thresh `float` *(optional)*

Advance Threshold

If a second `float` argument is present, it sets the initial threshold value for advancing to the next value in the buffer (`advancelevel`).

## Messages

### `bang`

Function depends on inlet

In left inlet: the `bang` message does nothing. In second inlet: if there is a signal connected to the left inlet and there is *not* a signal connected to the second inlet, a `bang` in the second inlet causes the first sample of the next signal vector to be captured according to the current `writemode`. In third inlet: if there is not a signal connected to the third inlet, a `bang` advances the output. In right inlet: advances the index used for writing samples either for a `float` in the left inlet or when there isn't a signal connected to the right inlet.

### `int ARG_NAME_0`

Converted to `float`

TEXT_HERE

### `float ARG_NAME_0`

Function depends on inlet

In left inlet: the value is written to the buffer at the current write index. In second inlet: sets the threshold value for capturing signals connected to the left inlet (`samplelevel`). In third inlet: sets the threshold value for a signal connected to the third inlet to advance the output (`advancelevel`). In right inlet: if a signal is *not* connected to this inlet, sets the current index for writing into the buffer for signal capture. A number in the right inlet also sets the index used to store a `float` sent to the left inlet.

### `list ARG_NAME_0`

In left inlet: sets the buffer contents and size

`list` received in the left inlet sets the contents of the buffer and sets its size to the length of the list. The maximum length of the list that will be used is set by the `maxsize` attribute.

### `signal`

Function depends on inlet

In left inlet: signal values are captured to the buffer In second inlet: used to trigger capturing values from the signal connected to the left inlet In third inlet: depending on the setting of the `mode` attribute, a connected signal triggers advancing to the next item in the output buffer or is used as an index into the buffer to determine the output. In right inlet: sets the write index used when capturing signal values.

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

### advancelevel `(float, get/set)`

*Advance Level*

Advance Level

Sets the signal value that will trigger advancing the output to the next value in the buffer. The `advancelevel` value applies when the `advancetriggermode` attribute is set to Ascending, Descending, or Ascending or Descending).

### advancetriggermode `(int, get/set)`

*Advance Trigger Mode*

Advance Trigger Mode

Determines how a signal connected to the third inlet is interpreted for changing the signal output of `stash~` when it is advancing to the next value in the buffer when `mode` is set to 0 (`Next`).

Default: `0`

Values:
- `Ascending` — Detect value in an ascending ramp
- `Descending` — Detect value in an descending ramp
- `Ascending or Descending` — Detect value in an asecending or descending ramp
- `Equals` — Detect exact value
- `Zero-to-Nonzero` — Detect zero to non-zero transition
- `Nonzero-to-Zero` — Detect non-zero to zero transition
- `Phase`

### dir `(int, get/set)`

*Advance Direction*

Advance Direction

Sets the direction in which `stash` advances through its buffer when `mode` is set to 0 (`Next`).

Values:
- `Forward` — Loop forwards
- `Reverse` — Loop backwards
- `Random` — Choose index randomly with repetitions allowed
- `Urn` — Choose index randomly without repetitions

### duration `(atom_long, get/set)`

*Output Duration in Samples*

Output Duration in Samples

When the `duration` attribute is a non-zero value, the output signal remains at its new value for that number of samples, then resets to 0. Set `duration` to 1 to generate impulses. When `duration` is 0, the output value is held constant.

Default: `0`

### extend `(int, get/set)`

*Index Outside Buffer Handling*

Index Outside Buffer Handling

The `extend` attribute controls how `stash~` responds when an input index value (either signal or float) is less than zero or greater than the buffer size.

Values:
- `Zero` — Output zero
- `Extend` — Output lowest or highest values
- `Wrap` — Wrap index
- `Ignore` — Don't change output

### interp `(int, get/set)`

*Interpolation Mode*

Interpolation Mode

Determines the interpretation of non-integer index values from signals or the `index` attribute.

Values:
- `None` — Truncate index value
- `Linear` — Linear interpolation
- `Round` — Rounding

### maxsize `(int, get/set)`

*Max Buffer Size*

Max Buffer Size

Sets the maximum buffer size. Note that `maxsize` can only be changed when the `stash~` object is created as a typed-in argument. The default buffer size is 1000.

### mode `(int, get/set)`

*Advance Mode*

Advance Mode

Sets how the signal connected to the third inlet determines the buffer index of the output value.

Values:
- `Next` — Advance to the next value
- `Index` — Output the value at the specified index
- `Normalized Index` — Output the value at a normalized index

### samplelevel `(float, get/set)`

*Sampling Level*

Sampling Level

Sets the signal value that will trigger sampling the signal connected to the left input. The `samplelevel` value applies when the `sampletriggermode` attribute is set to Ascending, Descending, or Ascending or Descending).

### sampletriggermode `(int, get/set)`

*Sample Trigger Mode*

Sample Trigger Mode

Determines how a signal connected to the second inlet is interpreted for capturing the value of a signal connected to the left inlet. The `sampletriggermode` applies when the `writemode` is set to Next.

Default: `0`

Values:
- `Ascending` — Detect value in an ascending ramp
- `Descending` — Detect value in an descending ramp
- `Ascending or Descending` — Detect value in an asecending or descending ramp
- `Equals` — Detect exact value
- `Zero-to-Nonzero` — Detect zero to non-zero transition
- `Nonzero-to-Zero` — Detect non-zero to zero transition
- `Phase`

### size `(int, get/set)`

*Size*

Size

Sets the buffer size, which can range from 1 to the value of `maxsize`. Note: a `list` received in the left inlet sets the `size` to the size of the list.

### writemode `(int, get/set)`

*Write Mode*

Write Mode

The `writemode` attribute controls how the signal connected to the left inlet is captured (sampled). There are two aspects to capturing a signal: when it happens, and where the sample goes once it is captured. Logically, if you want to continue capturing to the same index, you need another signal that changes, because the index signal is not changing so it cannot provide triggering information.

Values:
- `Next` — Advance to the next index using second inlet
- `Index` — Set buffer index for signal capture
- `Normalized Index` — Set normalized buffer index for signal capture
