# mc.freqshift~

**Module:** msp · **Category:** MSP Modifiers, Multichannel

> Time-domain frequency shifter (multichannel)

`freqshift~` is a time-domain frequency shifter (also known as a single-sideband ring modulator).

**Tags:** MSP, MSP Modifiers

## Inlets

- **0** (signal): (signal) Audio Signal to be Shifted
- **1** (signal/float): (signal/float) Amount of Frequency Shift (Hz)

## Outlets

- **0** (signal): (signal) Frequency-shifted Signal (Positive Sideband)
- **1** (signal): (signal) Frequency-shifted Signal (Negative Sideband)

## Arguments

### frequency-shift `float` *(optional)*

Frequency shift

A numerical argument will be used as the frequency shift in Hertz. The default is zero.

### frequency-shift `int`

Frequency shift

A numerical argument will be used as the frequency shift in Hertz. The default is zero. `.`

## Messages

### `int frequency-shift`

Set the frequency shift amount

In right inlet: Converted to `float`. A number value in the right inlet will be used as a frequency amount in Hertz by which the left input signal will be shifted.

### `float frequency-shift`

Set the frequency shift amount

In right inlet: a float in the right inlet will be used as a frequency amount in Hertz by which the left input signal will be shifted.

### `clear`

Clear the sample memory

Clears sample memory (in case the filter is blown up).

### `resetphase`

Reset phase

Resets the phase of the two cycles that modulate the sidebands of the incoming signal.

### `signal`

Function depends on inlet

In left inlet: The signal present at the left inlet is frequency-shifted by the argument or value given in the right inlet. In right inlet: a signal in the right inlet will be used as a frequency amount in Hertz by which the left input signal will be shifted.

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

- [fbinshift~](fbinshift~.md)
- [gizmo~](gizmo~.md)
- [hilbert~](hilbert~.md)
