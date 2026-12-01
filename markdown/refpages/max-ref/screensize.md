# screensize

**Module:** max · **Category:** System

> Output the monitor size

Reports the resolution to which the computer's monitor is currently set.

**Note:** The `screensize` object on Windows now behaves as it does on the Macintosh - it outputs the screen's size rather than its bounding coordinates. While this may cause off-by-one errors in patches that use the `screensize` object on Windows, fixing them will guarantee cross-platform compatibility for your patches.

**Tags:** Max, System

## Inlets

- **0**: bang Reports Screen Size

## Outlets

- **0** (list): (list) Coordinates of Main Screen
- **1** (list): (list) Coordinates Enclosing All Monitors

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Report screen size

Triggers the output of the main screen size and total multi-monitor screen bounding rectangle out the outlets.

## See Also

- [gestalt](gestalt.md)
- [jit.displays](jit.displays.md)
- [menubar](menubar.md)
- [thispatcher](thispatcher.md)
- [zmap](zmap.md)
