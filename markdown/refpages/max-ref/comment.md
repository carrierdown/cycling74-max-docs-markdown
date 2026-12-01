# comment

**Module:** max · **Category:** U/I

> Explanatory note or label

`comment` displays text which is typed into it in order to serve as a label or explanatory text.

**Tags:** Max, U/I

## Inlets

- **0**: Messages in

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `append message`

Add text at end of current contents

The word `append` followed by any message will set the `comment` object to display that message after any text which it already contains.

### `prepend message`

Add text in front of current contents

The word `prepend` followed by any message will set the `comment` object to display that message before any text which it already contains.

### `set message`

Displays a message

The word `set` followed by any message will set the `comment` object to display that message.

### `setwithtruncation message width suffix?`

Display a truncated message

The word `set` followed by a symbol and a width (in pixels) will truncate the symbol to the given width. An optional third symbol will be appended onto the truncated text.

### `string ARG_NAME_0`

TEXT_HERE

## Attributes

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the background color of the comment box in RGBA format. The `bgcolor` attribute is mapped to the `clearcolor` style color.

### bubble `(int, get/set)`

*Bubble*

Enable bubble comments

Default: `0`

### bubble_bgcolor `(float, size 4, get/set)`

*Bubble Background Color*

Bubble Background Color

TEXT_HERE

### bubble_outlinecolor `(float, size 4, get/set)`

*Bubble Outline Color*

Bubble Outline Color

TEXT_HERE

### bubblepoint `(float, get/set)`

*Bubble Arrow Point (0-1)*

Bubble Arrow Point (0-1)

TEXT_HERE

Default: `0.5`

### bubbleside `(int, get/set)`

*Bubble Arrow Side*

Bubble Arrow Side

Sets the side from which the arrow will originate on bubble comments.

Default: `1`

Values:
- `Top`
- `Left`
- `Bottom`
- `Right`

### bubbletextmargin `(int, get/set)`

*Bubble Text Margin*

Bubble Text Margin

TEXT_HERE

Default: `5`

### bubbleusescolors `(int, get/set)`

*Bubble Uses Object Colors*

Bubble Uses Object Colors

Turns on drawing the bubble outline and background in the comment's textcolor and bgcolor.

Default: `0`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### suppressinlet `(int, get/set)`

*Suppress Inlet*

Suppress Inlet

Suppress the display of an inlet.

Default: `0`

### underline `(int, get/set)`

*Underline*

Underline text

Toggles underlining the comment's text. This value can only be set using the Underline setting in the `comment` object's Inspector.

Default: `0`

## See Also

- [ubutton](ubutton.md)
- [textedit](textedit.md)
- [message](message.md)
- [textbutton](textbutton.md)
- [live.comment](live.comment.md)
