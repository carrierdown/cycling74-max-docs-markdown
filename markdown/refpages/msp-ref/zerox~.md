# zerox~

**Module:** msp · **Category:** MSP Analysis

> Detect zero crossings

`zerox~` functions as a zero-crossing counter or transient detector.

**Tags:** MSP, MSP Analysis

## Inlets

- **0** (signal): (signal) Input

## Outlets

- **0** (signal): (signal) Number of Zero-Crossings per Signal Vector
- **1** (signal): Clicks at Zero-Crossings

## Arguments

### click-volume `float` *(optional)*

Click output volume

Sets the output volume for the click sent out the right outlet. Volume values are in the range 0.0-1.0. The default value is 1.0.

## Messages

### `set output-volume (0.0 through 1.0)`

Set click output volume for the click

In left inlet: The word `set`, followed by a floating-point number in the range 0.0-1.0, sets the volume of the click (impulse) sent out the right outlet. The default value is 1.0.

### `signal`

Signal to analyze

In left inlet: A signal to be analyzed.

## See Also

- [change~](change~.md)
- [edge~](edge~.md)
- [spike~](spike~.md)
