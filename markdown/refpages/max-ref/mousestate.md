# mousestate

**Module:** max · **Category:** Interaction

> Report the mouse information

Provides button status and cursor position information about the mouse/cursor when the cursor is positioned within a Max patcher window. The mouse buttons are sampled every 50ms, while the mouse position is sampled every input bang.

**Tags:** Max, Interaction

## Inlets

- **0**: bang Triggers Mouse Location Reporte

## Outlets

- **0**: 1 if Button Down, 0 if Up
- **1**: Mouse Horizontal Location
- **2**: Mouse Vertical Location
- **3**: Mouse Delta Horizontal
- **4**: Mouse Delta Vertical
- **5**: 1 if Middle Button Down, 0 if Up
- **6**: 1 if Right Button Down, 0 if Up
- **7**: Mousewheel Delta Horizontal
- **8**: Mousewheel Delta Vertical
- **9**: Mousewheel Flags (smooth, inertial

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output mouse information

Sends out the current horizontal and vertical coordinates of the location of the mouse, as well as the change in location since the last output.

### `mode input`

Set coordinate reference mode

The word `mode`, followed by a long value specifices the type of reference to use for the mouse coordinates from the second and third outlets. A value of 0 specifies to use screen-relative coordinates where 0,0 is the top left corner of the primary display. A value of 1 specifies patcher-relative coordinates where 0,0 is the top left corner of the content area of the `mousestate` object's patcher. A value of 2 specifies front-most patcher relative coordinates where 0,0 is the top left corner of the content area of the top patcher window.

### `(mouse)`

TEXT_HERE

### `nopoll`

Turn off mouse polling

Undoes a `poll` message, reverting `mousestate` to its normal condition of waiting for a `bang` before reporting.

### `poll`

Set output on mouse movement

Causes `mousestate` to send out the mouse location, and the change in mouse location, whenever the mouse is moved, as well as when a `bang` is received.

### `reset`

Reset the location origin

Resets the 0,0 point to its default setting, in the upper left corner of the screen.

### `zero`

Set the location origin

Resets the point `mousestate` considers as the 0,0 point from which to measure the mouse location. The current location of the mouse is considered the new 0,0 point.

## See Also

- [modifiers](modifiers.md)
- [mousefilter](mousefilter.md)
