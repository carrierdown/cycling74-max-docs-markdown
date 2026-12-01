# key

**Module:** max · **Category:** Interaction

> Report keyboard presses

Tracks and outputs the key-codes, ASCII values, and modifier-key values of key presses on the computer keyboard.

**Tags:** Max, Interaction

## Outlets

- **0**: ASCII Code of Key Pressed
  The `key` and `keyup` objects may be used to capture key presses on your computer keyboard. The objects will receive keyboard output only if its patcher window has focus (i.e., it is the topmost window). Note to Max for Live users: Given that the `key` object will only receive output if its patcher window has focus and the many uses that the keyboard already has within the Live application (both assigned keys and user-assignable keys), the use of the `key` object in Max for Live is strongly discouraged.
- **1**: Platform-Specific Keyboard Code of Key Pressed
- **2**: Modifier Keys of Key Pressed
- **3**: Platform-Independent Keyboard Code of Key Pressed

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `(keyboard)`

Report keystrokes

The input to `key` comes directly from the computer keyboard. There are no inlets.

## See Also

- [atoi](atoi.md)
- [hi](hi.md)
- [itoa](itoa.md)
- [keyup](keyup.md)
- [modifiers](modifiers.md)
- [numkey](numkey.md)
- [spell](spell.md)
- [sprintf](sprintf.md)
