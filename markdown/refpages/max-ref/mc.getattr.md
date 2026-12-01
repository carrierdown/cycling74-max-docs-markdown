# mc.getattr

**Module:** max · **Category:** Control, Multichannel

> Query object attributes (multichannel)

Provides a user interface to query attribute values from an object. You can also retrieve a list of all available attributes for the attached object.

**Tags:** TEXT_HERE

## Inlets

- **0**: Message in

## Outlets

- **0**: Attribute Value
- **1**: Connect to An Object
- **2**: dumpout

## Arguments

### attribute `symbol` *(optional)*

The attribute to access

## Messages

### `bang`

Retrieve the current value

Queries the connected object and outputs the current value for the selected attribute.

### `getattrlist`

Retrieve all available attributes

Dumps all of the available attributes out the rightmost outlet. The list of attributes is prefaced by the work "attrlist", and can be used to load a menu or verify input.

## MC Wrapper Messages

### `applymessages`

### `applynvalues`

### `applyvalues`

### `decide`

### `deviate`

### `ease.in_back`

### `ease.in_bounce`

### `ease.in_circular`

### `ease.in_cubic`

### `ease.in_elastic`

### `ease.in_exponential`

### `ease.in_out_back`

### `ease.in_out_bounce`

### `ease.in_out_circular`

### `ease.in_out_cubic`

### `ease.in_out_elastic`

### `ease.in_out_exponential`

### `ease.in_out_quadratic`

### `ease.in_out_quartic`

### `ease.in_out_quintic`

### `ease.in_out_sine`

### `ease.in_quadratic`

### `ease.in_quartic`

### `ease.in_quintic`

### `ease.in_sine`

### `ease.linear`

### `ease.out_back`

### `ease.out_bounce`

### `ease.out_circular`

### `ease.out_cubic`

### `ease.out_elastic`

### `ease.out_exponential`

### `ease.out_quadratic`

### `ease.out_quartic`

### `ease.out_quintic`

### `ease.out_sine`

### `exponential`

### `generate`

### `harmonic`

### `increment`

### `randomrange`

### `replicatenvalues`

### `replicatevalues`

### `scaledexponential`

### `setvalue`

### `setvaluerange`

### `smoothstep`

### `spread`

### `spreadexclusive`

### `spreadincludefirst`

### `spreadincludesecond`

### `spreadinclusive`

### `subharmonic`

## Attributes

### attr `(symbol, get/set)`

*Attribute*

Accessed attribute

The attribute to be accessed

### listen `(int, get/set)`

*Listen to Value Changes*

Active listening flag

When set to "1", outputs the current attribute value whenever it changes.

### prefix `(int, get/set)`

*Prefix Output*

Add a prefix to the output

Adds the attribute name as a prefix to all output values.

## See Also

- [attrui](attrui.md)
