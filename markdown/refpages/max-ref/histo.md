# histo

**Module:** max · **Category:** Data

> Create a histogram of numbers received

Records and outputs histogram data of the numbers it receives.

**Tags:** Max, Data

## Inlets

- **0**: Numbers to Keep Track Of (and 'clear' Message)
- **1**: How Many of a Number

## Outlets

- **0**: Number Out
- **1**: Quantity of a Given Number

## Arguments

### size `int` *(optional)*

Histogram size

`histo` takes an optional argument to set the size of the histogram. The default size is 128 (0-127).

## Messages

### `bang`

Output count of last value received

Using the number most recently received in the left inlet, `histo` reports out the right outlet how many times that number has been received, and sends the number itself out the left outlet. If no number has been previously received in the left inlet, `0` is sent out both outlets.

### `int count`

Input data and cause output

In left inlet: `histo` keeps count of how many times it has received a number between 0 and 127 in the left inlet. When a number is received, `histo` includes it in the count, sends the number of times that number has been received out the right outlet, and passes the number itself out the left outlet. Numbers outside the range 0-127 are ignored.

### `clear`

Clear histogram counts

Erases the memory of `histo`, to begin a new histogram.

### `in1 count`

Query a value count

In right inlet: Has the same effect as a number in the left inlet, except that the number is not counted by `histo`.

## See Also

- [anal](anal.md)
- [itable](itable.md)
- [prob](prob.md)
- [table](table.md)
