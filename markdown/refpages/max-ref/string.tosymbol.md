# string.tosymbol

**Module:** max · **Category:** String

> Convert a string to a symbol

Adds a string to Max's symbol table (if not already present) and sends the symbol to the outlet.

**Tags:** string

## Inlets

- **0**: string in
- **1**: string in

## Outlets

- **0**: symbol out

## Messages

### `bang`

Trigger output

Reprocess previously received string and trigger output.

### `int ARG_NAME_0`

Convert an integer to a string.

Convert an incoming integer to a string, then process as described for the `string` message.

### `float ARG_NAME_0`

Convert a floating-point number to a string.

Convert an incoming floating-point number to a string, then process as described for the `string` message.

### `list ARG_NAME_0`

Convert a list to a string.

Convert an incoming list to a string, then process as described for the `string` message.

### `anything ARG_NAME_0`

Convert a list to a string.

Convert an incoming list to a string, then process as described for the `string` message.

### `string ARG_NAME_0`

Convert a string to a symbol

If the string is not already in Max's symbol table, it will be added. Symbols are the usual way that Max works with strings (pre-string objects). In contrast to symbols, strings have no maximum length (a symbol cannot be longer than 32767 bytes) and aren't permanently allocated (a symbol's memory isn't freed until Max quits).

## See Also

- [string](string.md)
