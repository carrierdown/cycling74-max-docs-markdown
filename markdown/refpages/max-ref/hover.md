# hover

**Module:** max · **Category:** U/I

> Report object scripting names

Sends out the scripting names of any object over which the cursor is hovering.

The `hover` object does not output anything when the mouse is over objects that do not respond to mouse clicks. This includes the `panel` and `comment` objects as well as any object whose *Ignore Click* attribute is set. In addition, the `hover` object uses the [front-to-back ordering](patching) of objects in a patcher to determine the top-most object under the mouse.

**Tags:** Max

## Inlets

- **0**: controls/attributes

## Outlets

- **0**: Reports the scripting name of the object over which the mouse is hovering at any given time.
- **1**: dumpout
  The dumpout sends a 'none' message if no named objects are found under the mouse at a given location.
- **2**: Scripting Name of Object Mouse Has Just Left
- **3**: none if Object Mouse Has Just Left Has No Scripting Name

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Attributes

### mode `(int, get/set)`

*Tracking Mode*

Tracking Mode

When this attribute is set to 1, `hover` will output exit notifications even when an object is obscured.

## See Also

- [thispatcher](thispatcher.md)
