# mc.thresh~

**Module:** msp · **Category:** MSP Analysis, Multichannel

> Detect signal above a set level (multichannel)

Use the `thresh~` object to detect signals which exceed a specified level.

`thresh~` initially outputs a signal of 0. It outputs a signal of 1 when the input is equal or greater than a set "high" threshold, until it goes below the reset or "low" threshold, at which point the 0 signal is output again. If the low and high thresholds are the same, a reset occurs when the signal is less than the threshold value. Otherwise, a reset occurs when the signal is less than or equal to the low threshold. The low and high thresholds can be specified as arguments, via floats in the middle and right inlets, or as signals in the middle and right inlets.

**Tags:** MSP, MSP Analysis

## Inlets

- **0** (signal): (signal) Input
- **1** (signal/float): (signal/float) Low Threshold
- **2** (signal/float): (signal/float) High Threshold

## Outlets

- **0** (signal): (signal) Output

## Arguments

### low/reset-threshold `float`

Set the reset or low threshold level

The first argument specifies the reset or low threshold level. If no argument is present, the reset level is `0`. If only one argument is present, it specifies the reset level, and the set level is `0`.

### high/set-threshold `float`

Set the set or high threshold level

The second argument specifies the set or high threshold level. If no argument is present, the set level is `0`.

## Messages

### `int ARG_NAME_0`

TEXT_HERE

### `float reset/set-threshold`

Function depends on inlet

In middle inlet: Sets the lower ("reset") threshold level for the input signal. When a sample in the input signal is greater than or equal to the upper ("set") level, `thresh~` sends out a signal of `1` until a sample in the input signal is less than or equal to this reset level. In right inlet: Sets the upper ("set") threshold level for the input signal. When the input is equal to or greater than this value, `thresh~` sends out a signal of `1`.

### `list reset/set-thresholds`

Set Low and High Thresholds

A two element list of floats sent to the middle inlet will set the value of the low and high thresholds.

### `signal`

Signal for level detection

In left inlet: A signal whose level you want to detect.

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

- [>~](>~.md)
- [change~](change~.md)
- [edge~](edge~.md)
