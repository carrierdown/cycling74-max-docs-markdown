# receive

**Module:** max · **Category:** Messages

> Receive messages without patch cords

Receives and outputs messages from `send` objects sharing the same name. This allows you to send any kind of message between Patcher windows or within a window without using patch cords. A `receive` object can be instantiated with its short-form: the letter "r".

The order of reception by two or more `receive` objects is not deterministic. The `receive` object's [object action menu](object_action_menu) has two special entries on the bottom of the menu: Show others and Create send. Show others will bring up a contextual menu showing all instances of other same-named send and receive objects. This is the same as using the `(mouse)` method. Create receive allows you to quickly create a same-named `send` object. **Note:** Communication between Max for Live devices using `send` and `receive` is supported, but there may be some latency involved when sending data between devices.

**Tags:** Max, Messages

## Inlets

- **0**: set Changes Receive Source (currently not assigned)

## Outlets

- **0**: Message Received from send

## Arguments

### name `symbol` *(optional)*

Receive name

Name the `receive` object. If there is no argument, `receive` has one inlet, and a name must be provided by a `set` message before anything can be received. All `receive` objects that share the same name will receive data from any `send` objects that share their name. If you want a named `send`/ `receive` object in a Max for Live device to be unique to the device, use three dashes (**---**) to start the name of your `send`/ `receive` destination (e.g. `s ---filtercutoff`). When your patch is initialized, it will replace the three dashes with a unique-to-Live number (e.g. `s 024filtercutoff`);

## Messages

### `(mouse)`

Find matching `send` objects

Double-clicking on a `receive` object looks for and opens a loaded patcher window containing a `send` object with the same name. Repeatedly double-clicking on the `receive` object looks for and opens more such windows.

### `set name`

Set the `receive` name

The word `set`, followed by a symbol, provides a name for `receive`, as if that name had been typed in as an argument.

## See Also

- [float](float.md)
- [forward](forward.md)
- [int](int.md)
- [message](message.md)
- [pattrforward](pattrforward.md)
- [pvar](pvar.md)
- [route](route.md)
- [send](send.md)
- [value](value.md)
