---
title: "MC Gen Operators"
description: "Description of the mc_channel and mc_channelcount Gen operators"
---

# MC Gen Operators

Two Gen operators are useful with [mc.gen~](/reference/mc.gen~) and [mc.gen](/reference/mc.gen):

- **mc_channel** reports the current channel of the Gen patcher within [mc.gen~](/reference/mc.gen~) or [mc.gen](/reference/mc.gen) (starting at 1).
- **mc_channelcount** reports the total number of channels (Gen instances) within [mc.gen~](/reference/mc.gen~) or [mc.gen](/reference/mc.gen).

![](../../userguide/images/dc51b82030deca4a19b597384d9f7005_498.webp)

These Gen operators make it possible to do voice-specific calculations. You can also connect them to the Gen [out](/reference/out) operator to provide voice-specific identification signals or events outside the Gen context.

![](../../userguide/images/5be5f7b865039d604a805280659ccc27_1192.webp)

When used in a patcher inside [gen~](/reference/gen~), [mcs.gen~](/reference/mcs.gen~), or [gen](/reference/gen) (in other words, outside the context of the MC Wrapper), both operators output 1.
