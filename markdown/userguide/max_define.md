---
title: "The define Message"
description: "Use the define message to Max to create macros that create top-level objects out of specific object configurations"
---

# The define Message

The **define** message to the `max` object (see [Controlling Max with Messages](./controlling_max_with_messages.md)) lets you declare an object that loads a file of code for one of Max's powerful supported language-based objects: JavaScript ([v8](/reference/v8)), Gen, and [jit.gl.slab](/reference/jit.gl.slab).

Once defined the object can have its own help file and reference page and will appear in object box autocompletion.

The define message was used to create the **jit.fx** series of shader-based effects using a combination of [v8](/reference/v8) and [jit.gl.slab](/reference/jit.gl.slab).

## Using define

### Text Substitution

For this example we are including the leading semicolon needed if you are entering a message to max in a message box. Later when you create a text file with your defines in it, you will omit the leading semicolon.

Suppose you have a JavaScript file called mycode.js. Here's how you can use the define message so that merely typing mycode will create a [v8](/reference/v8) object with `mycode.js` as an argument.

`; max define mycode v8 mycode.js`

The word after `define` is the name of the object you'll type into an object box, in this case `mycode`. Everything after that will become the actual contents of the object box, but it's not substituted for the text you type in; instead it's hidden in the background.

### Arguments

Any arguments you type after the defined object name will be appended after the specified subtitution text. For example, if you typed `mycode 1 2 3` the resulting object box (which remains a secret) contains `v8 mycode.js 1 2 3`.

### Typed-in Attribute Handling

It's also possible to specify preset values for typed-in attributes. To continue with our JavaScript example, imagine that mycode.js declares two attributes:

```js
declareattribute("attr1");
declareattribute("attr2");
declareattribute("attr3");
```

You can set the initial values for any of these attributes as part of your define.

`; max define mycode v8 mycode.js @attr1 25 @attr2 freedie`

If the user of your define also adds arguments to their use of the define, those are substituted after the arguments in the define (in this case, `mycode.js`) but *before* the typed-in attribute values. With the above define, `mycode 1 2 3` would produce `v8 mycode.js 1 2 3 @attr1 25 @attr2 freddie`

Finally, if the user of your define includes typed-in attributes, those are placed at the very end. And, if they supply values for attributes already in the define, the user's attribute values are used instead of the ones in the define. As an example, if the user enters `mycode 1 2 3 @attr3 1000` the resulting object will be created with `v8 mycode.js 1 2 3 @attr1 25 @attr2 freddie @attr3 1000`. And if the user enters `mycode 1 2 3 @attr1 50 @attr3 1000` the result will be `v8 mycode.js 1 2 3 @attr1 50 @attr2 freddie @attr3 1000`.

For Gen, typed-in attributes set the initial values of Gen **param** objects.

### Inspector Behavior

In order to put the focus on the settings the user can change, Gen, [v8](/reference/v8), and [jit.gl.slab](/reference/jit.gl.slab) hide certain attributes in the inspector when you are using a define. For example, you typically can't read in a different file.

## Recovering the Original

To recover the original object and arguments used to create an object using define, use the Object Action Menu and Transform > **Convert Define to Arguments**.

![](../../userguide/images/8907c84e5a2b6f6aa965bb52136767ba_834.webp)

As an example, after using Convert Define to Arguments, the [jit.fx.threshold](/reference/jit.fx.threshold) object becomes a [jit.gl.slab](/reference/jit.gl.slab) hosting the shader file `jit.fx.threshold.jxs`.

![](../../userguide/images/4f6ed9a75cea2ec030f5a17c00498928_542.webp)

## Storing Your define in a Package

Currently, the best way to create permanent access to a define is to use [packages](./packages.md). Here is the recommended folder structure for a package that uses this feature:

```
package_folder/
├── init/
│   └── text file with max define messages
├── javascript/
│   └── JavaScript files
├── code/
│   ├── Gen files
│   └── Shader files
├── help/
│   └── help files, one per define
└── docs/
  └── reference pages, one per define
```

The text file that will be stored in the init folder should end in `.txt`. Omit the leading semicolon required by the message box but include a trailing semicolon at the end of your message.

```

max define mycode v8 mycode.js @attr1 25 @attr2 freedie;
max define yourcode v8 yourcode.js;

```

After your package is assembled, copy it into the Max Packages folder. To test, relaunch Max, wait for the database to rebuild (as indicated in the left toolbar) and try typing your define into an object box. It should be displayed in autocompletion after typing the first two or three characters.

### Help files and reference pages

A define opens help files and reference pages by name. To give `mycode` its own documentation, put `mycode.maxhelp` in the `help` folder of your package and `mycode.maxref.xml` in the `docs` folder. Both folders can contain subfolders, so if you have a lot of defines you can group them, as the *Jitter Tools* package does for the **jit.fx** objects.

If you'd rather have a define share the documentation of another object, follow the define with an `objectfile` message that maps the define name to that object. The *Jitter Tools* package does this so that [jit.gl.polymovie](/reference/jit.gl.polymovie) opens the [jit.polymovie](/reference/jit.polymovie) help file and reference page, instead of needing a second copy of each.

```

max define jit.polymovie v8 jitpolymovie.js;
max define jit.gl.polymovie v8 jitpolymovie.js;
max objectfile jit.gl.polymovie jit.polymovie;

```

To give your define an **mc.** version, see [Wrapping your own objects](./mc/mc_wrapper.md#wrapping-your-own-objects).
