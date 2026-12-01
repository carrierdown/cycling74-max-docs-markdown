# mc.chord~

> Store and Recall Signal Values Associated with an Index

The `mc.chord~` object is something like a version of the Max `coll` object that generates audio signals. You can store lists (which you can think of as *chords*) of numbers associated with a unique index, then recall your lists with messages or signals. When recalled, list values are assigned to channels in a multi-channel signal according to one of several allocation modes.

**Tags:** MSP, MC

## Inlets

- **0** (signal, list): Input
  A signal connected to `mc.chord~` recalls stored lists according to the current `inputmode`. You can also store or recall values using messages.

## Outlets

- **0** (multi-channel signal): List Values
  A multi-channel signal containing the values of the most recently recalled list. The assignment of list values to channels is set by the `allocmode` attribute. If `offmode` is set to zero, unused channels will be set to zero, otherwise they contain values from previously recalled lists.
- **1** (multi-channel signal): 1 if On, 0 if Off
  If a channel in the left outlet is currently allocated to a list value, the corresponding channel in the second outlet will be 1, otherwise it will be 0.
- **2** (list): Chord as a List
  When a stored list in `mc.chord~` is recalled, it will be sent out the third outlet. The order of the list is the order the values were initially stored, which may not correpond to the order they appear in the channels of the left outlet depending on the current setting of `allocmode`.
- **3** (int): Last Index Recalled
  When a list is recalled, its index is sent out the right outlet.

## Arguments

### channels `int` *(optional)*

Channel Count

An `int` supplied as an argument sets the initial output channel count.

## Messages

### `bang`

Output next chord

`bang` outputs the next stored list as a multi-channel signal out the left outlet; repeated `bang` messages will cycle through all stored lists.

### `int ARG_NAME_0`

Output list associated with index

An `int` outputs the list associated with the number as a multi-channel signal out the left outlet. If no list was stored at this number, zero signals are output.

### `float ARG_NAME_0`

Converted to int

TEXT_HERE

### `list ARG_NAME_0`

Store values

`list` stores the items starting at the second value at an index specified by the first value. Example: `5 30 40 50` will store the list `30 40 50` at index 5.

### `clear`

Clear all lists

The `clear` message clears all lists stored in the object. To delete an individual list using its associated index, use `delete`.

### `delete`

Delete a list associated with an index

The word `delete` followed by an index deletes a list of values associated with that index.

### `dictionary name`

Replace all values

When `mc.chord~` receives a `dictionary` in the proper format, it will replace all stored lists with those in the dictionary. Data must be in the form of an array of dictionaries associated with the key `data`. Each dictionary has the key `index` with the index to associate with the list, followed by a list of values associated with the key `values`.

### `signal`

Output matching lists based on signal values

When `inputmode` is set to Lookup (0), the signal value is truncated to an integer. When this integer value changes, `mc.chord~` checks whether it matches an index for a stored list; if so, it outputs the associated list as a multi-channel signal. When `inputmode` is set to Increment Index (1), any change in the value of the input signal will cause the next stored list to be output in a cyclic fashion.

### `store values`

Store values

The word `store` followed by a list argument, stores the items in the list starting at the second value at an index specified by the first value. Example: `store 5 30 40 50` will store the list `30 40 50` at index 5.

## Attributes

### allocmode `(int, get/set)`

*Allocation Mode*

Allocation Mode

Determine how list values are allocated to channels

Values:
- `Lowest` — Start at first channel
- `Highest` — Start at last channel
- `Cyclic` — Assign to least recently used channels
- `Random` — Assign randomly

### busymapname `(symbol, get/set)`

*Busy Map Name*

Busy Map Name

Sets the name of a busy map (within an `mc.noteallocator~` or `mc.voiceallocator~` object)to use in determining channel allocation. When there is an active busy map (`usebusymap` is enabled), items will be assigned to channels accoding to the current `allocmode` but only non-busy channels will be used. The value `none` resets the busy map to the default busy map for the patcher.

### chans `(int, get/set)`

*Output Channels*

Output Channels

Sets the number of channels in the two `mc.chord~` multi-channel outputs. If the audio is on, the change will take place the next time the audio is restarted.

### embed `(int, get/set)`

*Save Data With Patcher*

Save data with patcher

When `embed` is enabled, list and index data currently stored inside `mc.chord~` will be saved in its patcher and recalled when the patcher is reopened.

### extendmode `(int, get/set)`

*Extend (Missing Index) Mode*

Extend (Missing Index) Mode

Sets how non-existent indices are matched or ignored

Values:
- `Nearest` — Match Nearest
- `Zero` — Output zero
- `Ignore` — Do nothing

### inputmode `(int, get/set)`

*Input Mode*

Input Mode

Determines how a signal value change is mapped to an output

Values:
- `Lookup` — Treat signal value as index
- `Increment Index` — Signal changes output next

### offmode `(int, get/set)`

*Off Mode*

Off Mode

Determines handling of output channels with inactive values

Values:
- `Zero` — Zero inactive outputs
- `Hold` — TEXT_HERE

### triggermode `(int, get/set)`

*Trigger Mode*

Trigger Mode

Determines a signal change for increment index `inputmode`

Values:
- `Zero to Non-Zero` — Trigger changes on zero to non-zero transitions
- `Change` — Any signal change

### usebusymap `(int, get/set)`

*Use Allocator Busy Map*

Use Allocator Busy Map

When `usebusymap` is enabled, `mc.chord~` will only allocate output values to non-busy channels of the current busy map.

## See Also

- [coll](coll.md)
- [mc.op~](mc.op~.md)
- [mc.snowphasor~](mc.snowphasor~.md)
