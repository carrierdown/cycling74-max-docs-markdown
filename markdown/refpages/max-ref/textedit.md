# textedit

**Module:** max · **Category:** U/I

> Enter text

Provides a user interface within a patcher which can collect typed-in text from the computer-keyboard.

**Tags:** Max, U/I

## Inlets

- **0**: bang Reports Text

## Outlets

- **0**: Text Output
- **1**: ASCII Value of Character Typed
- **2**: Item or Character Clicked On
- **3**: Sends &quot;textchanged&quot; when Text is Changed While Typing

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the stored data

Outputs the typed or stored contents of the `textedit` object's buffer.

### `int input`

Enter and display value with no output

Sets the contents of the `textedit` object's buffer while causing no output.

### `float input`

Enter and display value with no output

Sets the contents of the `textedit` object's buffer while causing no output.

### `list input`

Enter and display value with no output

Sets the contents of the `textedit` object's buffer while causing no output as long as the list is comprised of numbers, otherwise, an error message is displayed.

### `(mouse)`

Output selected text

Clicking with the mouse on the `textedit` object (when the patcher window is locked) will cause the `textedit` object to send either the letter or word selected out its right outlet depending on the setting of the click mode (see the `clickmode` message).

### `(typing)`

Enter and display value with no output

When the `textedit` object is highlighted, typing enters text into the text display area and modifies its buffer, unless the object is set to read-only mode (see the `readonly` message). The ASCII value of the character typed is sent out the middle outlet.

### `(drag)`

Drag and drop a file

When a file is dragged onto the `textedit` object, the full file name will be added, replacing any text that was previously typed. Holding down the option/command (Mac), or option/alt (Windows), keys when releasing the mouse will append the file name to the existing text rather than replace it. If the file is in Max's search path, only the file name will be added. If the file is not in Max's search path, the entire file path will be added.

### `append input`

Append and display message

The word `append`, followed by a message, will append the message to the `textedit` object's buffer without causing any output.

### `clear`

Clear the stored data

Erases the contents of the `textedit` object's buffer.

### `dictionary dict-name`

Display contents of a dictionary with no output

The message `dictionary`, followed by a valid dictionary name, displays the contents of a `"text"` key in dictionary in the `textedit` object, while causing no output. In order to `set` or `append` messages to `textedit`, the dictionary should contain a `"mode": "set"` or `"mode": "append"` entry.

### `select`

Highlight and target text

Causes all text (if any) to be highlighted and sets the object to be the target of keyboard events if the object is not in read-only mode.

### `set input`

Replace and display value with no output

The word `set`, followed by any message, sets the contents of the `textedit` object's buffer while causing no output.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### autoscroll `(int, get/set)`

*Automatic Scrolling*

Autoscrolling

Toggles autoscrolling in the text display area. The message `autoscroll 1` lets you scroll past the amount of text displayed in the `textedit` window when the number of lines is set to 1 and the word wrapping is disabled (see the `wordwrap` message) using either the cursor or by clicking and dragging in the `textedit` window. The default is 0 (autoscroll disabled).

Default: `1`

### bangmode `(int, get/set)`

*Bang Mode*

Bang mode

When `bangmode` is set to "Bang Outputs Typed Text" (0 = default) then the `textedit` object will output the text currently being typed when banged. When set to "Bang Outputs Entered Text" (1) then the `textedit` object will output the text previously entered (will wait until text being typed is completed before sending the new value).

Default: `0`

Values:
- `Bang Outputs Typed Text` — TEXT_HERE
- `Bang Outputs Entered Text` — TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the background color of the `textedit` object in RGBA format.

### border `(float, get/set)`

*Border Size*

Border size

Sets the size, in pixels, of the border of the `textedit` object. The default is 1.

Default: `2.`

### bordercolor `(float, size 4, get/set)`

*Border Color*

Border color

Sets the border color of the `textedit` object in RGBA format. The `bordercolor` attribute is mapped to the `elementcolor` style color.

