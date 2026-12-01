---
title: "MC vs MCS Objects"
description: "Differences between mc and mcs family of objects"
---

# MC vs MCS Objects

As you work with MC you'll encounter a few objects beginning with **mcs**.

The "s" stands for **single**, meaning that an MCS object is a single instance with a single multi-channel input and a single multi-channel output. An example is [mcs.gen~](/reference/mcs.gen~) : If you make a Gen patcher containing **in 1**, **in 2**, and **in 3** operators, a normal [gen~](/reference/gen~) object would show three inlets:

![](../../userguide/images/c0e84305fbbdebf65f90855242a4d4bf_1154.webp)

The [mcs.gen~](/reference/mcs.gen~) version of this patch would have only one multi-channel inlet. You can connect a multi-channel patch cord to this inlet and it will distribute the first three channels to the corresponding [in](/reference/in) operators. Likewise, multiple outlets are provided as a single multi-channel outlet.

![](../../userguide/images/27d71bf658dc729d7051c05f417261c4_1638.webp)

By contrast, if you made an [mc.gen~](/reference/mc.gen~) with this same Gen patcher, you would see an object with three inlets and two outlets. Each of these inlets corresponds to the [in](/reference/in) operator within the Gen patcher, but with [mc.gen~](/reference/mc.gen~) there are multiple instances of the Gen patcher running inside the MC wrapper, so multichannel signals connected to these inlets are distributed to each Gen instance.

![](../../userguide/images/5ffad367ef7d23f3c402e9e42d48b269_770.webp)

Another group of MCS objects deal with multichannel [buffer~](/reference/buffer~) data. If you create a [buffer~](/reference/buffer~) object with four channels of audio data, the [mcs.play~](/reference/mcs.play~) object will combine all four output channels of this audio data into one multichannel output. By contrast, [mc.play~](/reference/mc.play~) lets you create multiple "players" of the same data in the MC Wrapper.

In deciding whether you want the MC or MCS version of [play~](/reference/play~), ask yourself whether you want to play one copy of a sound with multiple channels, or several copies of the same sound you can control independently.
