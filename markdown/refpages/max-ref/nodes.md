# nodes

**Module:** max · **Category:** U/I

> Interpolate data graphically

The `nodes` object displays overlapping circular regions ("nodes") and outputs a list of interpolated weights based on the distance between a slider position and each node's center point. You can drag the slider with the mouse or set its position with a list of coordinates.

**Tags:** TEXT_HERE

## Inlets

- **0**: list of 2 (0.-1.) floats gives x,y for interpolation

## Outlets

- **0** (list): Interpolated weights for each active node
- **1** (list): dumpout
- **2** (list): Mouse Information (x, y, button)

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Outputs the nodes values

Outputs the nodes values out the second outlet.

### `list x y`

Set the position of the slider

Sets the position of the slider (if present) and outputs the new coefficients.

### `active index state`

Set the active state

Sets the active state (0 disabled, 1 enabled) of the node(s). Index numbering for the nodes starts at 1. When the index is set to 0, it affects every node.

### `ad azimuth distance`

Set the position of the slider

Sets the position of the slider (if present) in polar coordinates (azimuth in degrees, distance) and outputs the new coefficients.

### `clear`

TEXT_HERE

### `getactive index?`

Report the active state

The word `getactive` causes the `nodes` object to send a list of the active states of every node out the `dumpout` outlet. An optional argument allows you to query the active state of a specific node.

### `getad`

Report the slider polar coordinates

The word `getad` causes the `nodes` object to send a list of polar coordinates of the slider out the `dumpout` outlet.

### `getnode index?`

Report node information

The word `getnode` causes the `nodes` object to send a list of the values of the node {x, y, size, active} of every node out the `dumpout` outlet. An optional argument allows you to query a specific node.

### `getsize index?`

Report node size information

The word `getsize` causes the `nodes` object to send a list of the values of the node size of every node out the `dumpout` outlet. An optional argument allows you to query a specific node.

### `getxy`

Report node cartesian coordinates

The word `getxy` causes the `nodes` object to send a list of cartesian coordinates of the slider out the `dumpout` outlet.

### `(mouse)`

Manipulate nodes or the slider

You can manipulate the nodes or the slider depending on the displayknob and mousemode attributes.

### `setnode index x y size? active?`

Sets the position of a node

Sets the position of the node(s). Index numbering for the nodes starts at 1. When the index is set to 0, it affects every node. You can also provide additional arguments to define the size and active state.

### `setnodead index azimuth distance size? active?`

Sets the position of a node

Sets the position of the node(s) in azimuth (angle in degree) and distance. Index numbering for the nodes starts at 1. When the index is set to 0, it affects every node. You can also provide additional arguments to define the size and active state.

### `setnodename nodename`

Sets the display name for a given node

Sending the message `setnodename` followed by an integer and a symbol changes the displayed name for that node from its index value to the specified symbol.

### `setsize index size`

Set the size of a node

Sets the size of the specified node. Index numbering for the nodes starts at 1. When the index is set to 0, it affects every node.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background color

Sets the nodes background color in RGBA format.

### bordercolor `(atom, get/set)`

Border color

Sets the nodes border color in RGBA format.

### candycane `(int, get/set)`

*Alternating Candycane Colors*

Alternating candycane colors

Sets the `nodes` object to use multiple colors for the nodes, with the color pattern repeating (like the stripes in a candycane) every N nodes (indicated by the integer argument).

Default: `1`

### candycane2 `(float, size 4, get/set)`

*Candycane Color 1*

Candycane color 1

Sets the RGBA values for the second node color in candycane mode.

### candycane3 `(float, size 4, get/set)`

*Candycane Color 2*

Candycane color 2

Sets the RGBA values for the third node color in candycane mode.

### candycane4 `(float, size 4, get/set)`

*Candycane Color 3*

Candycane color 3

Sets the RGBA values for the fourth node color in candycane mode.

### candycane5 `(float, size 4, get/set)`

*Candycane Color 4*

Candycane color 4

Sets the RGBA values for the fifth node color in candycane mode.

### candycane6 `(float, size 4, get/set)`

*Candycane Color 5*

Candycane color 5

Sets the RGBA values for the sixth node color in candycane mode.

### candycane7 `(float, size 4, get/set)`

