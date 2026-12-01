# listfunnel

**Module:** max · **Category:** Lists

> Index and output list elements

Outputs the elements of an incoming list in the format: [index] [element] for each element of the list.

**Tags:** Max

## Inlets

- **0**: list in, Elements Will Be Output Preceded by Their Index

## Outlets

- **0**: list, (Index, Element)

## Arguments

### offset `int` *(optional)*

Initial offset

An integer argument is used to specify an offset for the first index value. If no argument is present, the list elements are numbered beginning with the default index of 0.

## Messages

### `int input`

Output indexed data

The low index value and the received number are sent out as a two-element list.

### `float input`

Output indexed data

The low index value and the received number are sent out as a two-element list.

### `list input`

Output indexed data

Each element of the list is indexed and this index is prepended to the list element and sent out the outlet as a two-element list. The input list may contain ints, floats, and symbols (provided that the first element of the list is not a symbol).

### `anything input`

Output indexed data

Performs the same as `list`.

### `offset offset`

Set index offset

The word `offset` followed by an integer argument is used to specify an offset for the first index value.

## See Also

- [funnel](funnel.md)
- [spray](spray.md)
