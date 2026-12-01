---
title: "Gen Features for MC"
description: "Overview of gen features for MC, including expr and hot attributes"
---

# Gen Features for MC

New features have been added to Gen to support MC as well as to make integration of Gen easier with the remainder of your Max patching. The changes include:

## Create Simple Gen Patchers with `@expr`

You can use the `@expr` typed-in attribute with a [gen](/reference/gen), [gen~](/reference/gen~), [mc.gen~](/reference/mc.gen~) or [mcs.gen~](/reference/mcs.gen~) object to specify a single line of Genexpr code.

![](../../userguide/images/38a5460044d1cc5e371e027a05d7af78_366.webp)

## Control [gen](/reference/gen) Execution with the `@hot` Attribute

By default, [gen](/reference/gen) triggers processing only when receiving a value in its left inlet. The `@hot` attribute will set any other inlet to be "hot" and trigger processing.

![](../../userguide/images/ab1b81fd8e3a20fd2a0de626141134b1_418.webp)
