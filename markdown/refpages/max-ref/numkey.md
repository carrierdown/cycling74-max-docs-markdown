# numkey

**Module:** max · **Category:** Interaction

> Interpret numbers typed on the keyboard

**Tags:** Max, Interaction

## Inlets

- **0**: ASCII Key Codes From key

## Outlets

- **0**: Value of Number Typed When Entered
- **1**: Value of Number While It's Being Typed

## Arguments

### format `float` *(optional)*

Output format

A float argument causes `numkey` to understand the decimal point and the fractional part of a number, and send out floats instead of ints. (The argument does not, however, set an initial value for `numkey`. The initial value is always 0.)

## Messages

### `bang`

Output the currently stored value

Sends the number currently stored in `numkey` out the left outlet, and resets the stored number to `0`.

### `int ASCII`

Input an ASCII value

The number is an ASCII value received from a `key` or `keyup` object. When digits are typed on the computer keyboard, `numkey` recognizes the ASCII values and interprets them as the numbers being typed. The keys recognized by `numkey` are the digits 0-9, the Delete (Backspace) key, decimal point (period), Return, and Enter. Digits are combined as a single number and stored in `numkey`.

### `clear`

Reset the stored number to 0

## See Also

- [key](key.md)
- [keyup](keyup.md)
- [number](number.md)
