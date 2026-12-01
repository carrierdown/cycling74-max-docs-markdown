---
title: "Connecting Parameters"
description: "Automatically bind parameters to UI objects"
---

# Connecting Parameters

You can include an object called *param* in [Gen](/reference/gen_param) and [RNBO](/reference/rnbo_param) that declares a **parameter**. Gen and [rnbo~](/reference/rnbo~) parameters can be changed as **attributes** of the object. If you wanted to link a [live.dial](/reference/live.dial) to control a [gen~ parameter](/reference/gen_param) you would have to do the following:

- copy the Gen parameter's min, max and default to the [live.dial](/reference/live.dial)'s `parameter_range`, `parameter_inital`, and `parameter_initial_enable`.
- use [getattr](/reference/getattr) to listen to the value of the Gen parameter, then patch the [live.dial](/reference/live.dial) to [gen~](/reference/gen~) and [getattr](/reference/getattr) using a `set` message to avoid creating a feedback loop and another message box to prepend the attribute name to the value of the dial

![](../../userguide/images/203fb913dd154ca6a5c2b44f374bf9d1_710.webp)

Note that you have to copy this patching for *every* parameter you want to control.

The `param_connect` attribute of many Max UI objects (including [live.dial](/reference/live.dial)) provides a way to handle all of this with one step, as demonstrated below. In this example, we will connect a [live.dial](/reference/live.dial) to a parameter inside [gen~](/reference/gen~) called `xyz`.

![](../../userguide/images/d9a82dd6a8389642a754eb9d6591afc2_988.webp)

Once this connection is established, the [live.dial](/reference/live.dial) will control the `xyz` parameter inside [gen~](/reference/gen~) and if the `xyz` parameter's value changes in Gen, the [live.dial](/reference/live.dial) will update to reflect the new value. Furthermore, because the Gen parameter is linked to a [live.dial](/reference/live.dial), it can be automated in a Max for Live device or used to for state management in [pattrstorage](/reference/pattrstorage) or [preset](/reference/preset).

## Supplier Objects

The list of **suppliers**—objects that define parameters connectable to UI objects via `param_connect` will continue to expand over time. It currently includes:

- Gen ([gen~](/reference/gen~), [gen](/reference/gen), [jit.gen](/reference/jit.gen), [jit.gl.pix](/reference/jit.gl.pix), and [jit.pix](/reference/jit.pix) as well as all the Gen codebox variants such as [gen.codebox~](/reference/gen.codebox~)).
- RNBO ([rnbo~](/reference/rnbo~))
- The ABL objects
- [v8](/reference/v8) with attributes defined via scripts that call `declareattribute`
- [poly~](/reference/poly~) objects that contain subpatchers with [param](/reference/param) objects. For more information, refer to [Polyphony](./polyphony.md).
- [jit.gl.slab](/reference/jit.gl.slab) (shader parameters)

Not all supplier objects will support every `param_connect` feature but all provide for bidirectional control.

## UI Objects

To verify if a UI object can be connected to a parameter, look in the *Behavior* category in the [Inspector](./inspector.md). If the object is compatible, you'll see a *Connect to Parameter* attribute:

![](../../userguide/images/05c66282b0823f99512138948a07b1ef_880.webp)

Generally, any UI object that is [*parameter-aware*](./parameter_mode.md#)—in other words, an object with `parameter_enable` attribute—will be able to connect to a supplier object. While some UI objects such as [multislider](/reference/multislider) handle multiple values, only the first value will interact with a parameter of a supplier.

Some non-UI objects—[pattr](/reference/pattr) for example—are also parameter-aware but they cannot connect to parameters of supplier objects.

## Establishing Connections

Connections to parameters are always established with the UI object you want to use for control and display. There are three ways to establish a connection:

- Use the *Connect* submenu of the [Object Action Menu](./action_menu.md)
- Using the [Inspector](./inspector.md) on the selected UI Object, choose the desired parameter from menu for the *Connect to Parameter* attribute
- Send the message `param_connect <path ID>` to the UI object. To determine the path ID, combine the scripting name of the supplier object with the parameter name separated by double colons as follows: `gen~_AB::xyz`

![](../../userguide/images/0541e3e0c6afd942b2609ddd58c88334_620.webp)

To view the scripting name of an object, select the object and open the Inspector or choose *Name...* from the Object menu.

Note that while multiple UI objects can be connected to the same parameter, a UI object can only control a single parameter.

To disconnect a UI object from its parameter, choose *None* from the *Connect* submenu of the [Object Action Menu](./action_menu.md).

## Visualizing Connections

To see the connected parameter for a UI object, hold down the Option / Alt key while the cursor is over the object. A line will connect the UI object and supplier as shown below:

![](../../userguide/images/7a11f97211e72dbe777b495b7adf7acd_950.webp)

You can also check the connection via the menu in [Object Action Menu](./action_menu.md) or [Inspector](./inspector.md). The menu shows a check mark next to the connected parameter name.

## Limitations

Connections between UI objects and supplier objects can only occur in the same patcher. If you put the supplier object in a subpatcher (for example, via [encapsulation](./subpatchers.md#encapsulating-and-de-encapsulating)), the connection will disappear.

Parameter connections are generally single-valued. Multi-valued parameter data and user interface objects are not yet fully supported.
