---
title: "MC Dynamic Routing"
description: "Using send and receive, or matrix controllers with multichannel signals"
---

# MC Dynamic Routing

There are two basic methods of dynamic routing for multi-channel signals:

- Use [mc.send~](/reference/mc.send~) and [mc.receive~](/reference/mc.receive~) to send multiple channels of audio between patchers
- Use [mc.matrix~](/reference/mc.matrix~), [mcs.matrix~](/reference/mcs.matrix~), [mc.selector~](/reference/mc.selector~), and [mc.gate~](/reference/mc.gate~) to control routing of multichannel signals using Max messages

## Sending Multi-Channel Audio Between Patchers

[mc.send~](/reference/mc.send~) and [mc.receive~](/reference/mc.receive~) are multi-channel versions of [send~](/reference/send~) and [receive~](/reference/receive~). An important limitation when using these multichannel versions is that you must expicitly define the number of channels you will be communicating between the objects via a typed-in argument that follows the receive name. The [mc.receive~](/reference/mc.receive~) cannot change its number of channels dynamically.

![](../../userguide/images/e7e6386073dd45ed4ffb4161fadea462_344.webp)

Any [mc.send~](/reference/mc.send~) objects with a matching name can send up to the defined number of channels in the [mc.receive~](/reference/mc.receive~). Extra channels in a multi-channel signal connected to [mc.send~](/reference/mc.send~) are ignored. If you supply too few channels to [mc.send~](/reference/mc.send~), [mc.receive~](/reference/mc.receive~) will output these channels as zero signals. In other words, [mc.receive~](/reference/mc.receive~)*always* produces a multi-channel signal with a set number of channels regardless of what you send it via [mc.send~](/reference/mc.send~).

## Dynamic Routing Using mc.send~ and mc.receive~

Like [send~](/reference/send~) and [receive~](/reference/receive~), the [mc.send~](/reference/mc.send~) and [mc.receive~](/reference/mc.receive~) objects accept the `set` message to change the source or destination name they use to communicate. However, the fixed channel limitation of [mc.receive~](/reference/mc.receive~) is tied to the object instance, not the symbol used for the destination name. Here is an example using the `set` message to [mc.receive~](/reference/mc.receive~). To start, the [mc.receive~](/reference/mc.receive~) uses the name `foo` and is communicating with the four-channel [mc.send~](/reference/mc.send~) with name `foo`.

![](../../userguide/images/a730aa23a0bd504c5d9bbc91f5a59379_494.webp)

If we send `set bar` to the [mc.receive~](/reference/mc.receive~), the output is still four channels despite the fact that [mc.send~](/reference/mc.send~) with name `bar` is only sending two channels.

![](../../userguide/images/10cccfb1551340879d6e7edb8694c805_826.webp)

## Dynamic Multi-Channel Routing Using Max Messages

The [mc.gate~](/reference/mc.gate~) and [mc.selector~](/reference/mc.selector~) use the [MC Wrapper](./mc_wrapper.md) and work similarly to their single-channel counterparts. The number or signal at the left inlet switches all channels of the multi-channel signal in the other inlets ([mc.selector~](/reference/mc.selector~)) or outlets ([mc.gate~](/reference/mc.gate~)).

![](../../userguide/images/3638e74483f956cf1805ffb7f3bf243f_932.webp)

The behavior of the two multichannel variants of the [matrix~](/reference/matrix~) warrants a more detailed explanation. The [mc.matrix~](/reference/mc.matrix~) consists of multiple [matrix~](/reference/matrix~) objects in the MC Wrapper. However, because each [matrix~](/reference/matrix~) can be individually targeted, channels within a multichannel input can be routed to different multichannel outputs. In this example, there is an [mc.matrix~](/reference/mc.matrix~) with one multichannel input and two multichannel outputs. By sending the message `0 0 1` (which goes to all [matrix~](/reference/matrix~) instances in the wrapper), we assign the inputs to the left outlet. The right outlet produces a multi-channel signal with zero in all channels.

![](../../userguide/images/fd41d255d55a02a6e195e046ae642087_862.webp)

Using the wrapper's `setvalue` message to [mc.matrix~](/reference/mc.matrix~), we can assign only the third channel of the input multi-channel signal to the right outlet using the message `setvalue 3 0 1 1`.

![](../../userguide/images/533781f8e593c85362452cfaa7cdd539_872.webp)

The [matrix~](/reference/matrix~) object numbers its channels starting at 0 whereas [mc.target](/reference/mc.target) and the MC Wrapper `setvalue` message start channel numbering at 1. The special wrapper `setvalue` target of 0 before a message will address *all* instances inside a wrapped object, which is the same thing as sending the message without using `setvalue`.

The [mcs.matrix~](/reference/mcs.matrix~) object is a single [matrix~](/reference/matrix~) object where all the signal inputs are combined into one multichannel input and all the signal outputs are combined into one multichannel output. To duplicate the above example with [mc.matrix~](/reference/mc.matrix~) in [mcs.matrix~](/reference/mcs.matrix~), first observe that there are *four* total inputs and *eight* total outputs, despite the arguments `1 2` to [mc.matrix~](/reference/mc.matrix~). To match this, we need an [mcs.matrix~](/reference/mcs.matrix~) with arguments `4 8`:

![](../../userguide/images/bf0340df0da85a12dae04e4c7184afe6_832.webp)

Since [mcs.matrix~](/reference/mcs.matrix~) provides only one multichannel output, we need to use an [mc.separate](/reference/mc.separate) to split its eight-channel multichannel signal into two four-channel multichannel signals.
To route the third channel of the input in the same way, we send the message `2 6 1` (remember [matrix~](/reference/matrix~) channels are zero-relative):

![](../../userguide/images/ea03c5f319fd3e0758095a2ca1a07e52_822.webp)

Generally, you'll prefer [mc.matrix](/reference/mc.matrix) when you want to route multichannel signals *as a whole* to different patch cords. This can be achived in one message with the [mc.matrix](/reference/mc.matrix) example:

![](../../userguide/images/55d4d3f4524e646079b95df852595554_834.webp)

By contrast, [mcs.matrix~](/reference/mcs.matrix~) is an effective way to manipulate channels *within* a multichannel signal. For example, sending the messages `0 7 1, 1 6 1, 2 5 1, 3 4 1, 4 3 1, 5 2 1, 6 1 1, 7 0 1` in this [mcs.matrix~](/reference/mcs.matrix~) reverses the order of the eight input channels.

![](../../userguide/images/ba8f67e44f25740b49db915404828b87_996.webp)
