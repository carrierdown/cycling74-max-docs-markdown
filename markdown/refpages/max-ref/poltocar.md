# poltocar

**Module:** max · **Category:** Math

> Convert polar to cartesian coordinates

Converts a polar-coordinate pair consisting of distance and angle values into a cartesian-coordinate pair consisting of real and imaginary values.

**Tags:** Max, Math

## Inlets

- **0**: amplitude/alpha input
- **1**: phase/theta input

## Outlets

- **0**: real/x output
- **1**: imaginary/y output

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output most recent values

Causes `poltocar` to output the very last conversion it has calculated.

### `int coordinate`

Convert polar value

Converted to `float`.

### `float coordinate`

Convert polar value

In left inlet: The distance portion of a polar coordinate pair to be converted into a Cartesian coordinate pair consisting of real and imaginary values. When used in an audio context, the value represents magnitude (amplitude) portion of a polar coordinate pair to be converted into a cartesian (real/imaginary) coordinate pair. In right inlet: The angle portion of a polar coordinate pair to be converted into a Cartesian coordinate pair consisting of real and imaginary values. When used in an audio context, the value represents the phase portion of a polar coordinate pair to be converted into a cartesian (real/imaginary) coordinate pair.

## See Also

- [cos](cos.md)
- [cartopol](cartopol.md)
- [lcd](lcd.md)
- [sin](sin.md)
