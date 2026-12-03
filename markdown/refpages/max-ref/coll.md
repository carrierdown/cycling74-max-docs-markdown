# coll

**Module:** max · **Category:** Data

> Store and edit a collection of data

Allows for the storage, organization, editing, and retrieval of different messages.

**Tags:** Max, Data

## Inlets

- **0**: Single Item Outputs Data, Multiple Items Store Data

## Outlets

- **0**: Data Contents
- **1**: Number or Symbol Associated With Data
- **2**: bang When Finished Reading Data File
- **3**: bang When Finished With Dump Output

## Arguments

### name `symbol` *(optional)*

Context and file name

Determines the named context of the `coll` object. All coll objects that share the same name share their contents. When a patch containing a named `coll` is loaded, Max will search for a file that matches the name; if found, the file is automatically loaded.

For information about using named objects in Max for Live, click [here](m4l/live_symbols).

### no-search `any` *(optional)*

Suppress file load

An optional nonzero value as a second argument will prevent the `coll` object from searching for a file with the named symbol.

## Messages

### `bang`

Retrieve the next data set

See the `next` listing.

### `int index`

Retrieve data by index

The number refers to the address of a message stored in `coll`. If a message is stored at that address, the stored message is output. If the stored message is a single symbol, it is always prepended with the word "symbol" when output.

### `float index`

Retrieve data by index

The number refers to the address of a message stored in `coll`. If a message is stored at that address, the stored message is output. If the stored message is a single symbol, it is always prepended with the word "symbol" when output.

### `list index data`

Store index and data

The first value is used as the address (the storage location within `coll`) at which to store the remaining items in the list. The address will always be stored as an int.

### `anything index`

Retrieve data by symbol

See the `symbol` listing.

### `append data`

Add item associated with an index

The `append` message creates a new item associated with an index that is one larger than the highest current index. For example, if the `coll` is empty, `append xyz` will add an item `xyz` associated with the index 0. `append xyz` a second time will add another item `xyz` associated with the index 1.

### `assoc address name data index`

Associate a name with an index

Associates a symbol with the numeric address, provided that the number address already exists. After association, any reference to that symbol will be interpreted as a reference to the number address. Each number address can have only one symbol associated with it.

### `clear`

Clear all data

TEXT_HERE

### `(mouse)`

Open a data editing window

Double-click on the `coll` object to display the contents as text in an editing window. The data can be manually edited within this editor.

### `deassoc address name data index`

De-associate a name with an index

Removes the association between a symbol and the number address. The symbol will no longer have any meaning to `coll`.

### `delete index`

Remove data and renumber

Removes the data at the address provided. If the specified address is numeric, all higher numbered addresses are decremented by 1.

### `dump`

Output all data

Sends all of the stored addresses out the 2nd outlet and all of the stored messages out the 1st outlet, in the order in which they are stored. A `bang` is sent out the 4th outlet when the dump is completed.

### `end`

Move to last address

Sets the pointer (as used by the `goto`, `next`, and `prev` messages) to the last address.

### `filetype filetype`

Set the recognized file types

Sets the file types which can be read and written into the `coll` object. The message `filetype` with no arguments restores the default file behavior.

### `flags save-setting unused`

Set the file-save flag

Sets the flags used to save its contents within the patch that contains it. The message `flags 1 0` notifies the object to save its contents as part of the patcher file. The message `flags 0 0` causes the contents not to be saved.

### `goto index`

Move to an index

Sets the pointer (as used by the `goto`, `next`, and `prev` messages) at a specific address, but does not trigger output. If the specified address does not exist, the pointer is set at the beginning of the collection. Data will be output in response to a subsequent `bang`, `next`, or `prev` message.

### `insert index data`

Insert data at a specific address

Inserts the message at the address specified by the number, incrementing all equal or greater addresses by 1 if necessary.

### `insert2 index data`

Insert data at a specific address

See the `insert` listing.

### `length`

Retrieve the number of entries

Counts the number of entries contained in the `coll` and sends the number out the 1st outlet.

### `max element?`

Return the highest numeric value

Gets the highest value in any entry. An optional integer argument (defaults to '1') specifies an element position to use.

### `maxany`

Return the highest numeric value at any position

Gets the highest value in any entry at any element position.

### `merge index data`

Merge data at an existing address

Appends data at the end of the data found at the specified index. If the address does not yet exist, it is created.

### `min element?`

Return the lowest numeric value

Gets the lowest value in any entry. An optional integer argument (defaults to '1') specifies an element position to use.

### `minany`

Return the lowest numeric value at any position

Gets the lowest value in any entry at any element position.

### `next`

