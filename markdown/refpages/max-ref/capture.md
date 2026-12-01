# capture

**Module:** max · **Category:** Data

> Store values to view or edit

Stores items in the order they are received for viewing, editing, and saving.

**Tags:** Max, Data

## Inlets

- **0**: Data to be Captured

## Outlets

- **0**: Sequential Output from dump Message
- **1**: Item Count Outlet

## Arguments

### maximum `int` *(optional)*

Maximum number of items.

The first argument sets a maximum number of items to store. If there is no argument, `capture` will store up to 512 items. Once the maximum has been exceeded, the earliest stored item is dropped as each new item is received.

### display-format `symbol` *(optional)*

Formatting of data display

If the second argument is `a`, all items will be displayed in ASCII form in the editing window. If the second argument is `x`, all numbers will be displayed in hexadecimal form in the editing window. If the second argument is `m`, numbers less than 128 are displayed in decimal, and numbers greater than 128 are in hexadecimal. If there is no argument, all items are displayed in decimal.

## Messages

### `int input`

Capture value and store

Numbers or symbols are stored in the order in which they are received.

### `float input`

Capture value and store

Numbers or symbols are stored in the order in which they are received.

### `list input`

Capture values and store

All numbers and/or symbols in the list are stored in order from first to last.

### `anything input`

Capture values and store

All numbers and/or symbols are stored in order from first to last.

### `clear`

Clear stored values

Erases the contents of a `capture` object.

### `count flag`

Report item count

Sends the number of items collected since the last `count` message out the right outlet of the `capture` object. Upon receipt of the `count` message, the object's internal count will be reset to 0 unless `flag` is set.

### `(mouse)`

Display captured values

Double-clicking on the object in a locked patcher will open a window which displays all values stored internally.

### `dump`

Output all stored values

Outputs the contents of the `capture` object, one item at a time, out the left outlet.

### `open`

Open the viewing window

Causes the window associated with the `capture` object to become visible. The window is also brought to the front. Double-clicking on the `capture` object in a locked patcher has the same effect.

### `wclose`

Close the viewing window

Closes the window associated with the `capture` object.

### `write filename`

Write captured data to disk

The word `write`, followed by a symbol, saves the contents of the `capture` object into a text file, using the symbol as the filename.

## Attributes

### listout `(int, get/set)`

*Dump Contents as List*

Dump Contents as List

When enabled, the `capture` object will dump its contents as a list. Otherwise the object sends its contents one item at a time. Default = 0.

Default: `0`

### precision `(int, get/set)`

*Float Precision*

Float Precision

Floating-point precision to use when printing floating-point numbers to the `capture` object's window. Default = 4.

Default: `4`

### size `(atom_long, get/set)`

*Maximum Number of Items*

Maximum Number of Items

The maximum number of items which can be stored in the `capture` object's internal buffer. When resized, the object will attempt to retain the existing captured data. If the current capture position is already greater than the new size (if the buffer size is reduced), it will be reset to 0. Default = 512.

Default: `512`

## See Also

- [itable](itable.md)
- [text](text.md)
