# out

**Module:** msp · **Category:** MSP Polyphony

> Message output for a patcher loaded by poly~ or pfft~

`out` defines a message outlet for a patcher loaded by `poly~` or `pfft~`.

**Tags:** MSP, MSP Polyphony

## Inlets

- **0**: Send Messages Out Patcher Outlet 1

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Send bangs to the corresponding outlet of a `pfft~` or `poly~` object

Sends bangs out the corresponding outlet of the `pfft~` or `poly~` object in which it is embedded.

### `int output`

Send integer values to the corresponding outlet of a `pfft~` or `poly~` object

Sends integer values out the corresponding outlet of the `pfft~` or `poly~` object in which it is embedded.

### `float output`

Send floating-point values to the corresponding outlet of a `pfft~` or `poly~` object

Sends floating-point values out the corresponding outlet of the `pfft~` or `poly~` object in which it is embedded.

### `list output`

Send lists to the corresponding outlet of a `pfft~` or `poly~` object

Sends lists out the corresponding outlet of the `pfft~` or `poly~` object in which it is embedded.

### `anything output`

Send input to the corresponding outlet of a `pfft~` or `poly~` object

Sends input out the corresponding outlet of the `pfft~` or `poly~` object in which it is embedded.

### `comment outlet-description`

Set a comment for display on `poly` object outlet mouseover

Sets a comment for display on `poly` object outlet mouseover

## Attributes

### attr_comment `(symbol, get/set)`

*Assistance Comment*

Comment to display on mouseover

Comment to be displayed on `poly` object outlet mouseover

## See Also

- [in](in.md)
- [in~](in~.md)
- [out](out.md)
- [out~](out~.md)
- [pfft~](pfft~.md)
- [poly~](poly~.md)
- [thispoly~](thispoly~.md)
