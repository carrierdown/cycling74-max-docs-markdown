# &&

**Module:** max · **Category:** Math

> Perform a logical AND

Compares one number to another and outputs a `1` if the two numbers are both non-zero or a `0` if either number is 0.

**Tags:** Max, Math

## Inlets

- **0**: Set Left Operand, Trigger the Calculation
- **1**: Set Right Operand

## Outlets

- **0**: Result = Left && Right

## Arguments

### comparison-value `int` *(optional)*

Comparison value

Sets an initial value to be stored by `&&`. A number in the right inlet changes the value set by the argument.

## Messages

### `bang`

Perform the comparison with the most recent values

In left inlet: Performs the operation with the numbers currently stored. If there is no argument, `&&` initially holds `0`.

### `int input`

Compare to the stored value, cause output

If the number in both inlets is not `0`, then the output is `1`. If the number in one or both of the inlets is `0`, then the output is `0`. A number in the left inlet triggers the output.

### `float input`

Compare to the stored value, cause output

Converted to `int`.

### `in1 comparison-value`

Set the comparison value

In right inlet: The number is compared to the number in the left inlet to determine output but only a number in the left inlet will trigger output.

### `set set-input`

Set the incoming value without output

The word `set` followed by a number will set the input value without causing output.

## See Also

- [&](&.md)
- [|](|.md)
- [||](||.md)
