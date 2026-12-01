# deltaclip~

**Module:** msp · **Category:** MSP Modifiers

> Limit changes in signal amplitude

`deltaclip~` limits the change between samples in an incoming signal. It is similar to the `clip~` object, but it limits amplitude changes with respect to slope rather than amplitude.

**Tags:** MSP, MSP Modifiers

## Inlets

- **0** (signal): (signal) Input
- **1** (double): (float) Delta min
- **2** (double): (float) Delta max

## Outlets

- **0** (signal): (signal) Output

## Arguments

### minimum-slope-value `float` *(optional)*

Minimum slope value

Initial minimum slope value for the rate of change of the output signal. If no argument is supplied, the minimum limit is initially set to `0`. If a signal is connected to the middle inlet, the corresponding argument is ignored.

### minimum and maximum-slope-values `float` *(optional)*

Maximum slope value

Initial maximum slope value for the rate of change of the output signal. If no argument is supplied, the maximum limit is initially set to `0`. If a signal is connected to the right inlet, the corresponding argument is ignored.

## Messages

### `int minimum and maximum-slope-value`

Function depends on inlet

In middle inlet: Minimum slope for the rate of change of the output signal. The minimum slope is typically negative. In right inlet: Maximum slope for the rate of change of the output signal. The maximum slope is typically positive.

### `float minimum and maximum-slope-value`

Function depends on inlet

In middle inlet: Minimum slope for the rate of change of the output signal. The minimum slope is typically negative. In right inlet: Maximum slope for the rate of change of the output signal. The maximum slope is typically positive.

### `ft1 minimum-slope-value`

Set the minimum slope value

In middle inlet: Minimum slope for the rate of change of the output signal. The minimum slope is typically negative.

### `ft2 maximum-slope-value`

Set the maximum slope value

In right inlet: Maximum slope for the rate of change of the output signal. The maximum slope is typically positive.

### `reset`

Reset minimum/maximum slope values

Resets the minimum and maximum slope values to the default value of 0.

### `signal`

In left inlet: Any signal

In left inlet: Any signal.

## See Also

- [clip~](clip~.md)
