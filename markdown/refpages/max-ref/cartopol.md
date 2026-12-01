# cartopol

**Module:** max · **Category:** Math

> Convert cartesian to polar coordinates

Converts a cartesian-coordinate pair consisting of real and imaginary values into a polar-coordinate pair consisting of distance and angle values.

**Tags:** Max, Math

## Inlets

- **0**: real/x input
- **1**: imaginary/y input

## Outlets

- **0**: amplitude/alpha output
- **1**: phase/theta output

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output most recent values

`bang` will output the most recently stored coordinate pair conversion.

### `int coordinate`

Convert cartesian value

Converted to float.

### `float coordinate`

Convert cartesian value

In left inlet: The x coordinate of a Cartesian pair to be converted into a polar coordinate pair consisting of distance and angle values. When used in an audio context, the value represents the real part of a frequency domain value to be converted into a polar coordinate pair consisting of amplitude and phase values. In right inlet: The y coordinate of a Cartesian pair to be converted into a polar coordinate pair consisting of distance and angle values. When used in an audio context, the value represents the imaginary part of a frequency domain value to be converted into a polar coordinate pair consisting of amplitude and phase values.

## See Also

- [atan2](atan2.md)
- [lcd](lcd.md)
- [poltocar](poltocar.md)
- [pow](pow.md)
