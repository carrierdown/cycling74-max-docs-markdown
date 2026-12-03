# print

**Module:** max · **Category:** System

> Print any message in the Max Console

`print` will print any input into the Max Console for debugging, messaging, or analysis purposes. Selecting "Show Output" from the Object Action Menu opens the sidebar Max console and filters output to only show posts from the `print` object.

**Tags:** Max, System

## Inlets

- **0**: Anything to be Printed in Max Console

## Arguments

### identifier `anything` *(optional)*

Max Console identifier

The argument is an identifier for the `print` object. Each message printed in the Max Console is preceded by the name of the `print` object. The name can be either a number or a word. If there is no argument, the name of the `print` object is `print`. Using an argument to `print` can help distinguish the output of two or more `print` objects.

## Messages

### `bang`

Print to the Max Console

Performs the same function as `anything`.

### `int input`

Print to the Max Console

Performs the same function as `anything`.

### `float input`

Print to the Max Console

Performs the same function as `anything`.

### `list input`

Print to the Max Console

Performs the same function as `anything`.

### `anything input`

Print to the Max Console

Messages are not interpreted by the `print` object. They are simply printed verbatim in the Max Console.

### `array array`

Print array to console

Sending an array to `print` will display the contents of the array in the console as though it were a single line.

### `(mouse)`

Open the Max Console

Double-clicking on any `print` object opens the Max Console or brings it to the front.

### `dictionary dict`

Print dictionary to console

Sending a dictionary to `print` will display the fully expanded contents of the dictionary in the console as though it were a single line.

### `string string`

Print string to console

Sending a string object to `print` will display the contents of the string in the console on a single line.

## Attributes

### bettersymquotes `(int, get/set)`

*Clearer Symbol Quotes*

Clearer Symbol Quotes

When enabled, numerical symbols will be quoted in the Max Console (e.g. `"3.14"`, and quoted symbols will be enslashed (e.g. `\"3.14\"`) for clarity. When disabled (default), the legacy behavior will be used (numerical symbols will be unquoted, quoted symbols will not display slashes).

Default: `0`

### deltatime `(int, get/set)`

*Print Time Between Messages*

Print Time Between Messages

TEXT_HERE

Default: `0`

### floatprecision `(int, get/set)`

*Float Precision*

Float Precision

Selects regular, low, or high precision float display

Default: `0`

Values:
- `regular` — TEXT_HERE
- `low` — TEXT_HERE
- `high` — TEXT_HERE

### level `(int, get/set)`

*Alert Level*

Alert Level

Selects the style of text displayed in the Max Console. Except for the `Error` style, these styles are only used for display, and have no additional meaning in Max. Messages displayed using the `Error` style will also appear at any `error` objects in the patcher. Four styles are available: Print (0), Warn (1), Error (2), Bug (3)

Default: `0`

Values:
- `Print` — Normal (default)
- `Warn` — Warning
- `Error` — Error
- `Bug` — Bug

### popup `(int, get/set)`

*Popup When Message Received*

Popup When Message Received

TEXT_HERE

Default: `0`

### time `(int, get/set)`

*Print Message Time*

Print Message Time

Prints scheduler time before message

Default: `0`

## See Also

- [console](console.md)
- [dict.print](dict.print.md)
- [dict.view](dict.view.md)
- [jit.fprint](jit.fprint.md)
- [jit.print](jit.print.md)
- [message](message.md)
- [messageview](messageview.md)
