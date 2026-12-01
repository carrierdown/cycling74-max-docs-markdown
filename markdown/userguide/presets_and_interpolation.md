---
title: "Presets and Interpolation"
description: "Creating presets in Max, and preset interpolation"
---

# Presets and Interpolation

A **preset** is a set of values of one or more objects in your patcher you have stored for later recall. Max has two objects, [preset](/reference/preset) and [pattrstorage](/reference/pattrstorage), whose primary purpose is storing and recalling these sets of values. You can use other objects for this purpose, including [table](/reference/table), [coll](/reference/coll), and [dict](/reference/dict), but [preset](/reference/preset) and [pattrstorage](/reference/pattrstorage) have two principal advantages:

- they can store and recall the state of objects without patch cord connections
- they offer the ability to **interpolate** between two or more preset states

## Storing and Recalling Values

### The [preset](/reference/preset) Object

The [preset](/reference/preset) object is an easy-to-use way to capture the state of user interface objects. The [preset](/reference/preset) object is itself a user interface object. Each square in its grid represents a different preset.

![](../../userguide/images/e77d2aacac63e0a10e8cab9614926e4a_210.webp)

In the example below, shift-clicking on any square in the [preset](/reference/preset) will capture the current state of all the user interface objects in the patcher -- the dial, slider, and number box. Clicking on the square (without holding down the shift key) will recall the stored state asociated with the sequare (and draw that square to indicate it's current).

![](../../userguide/images/02748412a44e99ebc4a05b4bcf2a5393_548.webp)

Any preset data you store will be saved in the patcher file containing the [preset](/reference/preset) object.

### The [pattrstorage](/reference/pattrstorage) Object

The [pattrstorage](/reference/pattrstorage) object has many features and operating modes that go far beyond what [preset](/reference/preset) is capable of doing. In this brief introduction, we'll discuss how to use [pattrstorage](/reference/pattrstorage) in a manner roughly similar to [preset](/reference/preset).

The name [pattrstorage](/reference/pattrstorage) comes from its role in storing the values of [pattr](/reference/pattr) objects. "Pattr" is short for *patcher attributes* and is an object that creates a single named storage location. While [preset](/reference/preset) stores the values of user interface objects directly, [pattrstorage](/reference/pattrstorage) needs a [pattr](/reference/pattr) object before it will store anything. Conveniently, it's not necessary to make [pattr](/reference/pattr) objects explicitly to store the values of user interface objects. Instead, two things are required:

- ensure each object whose value you want to store has a scripting name -- this will be true for objects such as [live.dial](/reference/live.dial) that default to [parameter mode](./parameter_mode.md) on but not for [toggle](/reference/toggle), [dial](/reference/dial) or other UI objects that do not enable parameter mode by default. (Parameter mode itself is not required to use [pattrstorage](/reference/pattrstorage), just the scripting name.)
- add an [autopattr](/reference/autopattr) object to your patcher.

The [autopattr](/reference/autopattr) will ensure every user interface object with a scripting name has a hidden [pattr](/reference/pattr) to go with it.

![](../../userguide/images/419117a2608695cf5ec6e286f66f92da_714.webp)

If you double-click on the [pattrstorage](/reference/pattrstorage) object, you'll see all of the [pattr](/reference/pattr) slots and their current values.

![](../../userguide/images/eb52bc70cfae2450674e48babc44e463_770.webp)

To store a preset with the current values managed by [pattrstorage](/reference/pattrstorage), send the message store followed by a slot number starting at 1.

Send that same number back to recall to [pattrstorage](/reference/pattrstorage) to recall the preset. (The [preset](/reference/preset) object accepts the same messages.)

To see the contents of all your presets, you can open the **storage window** by sending the message `storagewindow` to [pattrstorage](/reference/pattrstorage).

![](../../userguide/images/eaa25e1b907495bc4d1f7e60a05ba1ef_914.webp)

Saving [pattrstorage](/reference/pattrstorage) data in a file offers more options than [preset](/reference/preset). The default option is to prompt you to save any newly stored data in a separate file when you close the parent patcher. You can read this data file back into [pattrstorage](/reference/pattrstorage) using the `read` message.

## Interpolating Between Two Presets

Both [preset](/reference/preset) and [pattrstorage](/reference/pattrstorage) offer the ability to *interpolate* between two adjacent presets. Interpolation is an operation that produces a value in between two values. In both objects, you use a float value between two storage slots to specify where in the distance between the slots you want the resulting values.

Here's a simple example with a single object. Suppose the value of a [slider](/reference/slider) for preset 1 is 0 and 1 for preset 2. An float value 1.5 sent to [preset](/reference/preset) or [pattrstorage](/reference/pattrstorage) will produce an output value halfway between the two presets, resulting in a value of 0.5 (which is half way between 0 and 1). A float value of 1.9 will produce a value closer to preset 2 than preset 1 -- in this case the [slider](/reference/slider) will be set to 0.9.

When you interpolate between two presets with the [preset object](/reference/preset%20object), the display of the active slot will show the relative contribution of each of the two slots. The display can help you keep in mind that a value of 1.7 does not mean preset 1 contributes 70% to the value; in fact, just the opposite. The interpolation calculation is based on the *distance* between the value and the whole number. The farther away the float value is from the whole number, the less that preset slot will contribute to the final interpolated outcome. And the closer the float value is to a whole number, the more that preset slot will contribute. Thus 1.99 will be 99% preset 2 and 1% preset 1.

![](../../userguide/images/50f5bf765b6a7544575cc8897f87a14a_228.webp)

While [preset](/reference/preset) is limited to linear interpolation, [pattrstorage](/reference/pattrstorage) offers several other interpolation curves and behaviors via its `interp` message.

## Multi-Preset Interpolation

Both [preset](/reference/preset) and [pattstorage](/reference/pattstorage) offer the ability to interpolate using the data in several preset slots with the `recallmulti` message. Multi-preset interpolation is based on a list of weights, where the integer part of the value is the preset slot number and the decimal part is the relative weight of the preset contributing to the outcome. Weights are normalized so they don't have to add up to 1. Here's an example using the [preset](/reference/preset) object below where we want to use preset slots 1, 4, and 7.

![](../../userguide/images/4804d3430032197f9e6b0a1c7c88dc60_214.webp)

`recallmulti 1.5 4.5 7.5` will weigh each preset slot equally. So will `recallmulti 1.2 4.2 7.2`. `recallmulti 1.8 4.0 7.2` will be 80% preset 1 and 20% 7, with nothiing from preset 4.

As with two-preset interpolation, the [preset](/reference/preset) object will display the weights for the most recent `recallmulti` message.

![](../../userguide/images/191d5c109ce68c47dc139abcb802662a_290.webp)

## Non-Interpolating User Interfaces

### [preset](/reference/preset) As a Front End for [pattrstorage](/reference/pattrstorage)

You can use a [preset](/reference/preset) as a front-end for storage and recall of presets in [pattrstorage](/reference/pattrstorage). Give [pattrstorage](/reference/pattrstorage) a name with its first argument, then set the `pattrstorage` attribute of [preset](/reference/preset) to this name. After doing this, shift-clicking on a slot in [preset](/reference/preset) actually stores a preset at the same slot in [pattstorage](/reference/pattstorage), and clicking on a slot in [preset](/reference/preset) recalls the corresponding slot in [pattrstorage](/reference/pattrstorage).

### [umenu](/reference/umenu) and [chooser](/reference/chooser) As a Front End for [preset](/reference/preset)

To display presets in a list format rather than the grid of the [preset](/reference/preset) object, connect a [umenu](/reference/umenu) or [chooser](/reference/chooser) to the left inlet of [preset](/reference/preset). The contents of the [umenu](/reference/umenu) and [chooser](/reference/chooser) will be kept in sync with the storage state and most-recently recalled slot of [preset](/reference/preset). You can also display names for each preset slot by appending an optional name to the `store` message. `store 2 Cyclical` will name the new preset `Cyclical`. You can see the name when moving the cursor over the stored slot in [preset](/reference/preset) or, if you have a connected [umenu](/reference/umenu) or [chooser](/reference/chooser) it will show up in the item text.

![](../../userguide/images/b79655d770f1a30ff9e98943978f4c77_806.webp)

## Interpolation User Interfaces

The [nodes](/reference/nodes) object is ideal for multi-preset interpolation with either [preset](/reference/preset) or [pattrstorage](/reference/pattrstorage). Connecting [nodes](/reference/nodes) to the inlet of [preset](/reference/preset) creates a visual "node" for each stored preset up to a maximum set by the Max Dynamic Nodes (`maxdynamicnodes`) attribute, which defaults to 8. Dragging the mouse over [nodes](/reference/nodes) performs multi-preset interpolation.

![](../../userguide/images/b44d1d8573a5d7b1d1bcf3d9b9cd049d_264.webp)

Using [nodes](/reference/nodes) with [pattrstorage](/reference/pattrstorage) requires more work including manually creating the set of nodes that will correspond to the preset slots you want to interpolate and some patching logic to translate the values coming out of [nodes](/reference/nodes) to the correct values for the `recallmulti` message. An example is found in the *pattrstorage* tab of the [nodes object help file](openfilelink).

## See Also

- [Snapshots](./snapshots.md)
