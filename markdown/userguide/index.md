---
title: "Max User Guide"
description: "User guide landing page and links to various resources"
---

# User Guide

Welcome to the Max user guide. This guide covers everything to do with how Max works, including the fundamentals of objects, messages, and patchers; the different parts of the Max interface; and how to do things like process sound and work with graphics.

If you're new to Max, you might find it useful to read [how to use this documentation](./documentation_window.md)

This documentation is also available in [PDF format](https://docs.cycling74.com/pdfs), for viewing offine.

## New in Max 9

If you're a long-time Max user and you want to see what's new in Max 9, check out [this overview](./new_in_max9.md).

## Demos

If you want to see some of what you can do with Max, check out these demos:

| Name | Description |
| --- | --- |
| [JavaScript Codebox](openfilelink) | Mix textual and visual programming with inline codebox supporting modern JavaScript |
| [Jitter Geometry](openfilelink) | Half-edge structures for shapes that you can morph and distort |
| [Ableton DSP](openfilelink) | Use Ableton DSP algorithms for synthesis, modulation, and effects |

## Tutorials

These tutorials can guide you through working with Max step-by-step.

- [**Working with Max**](https://appdocs.cycling74.com/learn/series/max-tutorials) - The basics of working with Max, including setting up timers and events, building a user interface, handling input from the webcam, and generating sound.
- [**Signal Processing**](https://appdocs.cycling74.com/learn/series/msp-tutorials) - How to generate and manipulate audio signals, extacting automation from real-time audio signals, and working with samples.
- [**Video Processing**](https://appdocs.cycling74.com/learn/series/jitter-tutorials) - Setting up a graphics environment, making dynamic visualizations, and generating audio-reactive effects.
- [**Jitter Geometry**](https://appdocs.cycling74.com/learn/series/jitter_geometry) - Using the jit.geom objects, introduced in Max 9, to manipulate dynamic geometry using the half-edge structure.

If you want to get inspired with even more Max examples, check out our [**Examples Gallery**](https://appdocs.cycling74.com/learn)

## API Reference

Max exposes several APIs—Application Programming Interfaces—that let you use code to control various systems in Max. You can write short scripts to automate simple tasks, or large programs that completely change the way Max behaves. Some of the APIs that Max offers:

- [**JavaScript API**](https://appdocs.cycling74.com/apiref/js): Use the [v8](/reference/v8), [v8ui](/reference/v8ui) and [v8.codebox](/reference/v8.codebox) to embed JavaScript in a Max patch. Define custom objects, programmatically create objects and patch cords, and operate the Max application.
- [**Live Object Model**](https://appdocs.cycling74.com/apiref/lom): Use Max objects like [live.object](/reference/live.object) and [live.path](/reference/live.path) to read and modify the state of Ableton Live from within a Max for Live device. Also accessible from the JavaScript API.
- [**Node for Max**](https://appdocs.cycling74.com/apiref/nodeformax): Use the [node.script](/reference/node.script) and [node.debug](/reference/node.debug) objects to launch custom Node.js scripts from Max. Send Max messages to a running Node process and fetch a result.
