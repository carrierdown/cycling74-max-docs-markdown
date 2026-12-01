---
title: "Strings"
description: "Data container for text characters"
---

# Strings

A **String** is a container for text (specifically UTF-8 text) that is
independent of Max's [Symbol Table](./strings.md#strings-vs-symbols).
You can create and manage Strings using the [string](/reference/string) object. Like [Arrays](./arrays.md) and
[Dictionaries](./dictionaries.md), Strings have names and can be passed between objects with `string u12345678` messages. For
developers, a String wraps Max's internal `t_string` object.

## When to Use Strings

In addition to the [string](/reference/string) object, Max has several objects for editing,
combining, filtering, and searching through strings. The [string.at](/reference/string.at) object
searches a string for the position of a substring, and [string.slice](/reference/string.slice) creates
a new string from a character range within an existing string. If your patchers
require this sort of text manipulation, it's easier and more efficient to use these
purpose-built **String** objects than it is to use **Symbols**.

## Working with Strings

Create a new **String** using the [string](/reference/string) object. The first argument is the
initial value for the string, and you can (optionally) provide a name for
the string as well using the `@name` attribute. Strings with the same name
will share the same value, so you can create a string in one place and then
refer to it somewhere else. When you print a string using the [print](/reference/print) object,
Max will format the output to show the name and contents of the string.

![Two string objects, with the same @name attribute. The Max console showing the result of sending a String to a print object.](../../userguide/images/b98f4ad30b8d52253e2218b97f7a76cb_1154.webp)

*Strings basics*

If you use a [message](/reference/message) object to display a string, you'll see the actual values
that pass between Max objects when sending a string in a message. In a message,
a string is represented by the symbol `string` followed by the unique
identifier for that string. If you don't give your string an explicit name
using the `@name` attribute, Max will assign one automatically.

![A string object without a @name attribute. Hovering of a patchcord to show how a string is actually passed between objects, and a message box showing how a string will be rendered when received in its right inlet.](../../userguide/images/888aa64d35a77ac3da162f5bf72c8687_394.webp)

The [message](/reference/message) object has a `@convertobjs` attribute which will automatically convert
received String objects into symbols for display.

If a string object changes the input string somehow, it will output a new
string rather than modifying the original. This means that if you want to
modify a string recursively, adding your changes back to the original string,
you can use the name of the string to replace the original string.

![A string object with the name "greeting" connected to a string.concat object, which then connects to another string object also with the name "greeting". This demonstrates how to create a recursive operation on a string, to build up a result from multiple manipulations on a single string.](../../userguide/images/e9f8f4efb645062535630c75da546a34_432.webp)

### pattr and pattrstorage

The [pattr](/reference/pattr) and [pattrstorage](/reference/pattrstorage) objects will store the value of a string. They
do not store the string itself, so if you modify the string after storing its
value in a [pattr](/reference/pattr) object, the updated value will not appear in [pattr](/reference/pattr) until
you send the string to [pattr](/reference/pattr) again.

![A pattr object bound to a string object. The string object is modified outside of the pattr object, to show that changes to the string are not reflected in pattr.](../../userguide/images/682001afd9b61e953ec70ddfb029f3f7_906.webp)

In this example, changing the value of the string by sending the `new_value`
message to the second [string](/reference/string) object will not update the value stored in
[pattr](/reference/pattr).

### Backwards compatibility

If a receiving object does not understand the new `string` type, then Max will
automatically convert that string into a symbol to maintain compatibility.

![A string object connected to a sprintf object, showing how the string gets converted automatically to a symbol](../../userguide/images/582fd9bdf5f63c163eeb115bd7c29b1d_436.webp)

A handful of control objects will always pass strings unmodified, so that they
can still be used to route strings between objects. Those objects include:

- [append](/reference/append)
- [prepend](/reference/prepend)
- [route](/reference/route)
- [routepass](/reference/routepass)
- [trigger](/reference/trigger)
- [match](/reference/match)
- [router](/reference/router)
- [universal](/reference/universal)
- [typeroute~](/reference/typeroute~)
- [gate](/reference/gate)/[switch](/reference/switch)

![A string object connected to a trigger object, which passes the string through unmodified](../../userguide/images/f13b3ca4a04659a9bc4c3848d9efcc15_552.webp)

*The trigger object passes the string message through without decomposing it into a symbol. This works even when we use the symbol formatter for trigger.*

## JavaScript

Use the `MaxString` class to create a JavaScript reference to a Max String.
You can give it an initial value by passing a string value to the
constructor. Update the value of the string by calling `.parse` or `.set`.

```js
var max_str = new MaxString("initial_value");
max_str.parse("new_value"); // update the string contents
```

By setting the name property of the `MaxString`, you can refer to a String
defined in the parent patcher.

```js
var max_str = new MaxString();
max_str.name = "fred"; // Now the MaxString refers to a string named "fred"
max_str.set("new_value"); // Updates the string in the containing patcher
```

If you want to manipulate the String value, call `.stringify` or `.get` to turn the Max
String into a JavaScript string. From there, you can use regular JavaScript
string manipulation functions.

```js
var max_str = new MaxString();
max_str.set("the original string value");

var js_str = max_str.get(); // retrieve the value as a JS string
var updated_str = js_str.replace("original", "new");
max_str.parse(updated_str);
post(max_str.stringify()); // prints "the new string value"
```

To send a Max String out of an outlet defined in JavaScript, send the symbol
"string" followed by the name of the string.

```js
function bang() {
  var str = new MaxString();
  str.parse("I got a bang");
  outlet(0, "string", str.name);
}
```

## Strings vs Symbols

When working in Max, most of the time, objects pass around text in the form
of symbols. When you include text like `bgcolor` or `set` in a list, you're
using a symbol. Max doesn't pass the text of a symbol directly, but instead
generates a unique identifier for each symbol, passing that identifier between
objects instead. This makes certain operations on symbols very efficient, for
example comparing the value of two symbols. However, it also means that every
time you use a new symbol, it must be assigned to a unique identifier, and
that identifier must be added to the **Symbol Table**. The identifiers added to
the Symbol Table are never removed -- the table will grow forever until Max
is quit, or runs out of memory.

Strings, on the other hand, do not interact with the Symbol Table. Instead,
Max manages Strings in a similar way to **Buffers** or the contents of a [dict](/reference/dict)
object. The text contents of a String are located somewhere in memory, and Max
gives that memory a name that can be used to locate the contents of the String.
The object interface to a block of audio samples is [buffer~](/reference/buffer~), and the object
interface to a Dictionary is the [dict](/reference/dict) object. In a similar way, the [string](/reference/string)
object is the interface to a text String. When a [buffer~](/reference/buffer~) or a [dict](/reference/dict) is cleared,
the underlying memory is released back to the operating system to be used for
new storage. The same applies to Strings, which can be, depending on your
requirements, a more efficient way to store text data.

One further difference is that Max symbols are restricted to 32767 characters.
Strings have no such limitation, and support the storage of huge blocks of
text data.
