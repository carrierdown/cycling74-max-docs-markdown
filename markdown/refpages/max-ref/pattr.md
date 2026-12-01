# pattr

**Module:** max · **Category:** Data

> Provide an alias with a named data wrapper

Stores its own data, or binds to another object to share its contents with other pattr-based objects (such as `pattrstorage`). Can be used for data routing or preset creation.

The `pattr` object can be thought of as an alias for data. It functions in two modes. By default, the `pattr` object maintains its own data. This data can be of any normal Max type (int, float, list, symbol). The `pattr` object can also bind to another object, as long as that object has a patcher name that the `pattr` object can resolve. In this instance, the `pattr` object merely *refers* to the data inside of another object, and is restricted to the type of data expected by the object. When bound, data sent to the `pattr` object is forwarded to the referred object (target), and changes made to the target are reflected in the `pattr` object.

**Tags:** Max, Data

## Inlets

- **0**: messages or data in

## Outlets

- **0**: attribute value
- **1**: bindto connection
- **2**: dumpout

## Arguments

### name `symbol` *(optional)*

Connection name

A symbol argument may be optionally used to set the `pattr` object's `name`. In the absence of an argument (or the explicit setting of the `name` attribute using the `@name` syntax), the `pattr` object is given an arbitrary, semi-random name, such as u197000004.

## Messages

### `bang`

Output current values

Outputs the data maintained by the `pattr` object from the left outlet.

### `int input`

Store and output data

An `int` is stored inside the `pattr` object and output from its left outlet. Optionally, the value is passed along to a bound object. (See the `bindto` attribute for more information on bound objects).

### `float input`

Store and output data

`float` is stored inside the `pattr` object and output from its left outlet. Optionally, the value is passed along to a bound object. (See the `bindto` attribute for more information on bound objects).

### `list input`

Store and output data

`list` is stored inside the `pattr` object and output from its left outlet. Optionally, the value is passed along to a bound object. (See the `bindto` attribute for more information on bound objects).

### `anything input`

Store and output data

Any `message` is stored inside the `pattr` object and output from its left outlet. Optionally, the value is passed along to a bound object. (See the `bindto` attribute for more information on bound objects).

### `assign input`

Store and output data

The word `assign`, followed by a floating point value, causes that value to be stored and displayed and sent out the `pattr` object's left outlet. If the object’s Parameter Enabled attribute is set (checked) and the Parameter Visibility attribute is set to Stored Only, the `assign` message will not add the new value to the Live application’s undo chain.

### `(mouse)`

Open the Parameters window

Double-clicking on a `pattr` object that is parameter-enabled will open the Parameters Window in Max for Live.

### `dictionary input`

Store and output data.

A copy of a `dictionary` is stored inside the `pattr` object and output from its left outlet. Optionally, the dictionary is passed along to a bound object. (See the `bindto` attribute for more infomation on bound objects).

### `init`

Revert to the initial value

If the `pattr` object's `initial` attribute has been set, the `init` message will cause the `pattr` object's value to be set to value of the `initial` attribute.

## Attributes

### annotation_name `(symbol, get/set)`

*Info View Title*

Info View Title

TEXT_HERE

### autorestore `(int, get/set)`

*Restore Saved Value at Patcher Load*

Automatic restore state

Enables (1) or disables (0) the autorestore state of the `pattr` object. The default is 1 (enabled). When enabled, the `pattr` object will automatically output its last-saved value when the patcher is loaded (and, if bound to another object, send the value to that object. See the `bindto` attribute, below for more information on bound objects).

### bindto `(symbol, get/set)`

*Bound Object*

Named object binding

The word `bindto`, which may be followed by an optional `symbol` argument, sets the `pattr` object's binding state. The default state is unbound (no arguments). By default, the `pattr` object maintains its own data. When "bound" using the `bindto` feature, a `pattr` object maintains the data for the other object and automatically gets and sets values for that object. `bindto` takes an optional `symbol` argument, which specifies the name of the object to which `pattr` will bind. Binding targets need not be at the same patcher-level as the `pattr` object. In this case, a double-colon syntax ('::') is used to separate levels of patcher hierarchy for the purposes of describing a path for name resolution (e.g. somepatcher::someobject). If the named object is at a higher patcher-level than the pattr object, the word parent can be used to refer to a patcher at a higher level (e.g. parent::objectaboveme, parent::parent::objectaboveobjectaboveme or *parent::patchernexttome::someobject*). If the named object contains attributes, and the user wishes to bind to a specific attribute, the same double-colon syntax is used to specify the name of that attribute (e.g. someobject::someattribute). A `bindto` message sent without an argument unbinds the `pattr` object from any bound object, and causes it to resume the maintenance its own internal state. See the pattr helpfile for more information about this feature.

