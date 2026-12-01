# jit.displays

**Module:** jit · **Category:** Jitter Devices

> Set and query monitor attributes

Senses additional display hardware attached to your computer and allows you to use standard Jitter `get*` and `set*` messages to enumerate the number and coordinates of any and all monitors. The object remembers the original state of your system's display settings when the object is instantiated, which can be easily recalled, and you can also use the object to enable display mirroring. Typically, the `jit.displays` object is saved as a portion of a performance patch setup to automatically determine the exact position of your attached hardware and move your output window as needed.

**Tags:** Jitter, Jitter Devices

## Inlets

- **0**: messages in

## Outlets

- **0**: dumpout

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `bang`

Output a display count

Equivalent to the `count` message. Sends a count of the attached displays out the object's outlet in the form `count` *number-of-displays*.

### `coords display-index`

Output selected display coordinates

Sends the display screen coordinates for the display whose index is specified out the object's right outlet as a list in the form `coords` *display-index* *left* *top* *bottom* *right*. Displays are counted from 0 (0 is the primary display).

### `count`

Output a display count

Sends a count of the attached displays out the object's outlet in the form `count` *number-of-displays*.

### `currentstate display-index`

Output selected display state

Sends the current state of the display out the object's outlet as a list in the form `currentstate` *display-index* *width* *height* *color-bit-depth* *refresh-rate*. Note that LCD displays report a refresh rate of 0.

### `getmode display-index`

Output display modes

Sends available display modes for display specified by `display-index` out the right outlet as a sequence of lists, one display per line. Each display is described by a list in the form `mode` *display-index* *mode-index* *width* *height* *color-bit-depth* *refresh-rate*. Note: LCD displays have a refresh rate of 0.

### `manual display-index width height bit-depth`

Set display configuration

**Macintosh only** Sets the display to a configuration which provides the closest match for the ideal configuration specified by the arguments.

### `mirror src-display-index dst-display-index`

Enable video mirroring

**Macintosh only** Enables video mirroring of the display whose number is specified by `src-display-index` to the display whose number is specified by `dst-display-index`.

### `move display-index newxtop newytop`

Set logical screen location

Changes the logical screen location of the display whose number is specified by `src-display-index`. Two additional arguments specify the new screen location. If a location is chosen which overlaps with the location of another display, a new non-overlapping location will be automatically assigned. The final position of the display after a `move` can be verified using the `coords` message.

### `reset`

Return displays to their snapshot state

Return displays to their snapshot state (see the `snapshot` method). Note that reset does not have any affect on video mirroring settings, which must be maintained manually.

### `setmode display-index mode-index`

Set the display mode

Change the display mode. The two arguments specify the display index, and the mode index (derived from the `getmode` message).

### `snapshot`

Saves all display mode

Saves the current display mode (on all active displays) for use with the `reset` and `resetmode` messages. A snapshot is automatically taken when the object is instantiated.

### `unmirror display-index`

Disable video mirroring

**Macintosh only** Disables video mirroring on the specified display.

## Jitter Messages

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `summary`

## Attributes

### resetmode `(int, get/set)`

Display mode flag

**Macintosh only** Display mode flag (default = 1) Enables or disables reset when the object is freed The `jit.displays` object remembers the original state of your system's display settings when the object is instantiated (display settings can also be saved using the `snapshot` message. A `resetmode 1` will cause the original display settings to be restored when the patch is closed or the object is otherwise freed.

## See Also

- [jit.desktop](jit.desktop.md)
- [screensize](screensize.md)
