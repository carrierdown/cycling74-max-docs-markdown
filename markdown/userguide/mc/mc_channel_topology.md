---
title: "MC Channel Topology"
description: "Mixing channels from synthesis to physical outputs, including mixing down to stereo"
---

# MC Channel Topology

Multichannel patch cords are useful as a way to organize audio signals. MC includes several objects that you can use to change how signals are organized.

For example, if you are using [mc.vst~](/reference/mc.vst~) with a stereo synth plug-in that has 10 instances, that object will have two multichannel outputs with 10 channels each. The multichannel patch cord on the left has the "left" outputs for all 10 synths and the multichannel patch cord on the right has the "right" outputs for all 10 synths.

![](../../userguide/images/e17d988d160dcb83e77fe309008fd882_700.webp)

If want to mix all the synths to stereo, you will need to produce a two-channel signal routed to [mc.dac~](/reference/mc.dac~). To mix the signals as expected, use [mc.interleave~](/reference/mc.interleave~) to produce a 20-channel signal that alternates the left and right channels.

![](../../userguide/images/dc5dd15097db2d7a21fb5cae032487ea_704.webp)

You can feed this 20-channel signal to [mc.stereo~](/reference/mc.stereo~), which (by default) will add the odd-numbered channels (1, 3, 5...) to its first (or "left" output) and even-numbered channels (2, 4, 6...) to its second (or "right" output). The resulting signal can be connected directly to [mc.dac~](/reference/mc.dac~).

![](../../userguide/images/8298518ae925fd3f7195148e9afd67dc_720.webp)

Use [mc.deinterleave~](/reference/mc.deinterleave~) to transform an interleaved signal back to two non-interleaved signals. This is useful for separating signals for the inputs to [mc.vst~](/reference/mc.vst~), [mc.poly~](/reference/mc.poly~), or [mc.gen~](/reference/mc.gen~).

The [mc.transpose~](/reference/mc.transpose~) object provides a more general way to reorganize multichannel signals. If you have four instances of [groove~](/reference/groove~) in an [mc.groove~](/reference/mc.groove~) object playing back stereo samples, it provides you with two four-channel patch cords separating left and right channels. It may be more useful to have four two-channel patch cords, each of which has the left and right channels for the four instances. This can be accomplished with [mc.transpose~](/reference/mc.transpose~):

![](../../userguide/images/bbc2d90a67cdbdddcdc6b11f26f1b1f1_632.webp)

Now you can add individual effects on a per-MC-instance basis, using [mcs.vst~](/reference/mcs.vst~) as shown here:

![](../../userguide/images/defb540c47c092a918cf927fa00d63a5_874.webp)
