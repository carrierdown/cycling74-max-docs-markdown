# unpack

**Module:** max · **Category:** Lists

> Break a list into individual messages

Breaks a list into its elements, and sends each item out a separate outlet.

**Tags:** Lists

## Inlets

- **0**: List to be Unpacked

## Outlets

- **0**: Element 1 of List
- **1**: Element 2 of List

## Arguments

### list-elements `any` *(optional)*

List elements

The number of outlets is determined by the number of arguments. The arguments can be any combination of ints, floats, and symbols. The argument specifies the output of the `unpack` object's outlets; the input type is forced to the outlet type that is defined. If no argument is typed in, `unpack` will have two int outlets.

The conversion from incoming list types to output types is very specific. Symbols received in list elements defined as numbers will output 0. Numbers received in list elements defined as symbols will be converted to the empty symbol ("").

## Messages

### `bang`

Output stored elements

Causes each stored item of a list to be sent out the corresponding outlet.

### `int input`

Output a single element

The number is sent out the left outlet.

### `float input`

Output a single element

The number is sent out the left outlet.

### `list input`

Output list elements

Each item in the list (up to the number of outlets) is sent out the outlet corresponding to its position in the list.

### `anything input`

Output elements

Performs the same function as `list`.

## See Also

- [iter](iter.md)
- [listfunnel](listfunnel.md)
- [join](join.md)
- [pack](pack.md)
- [pak](pak.md)
- [spray](spray.md)
- [unjoin](unjoin.md)
- [zl](zl.md)
