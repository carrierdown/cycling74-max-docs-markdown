# trigger

**Module:** max · **Category:** Control, Right-to-Left

> Send input to many places

Outputs any input received in order from right to left and formatted according to the object-argument specified.

`trigger` can also be instantiated with the simple name of "t".

**Tags:** Max, Control, Right-to-Left

## Inlets

- **0**: Message to be Fanned to Multiple Outputs

## Outlets

- **0**: Output Order 2 (int)
- **1**: Output Order 1 (int)

## Arguments

### formats `symbol` *(optional)*

Output types

The number of arguments determines the number of outlets. Each outlet sends out either int, float, `bang`, list, or symbol, as identified by symbol arguments (i, f, b, l, or s). If there are no arguments, there are two outlets, both of which send an int.

### constant `anything` *(optional)*

Output constants

When an int, float, or symbol is specified, the value is output as a constant.

## Messages

### `bang`

Output as determined by arguments

Causes either a `bang`, an integer `0`, a float `0`, a list `0`, or an empty symbol to be sent out of each outlet.

### `int input`

Output as determined by arguments

The number is sent out each outlet in the form designated by the typed-in arguments: either an int, a float, a list, a symbol (although empty), or a `bang`.

### `float input`

Output as determined by arguments

The number is sent out each outlet in the form designated by the typed-in arguments: either an int, a float, a list, a symbol (although empty), or a `bang`.

### `list input`

Output as determined by arguments

The list is sent out any outlet with the letter `l` assigned to it. Out other outlets, the list is converted and sent out as integer `0`, float `0`, the empty symbol `""`, or `bang`.

### `anything input`

Output as determined by arguments

Anything can be output according to the format specified (same as `list` but interpreted as a symbol).

## See Also

- [bangbang](bangbang.md)
- [jstrigger](jstrigger.md)
- [message](message.md)
