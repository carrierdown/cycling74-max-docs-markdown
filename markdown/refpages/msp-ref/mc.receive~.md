# mc.r~

**Module:** msp · **Category:** MSP Routing

> TEXT_HERE

TEXT_HERE

**Tags:** MSP

## Inlets

- **0**: set Changes Source

## Outlets

- **0** (multi-channel signal): Output

## Arguments

### object-name `symbol`

Name of the `mc.receive~` object

Sets the name of the `mc.receive~` object.

### channel-count `int` *(optional)*

Sets the number of channels to receive from `mc.send~`

Sets how many channels `mc.receive~` should output from `mc.send~`. Otherwise, default is (logical channel) 1. When working with `send~`, this argument is optional and unnecessary as there is only one channel of audio.

## Messages

### `(mouse)`

TEXT_HERE

### `set object-name`

TEXT_HERE

### `signal`

TEXT_HERE

## Attributes

### chans `(int, get/set)`

*Output Channels*

Output Channels

TEXT_HERE

### name `(symbol, get/set)`

*Name*

Name

TEXT_HERE

## See Also

- [mc.send~](mc.send~.md)
- [send~](send~.md)
- [receive~](receive~.md)
