# stripnote

**Module:** max · **Category:** Notes

> Filter out note-off messages

Only pass note-on messages: those having any velocity above 0.

**Tags:** Max, Notes

## Inlets

- **0**: Pitch (from notein Left Outlet)
- **1**: Velocity (from notein Velocity Outlet)

## Outlets

- **0**: Pitch
- **1**: Velocity if Note-on Message

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int pitch`

Receive pitch value, cause output

The incoming number is treated as a pitch value. If the velocity value currently held by `stripnote` is not 0, then the velocity is sent out the right outlet and the pitch is sent out the left outlet.

### `float pitch`

Receive pitch value, cause output

Converted to `int`.

### `ft1 velocity`

Receive velocity value

Converted to `int`.

### `in1 velocity`

Receive velocity value

In right inlet: The number is stored as a velocity to be paired with pitch numbers received in the left inlet.

## See Also

- [makenote](makenote.md)
- [sustain](sustain.md)
