# zmap

**Module:** max · **Category:** Math

> Maps input range of values to output range

Maps an input range of values and to an output range of values. Similar to `scale`, but clips values to the ranges, and does not allow inverted scaling.

**Tags:** Max, Math

## Inlets

- **0**: Input to be scaled
- **1**: Input Minimum
- **2**: Input Maximum
- **3**: Output Minimum
- **4**: Output Maximum

## Outlets

- **0**: Scaled Output

## Arguments

### minimum-input `number`

Minimum input value

The minimum input value. If the low values is higher than the corresponding high value, the two values are reversed to preserve the high-low relationship.

### maximum-input `number`

Maximum input value

The maximum input value. If the low values is higher than the corresponding high value, the two values are reversed to preserve the high-low relationship.

### minimum-output `number`

Minimum output value

The minimum output value. If the low values is higher than the corresponding high value, the two values are reversed to preserve the high-low relationship. The `zmap` object will clip to the boundaries of the output range.

### maximum-output `number`

Maximum output value

The maximum output value. If the low values is higher than the corresponding high value, the two values are reversed to preserve the high-low relationship. The `zmap` object will clip to the boundaries of the output range.

## Messages

### `bang`

Perform the last scaling operation

Perform the scaling operation on the most recently received input value. If the range values have been changed, the scaling will be based on the new range.

### `int input`

Function depends on inlet

Converted to `float`.

### `float input`

Scale and cause output

In left inlet: The incoming value is scaled according to the mapping provided by the arguments, or values received in the other inlets. Note: The preservation of the high-low relationship is different from the behavior of the `scale` object, which lets you do reverse scaling. Also, note that the `zmap` object will clip to the boundaries of the output range.

### `list input`

Scale all elements of a list

In left inlet: A list of numbers sent to the left inlet will trigger the output of a list consisting of the results of performing the specified scaling operation on each item in the input list.

### `ft1 minimum-input`

Set minimum input value

In second inlet: Sets the low input value. If the value is higher than the high input value, the two values are reversed to preserve the high-low relationship.

### `ft2 maximum-input`

Set maximum input value

In third inlet: Sets the high input value. If the value is lower than the low input value, the two values are reversed to preserve the high-low relationship.

### `ft3 minimum-output`

Set minimum output value

In fourth inlet: Sets the low output value. If the value is higher than the high output value, the two values are reversed to preserve the high-low relationship.

### `ft4 maximum-output`

Set maximum output value

In right inlet: Sets the high output value. If the value is higher than the high output value, the two values are reversed to preserve the high-low relationship.

## See Also

- [scale](scale.md)
- [expr](expr.md)
