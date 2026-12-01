# mc.op~

**Module:** MSP · **Category:** MC

> Apply arithmetic operators to a multichannel signal

The `mc.op~` object, similar to `jit.planeop`, performs one of several arithmetic operations combining each sample of a multichannel input to produce a single-channel output.

**Tags:** MC

## Inlets

- **0** (multi-channel signal): Input
  `mc.op~` will perform an arithmetic operation on a connected multichannel input according to the current setting of its `op` attribute.

## Outlets

- **0** (signal): Computed Output
  `mc.op~` produces a single-channel signal result from its operation.

## Messages

### `signal`

Input

`mc.op~` will perform an arithmetic operation on all channels of a connected multichannel signal.

## Attributes

### op `(symbol, get/set)`

*Operator*

Operator used to calculate the combined output signal

The `mc.op~` object can apply one of several operators to all channels of a connected multichannel signal. Each operator calculates the nth output sample on the basis of an operation on the nth sample of each input channel.

Default: `avg`

Values:
- `avg` — Average
- `sum` — Sum
- `product` — Product
- `min` — Minimum
- `max` — Maximum

## See Also

- [mc](mc.md)
- [mc.mixdown~](mc.mixdown~.md)
- [mc.dup~](mc.dup~.md)