Move to the next address

Sends the address and data stored at the current address, then sets the pointer to the next address. If the pointer is currently at the last address in the collection, it wraps around to the first address. If the address is a symbol rather than a number, `0` is sent out the second outlet.

### `nstore index association data`

Store data with both number and symbol index

Stores the message at the specified number address, with the specified symbol associated. This has the same effect as storing the message at an int address, then using the `assoc` message to associate a symbol with that number.

### `nsub index position data`

Replace a single data element

Replaces a data element with a new value. As an example, `nsub 2 4 7` replaces the fourth element of address 2 with the value 7. Number values and symbols can both be substituted in this manner.

### `nth index position`

Return a single data element

Returns the data element found at a specific position in the stored list and send it out the first outlet. As an example, `nth 75 2` will output the second item in the list stored at address 75.

### `open`

Open a data editing window

Opens a data editing window for the current data and bring it into focus.

### `prev`

Move to the previous address

Sends the address and data stored at the current address, then sets the pointer to the previous address. If the pointer is currently at the first address in the collection, it wraps around to the last address. If the address is a symbol rather than a number, `0` is sent out the second outlet.

### `read filename`

Choose a file to load

With no arguments, `read` puts up a standard Open Document dialog box to choose a file to load. If an argument is provided, the named file is loaded.

### `readagain`

Reload a file

Loads the contents of the most recently read file. If no prior file load has occurred, the request is treated like a `read` message.

### `refer object name`

Change data reference

Changes the reference to the data in another named `coll` object. Changes to the data stored in any referenced `coll` will be shared by all other objects with the same name.

### `remove index`

Remove an entry

Removes that address and its contents from the collection.

### `renumber data index`

Renumber entries

Renumbers data entries as consecutive and in increasing order. The optional argument specifies the starting number address for the data.

### `renumber2 data index`

Increment indices by one

### `separate data index`

Creates an open entry index

Increments the numerical indices for all data whose index is greater than the provided. This creates an open 'slot' for a subsequent add.

### `sort sort order (-1 or 1) entry (-1, 0, or 1)`

Sort the data

Sorts the data into a specified order. If the first argument is `-1`, the items are sorted in ascending order. If the first argument is `1`, the items are sorted in descending order. The second argument specifies what data is used to sort the contents. If the second argument is `-1`, the index (either number or symbol) associated with the data is used. If the second argument is not present or is `0`, the first item in the data is used. If the second argument is `1` or greater, that data elements is used for the sorting order.

### `start`

Move to the first entry

Sets the pointer (used by the `goto`, `next`, and `prev` messages) to the first address in the `coll`.

### `store index data`

Store data at a symbolic index

Stores the message at an address named by the provided symbol. As an example, `store triad 0 4 7` will store `0 4 7` at an address named `triad`.

### `sub index position data`

Replace a data element, output data

Same as `nsub`, except that the message stored at the specified address is sent out after the item has been substituted.

### `subsym new name old name`

Changes an index symbol

Changes the symbol associated with data. The first argument is the new symbol to use, the second argument is the symbol associator to replace.

### `swap index index`

Swap two indices

Exchanges the indices associated with two addresses. The data is unchanged, but the indexes that they use are swapped.

### `symbol index`

Retrieve data by symbol

Retrieves a message stored at the address named by the symbol. If no address is associated with the symbol, no output is produced. If the stored message is a single symbol, it is always prepended with the word "symbol" when output.

### `wclose`

Close the data editing window

### `write filename`

Write the data to a disk file

With no arguments, `write` puts up a standard Open Document dialog box to choose a filename to write. If an argument is provided, the name is used as a filename for storage.

### `writeagain`

Rewrite a file

Saves the contents to the most recently written file. If no prior file write has occurred, the request is treated like a `write` message.

## Attributes

### embed `(int, get/set)`

*Save Data With Patcher*

Save Data With Patcher

When `embed` is enabled, data in the `coll` is saved with its patcher. By default `embed` is not enabled. If `embed` is enabled with a typed-in argument (`@embed 1`), it cannot be turned off in the inspector.

### name `(symbol, get/set)`

*Name*

Name

The name of the `coll`. Multiple objects with the same name will share the same data. You can also share data using the `refer` message.

### precision `(int, get/set)`

*Float Precision*

Float Precision

The number of decimal places for converted floating point values (default = 6).

## See Also

- [external_text_editor](external_text_editor.md)
- [bag](bag.md)
- [itable](itable.md)
- [jit.cellblock](jit.cellblock.md)
- [table](table.md)
- [funbuff](funbuff.md)
- [coll.codebox](coll.codebox.md)
