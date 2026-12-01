# itable

**Module:** max · **Category:** U/I

> Data table editor

Provides visual display of the table contents in your patcher window.

**Tags:** U/I

## Inlets

- **0**: int Outputs Value at Index, list Stores Value
- **1**: Sets Y Value for Next int at Left Inlet

## Outlets

- **0**: Outputs Requested Indices or Values
- **1**: Outputs bang When Table Window Edited

## Arguments

### tablename `symbol`

Name the table context

The argument gives a name to the `itable`. Max looks for a file of the same name to load. If two or more `table` or `itable` objects share the same names, they also share the same values.

For information about using named objects in Max for Live, click [here](m4l/live_symbols).

## Messages

### `bang`

Output a random quantile

In left inlet: Same as a `quantile` message with a random number between 0 and 32,768 as an argument.

### `int index`

Function depends on inlet

In left inlet: The number specifies an address in the `itable`. The value stored at that address is sent out the left outlet. However, if a value has been received in the right inlet, `itable` stores that value in the specified address, rather than sending out a number. In right inlet: The number specifies a value to be stored in `itable`. The next address number received in the left inlet causes the value to be stored at that address.

### `float index`

Function depends on inlet

Converted to `int`.

### `list index value`

Store a value at an index

In left inlet: The second number is stored in `itable`, at the address (index) specified by the first number.

### `clear`

Set all values to 0

In left inlet: Sets all values in the table to 0.

### `const input`

Fill the table with a number

In left inlet: The word `const`, followed by a number, stores that number at all addresses in the table.

### `dump`

Output all numbers

In left inlet: Sends all the numbers stored in the table out the left outlet in immediate succession, beginning with address 0.

### `fquantile input`

Return quantile address from float

In left inlet: The word `fquantile`, followed by a number between zero and one, multiplies the number by the sum of all the numbers in the table. Then, table sends out the address at which the sum of the all values up to that address is greater than or equal to the result.

### `getbits address start bits`

Get bit values from an index

Gets the value of one or more specific bits of a number stored in the table, and sends that value out the left outlet. The first argument is the address to query; the second argument is the starting bit location in the number stored at that address (the bit locations are numbered 0 to 31, from the least significant bit to the most significant bit); and the third argument specifies how many bits to the right of the starting bit location should be sent out. The specified bits are sent out the outlet as a single decimal integer.

### `goto index`

Set the pointer location

In left inlet: The word `goto`, followed by a number, sets a pointer to the address specified by the number. The pointer is set at the beginning of the table initially.

### `handtool flag`

Select the hand tool

The word `handtool`, followed by a zero or one, toggles setting the `itable` object to use the hand tool. It is equivalent to setting the `tool` attribute.

### `in1 input`

Store the value

In right inlet: The number specifies a value to be stored in `itable`. The next address number received in the left inlet causes the value to be stored at that address.

### `inv value`

Find the index of a value

In left inlet: The word `inv`, followed by a number, finds the first value which is greater than or equal to that number, and sends the address of that value out the left outlet.

### `length`

Output the table size

### `linetool flag`

Select the line tool

The word `linetool`, followed by a zero or one, toggles setting the `itable` object to use the line tool. It is equivalent to setting the `tool` attribute.

### `load`

Fill a table with a stream of data

In left inlet: Puts the object in load mode. In load mode, every number received in the left inlet gets stored in the table, beginning at address 0 and continuing until the table is filled (or until the table is taken out of load mode by a `normal` message). If more numbers are received than will fit in the size of the table, excess numbers are ignored.

### `max`

Retrieve the maximum stored value

### `min`

Retrieve the minimum stored value

### `(mouse)`

Edit stored values

The values stored in table can be entered and edited graphically with the mouse.

### `next`

Output value, then move the pointer

In left inlet: Sends the value stored in the address pointed at by the `goto` pointer out the left outlet, then sets the pointer to the next address. If the pointer is currently at the last address in the `itable` object, it wraps around to the first address.

### `normal`

Exit load mode

In left inlet: Undoes a prior `load` message; takes the `itable` object out of load mode and reverts it to normal operation.

### `penciltool flag`

Select the pencil tool

The word `penciltool`, followed by a zero or one, toggles setting the `itable` object to use the pencil tool. It is equivalent to setting the `tool` attribute.

### `prev`

Output value, then move the pointer

In left inlet: Causes the same output as the word `next`, but the pointer is then decremented rather than incremented. If the pointer is currently at the first address in the `itable` object, it wraps around to the last address.

### `quantile number`

Return quantile address

In left inlet: The word `quantile`, followed by a number, multiplies the number by the sum of all the numbers in the `itable` object. This result is then divided by 2^15 (32,768). Then, table sends out the address at which the sum of all values up to that address is greater than or equal to the result.

### `read filename`

Read a data file from disk

In left inlet: The word `read`, followed by a name, opens and reads data values from a file in Text or Max binary format. Without an argument, `read` opens a standard Open Document dialog for choosing a file to read values from. If the file contains valid data, the entire contents of the existing table are replaced with the data.

### `refer name`

Change table data context

In left inlet: The word `refer`, followed by the name of another table, sets the receiving `itable` object to read its data values from a named `table` object.

### `selecttool flag`

Choose the select tool

