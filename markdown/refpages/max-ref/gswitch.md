# gswitch

**Module:** max · **Category:** U/I

> Select output from two inlets

**Tags:** Max, U/I

## Inlets

- **0** (bang/int): Control Inlet (0=Left, 1=Right)
- **1** (bang/int): Left Data Inlet
- **2** (bang/int): Right Data Inlet

## Outlets

- **0**: Output of Selected Inlet

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Switch the current inlet

In left inlet: Causes the connection to be made to the other inlet.

### `int inlet`

Select an inlet

In left inlet: The number specifies which one of the other inlets is to be open. 0 specifies the middle inlet, any number other than 0 specifies the right inlet. The `gswitch` icon shows the open inlet.

### `float inlet`

Select an inlet

In left inlet: Converted to `int`.

### `list input`

Send a list

A list sent to one of the `gswitch` inlets will pass through if the appropriate connection is made.

### `anything input`

Send any message

Any message sent to one of the `gswitch` inlets will pass through if the appropriate connection is made.

### `(mouse)`

Switch the current inlet

Clicking on `gswitch` causes the connection to be made to the other inlet.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the outline color of the `gswitch` object in RGBA format.

### color `(float, size 4, get/set)`

*Selected Position Color*

Selected position color

Sets the color of the `gswitch` pathway in RGBA format.

### inputs `(atom_long, get/set)`

*Number of Inputs*

Number of Inputs

Sets the number of inputs for the `gswitch` object.

Default: `2`

### int `(atom_long, get/set)`

*Toggle Value*

Current inlet

Specifies which one of the other two inlets is to be open. The default is 0 (middle inlet).

Default: `0`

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

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### switchcolor `(float, size 4, get/set)`

*Switch Contacts Color*

Switch Contacts Color

Sets the switch contacts color of the `gswitch` object in RGBA format.

## See Also

- [gate](gate.md)
- [gswitch2](gswitch2.md)
- [pictctrl](pictctrl.md)
- [receive](receive.md)
- [route](route.md)
- [router](router.md)
- [switch](switch.md)
