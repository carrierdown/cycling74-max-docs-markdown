# split

**Module:** max · **Category:** Control

> Look for a range of numbers

Check if input can fall within a specified range. If it falls within that range, it sends the number out the left outlet and if it does not, then it sends the number out the right outlet.

**Tags:** Max, Control

## Inlets

- **0**: Value to be Sent to One of the Two Outlets
- **1**: Set Lower Limit for Left Outlet
- **2**: Set Upper Limit for Left Outlet

## Outlets

- **0**: Output if Within Limits
- **1**: Output if Not Within Limits

## Arguments

### minimum `number`

Range minimum

The first argument sets the minimum value to be sent out the left outlet. If the first argument is an int, then the `split` object will convert all float values to ints.

### maximum `number`

Range maximum

The second argument sets the maximum value to be sent out the left outlet. If the first argument to split is an int, the output is int. If it is float, the output is float. This is true regardless of the type of the input.

## Messages

### `int input`

Check range and cause output

In left inlet: If the number is within a specified range, it is sent out the left outlet. Otherwise, it is sent out the right outlet. In middle inlet: The number is stored as the minimum value in the range of numbers looked for by `split`. If the number is an int, then the `split` object will convert all float values to ints. In right inlet: The number is stored as the maximum value in the range of numbers looked for by `split`.

### `float input`

Check range and cause output

In left inlet: If the number is within a specified range, it is sent out the left outlet. Otherwise, it is sent out the right outlet. In middle inlet: The number is stored as the minimum value in the range of numbers looked for by `split`. If the number is an int, then the `split` object will convert all float values to ints. In right inlet: The number is stored as the maximum value in the range of numbers looked for by `split`.

## See Also

- [route](route.md)
- [select](select.md)
- [<=](<=.md)
- [>=](>=.md)
