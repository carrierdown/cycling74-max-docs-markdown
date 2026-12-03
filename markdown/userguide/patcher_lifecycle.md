---
title: "Patcher Lifecycle"
description: "What happens when you open and close a patch, and in what order"
---

# Patcher Lifecycle

## Opening a Patcher

In general, it's best practice not to make any assumptions about the order in which things will happen when Max opens up a saved patcher. If there's a way to use an object like [trigger](/reference/trigger) to make the order of messages explicit, it's usually a good idea to do so. However, when Max loads a new patcher it does initialize the patcher in specific phases.

![Max patcher stages of initialization](../../userguide/images/ba8238a30cbb95eae59be0dc43cdf80c_2022.webp)

*Max patcher stages of initialization*

1. [Object Initialization](#object-initialization)
2. [Patchcord Connection](#patchcord-connection)
3. [Parameter Initialization](#parameter-initialization)
4. [*pattr* Restoration](#pattr-restoration)
5. [*loadbang* and *loadmess*](#loadbang-and-loadmess)
6. [*live.thisdevice*](#live_thisdevice)
7. [Window Activity](#window-activity)
8. [Patcher Arguments](#patcher-arguments)
9. [*dspstate~* and Signal Processing](#dspstate-and-signal-processing)

### Subpatchers

Within a given phase, Max subpatchers are initialized before their parents. If a Max patcher contains a [loadbang](/reference/loadbang) object, and its subpatcher also contains a [loadbang](/reference/loadbang) object, the [loadbang](/reference/loadbang) in the subpatcher will always output a `bang` message before the parent. However, a [buffer~](/reference/buffer~) object in a parent patcher will initialize before any [loadbang](/reference/loadbang) objects output a `bang`, even if the [loadbang](/reference/loadbang) objects are in a child patcher, because *Object Initialization* comes before *loadbang and loadmess*.

### Object initialization

Max creates all objects in the current patcher. For some objects, this may have synchronous behavior, where the behavior might otherwise be asynchronous. For example, when a [buffer~](/reference/buffer~) object is initialized, if a *file* argument is provided, that file is loaded synchronously. After the patcher has loaded, sending a `replace` message to a [buffer~](/reference/buffer~) object triggers an asynchronous operation.

### Patchcord connection

After all of the objects in the patcher have been initialized, Max will rebuild all of the patchcord connections between objects. Importantly, since this happens after object initialization, Max messages sent between objects during the object initialization step might not be routed between objects as expected.

### Parameter initialization

Next, Max checks all objects for which [Parameter Mode](./parameter_mode.md) is enabled. For any such objects, if they have an initial value set, those objects will set their internal parameter value to that initial value, and then output their value.

Select *Reinitialize* from the *Edit* menu to set all parameters in the current patcher to their initial value.

### *pattr* Restoration

If there are any [pattr](/reference/pattr) objects with `@autorestore` enabled, Max will restore the last set value of each [pattr](/reference/pattr) object, and then each [pattr](/reference/pattr) object will output a value.

### *loadbang* and *loadmess*

Now that all objects have been initialized, [loadmess](/reference/loadmess) and [loadbang](/reference/loadbang) objects will generate their output.

### *live.thisdevice*

The [live.thisdevice](/reference/live.thisdevice) object functions similarly to [loadbang](/reference/loadbang) in the context of a Max for Live device. In a regular Max patcher, [live.thisdevice](/reference/live.thisdevice) is functionally the same as a [loadbang](/reference/loadbang) except [live.thisdevice](/reference/live.thisdevice) objects will trigger after [loadbang](/reference/loadbang) objects.

### Window activity

After all objects have been initialized, and any [loadbang](/reference/loadbang) or [loadmess](/reference/loadmess) objects have sent their output, Max will create the window and bring it into focus. Any [active](/reference/active) objects will now send an output.

### Patcher Arguments

Patcher arguments (arguments and attributes on a [patcher](/reference/patcher) object) are parsed by [patcherargs](/reference/patcherargs) objects at the same time as [loadbang](/reference/loadbang) and [loadmess](/reference/loadmess) objects send their respective messages. However, the initial output of a [patcherargs](/reference/patcherargs) object is deferred, and will be sent after the window is ready.

### *dspstate~* and signal processing

Finally, Max is ready to construct the signal processing graph and start audio processing for the patcher. This is the stage when all [dspstate~](/reference/dspstate~) objects will send their outputs, reporting the current sample rate, DSP on/off status, etc.

## Closing a Patcher

Similar to the way Max builds up a patcher in stages when opening a new patcher, closing a patcher also breaks the patcher down in a standard order. Similar to opening a patcher, subpatches close before parent patches So, a [freebang](/reference/freebang) in a subpatcher will send its bang before a [freebang](/reference/freebang) in a parent patcher.

1. [*closebang*](#closebang)
2. [Freeing Objects](#freeing-objects)

### *closebang*

First, the closing the Max patcher window causes any [closebang](/reference/closebang) objects to send a `bang` message. One interesting thing is that if you close a parent patcher window, with an open subpatcher containing a [closebang](/reference/closebang) object, that object will *not* send a `bang` message at this time. However, if you close the subpatcher window manually first, [closebang](/reference/closebang) will send a `bang`.

### Freeing objects

Max goes through all of the objects in the patcher and frees them. This frees any memory or other resources that each object might have been holding on to. It also causes any [freebang](/reference/freebang) objects to send a `bang` message.
