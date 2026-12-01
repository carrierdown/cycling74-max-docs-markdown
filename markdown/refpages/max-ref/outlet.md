# outlet

**Module:** max · **Category:** U/I

> Send messages out of a patcher

Show up as an outlet at the bottom of an object box when the patcher is used inside another patcher (as an object or a subpatch). Messages received by the `outlet` object will come out of the corresponding outlet in the subpatch's object box.

**Tags:** Max, U/I

## Inlets

- **0**: Sends Messages Out Patcher's Outlet
- **1**: Sends Messages Out Patcher's Outlet

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `(mouse)`

Open the parent patch

Double-clicking on an `outlet` object will open the parent patch or bring it to front.

## Attributes

### comment `(object, get/set)`

*Assistance Comment*

Mouse-over comment

Sets the mouse-over Assistance message for the outlet. This value can only be set using the Comment setting in the `inlet` object's Inspector.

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
- [forward](forward.md)
- [inlet](inlet.md)
- [patcher](patcher.md)
- [receive](receive.md)
- [send](send.md)
