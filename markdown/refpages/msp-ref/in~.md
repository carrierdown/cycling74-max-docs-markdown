# in~

**Module:** msp · **Category:** MSP Polyphony

> Signal input for a patcher loaded by poly~

Use the `in~` object inside a patcher loaded by the `poly~` object to create a patcher signal inlet.

**Tags:** MSP, MSP Polyphony

## Inlets

- **0** (signal): Dummy

## Outlets

- **0** (signal): Input 1

## Arguments

### inlet-number `int`

Signal inlet number in a `poly` object

Specifies the signal inlet number in a `poly` object. The first inlet is 1.

## Messages

### `comment inlet-description`

Set a comment for display on `poly` object inlet mouseover

Sets a comment for display on `poly` object inlet mouseover

### `signal`

Receive a signal sent to a loaded `poly` object

Receives a signal sent to a loaded `poly` object.

## Attributes

### attr_comment `(symbol, get/set)`

*Assistance Comment*

Comment to display on mouseover

Comment to be displayed on `poly` object inlet mouseover

### chans `(int, get/set)`

*Input Channels*

Input Channels

TEXT_HERE

## See Also

- [mc.in~](mc.in~.md)
- [in](in.md)
- [out](out.md)
- [out~](out~.md)
- [mc.out~](mc.out~.md)
- [poly~](poly~.md)
- [mc.poly~](mc.poly~.md)
- [mcs.poly~](mcs.poly~.md)
- [thispoly~](thispoly~.md)
