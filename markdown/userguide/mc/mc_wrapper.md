---
title: "MC Wrapper"
description: "The permits you to control all of the objects at once with one message or target individual objects."
---

# MC Wrapper

When you type [mc.cycle~](/reference/mc.cycle~) into an object box, one or more traditional [cycle~](/reference/cycle~) objects are embedded inside the **MC Wrapper**.

The wrapper holds multiple instances of audio objects such as [cycle~](/reference/cycle~). It permits you to control all of the objects at once with one message or target individual objects. It also manages multi-channel connections to other MC objects. For the most part, this is done transparently and you don't have to think about the wrapper too much. But wrapped objects share some [useful messages and attributes](./mc_messages_to_wrapper.md) not availble in the "unwrapped" versions.

A general rule of thumb is that if there is an MSP object xxx~, mc.xxx~ will be xxx~ in the MC Wrapper. But this is not always the case. Exceptions include:

- Objects that perform I/O: [mc.adc~](/reference/mc.adc~), [mc.dac~](/reference/mc.dac~), [mc.ezadc~](/reference/mc.ezadc~), [mc.plugin~](/reference/mc.plugin~), [mc.plugout~](/reference/mc.plugout~), [mc.ezdac~](/reference/mc.ezdac~), [mc.sfplay~](/reference/mc.sfplay~), and [mc.sfrecord~](/reference/mc.sfrecord~). In these cases, you don't need multiple copies of objects, you just need multi-channel inputs and outputs to the outside world
- UI objects including gain sliders ([mc.live.gain~](/reference/mc.live.gain~), [mc.gain~](/reference/mc.gain~), [mc.multigain~](/reference/mc.multigain~)) and [signal visualization objects](./mc_visualization.md) including [scope~](/reference/scope~), [meter~](/reference/meter~), [levelmeter~](/reference/levelmeter~) and [spectroscope~](/reference/spectroscope~). The **mc.** is optional and does nothing for these objects, as they auto-adapt to the number of channels of a multichannel input signal.
- [mc.tapin~](/reference/mc.tapin~), [mc.tapout~](/reference/mc.tapout~), [mc.send~](/reference/mc.send~), [mc.receive~](/reference/mc.receive~) : these can be thought of as I/O objects to internal memory buffers
- Any objects begining with [mcs](./mc_mcvsmcs.md) which are single instances of audio objects whose inputs and/or outputs are combined into a single multi-channel inlet and/or outlet
- MC objects specific to [multi-channel signal manipulation](./mc_signals_newobjects.md)
