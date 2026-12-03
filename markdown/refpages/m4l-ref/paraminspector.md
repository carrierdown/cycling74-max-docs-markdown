# paraminspector

**Module:** m4l · **Category:** Unlisted

> TEXT_HERE

TEXT_HERE

**Tags:** Live

## Inlets

- **0**: TEXT_HERE

## Outlets

- **0**: TEXT_HERE
- **1**: TEXT_HERE

## Attributes

### _parameter_order `(int, get/set)`

Recall Order

Sets the order of recall of this parameter. Lower numbers are recalled first. The order of recall of parameters with the same order number is undefined.

### _parameter_path `(int, get/set)`

Path To Parameter

This feature is debug-build only, so you will never see this message. If you insist, this is the moniker path to the parameter object from the top-level of the patcher hierarchy.

### _parameter_linknames `(int, get/set)`

Link Parameter Name to Scripting Name

When checked, the Scripting Name is linked to the Long Name attribute.

### _parameter_longname `(int, get/set)`

Long Name

The long name of the parameter. This name must be unique per patcher hierarchy.

### _parameter_shortname `(int, get/set)`

Short Name

The short name of the parameter. This name is used for display in the user interface.

### _parameter_scriptname `(int, get/set)`

Scripting Name

The scripting name of the object. This name must be unique per patcher.

### _parameter_type `(int, get/set)`

Type

The type of the parameter. In general, this will be Int (0-255), Float (32-bit float), Enum (enumerated list of values) or Blob (list). Some parameters do not support certain parameter types, in which case those types will be unavailable in the drop-down menu.

### _parameter_range `(int, get/set)`

Range

The range of the parameter (for Int and Float types), or the members of the enumerated list (for Enum types). Range is unsupported for Blob parameters.

### _parameter_modmode `(int, get/set)`

Clip Modulation Mode

The clip modulation mode of the parameter. Available modes depend on the parameter's type. Clip modulation is unsupported for Enum and Blob parameter types.

### _parameter_modrange `(int, get/set)`

Clip Modulation Range

The clip modulation range of the parameter, if modulation is enabled.

### _parameter_initial_enable `(int, get/set)`

Initial Value Enabled

If enabled, the parameter will be set to an initial value (as specified in the Initial Value column) when the patcher or device is loaded. Turn this on (or off, and then on again) to store the current value of the parameter as the initial value.

### _parameter_initial `(int, get/set)`

Initial Value

The parameter's initial value, if the Initial Value Enabled checkbox is enabled.

### _parameter_units `(symbol, get/set)`

Custom Units

The string to use when displaying the parameter's value, if "Unit Style" is set to 'Custom'. Simple symbols or sprintf-style strings may be used.

### _parameter_unitstyle `(int, get/set)`

Unit Style

Parameters have a number of built-in display styles for their data. Choose between them from the drop-down menu.

### _parameter_exponent `(int, get/set)`

Exponential Scaling

When set to a value other than 1., the parameter's input and output values will be exponentially scaled according to the factor entered in this column.

### _parameter_steps `(int, get/set)`

Steps

The number of steps available between the minimum and maximum values of a parameter. For instance, if the parameter has a range from 0.-64., with Steps set to 4, the user can only set the parameter to 0, 21.33, 42.66 and 64.

### _parameter_button_mode `(symbol, get/set)`

Control Surface Button Mode

The behavior of control surface buttons, when the parameter is assigned with the `live.banks` object. Currently available modes are: `Toggle`: switches between minimum and maximum value (default) `Trigger`: outputs the maximum value, immediately followed by the minimum value `Cycle`: cycles through available enum values

### _parameter_units `(int, get/set)`

Units

The string to use when displaying the parameter's value, if "Unit Style" is set to 'Custom'. Simple symbols or sprintf-style strings may be used.

### _parameter_lval `(int, get/set)`

Linear Value

For Int, Float and Enum types, the linear value (without exponential scaling) of the parameter.

### _parameter_mval `(int, get/set)`

Value

The parameter's value.

### _parameter_invisible `(int, get/set)`

Parameter Visibility

For automatable parameters (Int, Float, Enum), 'Stored Only' disables automation, although parameter values are stored in presets. 'Hidden' causes the parameter's value to be ignored when storing and recalling data. Non-automatable parameters (Blob) are 'Stored Only' by default, and can be set to 'Hidden', if desired. The 'Visible' and 'Visible (Not Stored)' visibility modes expose parameters to Live, but don't support automation. Practically, this means that they are visible to Push (and other control surfaces), but won't appear in Live's automation view. The 'Visible' mode also causes Live to store the parameter's value in presets and with the set for later restore. 'Visible (Not Stored)' does not store the value (useful for momentary controls). Note that these modes are only available for Float, Int and Enum parameter types. When using these 'Visible' modes, a new parameter attribute will become available in the object's inspector: 'Undo When Visible'. This is on by default, but when disabled, a Visible parameter becomes invisible to Live's Undo system.

### _parameter_visible_undoable `(int, get/set)`

Undo When Visible

When using the 'Visible' modes (see 'Parameter Visibility'), a this attribute is available in the object's inspector. It is on by default, but when disabled, a Visible parameter becomes invisible to Live's Undo system.

### _parameter_annotation_name `(symbol, get/set)`

Parameter Annotation Name

The name displayed as the header of the Info View in Live's user interface. By default, this is the Long Name of the parameter, but it can be overriden here.

### annotation_name `(symbol, get/set)`

Parameter Annotation Name

The name displayed as the header of the Info View in Live's user interface. By default, this is the Long Name of the parameter, but it can be overriden here.

### _parameter_mapping_index `(int, get/set)`

Automapping Index

Defines the order in which parameters are automatically associated to the controls on a control surface like Push, APC40,...

### _parameter_speedlim `(int, get/set)`

Update Limit

Speed limits values triggered by automation.

### _parameter_defer `(int, get/set)`

Update Limit

Defers values triggered by automation.
