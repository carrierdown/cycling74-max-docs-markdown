# message

**Module:** max · **Category:** Basic

> Send any message

`message` displays and sends any given message with the capability to handle specified arguments.

**Tags:** Max

## Inlets

- **0**: Trigger the Message, set Changes It
- **1**: Set the Message Without Output

## Outlets

- **0**: Message Result

## Arguments

### message `list`

Any text

The initial contents of the `message` box are typed in when the patcher window is unlocked. Any message can be contained in a `message` box. Certain characters have special meaning.

### changeable-arg `symbol`

Changeable argument

A dollar sign (`$`), followed immediately by a number in the range 1-9, is a changeable argument. This argument's value can be replaced by the corresponding item in a list received in the inlet. (Example: `$2` stores the second item in a list as its value before sending out the contents of the `message` box.) The value of a changeable argument is initially `0`.

### comma `symbol`

Divide a message into separate messages

A comma (`,`) divides a message into separate messages which will be sent out in order. (Example: `3, 4, 5` sends out `3`, then `4`, then `5`.)

### backslash `symbol`

Escape special characters

A backslash (`\`) is used to negate (escape) the traits of a special character. When a backslash immediately precedes a dollar sign, comma, or semicolon, the character is treated as a normal character. (Example: `Notes played were C\, E\, and G`.)

## Messages

### `bang`

Function depends on inlet

In left inlet: Sends out the contents of the `message` box. A mouse click on the `message` box has the same effect. In right inlet: Sets the contents of the `message` box to 'bang' without triggering output.

### `int input`

Function depends on inlet

In left inlet: The number replaces the value stored in the argument `$1`, if such an argument exists, then sends out the contents of the `message` box. In right inlet: Sets the contents of the `message` box without triggering output.

### `float input`

Function depends on inlet

In left inlet: The number replaces the value stored in the argument `$1`, if such an argument exists, then sends out the contents of the `message` box. In right inlet: Sets the contents of the `message` box without triggering output.

### `list input`

Function depends on inlet

Each item in the list replaces the value of its corresponding `$` argument, if such an argument exists, then sends out the contents of the `message` box. In right inlet: Sets the contents of the `message` box without triggering output.

### `anything message`

Function depends on inlet

See the `list` listing

### `append message`

Add text at end of current message

The word `append` followed by any message will set the `message` box to display that message after any text which it already contains without triggering output.

### `(mouse)`

Outputs `message` box contents

A mouse click on a `message` box sends its contents out the object's outlet.

### `prepend message`

Add text in front of current contents

The word `prepend` followed by any message will set the `message` box to display that message before any text which it already contains without triggering output.

### `set message`

Sets contents of message box

The word `set`, followed by a message, sets the contents of the `message` box to that new message, without triggering output. The word `set` by itself clears the contents of the `message` box.

### `setargs message`

Sets changeable argument(s) in a message box

The word `setargs`, followed by a message, sets the changeable argument(s) (e.g. $1) of the receiving `message` box, without triggering output.

### `symbol input`

Function depends on inlet

In left inlet: The symbol replaces the value stored in the argument `$1`, if such an argument exists, then sends out the contents of the `message` box. In right inlet: Sets the contents of the `message` box without triggering output.

## Attributes

### bgcolor `(atom, get/set)`

TEXT_HERE

### bgcolor2 `(atom, get/set)`

TEXT_HERE

### bgfillcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the background color of the `message` box in RGBA format. The `message` box can be configured to display a gradient background color using the [format palette](format_palette).

### convertobj `(int, get/set)`

*Convert Objects to Text*

Convert Objects to Text

When `convertobj` is enabled, messages containing dictionaries, arrays or strings sent to the right inlet of `message` will be converted to text representations rather than object references. As an example, an array consisting of the values 1, 2, and 3 will set the `message` contents to `1 2 3` when `convertobj` is enabled and something like `array u821001852` (the exact number will vary) when `convertobj` is disabled.

Default: `0`

### dontreplace `(int, get/set)`

*Don't Restore Contents*

Don't Restore Contents

When `dontreplace` is enabled, the `message` box will not have any text in it when loading a file or pasting from the clipboard. This can be useful if you want to use the object to display incoming messages or data.

Default: `0`

### gradient `(atom, get/set)`

TEXT_HERE

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

## See Also

- [append](append.md)
- [atoi](atoi.md)
- [comment](comment.md)
- [itoa](itoa.md)
- [jit.cellblock](jit.cellblock.md)
- [messageview](messageview.md)
- [prepend](prepend.md)
- [receive](receive.md)
