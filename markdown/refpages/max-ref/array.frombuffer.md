# array.frombuffer

**Module:** max · **Category:** Array

> Read audio buffer values into an array object

Determine the properties of a buffer that has been read into an array object.

**Tags:** array

## Inlets

- **0**: array, messages in
- **1**: array, messages in

## Outlets

- **0**:
- **1**: channel count out

## Arguments

### buffername `symbol` *(optional)*

Buffer Name

The name of the buffer to reference

## Messages

### `bang`

Trigger Output

Reprocess previously received buffer values and trigger output.

### `list ARG_NAME_0`

Receive a list of messages

## Attributes

### buffername `(symbol, get/set)`

*Buffer Name*

Buffer Name

The name of the buffer to reference

### channelcount `(int, get/set)`

*Number of Channels to Read From Buffer*

Number of Channels to Read From Buffer

TEXT_HERE

Default: `-1`

### channelstart `(int, get/set)`

*First Channel To Read From Buffer*

First Channel To Read From Buffer

TEXT_HERE

Default: `0`

### flatsinglechannel `(int, get/set)`

*Flatten Single Channel Arrays*

Flatten Single Channel Arrays

TEXT_HERE

Default: `0`

### framelength `(int, get/set)`

*Number of Frames to Read From Buffer*

Number of Frames to Read From Buffer

TEXT_HERE

Default: `-1`

### frameoffset `(int, get/set)`

*Frame Offset into Buffer*

Frame Offset into Buffer

TEXT_HERE

Default: `0`

## See Also

- [array](array.md)
- [array.tobuffer](array.tobuffer.md)
- [peek~](peek~.md)
- [poke~](poke~.md)