The word `selecttool`, followed by a zero or one, toggles setting the `itable` object to use the select tool. It is equivalent to setting the `tool` attribute.

### `send receive-name address`

Send a value to a receive object

The word `send`, followed by the name of a `receive` object, followed by an address number, sends the value stored at that address to all `receive` objects with that name, without sending the value out the `itable` object’s outlet.

### `set start values`

Store a list of values

In left inlet: The word `set`, followed by a list of numbers, stores values in certain addresses. The first number after the word `set` specifies an address. The next number is the value to be stored in that address, and each number after that is stored in a successive address.

### `setbits address start count value`

Change the bit values of an address

In left inlet: Changes the value of one or more specific bits of a number stored in the `itable` object. The word `setbits` is followed by four number arguments. The first argument is the address being referred to; the second argument is the starting bit location in the number stored at that address (the bit locations are numbered 0 to 31, from the least significant bit to the most significant bit); the third argument specifies how many bits to the right of the starting bit location should be modified, and the fourth argument is the value (stated in decimal or hexadecimal form) to which those bits should be set. For example, the message `setbits 47 5 3 6` will look at address 47 in the `itable` object, start at bit location 5 (the sixth bit from the right), and replace the 3 bits starting at that location with the bits 110 (the binary equivalent of the decimal integer 6). Suppose that address 47 of the `itable` object stores the number 87. The binary form of 87 is 1 *10* 111, so replacing the 3 bits starting at bit location 5 with 110 would change the number to 1 *110* 111, which is the binary form of the decimal integer 119. The new number stored at address 47 in the `itable` object will therefore be 119.

### `sum`

Output the sum of all values

In left inlet: Sends the sum of all the values in the `itable` object out the left outlet.

### `write`

Write data to disk

In left inlet: Opens a standard save file dialog for choosing a name to write data values from the `itable` object. The file can be saved in Text or Max binary format.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### autohint `(int, get/set)`

*Display Mouse Position*

Mouse position display

Toggles display of the mouse position when positioned over the table.

Default: `1`

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the table background color in RGBA format.

### bgcolor2 `(atom, get/set)`

TEXT_HERE

### bordercolor `(atom, get/set)`

TEXT_HERE

### embed `(int, get/set)`

*Save Data With Patcher*

Data embed flag

Toggles the ability to embed the table and save its data as part of the main patch. The default behavior is 1 (save the subpatch).

Default: `1`

### legend `(atom, get/set)`

TEXT_HERE

### linecolor `(float, size 4, get/set)`

*Tracking Color*

Line color

Sets the color used in the line tool mode in RGBA format. The `linecolor` attribute is mapped to the `elementcolor` style color.

### name `(symbol, get/set)`

*Table Name*

Table name

Specifies the name of a table. You can also specify the name of an `itable` object using an argument. Max looks for an `itable` object of the same name which has been saved as a separate file. If two or more table objects share the same names, they also share the same values. For information about using named objects in Max for Live, click [here](m4l/live_symbols).

### notename `(int, get/set)`

*Note Name Legend*

MIDI note display

Toggles Y axis display using MIDI note names.

Default: `0`

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial parameter values](parameter_mode) in Max.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### pointcolor `(float, size 4, get/set)`

*Color*

Color

Set the color of the data display points using the 0. - 1. RGBA format.

### range `(int, get/set)`

*Table Range*

Specifies the range of values which can be displayed on the y axis of the editing window.

Specifies the range of values which can be displayed on the y axis of the editing window. A newly created table has a range of 128, from 0 to 127.

### selectioncolor `(float, size 4, get/set)`

*Selection Color*

Selection Color

Sets the selection color used in Select tool mode in RGBA format.

### setresizes `(int, get/set)`

*set Message Resizes Table*

set Message Resizes Table

TEXT_HERE

Default: `0`

### shadowalpha `(float, get/set)`

*Shadow Alpha*

Shadow Alpha

TEXT_HERE

Default: `0.`

### shadowblend `(float, get/set)`

*Shadow Blend*

Shadow Blend

TEXT_HERE

Default: `0.`

### shadowproportion `(float, get/set)`

*Shadow Proportion*

Shadow Proportion

TEXT_HERE

Default: `0.`

### signed `(int, get/set)`

*Signed Values*

Signed values flag

Toggles the ability to store and display signed integer values. A newly created table with signed values has a range of 128, from -128 to 127.

Default: `0`

### size `(int, get/set)`

*Table Size*

Number of values to store

Specifies the number of values stored in the table. The default is 128 values, indexed with numbers from 0 to 127.

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### textcolor `(float, size 4, get/set)`

*Text Color*

Table text color

Sets the table text color in RGBA format. The `textcolor` attribute is mapped to the `textcolor_inverse` style color.

### tool `(int, get/set)`

*Tool*

Selected tool

Sets the tool used when graphically interacting with the object. The options are: 0: Pencil tool 1: Line tool 2: Select tool 3: Move tool

Default: `0`

Values:
- `Pencil` — TEXT_HERE
- `Select` — TEXT_HERE
- `Line` — TEXT_HERE

## See Also

- [capture](capture.md)
- [coll](coll.md)
- [funbuff](funbuff.md)
- [histo](histo.md)
- [multislider](multislider.md)
- [table](table.md)
- [text](text.md)