### clickmode `(int, get/set)`

*Click Mode*

Mouse click mode

Sets the way that the `textedit` object responds to mouse clicks in the text display area. The message `clickmode 0` will send an individual character clicked on out the right outlet of the `textedit` object. Setting the object with the message `clickmode 1` will send the word the user clicks on. The default is `0` (select characters).

Default: `0`

Values:
- `Output Character` — TEXT_HERE
- `Output Word` — TEXT_HERE

### keymode `(int, get/set)`

*Return Enters Text*

Carriage return mode

Sets the way that the `textedit` object responds to carriage returns while typing characters into its text display area. The message `keymode 0` allows for text input, and displays carriage returns normally. Setting the object with the message `keymode` `1` causes the carriage return to output the entire contents of the current buffer. The default is `0`.

Default: `0`

### lines `(int, get/set)`

*Maximum Lines*

Number of display lines

Sets the number of lines in the `textedit` object display.

Default: `0`

### nosymquotes `(int, get/set)`

*Suppress Quotes Around A Single Symbol*

Suppress Quotes Around A Single Symbol

Sets whether the `textedit` object displays quotation marks around a single symbol. Note that once the symbol is sent out of textedit, it will be expressed using quotes in Max. `nosymquotes` has no effect on contents which contain multiple elements (`"foo bar bap" bep` will display the same with `nosymquotes` enabled and disabled).

Default: `0`

### outputmode `(int, get/set)`

*Output as One Symbol*

Output mode

Sets whether the `textedit` object outputs its contents as a message (0) or as a single symbol (1). The message `outputmode 0` causes the output of the object to be sent out as messages. Setting the object with the message `outputmode 1` will output the buffer contents as a single symbol. The default is `0` (output as messages).

Default: `0`

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters).

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### readonly `(int, get/set)`

*Read-Only*

Read-only mode

Toggles the read only mode of the `textedit` object. The message `readonly 1` disables any user entry into the text box. Messages which operate on the current contents of the `textedit` buffer such as `clear`, `append`, or `separator` are not affected by the `readonly` message. The default is `0` (readonly mode off).

Default: `0`

### rounded `(float, get/set)`

*Roundness of Box Corners*

Roundness of box corners

Sets the rounding radius, in pixels, for the corners of the `textedit` object.

Default: `8.`

### separator `(symbol, get/set)`

*Separator*

Line separator

Designates a symbol as a line separator. and treats it as a carriage return when the contents of the buffer are output. If the buffer contains the text "red green blue" and the object receives the message `separator green`, the next `bang` received by `textedit` will output `red` (carriage return) `blue`.

Default: `nothing`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### tabmode `(int, get/set)`

*Tab Enters Text*

Tab key mode

Toggles the ability to cause the tab key to output the entire contents of the current buffer. The default is 1 (on).

Default: `1`

### textcolor `(float, size 4, get/set)`

*Text Color*

Text Color

Sets the text color in RGBA format. The `textcolor` attribute is mapped to the `textcolor_inverse` style color.

### valuemode `(int, get/set)`

*Value Storage Mode*

Value Storage Mode

When set to 0 (default), `textedit` will save/restore exactly what is typed into the object, and will output the text as a list of numbers and symbols, even if those symbols are a semicolon (;) or a comma (,). When set to 1, `textedit` will evaluate the text, as if clicking a `message` box, will save that evaluated text as the `textedit` value, respecting special characters like semicolons and commas. This mode is helpful if you wish to use textedit like a message box, where you can send messages with semicolons, separate messages with commas, etc.

Default: `0`

### wordwrap `(int, get/set)`

*Word Wraparound*

Word wrap

Sets the way that the `textedit` object displays messages which are longer than the `textedit` display area. The message `wordwrap 0` will disable text wrapping on word boundaries in the display area. `wordwrap` is enabled (set to 1) by default.

Default: `1`

## See Also

- [dialog](dialog.md)
- [jit.cellblock](jit.cellblock.md)
- [text](text.md)
