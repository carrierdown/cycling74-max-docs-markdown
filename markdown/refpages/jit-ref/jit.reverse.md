# jit.reverse

**Module:** jit · **Category:** Jitter Utilities

> Reverse output with respect to input

`jit.reverse` reverses the sequential order of data coming in its inlets, relative to its outlets; a `jit.reverse` object with 5 inlets will pass input sent to the left inlet to its rightmost outlet, pass inlet 2 data to outlet 4, and so on.

**Tags:** Jitter, Jitter Utilities

## Inlets

- **0**: inlet 1 (anything)
- **1**: inlet 2 (anything)

## Outlets

- **0**: outlet 1
- **1**: outlet 2

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Pass a bang to the corresponding outlet

Any bang is passed to the corresponding outlet.

### `int`

Pass a number to the corresponding outlet

Any integer value is passed to the corresponding outlet.

### `float`

Pass a number to the corresponding outlet

Any floating point value is passed to the corresponding outlet.

### `list`

Pass a list to the corresponding outlet

Any list is passed to the corresponding outlet.

### `anything`

Pass any input to the corresponding outlet

Any input is passed to the corresponding outlet.

### `clear inlet-list?`

Initialize inlets

The `clear` message with no arguments initializes all inlets. Optional arguments specify by number the inlets to initialize. Inlet numbering starts from 0. When initialized, no output will occur for the inlet's corresponding outlet until new input is received in that inlet.

## Jitter Messages

### `getattributes`

## Attributes

### immediate `(int, get/set)`

*Immediate*

Processing mode

Processing mode (default = 0 (left inlet only)) 0 = output triggered by input to the left inlet only. 1 = input to any inlet is sent out the outlet associated with it immediately.

### reverse `(int, get/set)`

*Reverse*

Reverse mapping flag

Reverse mapping flag (default = 1) When the flag is set, reverse mapping is enabled. Otherwise, mapping passes inlet 1 to outlet 1, inlet 2 to outlet 2, etc.

## See Also

- [jit.cycle](jit.cycle.md)
- [swap](swap.md)
