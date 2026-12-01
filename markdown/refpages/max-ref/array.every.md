# array.every

**Module:** max · **Category:** Array

> Tests all elements in the array

Tests whether all elements in the array pass the provided test. While testing, return the value of the test to the right inlet.

**Tags:** array

## Inlets

- **0**: array in
- **1**: test response (0/1)

## Outlets

- **0**: every element of input array passes test (0/1)
- **1**: test output
- **2**: element index

## Messages

### `bang`

Trigger output

Reprocess previously received arrays and trigger output.

### `int value`

Convert an integer to an array.

Convert an incoming integer to an array, then process as described for the `array` message.

### `float value`

Convert a floating-point number to an array.

Convert an incoming floating-point number to an array, then process as described for the `array` message.

### `list list-value`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `anything list-value`

Convert a list to an array.

Convert an incoming list to an array, then process as described for the `array` message.

### `array ARG_NAME_0`

Tests whether all elements in the array pass the provided test.

When an array is received in the left inlet, `array.every` will send each element of the array through the middle outlet, one at a time. If the element passes the test, return a 1 to the right inlet, otherwise return a 0. After receiving a test result for each element, `array.every` will output an overall result.

### `cancel`

TEXT_HERE

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `in1 ARG_NAME_0`

TEXT_HERE

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## See Also

- [array](array.md)
- [array.filter](array.filter.md)
- [array.some](array.some.md)
