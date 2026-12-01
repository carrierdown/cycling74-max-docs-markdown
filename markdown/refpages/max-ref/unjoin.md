# unjoin

**Module:** max · **Category:** Lists

> Break a list into messages

Separates a list's elements by group, and send each group of items out a separate outlet.

**Tags:** TEXT_HERE

## Inlets

- **0**: Input

## Outlets

- **0**: Output (0)
- **1**: Output (1)
- **2**: Extra

## Arguments

### outlets `int`

Number of outlets

Specifies the number of outlets (in addition to the rightmost outlet, which is always present).

## Messages

### `int input`

Output a single number

The number is sent out the left outlet.

### `float input`

Output a single number

The number is sent out the left outlet.

### `list input`

Separate and output message groups

Items from the input list are separated into lists containing the number of elements specified by the outsize attribute and sent out the outlet corresponding to their group position in the list. Any remaining items are sent out the right outlet.

### `anything input`

Separate and output message groups

Performs the same function as `list`.

## Attributes

### outsize `(atom_long, get/set)`

*Output Size*

Output Size

Defines the number of items to be sent out the outlets.

Default: `1`

## See Also

- [join](join.md)
- [pack](pack.md)
- [pak](pak.md)
- [unpack](unpack.md)
