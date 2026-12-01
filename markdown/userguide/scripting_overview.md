---
title: "Scripting"
description: "Control Max's behavior using various scripting mechanisms"
---

# Scripting

Max provides several mechanisms for **Scripting** the behavior of a patcher. Through scripting, you can accomplish many of the same things that you would normally do using the mouse and keyboard, but through an automated or programmatic mechanism. Some examples of things you could do with scripting:

- Create, delete, and connect objects
- Open and close patcher files
- Customize the appearance of UI objects
- Walk up and down the patcher hierarchy

## Identifying Objects with Scripting Name

All Max objects have an attribute called `@varname`, also known as the **Scripting Name** of the object. This is the name by which the object can be uniquely identified within a patcher, and so no two objects in a patcher can share a scripting name. The scripting name is usually optional, but some objects require a scripting name. For example, any object with [**Parameter Mode**](./parameter_mode.md) enabled, including all `live.*` UI objects, must have a scripting name.

You can use the [thispatcher](/reference/thispatcher) object to send messages to an object using its scripting name.

![](../../userguide/images/c47406bcfd0afc190b91f69421a0451c_746.webp)

Using JavaScript, you can also get a reference to an object using its scripting name.

```js
function find_object(name) {
    let obj = this.patcher.getnamed(name);

    if (obj) {
        post(`Found an object named ${name}\n`);
    } else {
        post(`No object with name ${name}\n`);
    }
}
```

## [thispatcher](/reference/thispatcher)

The [thispatcher](/reference/thispatcher) object is the object-level interface to Max's scripting capabilities. The help file for [thispatcher](/reference/thispatcher) provides an overview of its capabilities.

## JavaScript

The [v8](/reference/v8) and [v8ui](/reference/v8ui) objects let you embed JavaScript code directly in your patcher. In addition to all of the functionality of the JavaScript engine itself, you can also call on the Max JavaScript API to interact with the Max application. See [JavaScript](./javascript.md) for more.

## Messages to Max

Finally, you can send messages directly to the Max application itself (or to global resources that the Max application owns, like the audio engine). This uses a special syntax with a semicolon `;` at the beginning of a message. See [Controlling Max with Messages](./controlling_max_with_messages.md) for more information, including a list of all available messages.
