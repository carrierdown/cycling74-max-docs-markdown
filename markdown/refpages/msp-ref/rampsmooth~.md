# rampsmooth~

**Module:** msp · **Category:** MSP Modifiers

> Smooth an incoming signal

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
