# mute~

**Module:** msp · **Category:** MSP System

> Disable signal processing in a subpatch

`mute~` provides an easy way to disable only the signal objects in a subpatcher. (An alternative is to use `pcontrol`, but this disables all objects (i.e. MIDI) and is slightly slower.)

**Tags:** MSP, MSP System

## Inlets

- **0**: 1 Mutes Signal Objects In patcher, 0 Unmutes

## Outlets

- **0**: Connect To patcher

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `int behaviorial-flag`

Enable/disable processing in connected subpatchers

1 turns off the signal processing in all objects contained in the subpatch connected to the `mute~` object's outlet, 0 turns it back on.

### `list enable-flag subpatcher-flag`

Enable/disable processing in subpatchers of connected subpatchers

Sending the list `1 1` to the `mute~` object will mute any subpatchers of the `patcher` object to which the message is sent. Similarly, sending the list `0 1` to the `mute~` object will unmute any subpatchers of the `patcher` object.

## See Also

- [pass~](pass~.md)
