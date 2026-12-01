# mc.cell

**Module:** msp · **Category:** MC

> Format messages from a `jit.cellblock` for use with MC objects

The `mc.cell` objects takes a <column row value> message from the left outlet of the `jit.cellblock` object and produces a corresponding `setvalue` message for use with MC objects to set a value for a specific channel. Since `jit.cellblock` column numbers are 0-relative and MC channel numbers are 1-relative, `mc.cell` adds 1 to the incoming column number.

**Tags:** MSP, MC

## Inlets

- **0** (list): Column, Row, Value

## Outlets

- **0**: setvalue Message Output

## Messages

### `list column row value`

column row value

`mc.cell` accepts a list in the form <col-number row-number value> and outputs a message in the form `setvalue`<col-number+1 value>.

## Attributes

### columns `(int, get/set)`

*Number of Columns*

Number of Columns

Offsets the cell values for each row after the first by the specified number of `columns`. Typically this should be set to the same number of columns as the `jit.cellblock` feeding `mc.cell`. The default value for `columns` is 0, which causes no offset.

### constant `(int, get/set)`

*Constant Channel*

Constant Channel

When set, applies the specified channel to any incoming data, overriding the channel supplied by the input list.

### message `(symbol, get/set)`

*Message Prefix*

Message Prefix

Inserts any message after the column and before the value of all lists output by `mc.cell`. Useful for setting the value of an interal attribute of an MC object. Output lists are formatted as `setvalue`<olumn message value>.

### numeric `(int, get/set)`

*Numeric Values Only*

Numeric Values Only

Enable the `numeric` attribute to filter out non-numeric text (defaults to on). When off, cells will pass non-numeric values as well. Non-numeric text could be useful for entering the name of a `buffer~` object or media file.

Default: `1`

### row `(int, get/set)`

*Selected Row Only*

Selected Row Only

Use the `row` attribute to specify a row to read into the `mc.cell` object.

## See Also

- [mc](mc.md)
- [jit.cellblock](jit.cellblock.md)