*Candycane Color 6*

Candycane color 6

Sets the RGBA values for the seventh node color in candycane mode.

### candycane8 `(float, size 4, get/set)`

*Candycane Color 7*

Candycane color 7

Sets the RGBA values for the eighth node color in candycane mode.

### clickmoveinactive `(int, get/set)`

*Click Move Inactive Nodes*

Click Move Inactive Nodes

When disabled, inactive nodes cannot be moved using the mouse.

Default: `1`

### disabledalpha `(float, get/set)`

*Transparency of Disabled Nodes*

Transparency of disabled nodes

Sets the transparency factor (between 0. and 1.) applied to the disabled nodes.

Default: `0.4`

### displayknob `(int, get/set)`

*Display Knob*

Display knob

Sets the display options for the slider. The display options are: 0: Hidden: the slider is not displayed. 1: Circle: the slider is displayed as a circle. 2: Picture: the slider uses a picture file.

Default: `0`

Values:
- `Hidden` — TEXT_HERE
- `Circle` — TEXT_HERE
- `Picture` — TEXT_HERE

### dynamic `(int, get/set)`

*Dynamic Preset Interaction*

Dynamic Preset Interaction

When enabled, `dynamic` updates the count and position of nodes based on the number of presets in a connected `preset` object. If the left outlet of `nodes` is not connected to the inlet of a `preset`, `dynamic` has no effect.

Default: `1`

### filternodeschanges `(int, get/set)`

*Filter Nodes Changes*

Filter Nodes Changes

When enabled, the middle outlet will only output the data for each node when it is changed.

Default: `0`

### knobbordercolor `(atom, get/set)`

Knob border color

Sets the RGBA values for knob circle border (when displayknob is set to circle).

### knobcolor `(float, size 4, get/set)`

*Knob Color*

Knob color

Sets the RGBA values for knob circle (when displayknob is set to circle).

### knobpict `(symbol, get/set)`

*Knob Image File*

Knob image file

The word `knobpict`, followed by the name of a file, will read any type of file into the `nodes` object and attempt to interpret it as a knob image (when displayknob is set to Picture).

Default: `<default>`

### knobsize `(float, get/set)`

*Knob Size*

Knob size

Sets the knob size in pixels.

Default: `10.`

### maxdynamicnodes `(int, get/set)`

*Max Dynamic Nodes*

Max Dynamic Nodes

Sets the maximum number of nodes created for presets in a connected `preset` object.

Default: `8`

### mousemode `(int, get/set)`

*Mouse Allow Editing*

Mouse allow editing

Sets the mouse behavior. Mouse behavior options are: 0: Automatic: allows the mouse to change the nodes position or the slider (if displayed). 1: Nodes: the mouse can only edit the nodes position and size. 2: Slider; the mouse can only changes the slider location.

Default: `0`

Values:
- `Automatic` — TEXT_HERE
- `Nodes` — TEXT_HERE
- `Slider` — TEXT_HERE

### nodecolor `(float, size 4, get/set)`

*Node Color*

Node color

Sets the RGBA values for the first node.

### nodenumber `(atom_long, get/set)`

*Number of Nodes*

Number of nodes

Sets the number of nodes.

Default: `1`

### nodesnames `(symbol, size 64, get/set)`

*Nodes Names*

Names of individual nodes

Sets the display names of individual nodes

Default: `1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64`

### nsize `(float, size 64, get/set)`

*Node Sizes*

Node sizes

Sets the sizes of every node.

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

### pointcolor `(float, size 4, get/set)`

*Node Center Color*

Node center color

Sets the RGBA values for the center color of the node.

### style `(symbol, get/set)`

*Style*

Style

Sets the [style](styles) to be applied to the object. Styles can be set using the [Format Palette](format_palette).

### textcolor `(float, size 4, get/set)`

*Text Color*

Text color

Sets the RGBA values for the text.

### xplace `(float, size 64, get/set)`

*Node X Positions*

Node X positions

Sets the x position of every node.

### yplace `(float, size 64, get/set)`

*Node Y Positions*

Node Y positions

Sets the y position of every node.

## See Also

- [multislider](multislider.md)
- [pictslider](pictslider.md)
- [pattrstorage](pattrstorage.md)
