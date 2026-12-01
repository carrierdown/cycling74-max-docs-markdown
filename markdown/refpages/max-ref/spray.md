# spray

**Module:** max · **Category:** Data, Lists

> Distribute a value to a numbered outlet

Accepts lists as input, where the first number is taken as the outlet number, and one or more values that follow are sent out that outlet and those to its right, in right-to-left order. The argument sets the number of outlets (there is no set limit). The default number of outlets is 2.

**Tags:** Max, Data, Lists

## Inlets

- **0**: list: Outlet Number Followed by Data

## Outlets

- **0**: Outlet Number 0
- **1**: Outlet Number 1

## Arguments

### outlets `int` *(optional)*

Number of outlets.

The first argument sets the number of outlets. If there is no argument present, the object has two outlets.

### offset `int` *(optional)*

Numbering offset

The second argument sets an offset for the numbering of the outlets. If the second argument is not present, the outlets are numbered beginning with 0.

### listmode `int` *(optional)*

List Mode

The third argument, if set to '1', sets the object to "list mode." In "list mode," an entire list is output through the indicated outlet (with the optional offset provided by the second object argument), instead of unpacking the list and sending the individual elements out sequential outlets. This argument defaults to '0'.

## Messages

### `int input`

Post an error

Posts an error-message in the Max Console stating that `spray` requires a list.

### `list input`

Send values to numbered outlets

The first number in the list is a number that specifies the outlet number starting at 0 for the leftmost outlet; the second is an int or float value to send out that outlet. If there are additional elements in the list, they are sent out the subsequent outlets to the right of the one specified by the first number in the list. The list may contain only ints or floats; symbols will be ignored. If the first number is -1, the remaining elements of the list will be repeated to all outlets.

### `offset shift`

Set the numbering offset

The word `offset` followed by a number will offset the output of the object by the number of outlets given shifted to the left (a negative number will specify the number of outlets offset to the right).

## See Also

- [cycle](cycle.md)
- [funnel](funnel.md)
- [gate](gate.md)
- [listfunnel](listfunnel.md)
- [route](route.md)
- [unjoin](unjoin.md)
- [unpack](unpack.md)
