# mc.spike~

**Module:** msp · **Category:** MSP Analysis, Multichannel

> Report intervals of zero to non-zero transitions (multichannel)

`spike~` reports intervals of zero to non-zero transitions.

The `spike~` object is sample-accurate when Scheduler in Audio Interrupt is enabled. More details [here](sample_accurate_messages).

**Tags:** MSP, MSP Analysis

## Inlets

- **0** (signal): (signal) Input
- **1** (double): (float) Refractory period

## Outlets

- **0** (double): (float) Outputs interval on zero to non-zero transition

## Arguments

### refractory-period `int or float` *(optional)*

Refractory period

Sets the refractory period.

## Messages

### `bang`

Restart the refractory period countdown

`bang` will cause the object to restart the countdown of the refractory period from the time at which the `bang` was received.

### `ft1 time-in-ms`

Set the refractory period

In right inlet: Sets the refractory period, in milliseconds. When a signal transition is detected, this value sets the time, in milliseconds, during which no transitions are reported. After the refractory period has elapsed, the `spike~` object reports the next zero to non-zero signal transition. The default is 0.

### `in1 time-in-ms`

Set the refractory period

In right inlet: Converted to `float`

### `signal`

Signal to be analyzed

In left inlet: A signal to be analyzed. The `spike~` object analyzes an incoming signal and reports the interval, in milliseconds, between transitions between zero and non-zero signal values. You can specify a refractory period, which defines how soon after detecting a transition the `spike~` object will report the next instance.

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

- [change~](change~.md)
- [edge~](edge~.md)
- [zerox~](zerox~.md)
