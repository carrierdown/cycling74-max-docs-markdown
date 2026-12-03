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

## Wrapping your own objects

You can use the MC Wrapper to turn your own Max externals and [object defines](../max_define.md) into **mc.** objects as well. Max needs to know that the mc-prefixed name should load the wrapper. The wrapper strips the `mc.` prefix from the name you typed to find the object it should wrap, so the mapping only has to point at `mc.wrapper~`.

You can set up the mapping by sending the [objectfile](../controlling_max_with_messages.md#objectfile) message to Max, naming your object, the wrapper, and the help file to use. A mapping made this way only lasts until you quit Max, so typically you'll put it in an `init` file instead, as described below.

`; max objectfile mc.foo~ mc.wrapper~ foo~`

Here `mc.foo~` is the name to type in an object box, `mc.wrapper~` is the file Max loads, and `foo~` is the help file to open. Without that third argument, the help file would default to the file name, which in this case would open the help file for the wrapper itself. If the help file has a tab devoted to the MC version, you can name that tab in an optional fourth argument, which is how Max's own objects work: `max objectfile mc.comb~ mc.wrapper~ comb~ mc` opens `comb~.maxhelp` to its *mc* tab.

To make the mapping load every time Max launches, put it in a text file in the `init` folder of a [package](../packages.md), ending with a semicolon and omitting the leading semicolon you'd need in a message box. Max reads these files at launch. This is only possible in a package, so if you want to distribute an **mc.** version of your object, you'll need to distribute it as a package.

```
max objectfile mc.foo~ mc.wrapper~ foo~;
```

The same works for an object you created with the [define message](../max_define.md), such as a Gen patcher. Define the object first, then add the `objectfile` mapping for its **mc.** name. If you'd rather the wrapped version have its own documentation, leave off the help file argument and add `mc.foo~.maxhelp` to the `help` folder of your package and `mc.foo~.maxref.xml` to the `docs` folder.
