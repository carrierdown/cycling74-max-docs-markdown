# translate

**Module:** max · **Category:** Timing

> Convert between different time formats

The `translate` object converts from any of the fixed or relative Max [time values](time_value_syntax) to any other fixed or relative time value.

**Tags:** Max, time, Timing

## Inlets

- **0**: Time Value to Convert

## Outlets

- **0**: Converted time value

## Arguments

### input-format `symbol` *(optional)*

Input time format

The first argument sets the input format to expect. These arguments are a shortcut for setting the attributes of this object which do the same thing. Time can be specified in any of the [time formats](time_value_syntax) used in Max.

### output-format `symbol` *(optional)*

Output time format

The second argument sets the format to output. These arguments are a shortcut for setting the attributes of this object which do the same thing. Time can be specified in any of the [time formats](time_value_syntax) used in Max.

## Messages

### `bang`

Convert the previous value

The last time passed in is converted into the output type specified. Where appropriate, the input type of the last time passed in will be re-assessed by checking the in attribute.

### `int time`

Convert and output a time value

The time value is converted from the input to output time format and sent out the outlet.

### `float time`

Convert and output a time value

The time value is converted from the input to output time format and sent out the outlet.

### `list time`

Convert and cause output

When `listmode` is enabled and the input and output time formats are single valued, list items are translated individually and produce a corresponding output list. For example, if the input format is `ticks` and the output format is `ms` at a tempo of 120 BPM, the input list `480 240 120` will produce an output of `500 250 125`. When `listmode` is disabled or the input or output time formats are multi-valued, an input list will be treated as describing a single time value with multiple elements.

### `anything time`

Convert and output time value

The time value is converted from the input to output time format and sent out the outlet.

## Attributes

### in `(symbol, get/set)`

*Input Format*

Input format

Sets the time format of the input to be translated.

Default: `bbu`

Values:
- `ticks` — TEXT_HERE
- `ms` — TEXT_HERE
- `bars.beats.units` — TEXT_HERE
- `samples` — TEXT_HERE
- `hz` — TEXT_HERE
- `notevalues` — TEXT_HERE
- `hh:mm:ss` — TEXT_HERE

### listen `(int, get/set)`

*Listen to Tempo Changes*

Listen mode

When `listen` is enabled, `transport` will output new values for the most recent input when the transport tempo or time signature changes. `listen` is enabled by default.

Default: `1`

### listmode `(int, get/set)`

*Translate Lists*

Translate Lists

When `listmode` is enabled, incoming lists are treated as a series of single values to translate one-by-one, producing a list of translated time values. However, list conversion only happens when both the input and output time formats are single-valued. When `listmode` is disabled or the input or output time formats are multi-valued, an input list will be treated as describing a single time value with multiple elements.

Default: `0`

### mode `(symbol, get/set)`

*Mode*

Time value mode

Sets the mode for time values. The `translate` object can output time values in either *position* relative to the system start value of 1.1.0 or *interval*, where a value of 1.1.0 would indicate one bar, one beat, and no units (2400 ticks at 4/4 in the default resolution). Note: this attribute may not apply, depending on the type of unit conversion.

Default: `interval`

Values:
- `interval` — Value represents a time interval
- `position` — Value represents a position in time

### out `(symbol, get/set)`

*Output Format*

Output Format

Set the time format to use for output

Default: `ticks`

Values:
- `ticks` — TEXT_HERE
- `ms` — TEXT_HERE
- `bars.beats.units` — TEXT_HERE
- `samples` — TEXT_HERE
- `hz` — TEXT_HERE
- `notevalues` — TEXT_HERE
- `hh:mm:ss` — TEXT_HERE

### transport `(symbol, get/set)`

*Transport Name*

Transport name

The name of a `transport` object to use for tempo information. The default value is the global 'internal' transport.

## See Also

- [metro](metro.md)
- [timepoint](timepoint.md)
- [transport](transport.md)
- [when](when.md)
