---
title: "Using Plug-ins with MC"
description: "In MC, you can work with multiple copies of a plug-in to produce multiple channels of audio, or use multi-channel inputs and output with a single copy of the plug-in."
---

# Using Plug-ins with MC

In MC, you can work with multiple copies of a plug-in to produce multiple channels of audio, or use multi-channel inputs and output with a single copy of the plug-in.

## Single Plug-in, Multi-Channel Signals

The [mcs.vst~](/reference/mcs.vst~) object allows you to work with a single instance of a plug-in, but have multi-channel inputs and outputs. In the most basic case, you can create an [mcs.vst~](/reference/mcs.vst~) with a favorite stereo VST effect, and have a 2-channel MC signal routed into and out of the effect.

![](../../userguide/images/7b2fbbd378990ea74402b234c28fe16a_406.webp)

If the plug-in is capable of more than two input or output channels, you can define the input and output channel counts with the first two arguments to [mcs.vst~](/reference/mcs.vst~).

## Multiple Copies of a Plug-in

The [mc.vst~](/reference/mc.vst~) object works like other [MC Wrapper](./mc_wrapper.md) objects: it contains multiple instances of a plug-in within a single Max object. The number of instances will auto-adapt to the number of inputs.

The number of inputs and outputs to the plug-in are defined by the channel argument(s) to [mc.vst~](/reference/mc.vst~), and each of the inlets and outlets will be a multichannel signal.

For example, a [mc.vst~](/reference/mc.vst~) defined to have two I/O channels and four instances will produce two four-channel signals containing the "left" and "right" inputs to the four plug-in instances.

![](../../userguide/images/50f5ac07e5dfa0ad495b67160c96e275_414.webp)

When using a VST instrument plug-in, you will need to define the number of MC output channels to be used, preferably as a typed-in `@chans` argument, since you won't be sending the plug-in any audio inputs.

![](../../userguide/images/720e18557fb492db15ba7d23c2167bb5_764.webp)

## Accessing Parameters of Individual Plug-in Instances

When using [mc.vst~](/reference/mc.vst~) to host multiple copies of the same plug-in, you may want to change the parameters of each copy to different settings. This can be done using the `mcisolate` attribute of the [mc.vst~](/reference/mc.vst~) object, as well as the [mc.target](/reference/mc.target) and [mc.targetlist](/reference/mc.targetlist) objects to route messages to a single instance of the plug-in.

To alter individual instances of a plug-in's parameters:

- Enable the `mcisolate` attribute of [mc.vst~](/reference/mc.vst~) using a typed-in argument, [message](/reference/message) box, or [attrui](/reference/attrui).
- Using [mc.target](/reference/mc.target) or [mc.targetlist](/reference/mc.targetlist), send a `setvalue` message followed by the instance number and desired parameter name to [mc.vst~](/reference/mc.vst~). This will change the parameter for the targeted instance only.
- To target all instances of the [mc.vst~](/reference/mc.vst~) object, you can target using voice number 0 (zero), or disable the `mcisolate` attribute to distribute the change to all instances of the plug-in.

![](../../userguide/images/696f96a18d2eb9abbba3fa0f3d286a74_1004.webp)

When `mcisolate` is off, any parameter change for any voice - or any change to the user interface of the plug-in - will result in that parameter being changed in all of the instances of the plug-in.

## Working with Max for Live Devices

Max for Live devices are hosted similarly to VST plug-ins, using the [mcs.amxd~](/reference/mcs.amxd~) object for a single instance, and [mc.amxd~](/reference/mc.amxd~) for multiple-instance applications.

![](../../userguide/images/dbdb2ac2d6530469882613ccd71ffcec_1000.webp)

If you are showing the device's interface in your patcher (by toggling on the *Show View In Patcher* attribute), you can choose the instance of the device that is displayed by using the `displaychan` attribute.
