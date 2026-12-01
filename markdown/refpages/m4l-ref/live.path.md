# live.path

**Module:** m4l · **Category:** Live API Objects

> Navigate to objects in the Live application

`live.path` is used to navigate to Live objects on which the `live.object`, `live.observer` and `live.remote~` objects operate. The navigation is purely path-based and is independent of the objects currently present in Live (navigating to a nonexistent path will result in the message `id 0` being sent out the left and middle outputs rather than an error message). *Note: The Live API runs in the main thread in Live, and all messages to and from the API are automatically deferred.*

**Tags:** Live

## Arguments

### initial path `symbol` *(optional)*

Specify an initial path as argument to `live.path`, without any quotes.

## Messages

### `getid`

TEXT_HERE

### `getcount child-name`

Arguments: `child-name` is the name of a child of the object at the current path.

Arguments: `child-name` is the name of a child of the object at the current path. Operation: Sends a count message to the right outlet, containing the name of the child and its number of entries. Remarks: The given child must be a list. Outlet Output Example right `count *child-name* *count*` `count clip_slots 2`

### `getchildren`

Operation: Sends a list of children of the object at the current path, if any, to the right outlet.

Operation: Sends a list of children of the object at the current path, if any, to the right outlet. Remarks: The child names are the same names as used in the goto message. Outlet Output Example right `children *list-of-child-names*` `children canonical_parent clip_slots`

### `getpath`

Operation: Sends a path message with the current path to the right outlet.

Operation: Sends a path message with the current path to the right outlet. Outlet Output Example right `path *path*` `path live_set scenes 1`

### `bang, getid`

Operation: Sends the id of the object at the current path to left and middle outlets.

Operation: Sends the id of the object at the current path to left and middle outlets. Sends `id 0` if there is no object at the current path. Outlet Output Example left `id *nn*` `id 5` middle `id *nn*` `id 5`

### `path absolute-path`

Same as `goto` but limited to absolute paths that start with a root object name like `live_app`, `live_set`, `this_device` or `control_surfaces *N*`.

### `goto path`

Arguments: `*path*` is an absolute path (starts with live_app, live_set or control_surfaces *N*)

Arguments: `*path*` is an absolute path (starts with live_app, live_set or control_surfaces *N*) or a relative path, or `up` Operation: Navigates to given path and sends id of the object at that path out the left and middle outlets. If there is no object at the path, `id 0` is sent. Remarks: You cannot go to a list property, only to one of its members. invalid: `goto live_set scenes` correct: `goto live_set scenes 3` Outlet Output Example left `id *nn*` `id 5` middle `id *nn*` `id 5`

## See Also

- [JS API](JS API.md)
- [m4l/live_api_overview](m4l/live_api_overview.md)
- [m4l/live_api](m4l/live_api.md)
- [Live Object Model](Live Object Model.md)
- [live.object](live.object.md)
- [live.observer](live.observer.md)
- [live.remote~](live.remote~.md)
