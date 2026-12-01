# midiinfo

**Module:** max · **Category:** MIDI

> Fill a pop-up menu with MIDI device names

Outputs a series of messages which will set up a pop-up menu to a list of MIDI output devices when a `bang` is received. A number in `midiinfo`'s right inlet creates a list of MIDI input devices.

**Tags:** Max, MIDI

## Inlets

- **0**: bang, int List Outputs, int Sets Menu Item
- **1**: bang, int List Inputs, int Sets Menu Item

## Outlets

- **0**: Connect to menu Object

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Retrieve MIDI output devices

In left inlet: Same as `int`, but doesn't send a `set` message after setting the `umenu` items. The equivalent message to `bang` for retrieving input device names is -1 in the right inlet.

### `int index`

Function depends on inlet

In left inlet: Causes `midiinfo` to send out a series of messages containing the names of the current MIDI output devices. Those messages can be used to set the individual items of a pop-up `umenu` object connected to the `midiinfo` object's outlet. The number received in the `midiinfo` object's left inlet is then sent in a set message to set the currently displayed `umenu` item. In right inlet: Causes `midiinfo` to send out a series of messages containing the names of the current MIDI input devices. Those messages can be used to set the individual items of a pop-up `umenu` object connected to the `midiinfo` object's outlet. The number received in the `midiinfo` object's right inlet is then sent in a set message to set the currently displayed `umenu` item, unless the number is less than zero, in which case no set message is sent.

### `controllers index`

Retrieve MIDI controller list

In left inlet: Causes `midiinfo` to send out a series of messages containing the names of all MIDI controllers (devices that transmit MIDI) in the current MIDI setup. Those messages can be used to set the individual items of a pop-up `umenu` object connected to the `midiinfo` object's outlet. The word `controllers` may be followed by a number, which sets the pop-up `umenu` to that item number after the menu items have been created.

## Attributes

### autopollcontrollers `(int, get/set)`

*Update Controller List on Changes*

Output controller list on change

When enabled, object will output an updated controller list upon changes to connected devices

Default: `0`

### autopollinput `(int, get/set)`

*Update Input Device List on Changes*

Update Input Device List on Changes

When enabled, object will output an updated input device list upon changes to connected devices

Default: `0`

### autopolloutput `(int, get/set)`

*Update Output Device List on Changes*

Update Output Device List on Changes

When enabled, object will output an updated output device list upon changes to connected devices

Default: `0`

## See Also

- [midiin](midiin.md)
- [midiout](midiout.md)
- [umenu](umenu.md)
