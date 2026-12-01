# ggate

**Module:** max · **Category:** U/I

> Send input to one of two outlets

Switches the right inlet between two output pathways.

**Tags:** Max, U/I

## Inlets

- **0** (bang/int): Control Inlet (0=Left, 1=Right)
- **1** (bang/int): Data inlet

## Outlets

- **0**: Left outlet
- **1**: Right outlet

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Switch the current outlet

Causes the connection to be made to the other outlet. Clicking on the graphic display with the mouse has the same effect.

### `int outlet`

Select an outlet

The number specifies which one of the two outlets is to be open. 0 specifies the left outlet, any number other than 0 specifies the right outlet. The graphical icon shows the open outlet.

### `float outlet`

Select an output

In left inlet: Converted to `int`.

### `(mouse)`

Switch the current outlet

Clicking on `gswitch2` causes the connection to be made to the other outlet.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the outline color of the `gswitch2` object in RGBA format.

### color `(float, size 4, get/set)`

*Selected Position Color*

Selected position color

Sets the color of the `gswitch2` pathway in RGBA format.

### int `(atom_long, get/set)`

*Toggle Value*

Current outlet

Specifies which one of the two outlets is to be open. The default is 0 (left outlet).

Default: `0`

### outputs `(atom_long, get/set)`

*Number of Outputs*

Number of Outputs

Sets the number of outputs. Default value is 2.

Default: `2`

### param_connect `(symbol, get/set)`

*Connect to Parameter*

Connect to Parameter

TEXT_HERE

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters) and [setting initial parameter values](parameter_mode) in Max.

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When parameter_mappable is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### switchcolor `(float, size 4, get/set)`

*Switch Contacts Color*

Switch Contacts Color

Sets the color of the switch contacts in RGBA format.

## See Also

- [gate](gate.md)
- [gswitch](gswitch.md)
- [onebang](onebang.md)
- [pictctrl](pictctrl.md)
- [route](route.md)
- [router](router.md)
- [send](send.md)
- [switch](switch.md)
