# jit.obref

**Module:** jit · **Category:** Jitter Utilities

> Launch html object reference

The `jit.obref` object takes one *object-name* argument. When double clicked, the `jit.obref` object will find the html object reference file corresponding to the object specified by *object-name* and launch it in Max's Documentation Window. The html object reference file must be located in the Max search path.

**Tags:** Jitter, Jitter Utilities

## Inlets

- **0**: anything

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Equivalent to double clicking the object.

### `anything object-name`

Sets the current *object-name*.

### `(mouse)`

When double clicked, the `jit.obref` object will find the html object reference file corresponding to the object specified by *object-name* and launch it in Max's Documentation Window.

When double clicked, the `jit.obref` object will find the html object reference file corresponding to the object specified by *object-name* and launch it in Max's Documentation Window. The html object reference file must be located in the Max search path.

## See Also

- [jit.uldl](jit.uldl.md)
