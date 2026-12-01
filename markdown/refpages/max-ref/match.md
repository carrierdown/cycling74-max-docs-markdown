# match

**Module:** max · **Category:** Control

> Watch for a message match, then output the message

Watches an incoming stream of ints, floats, symbols, lists, or messages, and outputs the stream after it has met the specification of its arguments.

**Tags:** Max, Control

## Inlets

- **0**: Input Sequence to be Matched

## Outlets

- **0**: list of Matched Sequence

## Arguments

### match-list `list`

The match list

The arguments specify numbers to look for, in the proper order. The word `nn` can be used as a wild card that will match any number.

## Messages

### `int input`

Compare to argument list

If the numbers match the arguments, in the proper order, they are sent out as a list.

### `float input`

Compare to argument list

If the numbers match the arguments, in the proper order, they are sent out as a list.

### `list input`

Compare to argument list

If the input-list matches the arguments, in the proper order, they are sent out as a list.

### `anything input`

Compare to argument list

Performs the same as `list`.

### `clear`

Ignore previously received values

Causes `match` to forget all numbers it has received up to that time.

### `set match-list`

Set a new match list

The word `set`, followed by a list of numbers, specifies a new series of numbers `match` will look for.

## See Also

- [iter](iter.md)
- [join](join.md)
- [pack](pack.md)
- [select](select.md)
