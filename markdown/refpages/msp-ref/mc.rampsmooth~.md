# mc.rampsmooth~

**Module:** msp · **Category:** MSP Modifiers, Multichannel

> Smooth an incoming signal (multichannel)

Smooths an incoming signal across n samples. Each time an incoming value changes, it begins a linear ramp to reach this value.

**Tags:** MSP, MSP Modifiers

## Inlets

- **0** (signal): (signal) Input
- **1** (signal, int): Ramp up
- **2** (signal, int): Ramp down

## Outlets

- **0** (signal): (signal) Smoothed result

## Arguments

### ramp-up-samples `int` *(optional)*

Number of samples for ramp-up

### ramp-down-samples `int` *(optional)*

Number of samples for ramp-down

## Messages

### `int ramp-up/down-value`

Set the ramp up/down value

In middle inlet: Use an `int` to set the ramp-up value. In right inlet: Use an `int` to set the ramp-down value.

### `float ramp-up/down-value`

Set the ramp up/down value

In middle inlet: Use a `float` to set the ramp-up value. In right inlet: Use a `float` to set the ramp-down value.

### `ramp sample-count`

Set smoothing sample count

Specifies the number of samples over which a signal will be smoothed. Each time an incoming value changes, the `rampsmooth~` object begins a linear ramp of the specified number of samples to reach the new value. The default value is `0`.

### `signal`

A signal to be smoothed

In left inlet: Each time an incoming value changes, the object begins a linear ramp over a specified number of samples to reach the new value. In middle inlet: Use a signal to set the ramp-up value. In right inlet: Use a signal to set the ramp-down value.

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

### rampdown `(int, get/set)`

*Ramp Down Samples*

Ramp Down Samples

Specifies the number of samples over which a signal will be smoothed when an incoming value less than the current value arrives.

Default: `1`

### rampup `(int, get/set)`

*Ramp Up Samples*

Ramp Up Samples

Specifies the number of samples over which a signal will be smoothed when an incoming value greater than the current value arrives.

Default: `1`

## See Also

- [line~](line~.md)
- [slide~](slide~.md)
