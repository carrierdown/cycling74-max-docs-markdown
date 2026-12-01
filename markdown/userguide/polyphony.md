---
title: "Polyphony"
description: "Route messages to different parts of the patch, in order to support playing chords and other polyphonic tasks"
---

# Polyphony

Max provides a number of systems for managing **polyphony**. If you've every played an electric piano before, the concept of polyphony should be intuitive. When you press multiple keys at the same time, each key sounds independently, with each note lasting until it fades out, or until each key is released. However it's accomplished, handling polyphony always involves the same basic tasks:

- Routing an input to a specific voice
- Managing the independent state of each voice
- Deciding whether a particular voice is busy
- Muting a voice when it's not in use

## [ddg.mono](/reference/ddg.mono)

The simplest way to handle polyphony is not to handle polyphony. The [ddg.mono](/reference/ddg.mono) object implements a controller for a **monophonic** synthesizer with polyphonic input. If you were using a keyboard input, when pressing a second key, [ddg.mono](/reference/ddg.mono) would shift the pitch to the new key, no longer tracking the first key.

![](../../userguide/images/6264876d222893e75a148c85e5760ddc_1148.webp)

## Using [poly](/reference/poly)

The [poly](/reference/poly) object is a polyphonic voice controller for [MIDI](./midi.md) note-on and note-off events. When it receives a note-on event, it assigns that event to the first available voice. When it gets a note-off event with the same pitch, it marks that voice as no longer in use.

![](../../userguide/images/b7df516e3adba078a6f1fa1a3dd03c24_1160.webp)

The [poly](/reference/poly) is a voice controller only. That means that it doesn't manage the voices themselves—it won't help you turn one oscillator into several. If you want to have multiple voices sounding at the same time, you should use mutiple patchers, the [MC](./mc.md) system, or the [poly~](/reference/poly~) object.

## Using [poly~](/reference/poly~)

![](../../userguide/images/6981a4d055f883064c6aa570c398f070_592.webp)

*Maybe the "simplest possible" poly~ abstraction patch*

The [poly~](/reference/poly~) object combines the voice controller of the [poly](/reference/poly) object with a system for managing multiple voices. When you load an [abstraction](./abstractions.md) into [poly~](/reference/poly~), it will create one copy of that abstraction for each voice. Then, [poly~](/reference/poly~) gives you the tools to route incoming messages to a specific voice, while also managing the individual state of each voice.

### Viewing voices

Just like other [abstractions](./abstractions.md), you can double-click on a [poly~](/reference/poly~) object to view the patch that it's loaded as an abstraction. However, since [poly~](/reference/poly~) loads one copy of the abstraction for each voice, you'll also see a number next to the name of the patch, indicating which voice you're currently looking at.

![](../../userguide/images/b716ad5b7eeec8d7547c8527f8fe7d82_748.webp)

*The number (1) next to ez-synth tells you that you're looking at the first voice.*

You can send [poly~](/reference/poly~) the messge `open` to view the loaded abstraction for a particular voice. The messages `open 1` will show the first voice, `open 2` will show the second voice, and so on.

### Event inputs

When [poly~](/reference/poly~) receives a message, it uses one of several systems to determine which voice will receive that message.

The simplest system uses the `@target` attribute. When you set the `@target` attribute to a particular voice number, all subsequent messages will be routed to that voice. If you set `@target 1`, then all messages will be routed to the first voice. Set `@target 0` to make all voices the target, in which case each messages will be copied and sent to each voice.

