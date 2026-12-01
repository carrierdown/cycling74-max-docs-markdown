---
title: "MC Event Objects"
description: "List of MC objects that convert, generate, or work with events"
---

# MC Event Objects

- **[multirange](/reference/multirange)** - Two-dimensional function editor used to create definitions for [mc.evolve~](/reference/mc.evolve~) and [mc.gradient~](/reference/mc.gradient~)
- **[mc.gen](/reference/mc.gen)** - Host multiple Gen patches for event processing
- **[mc.target](/reference/mc.target)** - Format messages for individual voice targets
- **[mc.targetlist](/reference/mc.targetlist)** - Format messages for all defined voice targets
- **[mc.line](/reference/mc.line)** - Produce multiple linear ramps with a voice identifier
- **[mc.cell](/reference/mc.cell)** - Format [jit.cellblock](/reference/jit.cellblock) selections into targeted event messages
- **[mc.makelist](/reference/mc.makelist)** - Create lists using a target voice index
- **[mc.route](/reference/mc.route)** - Route messages based on a target voice index
- **[mc.function](/reference/mc.function)** - A version of the [function](/reference/function) object containing multiple functions
- **mc.input** - A version of the [mc.target](/reference/mc.target) object with multiple inlets

## See Also

[Processing Events from MC Signals](./mc_events_newfunctions.md)
