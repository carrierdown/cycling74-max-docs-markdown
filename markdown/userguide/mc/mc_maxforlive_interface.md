---
title: "MC and Max for Live"
description: "Working with MC in Max for Live"
---

# MC and Max for Live

Max for Live devices receive audio input via [plugin~](/reference/plugin~) and send audio to Live via [plugout~](/reference/plugout~). The mc.plugin~ and mc.plugout~ versions of these objects accept multi-channel inputs and outputs to be routed to and from Max for Live.

![](../../userguide/images/75ee659ac25c552a3af5807029a027fc_598.webp)

Devices created with multi-channel inputs and outputs will support multichannel routing within Live, as well as having the appropriate number of inlets and outlets when loaded into Max within the [amxd~](/reference/amxd~) object. The current maximum channel count is 64.
