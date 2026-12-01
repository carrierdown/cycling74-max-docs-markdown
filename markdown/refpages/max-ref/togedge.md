# togedge

**Module:** max · **Category:** Control

> Report zero/non-zero transitions

Output bangs for 0-to-1 transitions out the left outlet, and bangs the right outlet for 1-to-0 transitions. Outlets alternate output when bangs are received.

**Tags:** Max, Control

## Inlets

- **0**: Connect to a checkbox (or bang it to toggle outs)

## Outlets

- **0**: In Phase With Input
- **1**: Out Of Phase With Input

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Toggle and cause output

Switches the value stored in `togedge` from 0 to non-zero, or vice versa, and reports the change by sending a `bang` out one of the outlets.

### `int input`

Store and cause output

The number is stored in `togedge`. If it is not 0, and the previously stored number was `0`, `togedge` sends a `bang` out the left outlet. If the number is `0`, and the previously stored number was not 0, `togedge` sends a `bang` out the right outlet. Otherwise, `togedge` sends no output.

## See Also

- [change](change.md)
- [led](led.md)
- [toggle](toggle.md)
