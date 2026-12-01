# funbuff

**Module:** max · **Category:** Data

> Store pairs of numbers

Stores, manages, and recalls pairs of numbers.

**Tags:** Max, Data

## Inlets

- **0**: list Inserts Element, int Retrieves Element
- **1**: Sets Stored Element Value for Insertion

## Outlets

- **0**: Stored Element Output
- **1**: Index Output for next Message
- **2**: bang Output When next Message Reaches End

## Arguments

### filename `symbol` *(optional)*

Filename of saved funbuff

The argument specifies the name of a file to be read into `funbuff` when the patch is loaded. Changes to the contents of one `funbuff` will not affect the contents of another `funbuff` object with the same name. A file for `funbuff` can also be created using a text editor window, beginning the text with the word `funbuff`, followed by a list of space-separated numbers which specify alternating x and y values. A `funbuff` that has been saved as a file can be viewed and edited as text by choosing Open as Text... from the File menu. Numbers in the form of text can be pasted in from other sources such as the editing window of a `capture` object, or even from another program such as a word processor.

## Messages

### `bang`

Print information to the Max Console

In left inlet: Prints information in the Max Console concerning the current status of the `funbuff` object's contents: how many elements it contains, the minimum and maximum x and y values it contains, and its domain and range (the maximum minus the minimum, for the x and y axes respectively).

### `int x-value`

Store or output a saved pair

In left inlet: The number is the x value of an x,y pair. If a y value has been received in the right inlet, the two numbers are stored together in `funbuff`. Otherwise, the x value causes the corresponding y value stored in `funbuff` to be sent out the left outlet. If there is no stored x value which matches the number received, `funbuff` uses the closest x value which is less than the number received, and sends out the corresponding y value.

### `float x or y value`

Store or output a saved pair

In either inlet: Converted to `int`.

### `clear`

Clear all contents

Erases the contents of `funbuff`.

### `copy`

Copy data to clipboard

Copies the current selection (made by using the `select` message) into the global `funbuff` clipboard. The data stored on this clipboard can then be pasted into another `funbuff` object using the `paste` message.

### `cut`

Cut data to clipboard

Copies the current selection (made by using the `select` message) into the global `funbuff` clipboard and deletes it from the `funbuff` object. The data stored on this clipboard can then be pasted into another `funbuff` object using the `paste` message.

### `delete x-value y-value`

Delete one value pair

In left inlet: The word `delete`, followed by two numbers, looks for such an x,y pair in `funbuff`, and deletes it if it exists. If `delete` is followed by only one number, only the x value is sought, and deleted if it is present.

### `dump`

Output all value pairs

In left inlet: Sends all the stored pairs out the middle and left outlets in immediate succession. The y values are sent out the middle outlet, and the x values are sent out the left outlet, in alternation. The pairs are sent out in ascending order based on the x value.

### `embed flag`

Set patcher embedding flag

The word `embed`, followed by a non-zero number, causes the `funbuff` data to be stored inside the patcher. The default setting is not to store the `funbuff` data inside the patcher.

### `find y-value`

Output matching values

The word `find`, followed by a number, will output (out the left outlet) all x values (indexes) whose y value is equal to the number indicated.

### `goto index`

Move the pointer to a specific value

The word `goto`, followed by a number, sets a pointer to the x value (index) specified by the number. A subsequent `next` message will return the y value at the specified x.

### `in1 y-value`

Provide Y value for storage

In right inlet: The number is a y value which will be paired with the next x value received in the left inlet, and stored in `funbuff`.

### `interp x-value`

Calculate an intermediate value

In left inlet: The word `interp`, followed by a number, uses that number as an x value, measures its position between its two neighboring x values in the `funbuff`, and then sends--out the left outlet--the y value that holds a corresponding position between the two neighboring y values. If the received number is already the x value in a stored x,y pair, the corresponding y value is sent out. If the received number exceeds the minimum or maximum x values stored in `funbuff`, the y value that's associated with the minimum or maximum x value is sent out. If the `funbuff` is empty, `0` is sent out.

### `interptab value tablename`

Interpolate values using a table

In left inlet: The word `interptab`, followed by a number and the name of a named `table` object functions similarly to the `interp` message (mentioned above), except that it uses the data in the table as an interpolating function. This allows you to easily perform non-linear interpolation between consecutive values in a `funbuff`.

### `max`

Output the maximum value

Sends the maximum y value currently stored in the `funbuff` out the left outlet.

### `min`

Output the minimum value

Sends the minimum y value currently stored in the `funbuff` out the left outlet.

### `next`

Move the pointer and output value

Finds the x value pointed to by the pointer (or, if the pointer points to a number not yet stored as an x value, to the next greater x value), and sends the corresponding y value out the left outlet. Also, `funbuff` calculates the difference between that x value and the value previously pointed to by the pointer, sends the difference out the middle outlet, and resets the `goto` pointer to the next greater x value.

### `paste`

Paste data from clipboard

The word `paste` will copy the contents of the global `funbuff` clipboard into a `funbuff` object. The contents of the clipboard are set using the `select`, `copy` and `cut` messages. These messages provide a handy way of copying data between different `funbuff` objects in any open patchers.

### `print`

Print diagnostics to the Max Console

Prints diagnostic information regarding `funbuff`'s current state in the Max Console.

### `read filename?`

Load a stored funbuff

Calls up the Open Document dialog box so that a file of x,y values can be read into `funbuff`. If the word `read` is followed by a symbol, Max looks for a file with that name (in the file search path) to load directly into the `funbuff`. The `funbuff` file format is described on the next page.

### `select starting-index and range`

Select a group of values

In left inlet: The word `select`, followed by an two integers representing a starting index and a range will select a region of the `funbuff` which can be edited using the `cut`, `copy` and `paste` messages. For example `select 2 3` will select the part of a `funbuff` from index 2 through index 5.

### `set value-pair`

In left inlet: The word `set`, followed by one or more space-separated pairs of numbers, stores each pair as x,y pair.

### `undo`

Undo previous cut or paste

The `undo` message is used to undo the results of the previous `cut` or `paste` message.

### `write filename?`

Save stored data to disk

Calls up the standard Save As dialog box, so that the contents of `funbuff` can be saved as a separate file. If the word `write` is followed by a symbol, the contents of the `funbuff` are saved immediately in a file, using the symbol as the filename.

## See Also

- [bline](bline.md)
- [coll](coll.md)
- [funbuff](funbuff.md)
- [itable](itable.md)
- [line](line.md)
- [table](table.md)
