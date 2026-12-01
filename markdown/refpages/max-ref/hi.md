# hi

**Module:** max · **Category:** Devices

> Human Interface device input (legacy)

Provides input from human interface peripherals (i.e. Trackpad, Keyboard, and others).

**Tags:** Max, Devices

## Inlets

- **0** (message): (message) control messages

## Outlets

- **0** (list): (list) element and value, both integers
- **1** (message): (message) device enumeration output in menu format

## Arguments

### device `symbol` *(optional)*

Selected input device

An argument can be used to specify the object for focus on the `hi` object.

## Messages

### `bang`

Output device events

`bang` message will output the current event queue.

### `int index`

Select an input device

An incoming `int` causes the object to focus on the device in the device list with that index.

### `anything device`

Set the input device

Sending the name of any device to the `hi` object will set the object to focus on the specified device.

### `clear`

Reset `ignore` and `delta` settings

The message `clear` will reset all values set using the `ignore` and `delta` messages to their default values.

### `delta element`

Only report changed data

The word `delta`, followed by an integer that represents an element of the device will cause the `hi` object to report an event from the specified element only if it is different then the last value that was reported.

### `ignore element`

Disable event reporting

The word `ignore`, followed by an integer that represents an element of the device, disables event reporting from the specified element.

### `info`

Print device information to the Max Console

The `info` message causes device information to be output to the Max console.

### `menu`

Output a device list in menu format

The `menu` message causes a device list to be output from the right outlet in a format fit for a `umenu` object. On Windows, Onboard and or bluetooth HID devices (keyboards, mouse) are unsupported as available devices.

### `poll output-time`

Set automatic polling

The word `poll`, followed by a number, sets the time in milliseconds between outputs of the event queue. The message `poll` 0 disables automatic polling.

## See Also

- [hid](hid.md)
- [gamepad](gamepad.md)
- [key](key.md)
- [keyup](keyup.md)
