---
title: "Polyphony with Multiple Patchers"
description: "Load multiple distinct patchers with mc.poly~"
---

# Polyphony with Multiple Patchers

Both the [poly~](/reference/poly~) and [mc.poly~](/reference/mc.poly~) objects can contain different patchers for each voice. The names of the voice patches are set using the `@patchernames` attribute.

![](../../userguide/images/740b0e75a1c4a04e1270c8b197e77abd_1016.webp)

You can use [mc.poly~](/reference/mc.poly~) to load a bank of patchers to use as audio effects operating in parallel on each channel of a multichannel signal. If you want to mix the output of all the effects, you can do that later with [mc.mixdown~](/reference/mc.mixdown~) or [mc.op~](/reference/mc.op~).

![](../../userguide/images/c5e9d4e6b0e85fff915d77f6c0b10bc2_656.webp)
