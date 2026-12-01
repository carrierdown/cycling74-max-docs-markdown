# nslider

**Module:** max · **Category:** U/I

> Output numbers from a notation display

`nslider` or "Note Slider" is a musical-notation-based integer value slider.

**Tags:** Max, U/I

## Inlets

- **0**: Note Value In
- **1**: Velocity Value In

## Outlets

- **0**: Note Value Out
- **1**: Velocity Value Out

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Send out the stored values

In left inlet: Sends out the pitch and velocity values currently stored in `nslider`.

### `int input`

Display and output a note value

The number received in the inlet is displayed graphically by `nslider` if it falls within its displayed range. The current velocity value (from 1 to 127) that `nslider` holds is sent out its right outlet, followed by the received number out the left outlet.

### `float input`

Display and output a note value

In left inlet: Converted to `int`.

### `list value-pair`

Set pitch and velocity, cause output

A list of two numbers sent to the left inlet of nslider can be used to set and output the note and velocity values.

### `anything notenames`

Specify notes by note name

Notes can also be added using the musical note name and octave, i.e., F#3. This is especially useful for forcing display of accidentals (# or b). For example, a value of 59 and the message Cb4 both produce the same note, but the number will display a B note while the message displays a C-flat.

### `chord value-pairs`

Set and output multiple notes

In left inlet: The word `chord`, followed by a list of MIDI note name and velocity pairs, can be used to play chords on the `nslider` in polyphonic mode (set by the `mode 1` message). The `chord` message sends note-offs for currently held notes, followed by note-on commands for the specified note and velocity pairs. When the `nslider` object's state is saved by a `preset` object in polyphonic mode, the `preset` object will store `chord` messages.

### `clear`

Clear all stored notes

In left inlet: The `clear` message will clear any notes on the staves, but will not trigger any output.

### `flush`

Send note-off messages for all held notes

In left inlet: When the `nslider` object is in polyphonic mode (set by the `mode 1` message), the `flush` message will send note-offs to currently held notes and clear the `nslider` object's display.

### `ft1 velocity`

Set the output velocity

In right inlet: Converted to `int`.

### `in1 velocity`

Set the output velocity

In right inlet: The number received in the right inlet sets the output key velocity without triggering output.

### `(mouse)`

Output note values

`nslider` also sends out numbers when you click or drag on it with the mouse. The velocity value is determined by the previous value received in the right inlet. If the `nslider` object is in polyphonic mode, you need to click on a note twice: once to send a note-on and draws the note, and once again to send a note-off and erase the note.

### `set value-pair`

Set pitch and velocity with no output

In left inlet: The word `set`, followed by a number, changes the value displayed by `nslider`, without triggering output. If the `set` message is followed by two numbers, both the note and velocity values are set, without causing output.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the background color for the object in RGBA format.

### bordercolor `(atom, get/set)`

Border color

Sets the border color for the object in RGBA format.

### clefs `(int, get/set)`

*Display Clefs*

Display Clefs

TEXT_HERE

Default: `1`

### fgcolor `(float, size 4, get/set)`

*Foreground Color*

Foreground color

Sets the foreground color for the object in RGBA format.

### mode `(int, get/set)`

*Display Mode*

Display mode

Sets the `nslider` object's mode of operation. `Monophonic`: (the default) Only one note can be selected and displayed at one time. `Polyphonic`: The `kslider` object keeps track of note-ons and note-offs, so it mirrors which notes are currently held down on your MIDI keyboard. A key is “turned off” by sending the `kslider` object a key on message with a velocity of 0.

Default: `0`

Values:
- `Monophonic` — TEXT_HERE
- `Polyphonic` — TEXT_HERE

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

### rounded `(atom, get/set)`

Rounded corner radius

Sets the radius, in pixels for the `nslider` object.

### staffs `(int, get/set)`

*Display Staffs*

Display Staffs

TEXT_HERE

Default: `1`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

## See Also

- [kslider](kslider.md)
- [makenote](makenote.md)
- [notein](notein.md)
- [noteout](noteout.md)
- [pictslider](pictslider.md)
- [rslider](rslider.md)
- [slider](slider.md)
