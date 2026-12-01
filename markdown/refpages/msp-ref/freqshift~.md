# freqshift~

**Module:** msp · **Category:** MSP Modifiers

> Time-domain frequency shifter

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

## See Also

- [fbinshift~](fbinshift~.md)
- [gizmo~](gizmo~.md)
- [hilbert~](hilbert~.md)
