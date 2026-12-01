# mc.lores~

**Module:** msp · **Category:** MSP Filters, Multichannel

> Resonant lowpass filter (multichannel)

`lores~` implements an inexpensive lowpass with an adjustment that lets you add a specified resonance. The middle inlet sets a kind of cutoff frequency, but the sharpness of the filter depends on the resonance passed in through the right inlet (0 is a little bit sharp and 1 as sharp as possible).

**Tags:** MSP, MSP Filters

## Inlets

- **0** (signal): (signal) Input
- **1** (signal/float): (signal/float) Cutoff Frequency
  sets the cutoff frequency of the filter
- **2** (signal/float): (signal/float) Resonance Control (0-1)
  sets the resonance value of the filter

## Outlets

- **0** (signal): (signal) Output

## Arguments

### cutoff `number` *(optional)*

Set the filter cutoff

A number sets the initial cutoff frequency. The default value is 0. If a signal is connected to the inlet, the argument corresponding to the inlet is ignored.

### resonance `number` *(optional)*

Set the filter resonance

A number sets the filter resonance. The default value is 0. If a signal is connected to the inlet, the argument corresponding to the inlet is ignored. A resonance of 0 is a little bit sharp and 1 is as sharp as possible.

## Messages

### `int cutoff-frequency/resonance`

Function depends on inlet

An `int` can be sent in the middle or right inlets to change the cutoff frequency or resonance. If a signal is connected one of the inlets, a number received in that inlet is ignored. A resonance of 0 is a little bit sharp and 1 is as sharp as possible.

### `float cutoff-frequency/resonance`

Function depends on inlet

`float` can be sent in the middle or right inlets to change the cutoff frequency or resonance. If a signal is connected one of the inlets, a number received in that inlet is ignored. A resonance of 0 is a little bit sharp and 1 is as sharp as possible.

### `clear`

Clear the filter memory

Clears the filter's memory. Since `lores~` is a recursive filter, this message may be necessary to recover from blowups.

### `signal`

Function depends on inlet

In left inlet: Any signal to be filtered. In middle inlet: Sets the lowpass filter cutoff frequency. In right inlet: Sets a "resonance factor" between 0 (minimum resonance) and 1 (maximum resonance). Values very close to 1 may produce clipping with certain types of input signals.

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

### cutoff `(float, get/set)`

*Cutoff Frequency*

Sets the initial cutoff frequency.

### resonance `(float, get/set)`

*Resonance*

Sets the filter resonance. A resonance of 0 is a little bit sharp and 1 is as sharp as possible.

## See Also

- [biquad~](biquad~.md)
- [buffir~](buffir~.md)
- [comb~](comb~.md)
- [cross~](cross~.md)
- [onepole~](onepole~.md)
- [svf~](svf~.md)
- [reson~](reson~.md)
