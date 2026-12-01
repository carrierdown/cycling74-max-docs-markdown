# atoi

**Module:** max · **Category:** Lists

> Convert characters to integers

**Tags:** Max, Lists

## Inlets

- **0**: Any message, bang triggers output
- **1**: Appends message to current contents
- **2**: Any message sets current contents

## Outlets

- **0** (list): List of ints output

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Perform the most recent conversion

In left inlet: a `bang` message can be used to trigger the output of the currently stored numerical list. A `bang` in the right two inlets is treated as a symbol.

### `int input`

Convert a number to character code representation

In left inlet: The character code value of each of the digits of the number is stored internally and sent out the outlet as a list.

### `float input`

Convert a number to character code representation

In left inlet: The character code value of each of the digits of the number is stored internally and sent out the outlet as a list.

### `list input`

Convert a list of values

Each int in the list is converted to a character code as described above, and a space character (ASCII value 32) is inserted between items in the list. The middle inlet is used to append to the currently stored list, and the right inlet will set the contents of the internally stored list, without causing output.

### `anything input`

Convert characters into numbers

In left inlet: The character code value of each letter, digit, or other character in the symbol is stored internally and sent out the outlet as a list. In middle inlet: The character code value of each letter, digit, or other character in the symbol is appended to the currently stored list. No output is triggered. In right inlet: The character code value of each letter, digit, or other character in the symbol is stored internally, replacing the previously stored list, but not output.

### `clear`

Clear stored data

In left inlet: The `clear` message is used to clear the contents of the internally-stored numerical list. The word `clear` in the right two inlets is treated as a symbol.

## Attributes

### utf8 `(int, get/set)`

*UTF-8 Output*

UTF-8 Output

The `utf8` sets the output mode of `atoi`; when enabled, the numbers output, characters in the input are represented using UTF-8 encoding. When disabled, Unicode characters are represented using UTF-32. When `utf8` is enabled, the size of the output list of character codes may be larger than the number of characters in the input. For characters with codes below 127 (ASCII) there is no difference between UTF-8 and UTF-32 encoding.

Default: `0`

## See Also

- [itoa](itoa.md)
- [key](key.md)
- [keyup](keyup.md)
- [message](message.md)
- [regexp](regexp.md)
- [spell](spell.md)
- [sprintf](sprintf.md)
