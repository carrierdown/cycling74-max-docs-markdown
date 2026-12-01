---
title: "Processing Events from MC Objects"
description: "MC objects make list events, with one element for each channel"
---

# Processing Events from MC Objects

## Events and MC Values

It is often useful to obtain values from an audio signal and use them in event-level processing. With standard MSP signals, you can use the [snapshot~](/reference/snapshot~) object to get an instantaneous value from an audio signal at a regular interval.

![](../../userguide/images/bc2bb815f05f9bf1a5a4f167296822b1_234.webp)

In the case of multi-channel signals, things are more complex: at each measurement, you would get a list with a value for each input channel. Instead of producing a list, the [mc.snapshot~](/reference/mc.snapshot~) object has an additional outlet that provides a **voice number**.

At each sampling interval, [mc.snapshot~](/reference/mc.snapshot~) outputs each of the values from each of the incoming samples, but outputs the voice number before the signal value. This combination of values can be used with a routing object (like [mc.route](/reference/mc.route)) to send each value to a unique location. Alternatively, if you do want a list of all the snapshot values, [mc.makelist](/reference/mc.makelist) can do that for you.

![](../../userguide/images/edaa045ee7d642e0f32f77f49e44f01d_664.webp)

## Voice outputs from poly~ and mc.poly~

Similar to the [mc.snapshot~](/reference/mc.snapshot~) object, both [poly~](/reference/poly~) and [mc.poly~](/reference/mc.poly~) may have an additional voice output. This is only created when contained in a [poly~](/reference/poly~) contains an event (non-signal) outlet.

![](../../userguide/images/1632c8bc79c04e4f8332f5570eadce0b_436.webp)

You can use the voice output, along with a routing object such as [mc.route](/reference/mc.route) to use the event output to control other parts of your patch.

![](../../userguide/images/cdf46324d080da0bc83e2bddf3959fcf_556.webp)

## See Also

[MC Event-Based Objects](./mc_events_newobjects.md)
