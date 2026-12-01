# uzi

**Module:** max · **Category:** Control

> Send many bang messages

Outputs a specified number of bang messages quickly. `uzi` is designed for rapid-fire output of a large number of `bang` messages.

**Tags:** Max, Control

## Inlets

- **0**: Start shooting bangs (bang or int)
- **1**: How many bangs to shoot (int)

## Outlets

- **0**: Watch out
- **1**: Done banging bang (carry)
- **2**: Current Index

## Arguments

### initial `int` *(optional)*

Number of bangs to output

Sets an initial number of `bang` messages to be sent out in response to a `bang` in the left inlet. If no argument is present, `uzi` is initially set to send out one `bang`.

### base `int` *(optional)*

Base value for count

An optional second argument sets the base value for the right outlet count. The base value defaults to 1 when no second argument is given.

## Messages

### `bang`

Output many bangs

In left inlet: Begins sending out `bang` messages as fast as possible, one after another. The number of `bang` messages to send is determined by the last number received in either inlet.

### `int input`

Set the number of bangs, cause output

In left inlet: Sets the number of `bang` messages to send, then begins sending them out as fast as possible, one after another.

### `break`

Pause bang output

Same as `pause`.

### `continue`

Continue bang output

Same as `resume`.

### `in1 bangs-without-output`

Set the number of bangs with no output

In right inlet: Sets the number of `bang` messages to send, without causing output.

### `offset start`

Offset bang count

The word `offset` followed by a number of bangs will set the object to output a count of bangs which is offset by the given number (the number is subtracted from the previously assigned number of bangs to equal the new total number of bangs).

### `pause`

Pause bang output

In left inlet: Causes `uzi` to stop in the midst of sending its output. (Since `uzi` sends its output as fast as possible, this message must be triggered in some way by the output of `uzi` itself.) `uzi` keeps track of how many `bang` messages it has sent, and if it receives the `pause` message before sending out all its `bang` messages, it can then be caused to send out the rest of its `bang` messages with a `resume` or `continue` message.

### `resume`

Continue bang output

In left inlet: If `uzi` has been stopped by a `pause` message in the midst of sending its output, `resume` causes it to send out the rest of its output.

## See Also

- [bline](bline.md)
- [counter](counter.md)
- [line](line.md)
- [metro](metro.md)
