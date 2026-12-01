# send

**Module:** max · **Category:** Messages

> Send messages without patch cords

`send` will transmit given messages to `receive` objects which are named by the same argument and will allow you to send any kind of message between Patcher windows or within a window without using patch cords. A `send` object can be instantiated simply by typing into an object box the short-form letter "s".

The order of reception by two or more `receive` objects is not deterministic. The `send` object's [object action menu](object_action_menu) has two special entries on the bottom of the menu: Show others and Create receive. Show others will bring up a contextual menu showing all instances of other same-named send and receive objects. This is the same as using the `(mouse)` method. Create receive allows you to quickly create a same-named `receive` object. **Note:** Communication between Max for Live devices using `send` and `receive` is supported, but there may be some latency involved when sending data between devices.

**Tags:** Max, Messages

## Inlets

- **0**: Message to Send to receive a

## Arguments

### name `symbol`

Name

Name the `send` object. All `send` objects that share the same name will send data to any `receive` objects that share their name. If you want a named `send`/ `receive` object in a Max for Live device to be unique to the device, use three dashes (**---**) to start the name of your `send`/ `receive` destination (e.g. `s ---filtercutoff`). When your patch is initialized, it will replace the three dashes with a unique-to-Live number (e.g. `s 024filtercutoff`);

## Messages

### `bang`

Performs the same function as `anything`.

TEXT_HERE

### `int input`

Performs the same function as `anything`.

TEXT_HERE

### `float input`

Performs the same function as `anything`.

TEXT_HERE

### `list input`

Performs the same function as `anything`.

TEXT_HERE

### `anything input`

Send message to receive objects

A message received in the inlet is sent out the outlet of any `receive` object that has the same name, even if the `receive` is in another loaded patch.

### `(mouse)`

Double-click to find matching `receive` objects

Double-clicking on a `send` object opens all windows containing `receive` objects with the same name, and also lists the instance numbers of patches hosted in a `poly~` object that share named `receive` objects.

## See Also

- [forward](forward.md)
- [message](message.md)
- [pattrforward](pattrforward.md)
- [pv](pv.md)
- [pvar](pvar.md)
- [receive](receive.md)
- [value](value.md)
