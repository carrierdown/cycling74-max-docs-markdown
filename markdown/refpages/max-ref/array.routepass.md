# array.routepass

**Module:** max · **Category:** Array

> Route a complete input array object based on input matching

Like `routepass`, but for array objects.

**Tags:** array

## Inlets

- **0**: array in

## Outlets

- **0**: array out if there are no matches

## Arguments

### match keys `list`

keys to match

Determines the number of outlets. The object will route arrays to the associated outlet if the first element of the array matches the argument key. Unmatched arrays are routed through the rightmost outlet. The special keys `emptystring` and `emptyarray` match the empty string and empty array, and the key `<empty>` matches the empty symbol.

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

Route the array to a specific outlet based on the first element of the array.

The arguments to `array.routepass` determine the number of outlets, as well as how array inputs will be routed. If the first element of the input array does not match any of the arguments, the whole array is sent out of the last outlet. Like the `routepass` object, the input is routed without being altered.

### `dictionary dictionary-value`

Wrap a dictionary object in an array.

Wrap an incoming dictionary object in an array, then process as described for the `array` message.

### `string string-value`

Wrap a string object in an array.

Wrap a string object in an array, then process as described for the `array` message.

## Attributes

### match `(int, get/set)`

*Matching Mode*

Matching Mode

By default `array.routepass` will attempt to match starting at the beginning of the input array. However, some options are available.

Values:
- `Start` — Match at the beginning (the first element)
- `End` — Match at the end (the last element)
- `Contains (Anywhere)` — Match any element
- `Contains (Exclusive Start)` — Match any element except the first
- `Contains (Exclusive End)` — Match any element expect the last
- `Contains (Exclusive Start and End)` — Match any element except the first or last

## See Also

- [array](array.md)
- [routepass](routepass.md)
- [select](select.md)
