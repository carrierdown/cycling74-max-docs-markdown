---
title: "What's New in Max 9"
description: "New features in Max 9"
---

# What's New in Max 9

## Jitter

- [Jitter Geometry](./jitter/geometry.md) — A specialized group of Jitter objects designed to work with **Half-edge Geometry Structures**. This makes geometry manipulations like redistributing and adding vertices much more efficient.
- jit.fx - Tons of Jitter effects packaged as `jit.fx` objects, giving you access to effects, compositing, transitions, and analysis shaders. Each one has a help file and reference page.

![](../../userguide/images/6ef6d24dbbb2e532073fa3a25ad31ce6_670.webp)

- jit.ui — New Jitter UI objects for building interfaces and "heads-up displays".

## Audio

- [ABL Objects](./abl.md) — These objects offer a patchable interface to the internal workings of some of Ableton Live Suite's most popular devices.
- [loudness~](/reference/loudness~) — Reports the loudness of a signal according to the EBU R 128 standard
- [jweb~](/reference/jweb~) — Load a [web browser](./web_browser.md) inside a patcher, capture its audio, and route the audio output into Max.
- [Global Record](./recording.md#global-record) — Record the output of a patcher with a single click, from the patcher toolbar.

## JavaScript and Coding

- [JavaScript V8](./javascript.md) — Modern JavaScript engine, supporting JavaScript classes, the spread operator, destructuring assignment, typed arrays, and much more.
- Codebox — top-level codebox objects like [v8.codebox](/reference/v8.codebox) for JavaScript and [node.codebox](/reference/node.codebox) for [node.script](/reference/node.script).
- [REPL](./repl.md) — Read-evaluate-print-loop interface for controlling Max using text entry

## Patching Enhancements

- [Patcher List View](./patcher_window.md#patcher-list-view) — See all the objects in your patch in a hierarchical list.
- [Illustration Mode](./illustration_mode.md) — Understand how your patcher works by running it in slow motion.
- [New Preferences Window](./preferences_and_settings.md) — Updated, tabbed UI for Max preferences
- [Syntax Coloring](./syntax_coloring.md) — Increased readability for object boxes with colored text for object names, arguments, attributes, and attribute arguments.
- [New Documentation](./documentation_window.md) — Documentation rewritten and modernized.

## User Interaction and Interface Tools

- [Integrated OSC](./OSC.md) — Controll Max with any OSC-compatible device or application, and send OSC messages to control other OSC-enabled systems.
- [hid](/reference/hid) — Modern human interface device input object
- [Param Connect](./param_connect.md) — Connect [parameter-enabled](./parameter_mode.md) UI objects to supported objects without patch cords
- [poly~ param Object](./polyphony.md#parameters) — Named parameters in [poly~](/reference/poly~) subpatchers
- [Preset Interpolation](./presets_and_interpolation.md#interpolating-between-two-presets) — Blend between presets floats or the [nodes](/reference/nodes) object
