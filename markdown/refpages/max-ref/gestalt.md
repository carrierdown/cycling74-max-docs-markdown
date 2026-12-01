# gestalt

**Module:** max · **Category:** System

> Retrieve system information

`gestalt` returns information about the current hardware and software. There may be differences in the nature of the information returned on Mac and Windows.

**Tags:** Max, System

## Inlets

- **0**: symbol Reports System Information

## Outlets

- **0**: Response to System Information Query
- **1**: Error Code Returned by Query

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output previous data

`bang` message causes `gestalt` to repeat its previous output.

### `anything selector`

Return selected system data

Performs the same function as `symbol`.

### `keys`

List key names

Returns a dictionary containing short key and long-form descriptive names (also functional) for available info.

### `symbol selector`

Return selected system data

The `symbol` message containing a Gestalt selector will return the appropriate system specific information. Some sample selectors are "sysv" to return the system version and "qtim" to return the quicktime version.

## Attributes

### outputmode `(int, get/set)`

*Prepend Output with Selector*

Prepend Output with Selector

When set to 1, output from the left output is prepended with the chosen `selector`.

Default: `0`

### selector `(symbol, get/set)`

*Default Info Selector*

Default Info Selector

TEXT_HERE

## See Also

- [screensize](screensize.md)
