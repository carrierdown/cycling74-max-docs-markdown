# modifiers

**Module:** max · **Category:** Interaction

> Report modifier key presses

Polls and reports the state of the keyboard's modifier keys.

**Tags:** Max, Interaction

## Inlets

- **0**: bang Triggers Modifier Info

## Outlets

- **0**: 1 if Shift Key Down, 0 if Up
- **1**: 1 if Caps Lock Down, 0 if Up
- **2**: 1 if Option/Alt Key Down, 0 if Up
- **3**: 1 if Ctrl Key Down, 0 if Up
- **4**: 1 if Command/Fn Key Down, 0 if Up

## Arguments

### rate `int` *(optional)*

Polling rate

Specifies a polling rate in milliseconds. The default value is `0` (no polling).

## Messages

### `bang`

Output modifier key states

Sends out a report of the current modifier key states.

### `(keyboard)`

Update modifier values

The keyboard input to `modifiers` comes directly from the computer keyboard.

### `interval rate`

Set the polling rate

The word `interval` followed by a number, specifies the rate, in milliseconds, used when polling the state of the modifier keys. A value of zero disables polling.

## See Also

- [key](key.md)
- [keyup](keyup.md)
- [modifiers](modifiers.md)
- [numkey](numkey.md)
