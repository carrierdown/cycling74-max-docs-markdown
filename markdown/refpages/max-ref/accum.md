# accum

**Module:** max · **Category:** Math

> Store, add to, and multiply a number

Stores a value (int or float), then adds or multiplies into it. If the argument is an integer, the multiplication is done in floating-point then converted to integer.

**Tags:** Max, Math

## Inlets

- **0**: int Sets and Outputs Value, bang Outputs Value
- **1**: Add Input to Current Value
- **2**: Multiplies Current Value by Input

## Outlets

- **0**: Accumulator Output

## Arguments

### initial `int or float` *(optional)*

Initial stored value

Sets the initial value stored in `accum`. An argument with a decimal point causes the value to be stored as a float.

## Messages

### `bang`

Output the stored value

In left inlet: Outputs the value currently stored in `accum`.

### `int input`

Store value and cause output

In left inlet: Replaces the value stored in `accum`, and sends the new value out the outlet.

### `float input`

Function depends on inlet

In left and middle inlet: Converted to `int`, unless `accum` has a float argument. In right inlet: Multiplication is done with floats, even if the value is stored as an int.

### `ft1 input`

Add to the current value without triggering output

In left inlet: The message `ft1`, followed by a number, adds the number to the stored value without triggering output.

### `in1 input`

Add to the stored value with no output

In middle inlet: The number is added to the stored value, without triggering output.

### `in2 input`

Multiply by stored value with no output

In right inlet: The stored value is multiplied by the input, without triggering output.

### `set input`

Set the stored value with no output

In left inlet: The word `set`, followed by a number, sets the stored value to that number, without triggering output.

## See Also

- [counter](counter.md)
- [float](float.md)
- [int](int.md)
