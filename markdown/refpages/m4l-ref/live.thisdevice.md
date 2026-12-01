# live.thisdevice

**Module:** m4l · **Category:** Live API Objects

> Send a bang automatically when a Max Device is loaded, report device state

`live.thisdevice` reports three pieces of information about your Max Device. A `bang` message is automatically sent from the left outlet when the Max Device is opened and completely initialized, or when the containing patcher is part of another file that is opened. Additionally, a `bang` will be reported every time a new preset is loaded or the device is saved (and thus reloaded within the Live application). A `1` or `0` will be sent from the middle outlet when the Device is enabled or disabled, respectively. A `1` or `0` will be sent from the right outlet when preview mode for the Device is enabled or disabled, respectively. Used within Max, `live.thisdevice` functions essentially like the `loadbang` object. The middle and right outlets are inactive in this case.

**Tags:** Live, Live API Objects

## Inlets

- **0**: bang, getstate

## Outlets

- **0**: Outputs bang When Patcher/Device is Loaded
- **1**: Outputs enabled state of Device
- **2**: Outputs preview state of Device

## Messages

### `bang`

Sending a `bang` message to a `live.thisdevice` object causes it to output a `bang` message from the leftmost outlet.

### `(mouse)`

Double-clicking on a `live.thisdevice` object causes it to output a `bang` message from the leftmost outlet.

### `getstate`

Sending a `getstate` message to a `live.thisdevice` object causes it to output the Max Device state from the rightmost outlet.

### `loadbang`

Same as `bang`.

### `setwidth width`

Sets the width of the device.

The setwidth message will dynamically set the width of the Max for Live device. **Note:** This width is not automatically saved as part of the preset and/or Live set. The message `setwidth 0` will return to the default condition where the width of the device is calculated by using the devices's visible objects.

## Attributes

### openinpresentation `(int, get/set)`

*Open in Presentation*

Open in Presentation

TEXT_HERE

## See Also

- [active](active.md)
- [button](button.md)
- [closebang](closebang.md)
- [freebang](freebang.md)
- [loadbang](loadbang.md)
- [loadmess](loadmess.md)
- [thispatcher](thispatcher.md)