Messages starting with the symbol `note` will be automatically routed to the first available voice. You can tell [poly~](/reference/poly~) when a voice is busy by using the [thispoly~](/reference/thispoly~) object—see [busy state](#busy-state) for more details.

The [poly~](/reference/poly~) object can also handle MIDI note-on and note-off events using the `midinote` message. When you send [poly~](/reference/poly~) a message like `midinote 60 127`, it will get a free voice and send that note-on event to that voice. When you send [poly~](/reference/poly~) a note-off event like `midinote 60 0`, it will find the voice associated with the pitch `60` and send the note off event to that voice. The [poly~](/reference/poly~) object can also receive messages with the symbol `midievent`, like those coming from the rightmost outlet of the [midiparse](/reference/midiparse) object. In this case, the system for assigning note-on and note-off events to voices is the same.

Finally, [poly~](/reference/poly~) is also an [MPE-compatible](./midi.md#mpe) object. Use [mpeparse](/reference/mpeparse) and [mpeformat](/reference/mpeformat) to generate `mpeevent` messages, which [poly~](/reference/poly~) will then route to the appropriate voice. The really cool thing about this approach is that it can manage not only note-on and note-off events, but also polyphonic aftertouch, pitch bend, and other MPE events.

When using any of the MIDI-based systems for voice control, you can use the `notemessage` message to route events to the voice that has been assigned a particular MIDI pitch. This is different from using `target`, which always addresses the voice at a particular index.

### Busy state

In order for [poly~](/reference/poly~) to route `note` and `midinote` messages to the right place, it needs to know when a note is **busy**. From within a particular [poly~](/reference/poly~) abstraction, use the [thispoly~](/reference/thispoly~) object to manage busy state. Send [thispoly~](/reference/thispoly~) the message `1` to mark the note as busy, and the message `0` to indicate that the voice is free, and ready to recieve new `note` or note-on messages.

You can also send [thispoly~](/reference/thispoly~) a signal, such as the output from [adsr~](/reference/adsr~), to mark the voice as busy/free.

![](../../userguide/images/12ea259dfcff1a7b9143e07579b6d027_498.webp)

*It's extremely common to see an adsr~ connected like this, where it's used both to modulate the signal and to control the busy state of the poly~ abstraction.*

### Muting

When a [poly~](/reference/poly~) voice is **muted**, Max will skip signal processing for any signal-rate objects in that particular voice. Objects can still pass messages to each other, but no signals will flow between objects. Muting makes [poly~](/reference/poly~) more efficient, since it won't waste processing power computing silent signals for unused voices. This can be especially important when you're working with multiple [poly~](/reference/poly~) objects, or in the context of a custom [Max for Live](./max_for_live.md) synthesizer.

![](../../userguide/images/b2a187a07b9c8f42f09db0c1fa4f247e_282.webp)

*Since the adsr~ object will also automatically send mute/unmute messages, you'll often see it connected to a thispoly~*

### Inlets and outlets

Unlike regular abstractions, [poly~](/reference/poly~) uses the special objects [in](/reference/in) and [out](/reference/out) in order to declare inlets and outlets, and the objects [in~](/reference/in~) and [out~](/reference/out~) to declare signal inlets and outlets.

![](../../userguide/images/efc6296a7668e287f74856c4ef1843f7_340.webp)

*This patcher will have one message inlet and one audio outlet.*

Unlike the [inlet](/reference/inlet) and [outlet](/reference/outlet) objects, these objects take an argument to specify their index. This has some upside; for example, you can reference the same inlet/outlet in multiple places, and you can place the inlet/outlet objects in any left-to-right order that you like.

![](../../userguide/images/797eeaa371c4d0db143ac16333debbb7_452.webp)

*Two in objects share the index 1, and any messages sent to the first inlet will be received by both these objects. Also, the [in 2] object will receive messages sent to the second inlet, even though it appears to the left of the [in 1] object.*

There's also a special object [polymidiin](/reference/polymidiin), specific to [poly~](/reference/poly~). This object receives any messages sent to [poly~](/reference/poly~) with the `midievent` symbol, like the ones that come from the rightmost outlet of [mpeparse](/reference/mpeparse) and [midiformat](/reference/midiformat).

![](../../userguide/images/9592b335e145acfdc223d9a9b484ad83_728.webp)

*The polymidiin object (not shown but in the simplepolymidi abstraction) works with midiivent messages, like from mpeparse and midiformat.*

### Parameters

The [poly~](/reference/poly~) object supports the use of the [param](/reference/param) object, which lets you define custom attributes on your [poly~](/reference/poly~) object. You can control these with an [attrui](/reference/attrui) object, just like a regular object attribute. You can set a `@min` and `@max` value on your param too, constraining it to a given range. See the [param](/reference/param) help file for more information.

![](../../userguide/images/fa4326a9bd397d373af665c5638d9797_1526.webp)

*The param defines a custom attribute mod-depth" that can be controlled with an attrui object.*

### [mc.poly~](/reference/mc.poly~) and [mcs.poly~](/reference/mcs.poly~)

The [poly~](/reference/poly~) object has two wrappers, [mc.poly~](/reference/mc.poly~) and [mcs.poly~](/reference/mcs.poly~). These objects help to bridge the gap between the [mc](./mc.md) system and the [poly~](/reference/poly~) object. The [mc.poly~](/reference/mc.poly~) object is maybe the simplest to understand: it turns each signal input to [poly~](/reference/poly~) into a multichannel input, where the number of channels is the same as the number of polyphonic voices. Unlike regular [poly~](/reference/poly~), the [mc.poly~](/reference/mc.poly~) object does not add together the signal output from each voice, but keeps each channel separate.

![](../../userguide/images/83b667a2148c833ab64cee95e2ee939d_400.webp)

*The number of channels depends on the number of polyphonic voices of the mc.poly~ object.*

The [mcs.poly~](/reference/mcs.poly~) object collapses all of the signal inputs and outputs of a [poly~](/reference/poly~) object down to a single multichannel input and output. The number of input channels and the number of output channels depends on the number of [in~](/reference/in~) and [out~](/reference/out~) objects with different indices in the [poly~](/reference/poly~) abstraction. Each audio input and output will be copied and sent to each polyphonic voice.

![](../../userguide/images/20ded6df163c115083108e6b7de07b0e_1468.webp)

*With mcs.poly~, the number of input and output channels depends on the in~ and out~ objects.*

## Using MC Objects

The [MC wrapper](./mc.md) can manage polyphony without the use of the [poly~](/reference/poly~) object. The [mc.noteallocator~](/reference/mc.noteallocator~) object works of of MIDI note-on and note-off events, similar to how [poly~](/reference/poly~) responds to `midinote` and `midievent` messages. There's also the [mc.voiceallocator~](/reference/mc.voiceallocator~) object, which works more like [poly~](/reference/poly~) in response to the `note` message. For more information, see the guide on [MC Wrapper Polyphony](./mc/mc_polyphony.md).
