---
title: "MC"
description: "Combine multiple signal channels into one patch cord, and use mc objects to process signals in parallel"
---

# MC

**MC** supports multiple channels of audio in a single patchcord. It also allows standard Max audio objects to operate on many channels of audio at the same time.

Signal [visualization](./mc/mc_visualization.md) objects such as [meter~](/reference/meter~) and [scope~](/reference/scope~)will adapt themselves to multichannel input signals.

The [MC Wrapper](./mc/mc_wrapper.md) holds multiple instances of Max audio objects in a single object box. Wrapped object names start with **mc**, for instance [mc.cycle~](/reference/mc.cycle~) is the MC-wrapped [cycle~](/reference/cycle~) object. The wrapper also offers many powerful features for controlling multiple objects.

In addition to MC wrapper objects, [MC-specific objects](./mc/mc_signals_newobjects.md) aid in multichannel signal manipulation.

## Topics

- [Spatialization](./mc/mc_spatialization.md) - Working with multiple channels over multiple speakers or output channels
- [Polyphony](./mc/mc_polyphony.md) - Managing polyphony with MC
- [Gen](./mc/mc_gen.md) - MC and Gen
- [Events](./mc/mc_events_newobjects.md) - Events and MC objects
- [Mixing and Panning](./mc/mc_mixing_panning.md) - Up- and down-mixing, multi-speaker panning, and signal routing
- [Plug-ins](./mc/mc_plugins.md) - Hosting plug-ins in MC
- [Dynamic Routing](./mc/mc_dynamic_routing.md) - Sending multi-channel signals to different places
