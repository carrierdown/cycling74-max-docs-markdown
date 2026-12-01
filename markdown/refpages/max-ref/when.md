# when

**Module:** max · **Category:** Timing

> Report the current transport time

Outputs the current time of a transport in ticks and bars/beats/units.

**Tags:** Timing

## Inlets

- **0**: bang Reports Current Transport Time

## Outlets

- **0**: Time in Bars/Beats/Units
- **1**: Time in Ticks

## Arguments

### transport `symbol`

Transport name

The name of the transport for connection. Defaults to the global default transport.

## Messages

### `bang`

Output the current transport time

Equivalent to `anything`.

### `int input`

Output the current transport time

Equivalent to `anything`.

### `float input`

Output the current transport time

Equivalent to `anything`.

### `list input`

Output the current transport time

Equivalent to `anything`.

### `anything input`

Output the current transport time

Any list or message causes the current time expressed in bars/beats/units to be sent out the left outlet, and the current time in ticks to be sent out the right outlet.

## Attributes

### transport `(symbol, get/set)`

*Transport Name*

Transport name

The name of a `transport` object with which to associate. The default value is the global 'internal' transport.

## See Also

- [metro](metro.md)
- [translate](translate.md)
- [timepoint](timepoint.md)
- [transport](transport.md)
