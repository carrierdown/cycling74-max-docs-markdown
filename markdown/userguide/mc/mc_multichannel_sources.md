---
title: "MC Recording and Playback"
description: "Techniques for using MC objects to record and play from buffers"
---

# MC Recording and Playback

## Buffer Playback with mc.* Objects

The **mc.*** versions of the objects create multiple parallel versions of the audio playback objects. By changing parameters to each of the devices, you can create complex results with relatively little patching. For example, you can use [mc.groove~](/reference/mc.groove~) modified by the `deviate` wrapper message to create a swarming effect.

![](../../userguide/images/85a71d4d223170a36f335188a197a736_800.webp)

## Buffer Playback with mcs.* Objects

Using the **mcs.*** objects for buffer playback makes it easier to integrate audio streams with other MC objects. The mcs.* objects implement multichannel inlets and outlets that can be further manipulated with MC objects or routed to multi-speaker audio systems.

For example, we can use the multichannel output of the [mcs.groove~](/reference/mcs.groove~) object as source material for a dual-channel fade-in patch. Since the multichannel audio is directly manipulated by the *mc.*~* object, a multichannel signal will control the output levels of our file player.

![](../../userguide/images/ab0eaf76e08cbaf3c8d86de803513d47_616.webp)

## Recording

Use the [mc.sfrecord~](/reference/mc.sfrecord~) object to record a multi-channel signal directly to disk.

![](../../userguide/images/91089a16b6035a4a5bb4afa6b7279122_950.webp)

You can also record into a multichannel [buffer~](/reference/buffer~) object using the [mc.record~](/reference/mc.record~) object.
