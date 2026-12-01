# mc.sah~

**Category:** Multichannel

> Sample and hold a signal (multichannel)

Use `sah~` to capture ("sample") and output ("hold") a value from an input signal whenever a trigger signal satisfies a threshold value according to one of several trigger conditions. The default trigger mode (Ascending) requires the signal to go from being at or below the threshold value to above it. At the moment the trigger condition is satisfied, the input signal is sampled and "held" until the trigger condition is satisfied again, at which point the input is sampled again. Generally this allows one signal to be synchronized to the behavior of another.

**Tags:** MSP Generators

## Inlets

- **0** (signal): Values To Sample, double Sets Trigger Threshold
- **1** (signal): Trigger Input

## Outlets

- **0** (signal): Output

## Arguments

### initial-trigger-value `number` *(optional)*

Initial trigger value

## Messages

### `float ARG_NAME_0`

Set trigger threshold value

TEXT_HERE

### `signal`

Function depends on inlet

In left inlet: A signal to be sampled. When the trigger signal (in the right inlet) satisfies the current trigger condition, the signal in the left inlet is sampled and its value is sent out as a constant signal value. In right inlet: The trigger signal.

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

### duration `(atom_long, get/set)`

*Output Duration in Samples*

Output Duration in Samples

Normally the signal output of `sah~` remains constant. With a non-zero value for `duration` any new non-zero value will remain constant for a specified number samples, after which it will be 0.

Default: `0`

### thresh `(float, get/set)`

*Threshold Value*

Threshold Value

Sets the value of the trigger signal used to cause the input signal to be sampled and output.

Default: `0.`

### triggermode `(int, get/set)`

*Trigger Mode*

Trigger Mode

Determines how `sah~` analyzes the trigger signal to cause the input to be sampled and output. The classic (and default) `triggermode` is 0 (Ascending).

Default: `0`

Values:
- `Ascending`
- `Descending`
- `Ascending or Descending`
- `Equals` — TEXT_HERE
- `Zero-to-Nonzero`
- `Nonzero-to-Zero` — TEXT_HERE
- `Phase`

## See Also

- [gate~](gate~.md)
- [phasor~](phasor~.md)
- [stash~](stash~.md)
- [thresh~](thresh~.md)
- [what~](what~.md)
