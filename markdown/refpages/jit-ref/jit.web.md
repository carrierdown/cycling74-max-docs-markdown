# jit.web

**Module:** jit · **Category:** Jitter

> Render a web browser to a GL texture or matrix

Embeds a Chromium (CEF) browser engine for offscreen web rendering. Renders HTML/CSS/JavaScript content including WebGL and WebGPU to a `jit.matrix` or `jit.gl.texture` for use in the Jitter GL pipeline. Supports mouse and keyboard interaction, and transparent backgrounds.

**Tags:** Jitter Graphics Web

## Inlets

- **0**: Messages and attributes
  Messages to control the embedded browser, set attributes, and trigger output.

## Outlets

- **0**: texture or matrix output
- **1**: dumpout

## Messages

### `int`

Passed to the browser as a JavaScript message

TEXT_HERE

### `float`

Passed to the browser as a JavaScript message

TEXT_HERE

### `list`

Passed to the browser as a JavaScript message

TEXT_HERE

### `anything`

Passed to the browser as a JavaScript message

Any unrecognized message is forwarded to the browser's JavaScript context via the MaxAPI message handler, enabling communication between Max and web page scripts.

### `back`

Navigate back

Navigates the browser to the previous page in its history.

### `executejavascript script`

Execute JavaScript

Using `executejavascript` you can inject and run a JavaScript code snippet in the currently displayed web page. The code is executed in the page's main frame. Code containing spaces must be enclosed in quotes so that it is received as a single symbol.

### `forward`

Navigate forward

Navigates the browser to the next page in its history.

### `keydown key code or character platform key code? modifiers?`

Send a key press

Sends a key press to the hosted page. Takes a character (either a single-character symbol or a character code), plus an optional Max modifier bitfield and an optional platform-native key code. Keys that produce no character, such as arrows and function keys, only reach the page if the platform key code is supplied.

### `keyup key code or character platform key code? modifiers?`

Send a key release

Sends a key release to the hosted page. Arguments match `keydown`.

### `(mouse)`

Mouse events from the drawing context when `ui_listen` enabled.

TEXT_HERE

### `mousemove horizontal position vertical position modifiers?`

Send a mouse move

Sends a mouse move to the hosted page. Takes an x and a y coordinate in page pixels (i.e. within `dim`), plus an optional Max modifier bitfield. When the modifiers name no mouse button, the left button is assumed.

### `mousescroll delta X delta Y modifiers?`

Send a mouse wheel event

Sends a mouse wheel event to the hosted page, taking an x and a y delta plus an optional Max modifier bitfield. The event is delivered at the last position seen by any mouse message, so send `mousemove` first to aim it.

### `readfile`

Load a local HTML file

Opens a file dialog to select an HTML file for loading. If a symbol argument is provided, loads that file path directly. The file path is converted to a **file://** URL.

### `reload ignorecache?`

Reload the current page

Reloads the current page. An optional integer argument of 1 forces a reload that ignores the browser cache.

## Jitter Messages

### `bang`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `outputmatrix`

### `summary`

## Attributes

### automatic `(int, get/set)`

*Automatic*

Automatic rendering

When enabled, the object is automatically driven by the `jit.world` render loop via the animator interface (default = 1).

### consolelog `(int, get/set)`

*Forward Page Console To Max*

Forward Page Console To Max

TEXT_HERE

### dim `(int, size 2, get/set)`

*Dimensions*

Browser canvas dimensions

The pixel dimensions of the browser canvas (width and height) and the output texture or matrix (default = 640 480). Changes take effect immediately, resizing the browser's virtual viewport.

### drawto `(symbol, get/set)`

*Drawto*

Drawing context

The name of the GL rendering context (e.g. from `jit.world`) that this object draws to. Automatically detected when placed in a patcher with a `jit.world`.

### fixed_delta `(float, get/set)`

*Fixed Delta Time*

Fixed Delta Time

When set to a non-zero value, uses a fixed delta time for animation updates instead of the actual elapsed time.

### fps `(int, get/set)`

*Frame Rate*

Frame Rate

The target frame rate for CEF's offscreen rendering (default = 60). Range is 1 to 240. Changes take effect immediately on the live browser.

### name `(symbol, get/set)`

*Name*

Name

A unique name for this object instance.

### texture_name `(symbol, get/set)`

*Texture Name*

Texture Name

The name of the output `jit.gl.texture` (read-only). Only valid when operating in texture output mode.

### ui_listen `(int, get/set)`

*Listen To Context UI Events*

Listen To Context UI Events

Sets whether mouse and keyboard events from the attached GL context are forwarded to the hosted page (default = 1). When disabled, the page receives no input from the context, and the `mousemove`, `mousescroll`, `mousedown`, `mouseup`, `mousedrag`, `keydown` and `keyup` messages become the only way to drive it.

### ui_priority `(int, get/set)`

*UI Priority*

UI Priority

Sets the priority for receiving mouse and keyboard events from the GL context. Higher priority objects receive events first.

### url `(symbol, get/set)`

*URL*

URL

The URL to load in the browser. Supports **http://**, **https://**, and **file://** URLs. Setting this attribute loads the page immediately.

## See Also

- [jit.web~](jit.web~.md)
- [jweb](jweb.md)
- [jweb~](jweb~.md)
- [jit.world](jit.world.md)
- [jit.gl.texture](jit.gl.texture.md)
