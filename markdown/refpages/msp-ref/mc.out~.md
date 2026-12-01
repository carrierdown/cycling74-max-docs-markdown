# mc.out~

> Signal outputs for a patcher loaded by `poly~`

The mc.out~ object sends signals to multiple outlets of its `poly~` object (or multiple channels within the output of `mcs.poly~`). The number of signal outlets is determined by the `chans` attribute. The maximum number of channels for any single `mc.out~` object is 128.

**Tags:** TEXT_HERE

## Inlets

- **0** (multi-channel signal): Outputs 1-1

## Arguments

### starting-outlet-number `int`

Starting signal outlet number in a `poly~` object

Specifies the starting signal outlet number in a `poly~` object (default 1). If an argument of 2 is given, signal outlets will start with the second outlet and continue based on the number of output channels specified with the `chans` attribute.

## Messages

### `comment outlet-description`

Comment for display on `poly~` object outlet mouseover

Sets a comment for display on `poly~` object outlet mouseover.

### `signal`

Output signals to a loaded `poly~` object

Outputs signals to a loaded `poly~` object. The number of signal outputs is determined by the `chans` attribute.

## Attributes

### attr_comment `(symbol, get/set)`

*Assistance Comment*

Comment to display on `poly~` object outlet mouseover

Comment to be displayed on `poly~` object outlet mouseover.

### chans `(int, get/set)`

*Output Channels*

Output Channels

Sets the number of output channels (default 1). If an argument of 4 is given (@chans 4), four signal outlets will be created in the containing `poly~` object. The maximum number of output channels is 128.

## See Also

- [in](in.md)
- [in~](in~.md)
- [mc.in~](mc.in~.md)
- [out](out.md)
- [out~](out~.md)
- [poly~](poly~.md)
- [mc.poly~](mc.poly~.md)
- [mcs.poly~](mcs.poly~.md)
- [thispoly~](thispoly~.md)
