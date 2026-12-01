---
title: "Web Browser and jweb"
description: "Use the jweb object to embed a web page in a Max patcher"
---

# Web Browser and jweb

Max contains a web browser, implemented with the Chromium Embedded Framework (CEF). You can access this browser through the [jweb](/reference/jweb) object, which lets you embed a web browser in your Max patcher. The [jweb~](/reference/jweb~) object will capture audio from whatever webpage you're on, letting you route that audio through your patcher. Finally, you can use JavaScript to receive messages from Max, to send messages to the object outlets, and to access [dictionaries](./dictionaries.md) in Max.

## jweb

Create a [jweb](/reference/jweb) object to make an instance of an embedded web browser.

![](../../userguide/images/1838c0039ba1623ece48af754ab0d54f_826.webp)

*A jweb object, showing a web page.*

The `@rendermode` attribute determines whether the page is rendered directly in the object view, or whether it's rendered offscreen and then composited into the patcher. Onscreen rendering is slightly more efficient, but the [jweb](/reference/jweb) browser view will always render on top of other objects.

![](../../userguide/images/e196228a9589b4141761f71414839f15_1710.webp)

*On the left, offscreen rendering. On the right, onscreen rendering. Onscreen is more efficient, but always renders on top of any objects in the patcher.*

## JavaScript Communication

You can communicate with the contents of a page loaded with [jweb](/reference/jweb) through the `max` object. When [jweb](/reference/jweb) loads a page, it adds this object to the global `window` object. You can use this to determine, from JavaScript, whether the page was loaded in Max.

```js
if (window.max) {
    console.log("This webpage is loaded in Max, from a jweb object");
} else {
    console.log("This webpage is not loaded in Max.")
}
```

It's important to note that CEF runs in a separate process from the rest of Max. If you send a message to a [jweb](/reference/jweb) object, it will be handled asynchronously. Any messages that come out of [jweb](/reference/jweb) from a call to `window.max.outlet` will always be handled on the [low-priority queue](./scheduler.md#high-priority-and-low-priority).

## Receiving Messages

Use the `bindInlet` function to receive messages from Max inside a JavaScript callback.

```js
window.max.bindInlet("something", () => {
    /*
     * code here will be executed whenever jweb receives
     * the symbol "something"
     */
});
```

The `bindInlet` function can also register a callback that will accept arguments.

```js
window.max.bindInlet("addNumbers", (a, b) => {
    console.log(`${a} plus ${b} is ${a + b}`);
});
```

You can use the spread operator to handle lists, or messages with a variable number of arguments.

```js
window.max.bindInlet("printLength", (...values) => {
    console.log(`The list has ${values.length} elements`);
});
```

## Sending Messages

Use the `outlet` function to send messages to the outlet of the [jweb](/reference/jweb) object.

```js
// output a string
window.max.outlet("foo");

// output a list
window.max.outlet("foo", 1, 2);

// output contents of array with prepended "foo" message
let ar = [1, 2, 3, 4];
window.max.outlet.apply(window.max, ["foo"].concat(ar));
```

You can also send a message out of [jweb](/reference/jweb) using the `href` attribute of an `anchor` tag. Note that a message send this way will be output with the symbol "maxmessage" prepended. The contents of the message should be separated by the "/" character.

```html
<a href="maxmessage:name/param1/param2">
```

## Interacting with Max Dictionaries

Use `getDict` to get the contents of a Max dictionary.

```js
let nestedValue;

// access dictionary
window.max.getDict("dictName", (dict) => {
    // dict is a JavaScript object. Dictionary keys
    // will be JavaScript object properties, so you
    // can fetch values using typical JavaScript syntax.
    nestedValue = dict.a;
});
```

Use `setDict` to set the contents of a dictionary.

```js
let obj = {
    a : "1",
    b : "2",
    c : "3"
};

window.max.setDict("dictName", obj);
```

There is no special function to change just one value of a dictionary. To update a dictionary, call `getDict` followed by `setDict`.

```js
window.max.getDict("dictName", (dict) => {
    // Increment a numerical value
    dict.inc = dict.inc + 1;

    window.max.setDict("dictName", dict);
})
```

## Debugging

You can debug a webpage loaded in [jweb](/reference/jweb) using Google Chrome. After you open a remote debugging port in Max, each [jweb](/reference/jweb) instance will be visible as a separate device in the Chrome debugger. When you open the instance in Chrome, you'll be able to view the JavaScript console, set breakpoints, and monitor network traffic.

First, make sure to enable a debug port in Max. From Max's [preferences](./preferences_and_settings.md#jweb), enable remote debugging by picking a port. Chrome defaults to browsing devices on port 9222 and 9229, so these are good choices.

![](../../userguide/images/9031b5d40d4d74e167dc66b120544382_1298.webp)

You'll need to restart Max for these changes to take effect.

Now, load the webpage you want to debug in [jweb](/reference/jweb).

![](../../userguide/images/eebe69a46b05ccea28a607c93046e871_940.webp)

*A webpage loaded in jweb. This one happens to be served locally.*

With the webpage loaded in [jweb](/reference/jweb), open Chrome and navigate to `chrome://inspect/#devices`.

![](../../userguide/images/bd9d320ae12cd186e18a110bc74e1989_1396.webp)

Click "inspect" under the page that you want to debug. Chrome will open a new window to debug your page. (If you don't see your [jweb](/reference/jweb) instance listed, it might be because you set Max to a jweb debug port other than 9222 or 9229. Click *Configure...* to enable your desired port.)

![](../../userguide/images/996b5eded085442c42c7f59107ead750_1730.webp)

From here, you can debug this webpage just like you would any other. Look for guides releated to web development and JavaScript programming for more information.
