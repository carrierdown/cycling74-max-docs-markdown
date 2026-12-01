# schedule

**Module:** max · **Category:** Timing

> Schedule messages on high priority scheduler thread

The schedule object schedules messages to execute on the high priority scheduler thread, optionally with a delay time (ms), and optionally deferring to main application thread after the delay time. Similar to the delay and pipe objects, but supports arbitrary messages.

**Tags:** Max

## Inlets

- **0**: Message To Be Scheduled

## Outlets

- **0**: The Scheduled Message

## Arguments

### delay `number` *(optional)*

Set the delay time in ms

Sets the delay time in milliseconds. Default is zero.

## Messages

### `bang`

Schedule a message

Same as `anything`.

### `int input`

Schedule a message

Same as `anything`.

### `float input`

Schedule a message

Same as `anything`.

### `list input`

Schedule a message

Same as `anything`.

### `anything input`

Schedule a message

Schedules the messages to execute on the high priority scheduler thread. If a non-zero delay time is set, the message will be scheduled that number of milliseconds into the future. If defer is enabled, the message will then be deferred to main application thread before being sent out the `schedule` object's outlet.

### `clear`

Clear any pending scheduled messages

If there have been any messages scheduled that have not been output, the `clear` message will remove them from the scheduler and prevent them from being output.

### `sendmessage input`

Schedule a message

Same as `anything`, but strips the "sendmessage" first element of the output message. This is useful if you need to schedule a message that uses any of the schedule object's message or attribute names like clear, delay, or defer.

## Attributes

### defer `(int, get/set)`

*Defer Output*

Defer Output

When enabled, any scheduled message will be deferred to main application thread before being sent out the `schedule` object's outlet.

### delay `(float, get/set)`

*Delay (ms)*

Delay (ms)

The amount of delay time in milliseconds used to schedule any incoming messages into the future.

## See Also

- [defer](defer.md)
- [delay](delay.md)
- [pipe](pipe.md)
- [threadcheck](threadcheck.md)
