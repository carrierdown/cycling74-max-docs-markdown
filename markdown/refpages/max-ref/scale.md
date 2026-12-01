# scale

**Module:** max · **Category:** Math

> Map values to an output range

The scale object maps an input range of float or integer values to an output range. The output range can be larger or smaller than the input range, can be inverted and can change numeric type. If specified, the mapping can also be exponential. Please note that unanticipated results can occur when using integer arguments, as output values are truncated rather than rounded. For precise output values, use float arguments.

**Tags:** Max, math

## Inlets

- **0**: input value
- **1**: input range low
  The low value of the expected input range
- **2**: input range high
  The high value of the expected input range
- **3**: output range low
  The low value of the output range
- **4**: output range high
  The high value of the output range
- **5**: exponential base value
  The exponential base value determines the curve used for mapping input values to output values.

## Outlets

- **0**: Output value

## Arguments

### input-low `number` *(optional)*

Set the low end of the input range

Sets the low end of the expected input range. Incoming values are not clipped to this range; rather, the input range is used to determine the value mapping formula.

### input-high `number` *(optional)*

Set the high end of the input range

Sets the high end of the expected input range. Incoming values are not clipped to this range; rather, the input range is used to determine the value mapping formula.

### output-low `number` *(optional)*

Set the low end of the output range

This sets the low end of the output range, and will be the lowest output value if the input value stays with its expected range.

### output-high `number` *(optional)*

Set the high end of the output range

This sets the high end of the output range, and will be the highest output value if the input value stays with its expected range.

### exponential `float` *(optional)*

Determine the curve of value mapping

This optional fifth argument specifies the nature of the scaling curve. This argument must be a floating-point number greater than 1., with larger values leading to steeper exponential curves. In classic mode a typical value for this argument is 1.06. The object does its actual scaling after the exponential calculation, and the number is converted according to the following expression: (out_high-out_low >= 0) ? (out_low + (out_high-out_low) * ( (out_high - out_low) * exp(-1*(in_high-in_low)*log(power)) * exp(x*log(power)))): (-1) * ( out_low + (out_high-out_low) * ( (out_high - out_low) * exp(-1*(in_high-in_low)*log(power)) * exp(x*log(power)))) In non- classic (modern) mode the value for the scaling curve must be higher than 0. and is converted according to the following expression: ((x-in_low)/(in_high-in_low) == 0) ? out_low: (((x-in_low)/(in_high-in_low)) > 0) ? (out_low + (out_high-out_low) * ((x-in_low)/(in_high-in_low))^exp): ( out_low + (out_high-out_low) * -((((-x+in_low)/(in_high-in_low)))^(exp))) Note that prior to Max 6.0.4 the exponent was inverted. Thus, if you gave it an exponent of 2 the object behaved like it had an exponent of 0.5, and if you gave it an exponent of 0.5 it behaved like it had an exponent of 2. Patches from versions prior to 6.0.4 may require updating to work properly.

## Messages

### `bang`

Perform the last scaling operation

Perform the scaling operation on the most recently received input value. If the range values have been changed, the scaling will be based on the new range.

### `int input`

Scale an integer value

The scaling function is performed on the incoming value. If any of the range types are floating point, the value is converted into a `float` for the calculation.

### `float input`

Scale a float value

In left inlet: The scaling function is performed on the incoming value. If the input range type is integer, the value is converted into an `int` for the calculation. In second inlet: Sets the low end of the input range. In third inlet: Sets the high end of the input range. In fourth inlet: Sets the low end of the output range. In fifth inlet: Sets the high end of the output range. In sixth inlet: Sets the scaling curve value as described in the object arguments section.

### `list input`

Scale a list of numbers

A list of numbers sent to the left inlet will trigger the output of a list with the results of scaling operation perforned on each item.

## Attributes

### classic `(int, get/set)`

*Classic Exponential Compatibility Mode*

Backward compatibility mode

Classic mode uses exponential function that is backward compatible with old IRCAM patchers.

Values:
- `Off`
- `On`
- `Off + Inverse`

## See Also

- [expr](expr.md)
- [linedrive](linedrive.md)
- [zmap](zmap.md)
- [scale~](scale~.md)
- [clip](clip.md)
- [clip~](clip~.md)
