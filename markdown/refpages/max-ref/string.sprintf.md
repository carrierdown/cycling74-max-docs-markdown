# string.sprintf

**Module:** max · **Category:** Array

> Generate a string using C-style message formatting

Uses the common C-language "printf" function to generate strings. You can combine symbols, organize lists of numbers, or format messages or menu items. For complete documentation, refer to a standard C library reference manual.

**Tags:** Max, Array

## Inlets

- **0**: string in (argument 1 in format string)
- **1**: string in (argument 2 in format string)

## Outlets

- **0**: string out

## Arguments

### format `symbol`

Output message format

The arguments form a message to be sent out, in a format resembling the C programming language. The arguments may be words, numbers, or changeable arguments for incoming symbols (`%s), ints` ( `%ld`), floats (`%f`), and ints that are to be formatted as ASCII characters (`%c`). The number of inlets is determined by the number of changeable arguments, with each inlet corresponding to a changeable argument, in order.

## Messages

### `bang`

Trigger output

Reprocess previously received values and trigger output.

### `int value`

Convert an integer to a string.

Convert an incoming integer to a string, then process as described for the `string` message.

### `float value`

Convert a floating-point number to a string.

Convert an incoming floating-point number to a string, then process as described for the `string` message.

### `list list-value`

Convert a list to a string.

Convert an incoming list to a string, then process as described for the `string` message.

### `anything list-value`

Convert a list to a string.

Convert an incoming list to a string, then process as described for the `string` message.

### `string ARG_NAME_0`

Format a string

Replace any available %-arguments typed into the `string.sprintf` with formatted text. Incoming strings in non-left inlets will not trigger output.

## See Also

- [array](array.md)
- [string.concat](string.concat.md)
- [sprintf](sprintf.md)
