# float

**Module:** max · **Category:** Data

> Store a decimal number

`float` can store and output any given floating-point number.

**Tags:** Max, Data

## Inlets

- **0**: bang Outputs Value, int Sets and Outputs Value
- **1**: Set Value Without Output

## Outlets

- **0**: Value

## Arguments

### initial-value `float` *(optional)*

TEXT_HERE

Sets an initial value to be stored in `float`. If there is no argument, the initial value is `0`. A float argument by itself, without the word `float`, is another way of creating and initializing a `float` object.

## Messages

### `bang`

In left inlet: Sends the stored value out the outlet

In left inlet: Sends the stored value out the outlet.

### `int input`

Converted to `float`.

### `float input`

In left inlet: The number replaces the currently stored value and is sent out the outlet

In left inlet: The number replaces the currently stored value and is sent out the outlet.

### `in1 set-input`

In right inlet: The number replaces the stored value without triggering output

In right inlet: The number replaces the stored value without triggering output.

### `send receive-object-name`

In left inlet: The word `send`, followed by a name of a `receive` object, sends the number stored in the `float` object to all `receive` objects with that name, without sending it out the `float` object's outlet.

### `set set-input`

In left inlet: The word `set`, followed by a number, replaces the stored value without triggering output.

## See Also

- [int](int.md)
- [pv](pv.md)
- [value](value.md)
