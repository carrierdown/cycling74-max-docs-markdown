# round

**Module:** max · **Category:** Math

> Round to a value

Calculates and outputs an integer multiple of any given number.

**Tags:** Max, math

## Inlets

- **0** (int/float/list): Value(s) to be Rounded
- **1** (int/float): Round to nearest this

## Outlets

- **0**: Rounded Value(s)

## Arguments

### multiple `number` *(optional)*

Rounding multiple

An argument can be used to specify the value to whose nearest multiple the rounding will be done.

## Messages

### `int input`

Round value, cause output

Value to be rounded, Number values received in the left inlet will be rounded to either the absolute nearest integer multiple or the nearest integer multiple between the value received in this inlet or 0 (see the `nearest` attribute for more information).

### `float input`

Round value, cause output

Value to be rounded.

### `list input`

Round all values, output a list

Values to be rounded.

### `anything input`

Round value, cause output

Values to be rounded.

## Attributes

### nearest `(int, get/set)`

*Round to the nearest Multiple*

Nearest value mode

When set to 1 (the default), the `round` object will round to the nearest multiple of the specified number value. Note: This attribute does not set the rounding step (which is set using `round` object's right inlet), It specifies that rounding to the nearest number value will occur.

## See Also

- [expr](expr.md)
- [vexpr](vexpr.md)
- [round~](round~.md)
