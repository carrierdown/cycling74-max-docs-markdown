# past

**Module:** max · **Category:** Control

> Notify when a threshold is passed

Sends a bang when a number rises above a certain specified value.

**Tags:** Max, Control

## Inlets

- **0**: Input to be Synchronized

## Outlets

- **0**: bang When Numbers Rise Above Specified Value

## Arguments

### list `list`

Threshold list

Sets the numbers which must be exceeded by the numbers received in the inlet. Output will be triggered when any of the threshold values are met or exceeded.

### number `int`

Threshold number

Triggers output when the number is met or exceeded.

## Messages

### `int input`

Test for threshold

If there is only one argument, and the input is greater than the argument, and the previous input was not greater than or equal to it, `past` sends a `bang` out the outlet.

### `float input`

Test for threshold

If there is only one argument, and the input is greater than the argument, and the previous input was not greater than or equal to it, `past` sends a `bang` out the outlet.

### `list input`

Test values for threshold

The numbers in the list are compared to the arguments. If all of the numbers in the list are greater than or equal to the corresponding arguments, a `bang` is sent out the outlet. Before a `bang` is sent again, however, `past` must receive a `clear` message, or must receive another list in which the number that equaled or exceeded its argument goes back below (is less than) its argument.

### `clear`

Reset threshold status

Causes `past` to forget previously received input, readying it to send a `bang` message again.

### `set watch-list`

Set the threshold value(s)

The word `set`, followed by one or more numbers, sets the numbers which must be equaled or exceeded by the numbers received in the `past` object's inlet.

## See Also

- [maximum](maximum.md)
- [peak](peak.md)
- [>](>.md)
