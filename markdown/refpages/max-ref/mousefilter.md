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

## See Also

- [mousestate](mousestate.md)
