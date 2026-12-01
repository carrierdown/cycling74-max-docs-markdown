# itoa

**Module:** max · **Category:** Lists

> Convert character codes to symbol

Convert a stream or list of up to 256 integer character codes into a symbol.

The leftmost inlet accepts either a list of integer character codes or an individual character code, and produces output immediately. It also responds to `bang`, outputting the currently stored symbol. The rightmost inlet is used to set the output symbol, but unlike the left inlet it does not cause output. The middle inlet appends characters to the currently-stored symbol, either by list or one character at a time.

**Tags:** Max, Lists

## Inlets

- **0** (int, list): Integer list converted to symbol, bang outputs current symbol
- **1** (int, list): Integer list converted and concatenated to current symbol
- **2** (int, list): Integer list converted and sets contents of symbol

## Outlets

- **0**: Symbol output

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Send currently stored values as a symbol

In left inlet: a `bang` message can be used to trigger the output of the currently stored string as a symbol.

### `int input`

Function depends on inlet

In left inlet: The integer is interpreted as a character code which is stored internally and sent out the outlet as a symbol. In middle inlet: The integer is interpreted as a character code which is appended to the internally stored character string. No output is triggered. In right inlet: The integer is interpreted as a character code which is stored internally, replacing the previously stored character string, but not output.

### `float input`

Function depends on inlet

Converted to `int`.

### `list input`

Function depends on inlet

In left inlet: Each value in list of integers sent to the left inlet is interpreted as a character and stored internally as a character string, replacing the previously stored character string, and output as a symbol. In middle inlet: A list of integers sent to the middle inlet will be converted to characters and appended to the current internally-stored character string, without causing output. In right inlet: A list of integers sent to the right inlet will be converted to characters and stored internally as a character string, replacing the previously stored character string, without triggering output `.`

### `clear input`

Clear stored values

In left inlet: The `clear` message is used to clear the contents of the internally-stored string of characters.

## Attributes

### utf8 `(int, get/set)`

*Input is UTF-8*

Input is UTF-8

When `utf8` is enabled, the input character codes are interpreted as UTF-8, otherwise they are interpreted as UTF-32. When character codes are less than 128 (ASCII), the two encodings are identical.

Default: `0`

## See Also

- [atoi](atoi.md)
- [key](key.md)
- [keyup](keyup.md)
- [message](message.md)
- [regexp](regexp.md)
- [spell](spell.md)
- [sprintf](sprintf.md)
