# inlet

**Module:** max · **Category:** U/I

> Receive messages from outside a patcher

Receive messages from outside the patcher wherever it is embedded. Each `inlet` object in a patcher will show up as an inlet at the top of an object box when the patch is used inside another patcher (as an object or a subpatch). Messages sent into such an inlet will be received by the `inlet` object in the subpatch.

A patcher can have a maximum of 250 signal inlets. The number of data inlets is a much bigger number than that.

**Tags:** Max, U/I

## Inlets

- **0**: Outputs Incoming Messages to Patcher

## Outlets

- **0**: Outputs Incoming Messages to Patcher

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `(mouse)`

Open the parent patch

Double-clicking on an `inlet` object will open the parent patch or bring it to front.

## Attributes

### comment `(object, get/set)`

*Assistance Comment*

Mouse-over comment

Sets the mouse-over Assistance message for the inlet. This value can only be set using the Comment setting in the `inlet` object's Inspector.

### cool `(int, get/set)`

*Show as Cold*

Show as Cold

TEXT_HERE

Default: `0`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### tricolor `(float, size 4, get/set)`

*Triangle Color*

Triangle Color

Sets the triangle color in RGBA format.

## See Also

- [bpatcher](bpatcher.md)
- [outlet](outlet.md)
- [pcontrol](pcontrol.md)
- [receive](receive.md)
- [send](send.md)
