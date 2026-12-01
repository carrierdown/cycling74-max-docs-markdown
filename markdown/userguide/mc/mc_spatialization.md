---
title: "MC Spatialization"
description: "Objects and documentation for spatialization in MC"
---

# MC Spatialization

One of the applications for which MC is especially adept is working with multi-speaker systems and spatialization. Multichannel source material can be transported to objects and manipulated as a single unit, greatly reducing the amount of patching required to work with large sets of audio routings and outputs.

## Topics

You can learn more about issues related to spatialization by reviewing the following:

[MC and Max for Live](./mc_maxforlive_interface.md)

[MC Channel Topology](./mc_channel_topology.md)

[MC Recording and Playback](./mc_multichannel_sources.md)

[MC Dynamic Routing](./mc_dynamic_routing.md)

## Objects

In addition to the mc.* and mcs.* objects that perform multichannel audio manipulation, objects that are particularly useful for spatialization include:

- [mc.dac~](/reference/mc.dac~)
- [mc.adc~](/reference/mc.adc~)
- mc.plugin~
- mc.plugout~
- [mc.combine~](/reference/mc.combine~)
- [mc.separate~](/reference/mc.separate~)
- [mc.interleave~](/reference/mc.interleave~)
- [mc.deinterleave~](/reference/mc.deinterleave~)
- [mc.transpose~](/reference/mc.transpose~)
- [mc.mixdown~](/reference/mc.mixdown~)

## Examples

- [MC Granular](openfilelink) - A 16-channel granular synthesizer mixed to two channels
- [Max for Live Channels](openfilelink) - Output mapping for Max for Live
