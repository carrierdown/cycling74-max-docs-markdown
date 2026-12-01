---
title: "Using {pattr} in Live Devices"
description: "Outline of various complexities when working with pattr in Max for Live"
---

# Using [pattr](/reference/pattr) in Live Devices

Live-specific user interface objects such as [live.dial](/reference/live.dial) save their state within Live documents and presets. If you want to use standard Max objects and have them interact with Live, you will have to enable the [Parameter Mode Enable](/reference/pattr#attr_parameter_enable) attribute in the [pattr](/reference/pattr) object. This ensures that the data internal to [pattr](/reference/pattr) is also stored (and recalled) using Live's document.

## Enabling Parameter Mode

- Select a [pattr](/reference/pattr) object and click the [Inspector](../inspector.md) button in the Patcher toolbar to show the object's
- Click the Parameter tab at the top of the inspector window to show the Parameter attributes.
- Check the Parameter Mode Enable checkbox.

![](../../userguide/images/f06f191fdb151c1ac8c029d67934f09c_1876.webp)

## [autopattr](/reference/autopattr) Considerations

The [autopattr](/reference/autopattr) object provides an easy to way manage the state of standard Max objects, but it will not work with the parameter system, so objects that are attached to an [autopattr](/reference/autopattr) will not be seen by Live. If you want a pattr parameter to appear for modulation etc, you will need to add a [pattr](/reference/pattr) object for each instance.

## Differences Between Max and Max for Live

Although the [pattr objects](https://appdocs.cycling74.com/learn/articles/pattrchapter01) can be used in the context of Max for Live, there are some differences when compared to Max. You can read more about various limitations [here](./live_limitations.md). To better understand [pattr](/reference/pattr) we encourage you to visit the [pattr guide](../pattr.md).
