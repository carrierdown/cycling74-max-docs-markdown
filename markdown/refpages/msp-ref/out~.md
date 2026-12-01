# out~

**Module:** msp · **Category:** MSP Polyphony

> Signal output for a patcher loaded by poly~

Use the `out~` object inside a patcher loaded by the `poly~` object to create a patcher signal outlet.

**Tags:** MSP, MSP Polyphony

## Inlets

- **0** (signal): Output 1 of Patcher

## Arguments

### outlet-number `int`

Signal outlet number in a `poly` object

Specifies the signal outlet number in a `poly` object. The first outlet is 1.

## Messages

### `comment outlet-description`

Set a comment for display on `poly` object outlet mouseover

Sets a comment for display on `poly` object outlet mouseover

### `signal`

Output a signal to a loaded `poly` object

Outputs a signal to a loaded `poly` object.

## Attributes

### attr_comment `(symbol, get/set)`

*Assistance Comment*

Comment to display on mouseover

Comment to be displayed on `poly` object outlet mouseover

### chans `(int, get/set)`

*Output Channels*

Output Channels

TEXT_HERE

## See Also

- [in](in.md)
- [in~](in~.md)
- [out](out.md)
- [poly~](poly~.md)
- [thispoly~](thispoly~.md)
