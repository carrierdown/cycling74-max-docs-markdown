# jit_kernel

**Module:** max · **Category:** Unlisted

> Jitter

This is where you send those messages.

**Tags:** TEXT_HERE

## Arguments

### OBJARG_NAME `OBJARG_TYPE`

TEXT_HERE

## Messages

### `cursor ARG_NAME`

(Macintosh only) Toggles cursor visibility on/off.

### `exportattrs ARG_NAME_0`

Export an object's current attribute state

Send the `exportattrs` message to any Jitter object to export an xml file containing that object's current attribute state.

### `glstatus ARG_NAME`

Opens the OpenGL Status window

Opens the OpenGL Status window.

### `html_ref ARG_NAME`

The word `html_ref`, followed by a URL as a symbol, Finds the html reference page for the object specified and launches it in a web browser. This message is obsolete in the object documentation system for versions 5.0 and beyond of Max, but remains for object developers who have older style html reference documentation.

### `importattrs ARG_NAME_0`

Import attribute states for an object

Send the `importattrs` message to any Jitter object to import attribute states from a previously exported xml file.

### `java ARG_NAME`

Toggles Jitter Java support on/off.

### `launch_browser ARG_NAME`

The word `launch_browser`, followed by a URL as a symbol, Launches the specified URL in the default system web browser.

### `menubar ARG_NAME`

(Macintosh only) The word `menubar`, followed by a zero or one, toggles menubar visibility on/off.

### `parallel ARG_NAME`

Toggles parallel processor support. The default is on if machine has multiple processors (or cores), and otherwise off

### `parallelthreads ARG_NAME`

Specifies the number of threads used for parallel processor support. The default is the number of processors (or cores).

### `parallelthreshold ARG_NAME`

Specifies the matrix cellcount above which parallel processors are used. Default is 10000 cells.

### `pollthrottle ARG_NAME`

Sets the number of scheduler events to process per scheduler tick. Equivalent to Max's `setpollthrottle` message.

### `queuethrottle ARG_NAME`

Sets the number of low priority queue events to process per low priority queue service. Equivalent to Max's `setqueuethrottle` message.
