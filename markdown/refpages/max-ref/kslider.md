# kslider

**Module:** max · **Category:** U/I

> Output numbers from an onscreen keyboard

Outputs and displays note and velocity information using an on-screen keyboard.

**Tags:** Max, U/I

## Inlets

- **0**: Displays Value Received
- **1**: Velocity Value Received

## Outlets

- **0**: Outputs Key Value Changed or Received
- **1**: 'Velocity' from Mouse Height on Key

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output the current note and velocity

In left inlet: Sends out the pitch and velocity values currently stored in `kslider`.

### `int pitch`

Display and output note

The number received in the inlet is displayed graphically by `kslider` if it falls within its displayed range. The current velocity value (from 1 to 127) that `kslider` holds is sent out its right outlet, followed by the received number out the left outlet.

### `float pitch`

Display and output note

Converted to `int`.

### `chord value-pairs`

Display and output chords

In left inlet: The word `chord`, followed by a list of MIDI note name and velocity pairs, can be used to play chords on the `kslider` in polyphonic mode (set by the `mode 1` message). The `chord` message sends note-offs for currently held notes, followed by note-on commands for the specified note and velocity pairs. When the `kslider` object's state is saved by a `preset` object in polyphonic mode, the `preset` object will store chord messages.

### `clear`

Clear highlighted notes

In left inlet: The `clear` message will clear any currently highlighted notes on the keyboard, but will not trigger any output.

### `flush`

Cause note-offs for held notes

In left inlet: When the `kslider` object is in polyphonic mode (set by the `mode 1` message), the `flush` message will send note-offs to currently held notes and clear the `kslider` object's display.

### `ft1 velocity`

Display and store velocity

Converted to `int`.

### `in1 velocity`

Display and store velocity

In right inlet: The number received in the right inlet sets the output key velocity without triggering output.

### `(mouse)`

Generate note and velocity values

The `kslider` object sends out numbers when you click or drag on it with the mouse. The velocity value is determined by the vertical position of the mouse within each key. Higher vertical positions produce higher velocities, to a maximum of 127. If the `kslider` object is in polyphonic mode, you need to click on a key twice: once to send a note-on, and once again for a note-off. Clicking on the very rightmost edge of the `kslider` sends out the note of the key C that would be just to the right of the keys that are visible.

### `set pitch velocity`

Display and output note and velocity

In left inlet: The word `set`, followed by a number, changes the value displayed by `kslider`, without triggering output.

### `size size-flag`

Set keyboard size

This is a legacy message - the size of the `kslider` object can be set by clicking on the object's resize handle and dragging. In left inlet: The word `size`, followed by a zero or one, sets the size of the keyboard display. `size 0` (default) sets the large keyboard, and `size 1` selects the small keyboard.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### blackkeycolor `(float, size 4, get/set)`

*Black Key Color*

Black key color

Sets the color for the upper level of keys (otherwise known as the black keys) in RGBA format.

### bordercolor `(atom, get/set)`

TEXT_HERE

### hkeycolor `(float, size 4, get/set)`

*Selected Key Color*

Selected key color

Sets the selected key color in RGBA format.

### inputmode `(int, get/set)`

*Input Mode*

Input Mode

Set how incoming MIDI is interpreted.

Default: `0`

Values:
- `Off` — Input passed unclipped to output
- `MIDI` — Input clipped to 0-127
- `Visible` — Input clipped to visible range

### mode `(int, get/set)`

*Display Mode*

Operational mode

Sets the `kslider` object's mode of operation. `Monophonic`: (the default) Only one key can be selected and displayed at one time. `Polyphonic`: The `kslider` object keeps track of note-ons and note-offs, so it mirrors which notes are currently held down on your MIDI keyboard. A key is “turned off” by sending the `kslider` object a key on message with a velocity of 0. `Touchscreen`: Same as polyphonic, except touch up and mouse up events send out note offs.

Default: `0`

Values:
- `Monophonic` — TEXT_HERE
- `Polyphonic` — TEXT_HERE
- `Touchscreen` — TEXT_HERE

### offset `(int, get/set)`

*Low MIDI Key Offset*

Octave offset

Sets an offset value in octaves for the `kslider` object.

Default: `36`

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

Establishes a two-way connection between the object and a parameter of a compatible object with parameters such as `gen~` or `jit.gl.slab`. The object can be used to change the value of the parameter and will update if the parameter value changes. The easiest way to set `param_connect` is with the attribute's menu in the [inspector](inspector) or the Connect submenu of the [Object Action menu](action_menu). The menu displays all available parameters of compatible objects. Setting the `param_connect` attribute with a message requires the target parameter's path, which is the host object's scriping name followed by two colons and the parameter name. For example, for a `gen~` object with scripting name `gen~_AB`, the path of the `freq` parameter would be `gen~_AB::freq`. You can set a value for the `param_connect` before the host object or parameter exists, and the object will connect to the parameter once it exists. Refer to the user guide entry for [param_connect](param_connect) for more details.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial parameter values](parameter_mode) in Max.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### range `(int, get/set)`

*Number of Notes in Keyboard*

Number of keys to display

Sets the number of keys in the keyboard display.

Default: `48`

### selectioncolor `(float, size 4, get/set)`

*Active Key Color*

Active Key Color

Sets the color for the currently active keys in RGBA format.

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### whitekeycolor `(float, size 4, get/set)`

*White Key Color*

White key color

Sets the color for the lower level of keys (otherwise known as the white keys) in RGBA format.

## See Also

- [makenote](makenote.md)
- [notein](notein.md)
- [noteout](noteout.md)
- [nslider](nslider.md)
- [pictslider](pictslider.md)
- [rslider](rslider.md)
- [slider](slider.md)
