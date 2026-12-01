# pong

**Module:** max · **Category:** Math

> Range limiting

Use the `pong` object to clip, fold, or wrap its input within the range of a low value and a high value.

**Tags:** MSP

## Inlets

- **0**: Float Input
- **1**: (float) Lo val
- **2**: (float) Hi val

## Outlets

- **0** (signal): (float) Output

## Arguments

### low-value `float` *(optional)*

Default low range boundary

### high-value `float` *(optional)*

Default high range boundary

## Messages

### `int input`

Converted to `float`.

TEXT_HERE

### `float input`

Function depends on inlet

In left inlet: All incoming float values which exceed the high or low value ranges specified by arguments to the `pong` object are either folded back into this range, wrapped, or clipped according to the `mode` of the `pong` object. In center inlet: Sets the low range boundary for the `pong` object. In right inlet: Sets the high range boundary for the `pong` object.

### `list input`

Limit the values of numbers in a list

In left inlet: Lists of numbers are processed together as per the `float` entry.

## Attributes

### mode `(symbol, get/set)`

Behaviour of limiting when input exceeds range

Behaviour of limiting when input exceeds range. Options are clip, wrap, and fold.

Default: `none`

Values:
- `none` — TEXT_HERE
- `clip` — TEXT_HERE
- `wrap` — TEXT_HERE
- `fold` — TEXT_HERE

### range `(float, size 2, get/set)`

The range within which to keep values

The range within which to keep values. Values outside of this range will be subject to a limiting algorithm chosen by the mode attribute.

## See Also

- [clip](clip.md)
- [pong~](pong~.md)