### default_active `(int, get/set)`

*Pattrstorage Default Active State*

Active state

Enables (1) or disables (0) the `pattr` object's default active state, when it is discovered by a `pattrstorage` object. The default is 1 (active). See the Reference for the `pattrstorage` object for more information.

### default_interp `(atom, size 2, get/set)`

*Pattrstorage Default Interpolation Mode*

Interpolation mode

The word `default_interp`, followed by a symbol and an optional 2nd argument, defines the `pattr` object's default interpolation setting, when it is discovered by a `pattrstorage` object. The default is `linear`. See the Reference for the `pattrstorage` object for more information.

### default_priority `(int, get/set)`

*Pattrstorage Default Priority*

Default priority

The word `default_priority`, followed by an `int`, defines the `pattr` object's default priority, when it is discovered by a `pattrstorage` object. The default is `0`. See the Reference for the `pattrstorage` object for more information.

### dirty `(int, get/set)`

*Dirty Patcher Flag*

Patcher-dirty flag

Enables (1) or disables (0) the patcher-dirty flag. The default is 0 (disabled). When enabled, the `pattr` object will dirty the patch whenever its state changes.

### initial `(atom, size 256, get/set)`

*Initial Value*

Initial value

The `pattr` object's initial value. If `autorestore` is set to `1`, this value will be restored upon patch load, rather than the value of the `pattr` object at the time the patch was last saved. The `initial` attribute can be used in combination with the `init` message to reset the `pattr` object to the specified value.

### invisible `(int, get/set)`

*Hide From Pattrstorage*

pattrstorage visibility flag

The word `invisible`, followed by a 1 or 0, determines whether or not the `pattr` object is invisible to `pattrstorage` objects. The default is 0 (visible).

### max `(atom, get/set)`

*Maximum Value*

Maximum Value

A maximum value for `int` and `float` values (including values in lists), disabled (`<none>`) by default. When `parameter_enable` is on, this value is linked to the upper range value of the parameter.

### min `(atom, get/set)`

*Minimum Value*

Minimum Value

A minimum value for `int` and `float` values (including values in lists), disabled (`<none>`) by default. When `parameter_enable` is on, this value is linked to the lower range value of the parameter.

### parameter_enable `(int, get/set)`

*Parameter Mode Enable*

Enable parameter mode

Enables use of this object with [Max for Live Parameters](m4l/live_parameters).

### parameter_mappable `(int, get/set)`

*Visible to Mapping*

Visible to Max Mapping

When `parameter_mappable` is enabled, the object will be available for mapping to keyboard or MIDI input using the [Mappings feature](mapping).

Default: `1`

### thru `(int, get/set)`

*Throughput mode*

Throughput mode

Adjusts the `pattr` object's thru behavior. The default is 1 (Output value on change). When enabled for all change, the object will output its value whenever it changes, or in response to a bang. When set to 0 (Suppress output on change (bang only)), the object will only output its value when it receives a `bang` message. When set to 2 (Suppress output when triggered from inlet), the value will be output upon change which wasn't triggered by a message to the `pattr` object's inlet.

Values:
- `Suppress output on change (bang only)` — TEXT_HERE
- `Output value on change` — TEXT_HERE
- `Suppress output when triggered from inlet` — TEXT_HERE

### type `(symbol, get/set)`

*Data Type*

Data type

The word `type`, followed by a symbol corresponding to a valid type, sets the data type maintained internally by the `pattr` object, when the object is not bound. The default is `atom`. Available types include `char`, `long`, `float32`, `float64`, `symbol`, and `atom`.

Default: `atom`

Values:
- `atom` — TEXT_HERE
- `char` — TEXT_HERE
- `long` — TEXT_HERE
- `float32` — TEXT_HERE
- `float64` — TEXT_HERE
- `symbol` — TEXT_HERE

## See Also

- [autopattr](autopattr.md)
- [pattrforward](pattrforward.md)
- [pattrhub](pattrhub.md)
- [pattrmarker](pattrmarker.md)
- [pattrstorage](pattrstorage.md)
