# cycle

**Module:** max · **Category:** Data

> Round-robin messages to outlets

Each incoming number is sent to the next outlet, wrapping around to the first outlet after the last has been reached.

**Tags:** Max, Data

## Inlets

- **0**: Number to Send to Successive Outlets

## Outlets

- **0**: Output of Item 1

## Arguments

### outlets `int` *(optional)*

Number of outlets

Determines the number of outlets. If there is no argument, there will be one outlet.

### mode `int` *(optional)*

Output mode

Sets the output mode. If it is non-zero, `cycle` detects separate "events" and restarts at the leftmost outlet when a new event occurs. Examples of separate events include messages with delays between them, and messages triggered by successive mouse clicks or MIDI events. A stream of items separated by commas in a message box is considered a single event. If this argument is not present or is `0`, the values cycle through all the outlets, regardless of whether they are attached to separate events or not.

## Messages

### `bang`

Send a bang to the next output

Sends a bang to the next outlet.

### `int input`

Send value to the next outlet

The input to be directed to successive outlets.

### `float input`

Send value to the next outlet

The input to be directed to successive outlets.

### `list input`

Send value to the successive outlets

The stream of ints, floats, or symbols to be directed to successive outlets.

### `anything input`

Send value to the successive outlets

The stream of ints, floats, or symbols to be directed to successive outlets.

### `set outlet number`

Set next outlet

The word `set`, followed by a number, specifies an outlet to which the next input should be directed, if in cycle mode. Outlets are numbered beginning with 0; if an outlet number is specified that does not actually exist, the message is ignored. (This message has no effect when `cycle` is in event-sensitive mode, in which case each message is always sent out beginning at the leftmost outlet.)

### `symbol input`

The stream of ints, floats, or symbols to be directed to successive outlets.

### `thresh mode`

Set output mode

The word `thresh`, followed by a number, sets the output mode, in the same way as the second typed-in argument. If the number is non-zero, `cycle` will detect separate "events" and restart at the leftmost outlet whenever a new event occurs. If the number is `0`, each number received will be directed to the next outlet in the cycle.

## See Also

- [bucket](bucket.md)
- [counter](counter.md)
- [spell](spell.md)
- [spray](spray.md)
