---
title: "MC and Gen"
description: "Overview of the difference between the mc.gen~, mcs.gen~ and mc.gen objects"
---

# MC and Gen

Gen and MC combine in the following objects:

- [mc.gen~](/reference/mc.gen~) contains individual instances of [gen~](/reference/gen~) via the [MC Wrapper](./mc_wrapper.md), so it can take advantage of all the features available to any wrapped object.
- [mcs.gen~](/reference/mcs.gen~), like other *mcs.** objects, combines the separate Gen inputs and outputs defined by `inX` and `outX` operators into a multi-channels input and output.
- [mc.gen](/reference/mc.gen) contains multiple instances of the event-based [gen](/reference/gen) object. It has an additional outlet that informs Max of the voice number associated with any outgoing message.

## See Also

- [Using mc.gen With the MC Wrapper](./mc_gen_event_wrapper.md)
- [MC Gen Instances](./mc_gen_instances.md)
- [Gen Features for MC](./mc_gen_newfeatures.md)
- [MC Gen Operators](./mc_gen_newobjects.md)
