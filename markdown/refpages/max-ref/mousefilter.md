# mousefilter

**Module:** max · **Category:** Interaction

> Gate messages with the mouse

Allows messages to pass only when the mouse button is up (un-clicked).

This object is useful when the slider's output initiates a time-consuming process which would otherwise destroy the "feel" of the user interface.

**Tags:** Max, Interaction

## Inlets

- **0**: Values To Be Filtered

## Outlets

- **0**: Output If Mouse Button Is Up

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Pass the message if the mouse button is up

If the mouse button is up, the `bang` is sent out the outlet. Otherwise, the `bang` is ignored.

### `int input`

Pass the message if the mouse button is up

If the mouse button is up, the number is sent out the outlet. Otherwise, the number is ignored.

### `float input`

Pass the message if the mouse button is up

If the mouse button is up, the number is sent out the outlet. Otherwise, the number is ignored.

### `list input`

Pass the message if the mouse button is up

If the mouse button is up, the list is sent out the outlet. Otherwise, the list is ignored.

### `anything input`

Pass the message if the mouse button is up

Performs the same as `list`.

## Attributes

### button `(symbol, get/set)`

*Filter on Mouse Button*

Filter on Mouse Button

The `left` mouse button is the legacy default. The `right` and `middle` buttons can also be used. This attribute can be set either as a single symbol, or as a list (for example, `left right` to filter on both left-click and right-click). You can also pass a list of integers (`1`= `left`, `2`= `right`, `4`= `middle`), or a single integer as a bitfield (`3`= `left`+ `right`). Finally, `none` (or `0`) will disable the filtering entirely.

## See Also

- [mousestate](mousestate.md)
