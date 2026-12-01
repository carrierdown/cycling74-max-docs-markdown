# thisobject

> Monitor and control named objects

Use `thisobject` as a connection to objects by name. `thisobject` can be used with global named objects including `max` and `dsp`. It can also connect to objects with scripting names, including objects in other patchers using `pattr` paths. You can also use the name `patcher` for connecting to the patcher containing the `thisobject`, which works similarly to the `thispatcher` object. `thisobject` is similar to `getattr` but permits you to change the named target object using the `target` attribute, whereas `getattr` uses a patch cord to establish a connection to its target.

**Tags:** Max

## Inlets

- **0**: Control Inlet, bang Reports Attribute Value
  Connect an `attrui` to the left inlet to view and edit attributes of the `target` object.

## Outlets

- **0**: Attribute Value
  When `thisobject` receives a `bang`, it outputs the current value of the selected attribute of the target object. Attribute values are also sent out the left outlet when `listen` is enabled and the selected attribute of the target object changes. If the target is a user interface object with a value, `thisobject` will send the value out the left outlet in response to a `targetvalue` message, or when the value changes and `listenvalue` is enabled.
- **1** (dictionary): Response to targetattrdict
  When `thisobject` receives the `targetattrdict` message, a dictionary will be sent out listing all the target object's attributes.

## Arguments

### target object `symbol` *(optional)*

Target Object

If present, the first argument names the target object for `thisobject` to monitor and control.

### selected attribute `symbol` *(optional)*

Selected Attribute

If present, the second argument names the selected attribute that `thisobject` whose value will reported when receiving a `bang`.

## Messages

### `bang`

Output Attribute Value

`bang` outputs the current value of the selected attribute of the target object.

### `int ARG_NAME_0`

Send Message to Target Object

An `int` is sent to the target object

### `float ARG_NAME_0`

Send Message to Target Object

An `float` is sent to the target object

### `list ARG_NAME_0`

Send Message to Target Object

An `list` is sent to the target object

### `anything ARG_NAME_0`

Send Message to Target Object

Any message is sent to the target object

### `targetattach`

Attach to Target Object

The `targetattach` message attempts to attach `thisobject` to a named target object. This can be useful if the named object didn't exist when the the `target` was initially set. `thisobject` will attach to the named target when its containing patcher file is loaded.

### `targetattrdict`

Output Target's Attribute Dictionary

The `targetattrdict` outputs a dictionary of the target object's attribute names, labels, and values out the right outlet.

### `targetbang`

Send bang to Target Object

The `targetbang` message sends a `bang` to the target object.

### `targetvalue`

Output target object value

If the target object is a user interface object with a value, the `targetvalue` message sends the current value of the target object out the left outlet.

## Attributes

### attr `(symbol, get/set)`

*Attribute*

Attribute

The `attr` attribute selects the attribute of the target object that `thisobject` whose value will be reported out the outlet when receiving a `bang` or when the value changes and `listen` is enabled.

### listen `(int, get/set)`

*Listen to Attribute Changes*

Listen to Attribute Changes

When `listen` is enabled, changes in the value of the selected attribute of the target object will cause the new value to be sent out the `thisobject` object's left outlet.

### listenvalue `(int, get/set)`

*Listen to Value Changes*

Listen to Value Changes

When `listenvalue` is enabled, changes in the value of the the target object will cause the new value to be sent out the `thisobject` object's left outlet.

### prefix `(int, get/set)`

*Prefix Output*

Prefix Output

WHen enabled, the attribute value output is preceded by the attribute's name.

### target `(symbol, get/set)`

*Target Object*

Target Object

The `target` attribute specifies the name of the object for `thisobject`. Object names can be global such as `max` and `dsp` or objects with scripting names. When changing the `target` attribute, the reserved names `patcher` and `patcherassoc` are checked first, followed by global names such as `max`, followed by scripting names.

## See Also

- [getattr](getattr.md)
- [thispatcher](thispatcher.md)
- [attrui](attrui.md)
