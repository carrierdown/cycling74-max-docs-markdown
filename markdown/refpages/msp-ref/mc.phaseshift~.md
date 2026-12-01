# mc.phaseshift~

**Module:** msp · **Category:** MSP Filters, Multichannel

> Distort the phase of a signal (multichannel)

The `phaseshift~` object is a 2nd-order allpass filter.

The `phaseshift~` object provides a nonlinear delay time as a function of input frequency, emulating the phase shift elements found in analog phase shifter effects. Cascade several `phaseshift~` objects to create a more dramatic effect. Since phase shifting by itself is inaudible in most circumstances, usually you'll want to mix the output of `phaseshift~` with its input signal, so that frequency cancellations occur as the delayed signal is added to the original signal.

**Tags:** MSP, MSP Filters

## Inlets

- **0** (signal): (signal) Input
- **1** (signal/float): (signal/float) Frequency
- **2** (signal/float): (signal/float) Q

## Outlets

- **0** (signal): (signal) Output

## Arguments

### frequency `number` *(optional)*

Center frequency of the phase transition band

### q `number` *(optional)*

Q (bandwidth) of the phase transition band

## Messages

### `float frequency/Q`

Function depends on inlet

Middle inlet: frequency at which signals will be shifted by 180 degrees Right inlet: "Q" factor (steepness with which the phase shifts from 0 to 360 degrees)

### `clear`

Reset filter state to zero internal feedback

TEXT_HERE

### `signal`

Function depends on inlet

Left inlet: the signal to be shifted in phase Middle inlet: frequency at which signals will be shifted by 180 degrees Right inlet: "Q" factor (steepness with which the phase shifts from 0 to 360 degrees)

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

- [allpass~](allpass~.md)
- [comb~](comb~.md)
