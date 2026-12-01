# peakamp~

**Module:** msp · **Category:** MSP Analysis, MSP Modifiers

> Report the maximum amplitude of a signal

Use the `peakamp~` object to monitor an incoming signal and reports the absolute value of the peak amplitude of the signal it has received since the last time it was reported.

The `peakamp~` object is sample-accurate when Scheduler in Audio Interrupt is enabled. More details [here](sample_accurate_messages).

**Tags:** MSP, MSP Analysis, MSP Modifiers

## Inlets

- **0** (signal): (signal) any signal, (bang) report peak amplitude
- **1** (int): (int) reporting interval

## Outlets

- **0** (float): (float) peak amplitude of input

## Arguments

### ms-output-interval `int` *(optional)*

Set internal clock interval

Sets the internal clock interval, in milliseconds. If it is 0, the internal clock is not used, so `peakamp~` will only output data when it receives a bang message. If it is non-zero, `peakamp~` will repeatedly send out the peak amplitude received in that interval of time. By default, the interval is 0.

## Messages

### `bang`

Report the peak amplitude

In left inlet: Sends out a report of the greatest (absolute value) signal amplitude received since the previous report.

### `ft1 output-interval`

Set the polling interval

In right inlet: Sets the interval in milliseconds for an internal clock that triggers the automatic output of peak amplitude values from the input signal. If the interval is 0, the clock stops. If it is a positive integer, the interval changes the rate of data output. Time intervals shorter than the duration of one signal vector may be specified, but the peak amplitude will be checked only once per vector.

### `in1 output-interval`

Set the polling interval

In right inlet: Sets the interval in milliseconds for an internal clock that triggers the automatic output of peak amplitude values from the input signal. If the interval is 0, the clock stops. If it is a positive integer, the interval changes the rate of data output. Time intervals shorter than the duration of one signal vector may be specified, but the peak amplitude will be checked only once per vector.

### `signal`

In left inlet: Signal to be evaluated for its peak amplitude

In left inlet: Signal to be evaluated for its peak amplitude.

## Attributes

### interval `(float, get/set)`

*Reporting Interval*

Reporting Interval

Sets the reporting interval, in milliseconds. This is the same functionality as the `ms-output-interval` argument. If the `interval` is 0, the internal clock is not used, so `peakamp~` will only output data when it receives a bang message. If it is non-zero, `peakamp~` will repeatedly send out the peak amplitude received in that interval of time. By default, the interval is 0.

### signed `(int, get/set)`

*Signed Mode*

Signed Mode

When the `signed` attribute is set to 1, the peak amplitude of the incoming signal in the specified interval is reported, rather than the absolute value of the peak amplitude.

## See Also

- [meter~](meter~.md)
- [levelmeter~](levelmeter~.md)
- [snapshot~](snapshot~.md)
- [loudness~](loudness~.md)
- [average~](average~.md)
- [avg~](avg~.md)
