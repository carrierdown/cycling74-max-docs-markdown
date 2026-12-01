# bpatcher

**Module:** max · **Category:** U/I

> Embed a subpatch with a visible UI

The `bpatcher` object holds the contents of a patcher or subpatcher, displaying only those visual elements that fall within its box rectangle. The number of inlets and outlets in a `bpatcher` object is determined by the number of `inlet` and `outlet` objects contained in its contained subpatcher.

The inlet to the `bpatcher` object is used for sending messages to its contained patcher, not for sending messages to or setting attributes on the `bpatcher` object itself. Setting an attribute or sending a message to the `bpatcher` object must be done via scripting messages to the `thispatcher` object. See the `replace` message for an example.

**Tags:** Max

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `(drag)`

Load a patcher

When a patcher file is dragged from the Max File Browser to a `bpatcher` object, the file will be loaded.

### `(mouse)`

Route gesture to contained patcher

When the window containing the `bpatcher` object is locked (or the Command key on Macintosh or Control key on Windows is held down) and the mouse is clicked inside the `bpatcher` object’s box, the gesture is handled by the patch inside the box. If the Shift and Command keys on Macintosh or Shift and Control keys on Windows are held down while clicking on a `bpatcher` object, dragging the mouse moves the upper-left corner of the visible part of the patch inside the box. The Assistance area of the patcher window shows the pixel values of the offset. If Enable Drag-Scrolling is unchecked in the bpatcher Inspector window, this feature is disabled. If the Command and Option keys on Macintosh or Control and Alt keys on Windows are held down while clicking in a `bpatcher` object, a pop-up menu allows you to open the original file of the patch contained inside the box in its own window, or change the patch currently contained inside the box in its own window.

### `replace filename`

Replace a contained patcher

The `replace` message is intended for use in conjunction with scripting messages to the `thispatcher` object. If you send a `replace` message via an inlet to the `bpatcher` object, it will only work if there is no patcher inside the `bpatcher`; the inlet to the `bpatcher` object is used for sending messages into its subpatcher, not for sending messages to the `bpatcher` object itself. To use the `replace` message feature via scripting messages, give your `bpatcher` object a Scripting Name using the Inspector, then use the message `script sendbox *<bpatcher-name>* replace *<patcher-name>*` to send the message to the named `bpatcher` object.

## Attributes

### args `(atom, size 256, get/set)`

*Arguments*

Arguments

The `args` attribute lets you set arguments passed to your patcher that will be saved with the `bpatcher` in its parent patcher. Arguments can replace `#1 - #9` in the contained patcher and/or parsed by the `patcherargs` object.

### bgcolor `(float, size 4, get/set)`

*Background Color*

Background Color

Sets the background color of the patcher visible in the `bpatcher` window.

Default: `1. 1. 1. 1.`

### bgmode `(int, get/set)`

*Background Mode*

Background Mode

Determines how the `bpatcher` draws its background

Default: `0`

Values:
- `Transparent` — Don't draw the background
- `Patcher Background Color` — Draw background using the contained patcher's `bgcolor`
- `Override Background Color` — Use the `bpatcher` object's `bgcolor` to draw the background

### border `(int, get/set)`

*Border*

Border

When enabled, the `border` attribute draws a one pixel black border around the object's box

Default: `0`

### clickthrough `(int, get/set)`

*Click Through*

Click Through

When enabled, clicks on empty space in a `bpatcher` are sent to any objects underneath the `bpatcher` in the parent patcher. Turning on `clickthrough` only makes sense if the `bpatcher` object's background is transparent.

Default: `0`

### embed `(int, get/set)`

*Embed Patcher in Parent*

Embed Patcher in Parent

When enabled, `embed` will save the contained patcher in its parent patcher. When disabled (the default), the contained patcher is loaded from a file specified by the `name` attribute.

Default: `0`

### enablehscroll `(int, get/set)`

*Enable Horizontal Scrollbar*

Enable Horizontal Scrollbar

Enables a horizontal scrollbar for scrolling the contents of the contained patcher

Default: `0`

### enablevscroll `(int, get/set)`

*Enable Vertical Scrollbar*

Enable Vertical Scrollbar

Enables a vertical scrollbar for scrolling the contents of the contained patcher

Default: `0`

### lockeddragscroll `(int, get/set)`

*Drag Scrolling*

Drag Scrolling

Determines whether you can scroll the contents of the bpatcher by holding down the shift and command (control on Windows) keys and dragging

Default: `0`

Values:
- `Unlocked Only` — Drag scrolling only works when the parent patcher is unlocked
- `Locked and Unlocked` — Drag scrolling is always enabled
- `Never` — Drag scrolling is never enabled

### lockedsize `(int, get/set)`

*Disable Drag Resizing*

Disable Drag Resizing

When `lockedsize` is enabled, you cannot resize the `bpatcher` object's rectangle by dragging its selection rectangle. You can change the size using the inspector however.

Default: `0`

### name `(symbol, get/set)`

*Patcher File*

Embedded patcher filename

Designates the pathname of the patcher file for the `bpatcher` to use. The `name` attribute can only be set using the inspector.

Default: `<none>`

### offset `(float, size 2, get/set)`

*Offset*

Offset

TEXT_HERE

Default: `0. 0.`

## See Also

- [search_path](search_path.md)
- [patcher](patcher.md)
- [patcherargs](patcherargs.md)
- [pcontrol](pcontrol.md)
- [thispatcher](thispatcher.md)
