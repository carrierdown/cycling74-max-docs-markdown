# osc.packet

> Store and recall an OSC packet

The `osc.packet` object stores and recalls OSC packets, and can convert them into different formats.

**Tags:** TEXT_HERE

## Inlets

- **0**: OSC packet to store and output immediately
- **1**: OSC packet to store

## Outlets

- **0**: stored OSC packet

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

TEXT_HERE

### `FullPacket ARG_NAME_0 ARG_NAME_1`

TEXT_HERE

### `clear`

TEXT_HERE

### `osc_packet ARG_NAME_0`

TEXT_HERE

## Attributes

### outputformat `(symbol, get/set)`

*Output Format*

Output Format

Set the output format an OSC packet will be converted to.

Default: `osc_packet`

Values:
- `osc_packet` — TEXT_HERE
- `fullpacket` — TEXT_HERE

## See Also

- [param.osc](param.osc.md)
- [osc.codebox](osc.codebox.md)
- [udpsend](udpsend.md)
- [udpreceive](udpreceive.md)
