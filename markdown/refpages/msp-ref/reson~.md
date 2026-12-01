# reson~

**Module:** msp · **Category:** MSP Filters

> Resonant bandpass filter

Use the `reson~` object when you need a resonant bandpass filter.

`reson~` implements the following filter equation: y[n] = a0 * (x[n] - r * x[n-2]) + b1 * y[n-1] + b2 * y[n-2] where r, b1, and b2 are parameters calculated from the input center frequency cf and Q. Q = cf/bandwidth. Inputs can be floats or signals.

**Tags:** MSP, MSP Filters

## Inlets

- **0** (signal): (signal) Input to Filter
- **1** (signal/float): (signal/float) Input Gain
- **2** (signal/float): (signal/float) Center Frequency
- **3** (signal/float): (signal/float) Q (Resonance)

## Outlets

- **0** (signal): (signal) Filtered Output

## Arguments

### initial-gain `float` *(optional)*

Initial gain for filter

Sets the initial gain. The default value is 0.

### center-frequency `float` *(optional)*

Center frequency for filter

Sets the initial center frequency for the filter. The default value is 0.

### Q `float` *(optional)*

Q for filter

Sets the initial Q value for the filter. The default value is 0.01.

## Messages

### `int initial-gain center-frequency Q`

Set filter parameters

An `int` can be sent in the three right inlets to change the filter-gain, center-frequency, and Q. If a signal is connected to one of the inlets, a number received in that inlet is ignored.

### `float initial-gain center-frequency Q`

An `int` or `float` can be sent in the three right inlets to change the filter-gain, center-frequency, and Q

`float` can be sent in the three right inlets to change the filter-gain, center-frequency, and Q. If a signal is connected to one of the inlets, a number received in that inlet is ignored.

### `list initial-gain center-frequency Q`

Use a list to set filter parameters

In left inlet: The first number sets the filter-gain. The second number sets the filter center-frequency. The third number sets the filter-Q. If any of the inlets corresponding to these parameters have signals connected, the corresponding value in the list is ignored.

### `clear`

Clear filter memory

Clears the filter's memory. Since `reson~` is a recursive filter, this message may be necessary to recover from blowups.

### `signal`

Function depends on inlet

In left inlet: Any signal to be filtered. In left-middle inlet: Sets the bandpass filter gain. This value should generally be less than 1. In right-middle inlet: Sets the bandpass filter center frequency in hertz. In right inlet: Sets the bandpass filter "Q"-roughly, the sharpness of the filter - where Q is defined by the center-frequency divided by the filter-bandwidth. Useful Q values are typically between 0.01 and 500.

## Attributes

### cf `(float, get/set)`

*Center Frequency*

Center Frequency

The center frequency for the filter, in hertz.

### gain `(float, get/set)`

*Input Gain*

Input Gain

Sets the bandpass filter gain. This value should generally be less than 1.

### q `(float, get/set)`

*Q (Resonance)*

Q (Resonance)

Sets the bandpass filter resonance, or "Q." Roughly, this is the sharpness of the filter, where Q is defined by the center-frequency divided by the filter-bandwidth. Useful Q values are typically between 0.01 and 500.

## See Also

- [biquad~](biquad~.md)
- [comb~](comb~.md)
- [cross~](cross~.md)
- [onepole~](onepole~.md)
- [lores~](lores~.md)
- [reson~](reson~.md)
- [svf~](svf~.md)
