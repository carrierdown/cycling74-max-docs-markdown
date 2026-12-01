# thresh

**Module:** max · **Category:** Lists, Timing

> Combine numbers, symbols and lists when received close together

Collects items into a list if they appear within a certain specifiable amount of time. Each time an item arrives, the time is reset.

**Tags:** Max, Lists, Timing

## Inlets

- **0**: Numbers to be Gathered Into list
- **1**: Arrival Threshold

## Outlets

- **0**: Gathered list

## Arguments

### threshold `int` *(optional)*

Initial threshold time

Sets an initial value for the threshold time. If no argument is present, the initial value is 10 milliseconds.

### threshold-time `float` *(optional)*

Initial threshold time

Converted to `int`.

## Messages

### `int input`

Append to current list

In left inlet: Numbers, symbols and lists are combined into a list if received within a certain time of each other. When the time between incoming values is greater than the specified threshold, the list is sent out the outlet, and a new list is started.

### `float input`

Function depends on inlet

In left inlet: Numbers, symbols and lists are combined into a list if received within a certain time of each other. When the time between incoming values is greater than the specified threshold, the list is sent out the outlet, and a new list is started. In right inlet: The number is stored as the time, in milliseconds, to wait before sending out the compiled list of numbers. If no new number is received in the left inlet within that time, the list is sent out and a new list is started.

### `list input`

Append to current list

In left inlet: The entire list is appended to the list stored in `thresh`.

### `anything input`

Append to current list

Numbers, symbols and lists are combined into a list if received within a certain time of each other. When the time between incoming values is greater than the specified threshold, the list is sent out the outlet, and a new list is started.

### `symbol input`

Append to current list

Numbers, symbols and lists are combined into a list if received within a certain time of each other. When the time between incoming values is greater than the specified threshold, the list is sent out the outlet, and a new list is started.

## See Also

- [bondo](bondo.md)
- [buddy](buddy.md)
- [iter](iter.md)
- [join](join.md)
- [pack](pack.md)
- [quickthresh](quickthresh.md)
- [zl](zl.md)
