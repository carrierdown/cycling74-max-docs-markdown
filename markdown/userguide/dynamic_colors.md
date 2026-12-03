---
title: "Dynamic Colors"
description: "Dynamic colors automatically follow the active Max theme, so your interface can update its colors in different contexts."
---

# Dynamic Colors

**Dynamic Colors** automatically follow the active Max color theme, rather than remainining fixed. An object or a patcher can have a **Fixed Color**, like `1.0, 0.0, 1.0, 1.0`, which will not change when the current [**Color Theme**](./color_themes.md) changes. However, a color can also be specified by name. In this case, the actual color as it appears on screen is dynamic, and will change when the current color theme changes. You can get and set colors in the current theme using the [themecolor](/reference/themecolor) object. You can also get dynamic colors using JavaScript.

## Max for Live

By default, dynamic colors are disabled for most Max objects, but are enabled for most Max for Live objects. When used in Max for Live, the dynamic colors of the Live category follow the active Live color theme as chosen in Live's Preferences. The Live dynamic colors and their values are also listed in the [live.colors](/reference/live.colors) object's help patcher.

## Selecting a Dynamic Color

### Using the Inspector

To set a dynamic color, open the [Inspector](./inspector.md) for an object and find the color attribute you want to change. Click in the value column to open the color picker. Select the *Dynamic* tab at the top of the color picker.

![](../../userguide/images/6d2ea34ff82e8bd5c05f924468b1f910_826.webp)

Click the drop-down menu above the color swatch. From here you can select a color based on its dynamic color name. The first dropdown groups colors by category (e.g. Max Theme Colors, Inlet + Outlet), while the second dropdown lets you pick a specific color.

Hold `alt` (Windows) or `Option` (macOS) while clicking the dropdown to display the full range of available dynamic colors.

![](../../userguide/images/24e3d55aec9675ad8a3c655b5f00b491_582.webp)

*Dynamic color picker showing the colors for Inlets + Outlets*

### Using a Message

Send an object a message like `elementcolor "Hot Inlet Circle Color"` to set the value of that attribute to a dynamic color. Since the name of a dynamic color might be multiple words, you may need to enclose the name of the dynamic color in quotes.

![](../../userguide/images/9d001fb3dc9d9cedb038758dda36cabc_532.webp)

*Someone set the elementcolor of this slider to be the same as a hot inlet.*

A full overview of all Dynamic colors and their names can be found in the "view all" tab of the [themecolor](/reference/themecolor) object help patcher.

## Accessing Dynamic Colors from JavaScript

Inside a JavaScript object like [v8](/reference/v8), [v8ui](/reference/v8ui), or [v8.codebox](/reference/v8.codebox), you can access dynamic colors using the [max.getcolor](https://appdocs.cycling74.com/apiref/js/max#getcolor) function. For example, `max.getcolor(“live_lcd_bg”)` will return the color associated with the *LCD Background* color. If you're using this color with a [custom UI object](./custom_ui_objects.md), it's recommended to fetch this color in your `paint()` method. Since `paint()` is called automatically whenever the theme changes, this guaranetees that your `paint()` function will always be called with up-to-date colors from the current theme.

It's also possible to set the value of a dynamic color in the current theme using the [max.setcolor](https://appdocs.cycling74.com/apiref/js/max#setcolor) function. You could use this function to update the current theme dynamically. Note that this function is only available in **v8**.

The JavaScript API [max.getcolor](https://appdocs.cycling74.com/apiref/js/max#getcolor) and [max.setcolor](https://appdocs.cycling74.com/apiref/js/max#setcolor) functions use theme color *ids*, while the [themecolor](/reference/themecolor) object uses theme color display names.

## Limitations

Dynamic colors do not work with [styles](./styles.md). Choosing a style to override a color will not shut off dynamic colors, and dynamic colors can not yet reliably be part of a style.
