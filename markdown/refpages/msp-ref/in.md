# in

**Module:** msp · **Category:** MSP Polyphony

> Message input for a patcher loaded by poly~ or pfft~

`in` defines a message inlet for a patcher loaded by `poly~` or `pfft~`.

**Tags:** MSP, MSP Polyphony

## Inlets

- **0**: Dummy

## Outlets

- **0**: Input 1 to Patcher

## Arguments

### inlet-number/positioning `int`

Inlet number

Obligatory. Each in object is identified by a unique index number which specifies which message inlet in a `poly~` or `pfft~` object it corresponds to. The first outlet is 1.

## Messages

### `comment inlet-description`

Set a comment for display on `poly` object inlet mouseover

Sets a comment for display on `poly` object inlet mouseover

## Attributes

### attr_comment `(symbol, get/set)`

*Assistance Comment*

Comment to display on mouseover

Defines the comment displayed whenever the mouse is rolled over the inlet which corresponds to the `in` of the actual `poly~` or `pfft~` object.

## See Also

- [in~](in~.md)
- [inlet](inlet.md)
- [out](out.md)
- [out~](out~.md)
- [outlet](outlet.md)
- [pfft~](pfft~.md)
- [poly~](poly~.md)
- [thispoly~](thispoly~.md)
