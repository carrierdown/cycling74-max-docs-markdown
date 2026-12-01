# offer

**Module:** max · **Category:** Notes

> Store one-time number pairs

Store two ints as an x, y pair, and access them by x value. When a pair is retrieved, it is deleted from the collection.

`offer` was designed for use with algorithms that transform the pitch of an incoming note stream. By storing the original and transformed note together (the transformed may be sent in the right inlet, immediately followed by the original, or they can be sent as a list) when the pitch of the note-on is changed, the transformed pitch can be retrieved when the note-off is received.

**Tags:** Max, Notes

## Inlets

- **0**: X After Y Stores, X Alone Outputs Y, Deletes
- **1**: Y Value To Be Stored

## Outlets

- **0**: Y When Corresponding X Is Input

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output all Y values

`bang` will cause `offer` to output every y-value received since the last `clear` message was received (or since the last initialization).

### `int x`

Store an X/Y pair or output a Y value

In left inlet: The number specifies the x value of an x,y pair. If a y value has been received in the right inlet, the two numbers are stored together in `offer`; otherwise, `offer` looks for an x value that matches the incoming number, sends out the corresponding y value, then deletes the stored pair. If there is no x value stored in `offer` that matches the number received, `offer` does nothing.

### `clear`

Clear stored values

In left inlet: Deletes the entire contents of `offer`.

### `in1 y-value`

Set a Y value for the next X

In right inlet: The number specifies a y value to be stored in `offer`. The next x value (int) received in the left inlet causes the two numbers to be stored together as an x,y pair.

## See Also

- [coll](coll.md)
- [funbuff](funbuff.md)
- [table](table.md)
