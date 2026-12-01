# mc.in~

> Signal inputs for a patcher loaded by poly~

The `mc.in~` object receives signals from multiple inlets to the `poly~` object (or multiple channels within the input to `mcs.poly~`), and outputs those signals as one multichannel signal. The number of signal inlets is determined by the `chans` attribute.

**Tags:** TEXT_HERE

## Inlets

- **0** (signal): Dummy

## Outlets

- **0** (multi-channel signal): Inputs

## Arguments

### starting-inlet-number `int`

Starting inlet number in a `poly~` object

Specifies the starting inlet number in a `poly~` object (default 1). If an argument of 2 is given, signal inlets will start with the second inlet and continue based on the number of input channels specified with the `chans` attribute.

## Messages

### `comment inlet-description`

Set a comment for display on `poly~` object inlet mouseover

Sets a comment for display on `poly~` object inlet mouseover.

### `signal`

Receive signals sent to a loaded `poly~` object

Receives signals sent to a loaded `poly~` object. The number of signal inputs is determined by the `chans` attribute.

## Attributes

### attr_comment `(symbol, get/set)`

*Assistance Comment*

Comment to display on mouseover

Comment to be displayed on `poly~` object inlet mouseover.

### chans `(int, get/set)`

*Input Channels*

Input Channels

Sets the number of input channels (default 1). If an argument of 4 is given (@chans 4), four signal inlets will be created in the containing poly~ object. The maximum number of channels for any single `mc.in~` object is 128.

## See Also

- [in~](in~.md)
- [in](in.md)
- [out](out.md)
- [out~](out~.md)
- [mc.out~](mc.out~.md)
- [poly~](poly~.md)
- [mc.poly~](mc.poly~.md)
- [mcs.poly~](mcs.poly~.md)
- [thispoly~](thispoly~.md)
