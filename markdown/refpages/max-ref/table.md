# table

**Module:** max · **Category:** Data

> Store and edit an array of numbers

**Tags:** Max, Data

## Inlets

- **0**: int Outputs Value at Index, list Stores Value
- **1**: Sets Y Value for Next int at Left Inlet

## Outlets

- **0**: Outputs Requested Indices or Values
- **1**: Outputs bang When Table Window Edited

## Arguments

### name `symbol` *(optional)*

Name the table context

The argument gives a name to the `table`. Max looks for a file of the same name to load. If two or more `table` objects share the same names, they also share the same values.

For information about using named objects in Max for Live, click [here](m4l/live_symbols).

## Messages

### `bang`

Output a random quantile

Same as a `quantile` message with a random number between 0 and 32,768 as an argument. See the `quantile` message for more details.

### `int index`

Retrieve a number by index

Retrieves the number by address from the `table`, and sends if out the left outlet.

### `float index`

Convert to `int`

### `list index value`

Store a value at an index

The second number is stored in at the address (index) specified by the first number.

### `cancel`

Ignore value received

Causes table to ignore a number received in the right inlet, so that the next number received in the left inlet will output a number, rather than storing a number at that address.

### `clear`

Set all values to 0

### `const value`

Fill the table with a number

### `(mouse)`

The values stored in table can be entered and edited graphically with the mouse.

The values stored in table can be entered and edited graphically with the mouse. When a `table` object is first created in a patcher window, the `table` object’s graphic editing window is opened, and values can be entered by drawing with the mouse. The editing window provides a palette of graphic editing tools. When the patcher window is locked, the graphic editing window can be opened by double-clicking with the mouse on the `table` object.

### `dump`

Output all numbers

Sends all the numbers stored in the table out the left outlet in immediate succession, beginning with address 0.

### `flags save-with-patcher dont-save`

Change the file save options

Changes the `table` object’s saving options as found in the Inspector. The first argument affects the Save with Patcher option, and the second argument affects the Don’t Save option. If the argument is zero the option is unchecked, otherwise it is checked.

### `fquantile multiplier`

Return quantile address from float

Given a number between zero and one, multiplies the number by the sum of all the numbers in the table. Then, table sends out the address at which the sum of the all values up to that address is greater than or equal to the result.

### `getbits address start bits`

Get bit values from an index

Gets the value of one or more specific bits of a number stored in the table, and sends that value out the left outlet. The first argument is the address to query; the second argument is the starting bit location in the number stored at that address (the bit locations are numbered 0 to 31, from the least significant bit to the most significant bit); and the third argument specifies how many bits to the right of the starting bit location should be sent out. The specified bits are sent out the outlet as a single decimal integer.

### `goto index`

Set the pointer location

Sets a pointer to the address specified by the number. The pointer is set at the beginning of the table initially.

### `in1 value`

Store a value

Stores the value at the next index number received at the left inlet.

### `inv value`

Find the index of a value

Finds the first value which is greater than or equal to that number, and sends the address of that value out the left outlet.

### `length`

Output the table size

### `load`

Fill a table with a stream of data

Places the table in load mode. In load mode, every number received in the left inlet gets stored in the table, beginning at address 0 and continuing until the table is filled (or until the table is taken out of load mode by a `normal` message). If more numbers are received than will fit in the size of the table, additional numbers are ignored.

### `max`

Retrieve the maximum stored value

### `min`

Retrieve the minimum stored value

### `next`

Output value, then move the pointer

Sends the value stored in the address pointed at by the pointer out the left outlet, then sets the pointer to the next address. If the pointer is currently at the last address in the table, it wraps around to the first address.

### `normal`

Exit load mode

Takes the table out of load mode and reverts it to normal operation. See the `load` message for more details.

### `open`

Open the graphic editor

Opens the object’s graphic editor window and brings it to the foreground. Double-clicking on the `table` object in a locked patcher has the same effect.

### `prev`

Output value, then move the pointer

Causes the same output as the `next` message, but the pointer is then decremented rather than incremented. If the pointer is currently at the first address in the table, it wraps around to the last address.

### `quantile number`

Return quantile address

Multiplies the incoming number by the sum of all the numbers in the table. This result is then divided by 2^15 (32,768). Then, table sends out the address at which the sum of all values up to that address is greater than or equal to the result.

### `read filename`

Read a data file from disk

Opens and reads data values from a file in Text or Max binary format. Without an argument, `read` opens a standard Open Document dialog to choose a file. If the file contains valid data, the entire contents of the existing table are replaced with the file contents.

### `refer name`

Change table data context

Sets the receiving `table` object to read its data values from the named table.

### `send receive-name address`

Send a value to a receive object

Sends the value stored at the incoming address to all `receive` objects with that name.

### `set start values`

Store a list of values

Stores values in certain addresses. The first argument specifies an address. The next number is the value to be stored in that address, and each number after that is stored in a successive address.

### `setbits address start count value`

Change the bit values of an address

Changes the value of one or more specific bits of a number stored in the table. The first argument is the address being referred to; the second argument is the starting bit location in the number stored at that address (the bit locations are numbered 0 to 31, from the least significant bit to the most significant bit); the third argument specifies how many bits to the right of the starting bit location should be modified, and the fourth argument is the value (stated in decimal or hexadecimal form) to which those bits should be set.

### `sum`

Output the sum of all values

### `wclose`

Close the graphic editing window

### `write`

Write data to disk

Opens a standard save file dialog for choosing a name to write data values from the table. The file can be saved in Text or Max binary format.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### embed `(int, get/set)`

*Save Data With Patcher*

Embed data into the patch file

Toggles the ability to embed the table and save its data as part of the main patch. The default behavior is 1 (save the data).

Default: `1`

### name `(symbol, get/set)`

*Table Name*

Specify the table name

Specifies the name of a table. You can also specify the name of a `table` object using an argument. Max looks for a table of the s ame name which has been saved as a separate file. If two or more table objects share the same names, they also share the same values.

### notename `(int, get/set)`

*Note Name Legend*

Use MIDI note names.

Toggles Y axis display using MIDI note names.

Default: `0`

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters).

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping). (default = 1).

Default: `1`

### range `(int, get/set)`

*Table Range*

Specify the Y axis value range

Specifies the range of values which can be displayed on the y axis of the editing window. A newly created table has a range of 128, from 0 to 127.

### setresizes `(int, get/set)`

*set Message Resizes Table*

set Message Resizes Table

TEXT_HERE

Default: `0`

### signed `(int, get/set)`

*Signed Values*

Signed Values

Toggles the ability to store and display signed integer values. A newly created table with signed values has a range of 256, from -128 to 127.

Default: `0`

### size `(int, get/set)`

*Table Size*

Specify the number of values

Specifies the number of values stored in the table. The default is 128 values, indexed with numbers from 0 to 127.

## See Also

- [capture](capture.md)
- [coll](coll.md)
- [funbuff](funbuff.md)
- [histo](histo.md)
- [itable](itable.md)
- [multislider](multislider.md)
- [text](text.md)
