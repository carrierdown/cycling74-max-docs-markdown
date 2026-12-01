# spike~

**Module:** msp · **Category:** MSP Analysis

> Report intervals of zero to non-zero transitions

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

## See Also

- [change~](change~.md)
- [edge~](edge~.md)
- [zerox~](zerox~.md)
