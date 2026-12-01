# hint

**Module:** max · **Category:** U/I

> Display hint text

When you mouse over a `hint`, you'll see a message appear on the screen below the area defined by the `hint`. The `hint` object has a number of messages you can use to change its appearance.

You can select a `hint` object and set its font and font size using the Font menu, or use its Get Info... dialog to apply other settings.

**Tags:** Max, U/I

## Inlets

- **0**: 1 Enables Hint, 0 Disables

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int enable`

Enable or disable text display

`0` will disable any hinting while a non-zero number will enable it.

### `float enable`

Enable or disable text display

Converted to `int`.

### `(mouse)`

Display hint text

When the cursor moves within the `hint` object's rectangle, its text message will appear in a colored area beneath the rectangle after the specified delay.

### `set message`

Replace the hint text

The word `set`, followed by any message, will replace the message stored in `hint`. This message will be displayed when the mouse is positioned over the `hint` object after an interval of time specified by the `delay` message.

## Attributes

### delay `(int, get/set)`

*Delay Before Hint Appears*

Display onset time

Sets the delay in milliseconds until the hint appears. A value of 0 sets a default delay time of 1000 ms.

Default: `0`

### enabled `(int, get/set)`

*Enabled*

Enable hint display

Toggles enabling display of hint text.

Default: `1`

## See Also

- [comment](comment.md)
- [umenu](umenu.md)
