# jweb

> Web browser

The `jweb` object uses the cross-platform Chromium Embedded Framework (CEF) to host web pages within a Max UI object.

## Inlets

- **0**: Control Input

## Outlets

- **0**: Status and Javascript Output
  When loading a page, various status messages about the current state of the page loading are sent out the outlet. Messages include `onloadstart`, `onloadend` (followed by a status code), `url` with the currently loaded URL, and `title` with the current page title. Depending on the site, the `url` and `title` output may happen more than once. Once a page is loaded, the outlet will send out any message sent to the page via the `MaxAPI.outlet` function in JavaScript.

## Messages

### `bang`

TEXT_HERE

### `int ARG_NAME_0`

TEXT_HERE

### `float ARG_NAME_0`

TEXT_HERE

### `list ARG_NAME_0`

TEXT_HERE

### `anything`

Send messages

You can send any message to the JavaScript of the contained website. In order to be able to receive messages make sure to setup the JavaScript as described in the [Web Browser and jweb](web_browser) guide.

### `back`

Load the previously visited page

The `back` message reloads the previous page of data, functioning like the 'Back' button in a conventional web browser.

### `executejavascript script`

Execute JavaScript

Using `executejavascript` you can inject and run a JavaScript code snippet in the currently displayed web page. The provided code will be inserted and executed in a new script tag.

### `forward`

Move forward in visited page history

When a sequence of multiple pages has been loaded, and the object has received the `back` message, the word `forward` will advance to the following page in the object's page history. `forward` functions like the 'Forward' button in a conventional web browser.

### `gotohistory index`

Navigate to a page in the browser history

If the `history` attribute has been set to a named dictionary, `gotohistory` followed by an index will navigate to the page with that index in the dictionary. The most recently visited page is stored at index 0.

### `jit_matrix ARG_NAME_0`

TEXT_HERE

### `(mouse)`

Operate the loaded page

Use the mouse (and keyboard) to interact with the page displayed by `jweb` in a locked patcher.

### `mute mute-state`

Mute audio output

`mute 1` will mute the audio output of the page; `mute 0` will unmute

### `read url`

Read URL or file

The word `read`, followed by a symbol that specifies a URL or a file pathname, will read the webpage or file and attempt to render its contents. Upon successful load of a page, two messages are sent from the object's outlet: `url`, followed the final URL which was loaded based on the provided argument; and `title`, followed by the title of the loaded page as a symbol.

### `readfile file path?`

Read a file

The word `readfile`, followed by a symbol that specifies a file pathname, will read the file and attempt to render its contents. The word `readfile` with no argument opens a file dialog to choose a file. Upon successful load of a page, two messages are sent from the object's outlet: `url`, followed the final URL which was loaded based on the provided argument; and `title`, followed by the title of the loaded page as a symbol.

### `reload ignorecache?`

Refresh the current page

The `reload` message causes the browser to refresh the current page, functioning like the 'Reload' button in a conventional web browser. The word `reload` followed by a non-zero argument will ignore the locally cached file.

## Attributes

### disablefind `(int, get/set)`

*Disable Find*

Disable Find

When enabled, the `disablefind` prevents the user from using the **Find...** command to locate text on the current page.

### history `(symbol, get/set)`

*History Dictionary Name*

History Dictionary Name

Specifies a named dictionary (`dict` object) where the browser history will be recorded, up to the number of pages set by the `historysize` attribute. Previously visited pages can be reloaded with the `gotohistory` message.

### historysize `(int, get/set)`

*History Size*

History Size

Set the size of the browser history; the default is 25 pages.

Default: `25`

### nonstandardoutletcalls `(int, get/set)`

TEXT_HERE

### rendermode `(int, get/set)`

Page rendering style

When the `rendermode` attribute is set to ‘offscreen’, `jweb` will first render to an offscreen buffer, then draw to the patcher window. This mode is slower, but useful if you need UI elements to appear in front of the `jweb` object. When set to ‘onscreen’, `jweb` will render faster, but render directly in the patcher (without using an offscreen buffer), drawing over any other UI elements. When set to 'offscreen with transparent background', the background of the `jweb` object will be rendered transparently.

Values:
- `Offscreen` — TEXT_HERE
- `Onscreen` — TEXT_HERE
- `Offscreen with Transparent Background` — TEXT_HERE

### url `(symbol, get/set)`

*Initial URL*

Initial URL

The URL of the current page

## See Also

- [web_browser](web_browser.md)
- [jweb~](jweb~.md)
- [js](js.md)
- [maxurl](maxurl.md)
