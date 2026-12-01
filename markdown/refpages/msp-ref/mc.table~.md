# mc.table~

**Category:** Multichannel

> Signal Table Lookup (multichannel)

Use `table~` to remap incoming signal values with a `table` object.

**Tags:** MSP

## Inlets

- **0** (signal): Input
  Incoming signal values are used as indices for table lookup. If your input signal is not in the range of 0 to the table size, use the `inmap` attribute to specify an input range to map to the entire size of the table. Note the indices are zero-relative so for a table of size 128 the indices range from 0 to 127.

## Outlets

- **0** (signal): Output
  Output signal values produced by table lookup. If you want to adjust the range of the table values (for example so they range from 0 to 1), use the `outscale` attribute to specify an output range.

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output random value

The `bang` message treats the table as a probability distribution and outputs a signal corresponding to a randomly chosen index within the table. A location in the table with a higher value is more likely to have its index selected.

### `int ARG_NAME_0`

Set index for table lookup

See description for `float`

### `float ARG_NAME_0`

Set index for table lookup

When a signal is not connected to the inlet of `table~`, a number sets the index to use for table lookup output. If the number contains a fractional part and `interp` is set to Linear, the output will be interpolated between two table values. The number is also mapped to an index according to the current setting of the `inmap` attribute and the table value is scaled according to the `outscale` attribute.

### `(mouse)`

Edit table values

Double-clicking on a `table~` object opens a window where you can edit the values of the lookup table.

### `goto ARG_NAME_0`

Change index for prev and next messages

The word `goto`, followed by a table index, sets the next table index used by either the `prev` or `next` messages as they increment or decrement through the table. Unlike a `float` or `int`, `goto` itself does not change the output of the `table~` object and its index is not modified by the `inmap` attribute.

### `next`

Increment table index

When a signal is not connected to the inlet of `table~`, the `next` message adds one to the most recent table index set by the `int`, or `float`, then causes the `table~` to output the value at this index as a signal. If a `goto` message immediately preceded `next`, the value at the specified index is output. Note that `next` does not force the table index to an integer value, so it preserves any fractional part of the index caused by a previous `float` message. When `next` increments the index and it is larger than the table size, it wraps around to zero.

### `prev`

Decrement table index

When a signal is not connected to the inlet of `table~`, the `prev` message subtracts one from the most recent table index set by the `int`, or `float`, then causes the `table~` to output the value at this index as a signal. If a `goto` message immediately preceded `prev`, the value at the specified index is output. Note that `prev` does not force the table index to an integer value, so it preserves any fractional part of the index caused by a previous `float` message. When `prev` decrements the index and it becomes less than zero, it will wrap around to the end of the table.

### `signal`

Signal Input

Incoming signal values are used as indices for table lookup.

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### embed `(int, get/set)`

*Save Data With Patcher*

Save Data With Patcher

When the `embed` attribute is enabled, table values are saved in a patcher file and restored when it is reopened.

Default: `1`

### extend `(int, get/set)`

*Index Outside Table Handling*

Index Outside Table Handling

The `extend` attribute controls how `table~` responds when an input index value (either signal or float) is less than zero or greater than the table size.

Values:
- `Zero` — Output zero
- `Extend` — Output lowest or highest table values
- `Wrap` — Wrap index
- `Ignore` — Don't change output

### inmap `(atom, get/set)`

*Input Scale to Table Index*

Input Scale to Table Index

The `inmap` attribute specifies a range of input samples to map to table indices. For instance if your input signal will be between 0 and 1, you can use an `inmap` of `0 1`, which will scale to the current size of the table. If the table changes size, the current input map adjusts automatically. To clear the current `inmap`, use a value of `none` or `0 0`.

### inputmode `(int, get/set)`

*Input Mode*

Input Mode

The `inputmode` attribute determines how input values produce output values.

Values:
- `Lookup` — Lookup
- `Increment Index` — Increment Index
- `Random Distribution` — Random Distribution

### interp `(int, get/set)`

*Interpolation Mode*

Interpolation Mode

The `interp` attribute determines how input values between integer table indices produce output.

Values:
- `None` — Truncate Index
- `Linear` — Linear Interpolation
- `Round` — Round Index

### name `(symbol, get/set)`

*Table Name*

Table Name

The `name` attribute permits table data to be shared among multiple table objects (`table~`, `table`, or `itable`) with the same name. Changing the `name` switches the table used for lookup.

### outscale `(atom, get/set)`

*Output Scaling*

Output Scaling

The `outscale` attribute specifies a range of output samples. The current range of the table will map to the specified range. For example, if you want the output of `table~` to range from 0 - 1, set `outscale` to `0 1`. The output scaling adjusts automatically to keep output values in the specified range even if the table range changes. To clear the current `outscale` use a value of `none` or `0 0`.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters).

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Mapping

When `parameter_mappable` is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping). (default = 1).

Default: `1`

### range `(int, get/set)`

*Table Range*

Table Range

Sets the range of table values. If the `signed` attribute is not enabled, the maximum table value is one less than the range. For example if the `range` is 128, table values range from 0 to 127. If `signed` is enabled, table values range from +/- the `range` value. For example if the `range` is 128, table values will be -128 to 128.

### signed `(int, get/set)`

*Signed Values*

Signed Values

If the `signed` attribute is enabled, table values range from +/- the `range` value. For example if the `range` is 128, table values will be -128 to 128. Changing the state of `signed` attribute does not modify table values.

Default: `0`

### size `(int, get/set)`

*Table Size*

Table Size

Sets the number of elements in the table. Indices range from 0 to one less than the `size`.

### triggermode `(int, get/set)`

*Trigger Mode*

Trigger Mode

The `triggermode` attribute determines how input values are interpret as change events for triggering either an incremented index or random probability output according to the setting of the `inputmode` attribute. When `inputmode` is set to 0 (Lookup), the `triggermode` attribute has no effect and is disabled.

Values:
- `Zero to Non-Zero` — Zero to Non-Zero
- `Change` — Change

## See Also

- [buffer~](buffer~.md)
- [index~](index~.md)
- [itable](itable.md)
- [lookup~](lookup~.md)
- [table](table.md)
