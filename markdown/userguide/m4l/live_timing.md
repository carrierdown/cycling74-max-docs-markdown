---
title: "Timing and Synchronization in Max for Live"
description: "Managing timing and synchronization in Max for Live devices"
---

# Timing and Synchronization in Max for Live

The Live transport is a clock source for the Max [tempo-based time system](../time_value_syntax.md).

## Implementation Notes

- By default, all [transport](/reference/transport) objects in Live devices (those without names) synchronize to the Live transport.
- Named [transport](/reference/transport) objects do not synchronize to Live unless you set the `clocksource` attribute to the name `live`.
- If two device instances contain [transport](/reference/transport) objects that share the same name, they will run independently.
- The tempo-based timing system synchronizes to Live even in [preview mode](./live_preview.md). However, there may be disruptions in the continuity of timing when switching into or out of preview mode.
