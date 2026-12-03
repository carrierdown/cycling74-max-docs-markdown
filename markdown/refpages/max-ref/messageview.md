# messageview

> View a stream of messages

Use the `messageview` object to view a stream of messages.

**Tags:** Max

## Inlets

- **0**: message input

## Outlets

- **0**: message output when double clicked

## Messages

### `bang`

Add a bang message to the message stream

TEXT_HERE

### `int ARG_NAME_0`

Add an int message to the message stream

TEXT_HERE

### `float ARG_NAME_0`

Add a float message to the message stream

TEXT_HERE

### `list ARG_NAME_0`

Add a list message to the message stream

TEXT_HERE

### `anything ARG_NAME_0`

Add a message to the message stream

TEXT_HERE

### `append ARG_NAME_0`

Append a message to the message stream

Append a message to the message stream (useful for adding messages to the stream that are otherwise used by the messageview object)

### `clear`

Clear the message stream

TEXT_HERE

### `scrolltoend`

Scroll to the end of the message stream

TEXT_HERE

## Attributes

### autoscroll `(int, get/set)`

*Automatic Scrolling*

Automatic Scrolling

TEXT_HERE

Default: `1`

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the display color for even numbered rows using the RGBA format in the range 0. - 1.

### stripe2 `(float, size 4, get/set)`

*Background Color 2*

Background Color 2

Sets the display color for odd numbered rows using the RGBA format in the range 0. - 1.

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

Sets the display color for text using the RGBA format in the range 0. - 1.

## See Also

- [chooser](chooser.md)
- [dict.print](dict.print.md)
- [dict.view](dict.view.md)
- [message](message.md)
- [print](print.md)
