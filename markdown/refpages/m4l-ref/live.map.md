# live.map

**Module:** m4l · **Category:** Live API Objects

> Simplify the process of selecting Live interface elements for use with the Live API.

The `live.map` object encapsulates the process of using the mouse to select Live user interface elements to determine their LOM paths and IDs.

**Tags:** Live, Live API Objects

## Inlets

- **0**: bang, int, messages in

## Outlets

- **0**: path
- **1**: id
- **2**: name
- **3**: mapping 1/0
- **4**: dumpout

## Messages

### `bang`

Start mapping

Begin the process of listening for mouse clicks for Live user interface element selection. Selecting a Live user interface element will automatically stop mapping after outputting the path and ID of the selected element.

### `int enable`

Start or stop mapping

`1` in the left inlet of the object will begin the process of listening for mouse clicks for Live user interface element selection. Selecting a Live user interface element will automatically stop mapping after outputting the path and ID of the selected element. A `0` will manually stop mapping, whether or not a Live user interface element was selected.

### `cancel`

Cancel mapping

Stop mapping if it was started.

### `getdefault`

Retrieve the default value of the mapped element.

Output the default value of the mapped Live user interface element, preceded by the word `default`, from the rightmost outlet of the object.

### `getrange`

Retrieve the range of the mapped element.

Output the range of the mapped Live user interface element, preceded by the word `range`, from the rightmost outlet of the object.

### `unmap`

Clear the mapped element.

If an element was previously mapped, clear the internal state of the `live.map` object, as well as any information about default value, range, etc.

## Attributes

### mapping `(int, get/set)`

*Mapping Mode Enabled (listening)*

Mapping Mode Enabled (listening)

When enabled (`1`), the `live.map` object is listening for mouse selection of Live user interface elements. When disabled (`0`), the object is not listening.

### strict `(int, get/set)`

*Disallow Mapping to This Device*

Disallow Mapping to This Device

When enabled (`1`), the `live.map` object will ignore mouse clicks on Live user interface elements inside the same device as the `live.map` object.

## See Also

- [bogus](bogus.md)
