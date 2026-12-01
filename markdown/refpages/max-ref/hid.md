# hid

**Module:** max · **Category:** Devices

> Human Interface Device input (modern)

Provides input from human interface peripherals (i.e. Trackpad, Keyboard, and others). The `hid` object is similar to the legacy `hi` object but is cross platform with more information and capabilities. This includes providing usage pages, usages, types, and ranges for the information received. (see https://www.usb.org/hid for more information)

**Tags:** Max

## Inlets

- **0** (message): control messages

## Outlets

- **0** (list): hid report element info and value
  A list containing the following information about the HID report element: *report_id usage_page usage_page_name usage usage_name value size type io_flags logical_min logical_max phys_min phys_max unit_exp unit unit_name element_index*
- **1** (message): device enumeration output in menu format
- **2** (message): dumpoutlet
  The `begin_report` and `end_report` messages can be used to detect and monitor the beginning and end of a given report.

## Arguments

### device `symbol` *(optional)*

Selected input device

An argument can be used to specify the object for focus on the `hid` object.

## Messages

### `bang`

Output device events

`bang` message will output the current event queue.

### `int index`

Select an input device

An incoming `int` causes the object to focus on the device in the device list with that index.

### `anything device`

Set the input device

Sending the name of any device to the `hid` object will set the object to focus on the specified device.

### `close`

Close the currently open device

TEXT_HERE

### `info`

Print device information to the Max Console

The `info` message causes device information to be output to the Max console.

### `menu`

Output a device list in menu format

The `menu` message causes a device list to be output from the right outlet in a format fit for a `umenu` object. On Windows, Onboard and or bluetooth HID devices (keyboards, mouse) are unsupported as available devices.

### `poll output-time`

Set automatic polling

The word `poll`, followed by a number, sets the time in milliseconds between outputs of the event queue. The message `poll` 0 disables automatic polling.

## Attributes

### exclusive `(int, get/set)`

Open device for exclusive input (Mac OS only)

On Mac OS, the exclusive enables to use devices such as mice, keyboards, graphics tablets, etc. exclusively. This is useful when one wishes the input to only be sent to Max and not control the online mouse cursor or trigger system key events, etc. Be careful when using that you will not prevent yourself from using you rmouse or keyboard to disable or close your patch.

## See Also

- [hi](hi.md)
- [gamepad](gamepad.md)
- [key](key.md)
- [keyup](keyup.md)
