# mc.s~

**Module:** msp · **Category:** MSP Routing

> TEXT_HERE

TEXT_HERE

**Tags:** MSP

## Inlets

- **0** (multi-channel signal): Send to receive~

## Arguments

### object-name `symbol`

Name of the `mc.send~` object

Sets the name of the `mc.send~` object.

### channel-count `int` *(optional)*

Sets the number of channels to send to `mc.receive~`.

Sets how many channels `mc.send~` should send to `mc.receive~`. Otherwise, default is (logical channel) 1. When working with `receive~`, this argument is optional and unnecessary as there is only one channel of audio.

## Messages

### `clear`

TEXT_HERE

### `(mouse)`

TEXT_HERE

### `set object-name`

TEXT_HERE

### `signal`

TEXT_HERE

## Attributes

### name `(symbol, get/set)`

*Name*

Name

TEXT_HERE

## See Also

- [mc.receive~](mc.receive~.md)
- [receive~](receive~.md)
- [send~](send~.md)
