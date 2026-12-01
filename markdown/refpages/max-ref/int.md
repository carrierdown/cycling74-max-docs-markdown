# int

**Module:** max · **Category:** Data

> Store an integer value

`int` can store and output any given integer number.

**Tags:** Max, Data

## Inlets

- **0**: bang Outputs Value, int Sets and Outputs Value
- **1**: Set Value Without Output

## Outlets

- **0**: Value

## Arguments

### initial-value `number` *(optional)*

Sets an initial value to be stored

Sets an initial value to be stored in `**int**`. If there is no argument, the initial value is 0. An int argument by itself, without the word `int`, is another way of creating and initializing an **int** object. Float values are converted to integers.

## Messages

### `bang`

In left inlet: Sends the stored value out the outlet.

### `int input`

In left inlet: The number replaces the currently stored value and is sent out the outlet.

### `float input`

Converted to `int`.

### `in1 set-input`

In right inlet: The number replaces the stored value without triggering output.

### `send receive-object-name`

In left inlet: The word `send`, followed by the name of a `**receive**` object, sends the value stored in `**int**` to all `**receive**` objects with that name, without sending it out the outlet of the **int**.

### `set set-input`

In left inlet: The word `set`, followed by a number, replaces the stored value without triggering output.

## See Also

- [float](float.md)
- [pv](pv.md)
- [value](value.md)
