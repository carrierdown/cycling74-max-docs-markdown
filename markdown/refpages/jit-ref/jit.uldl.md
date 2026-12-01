# jit.uldl

**Module:** jit · **Category:** Jitter Utilities

> Internet upload/download

The `jit.uldl` object provides asynchronous file upload and download. Download is possible from **http://**, **https://**, **ftp://**, and **file:///** URLs. Upload is only possible to **ftp://** URLs.

**Tags:** Jitter, Jitter Utilities

## Inlets

- **0**: messages in

## Outlets

- **0** (matrix): out
- **1** (matrix): dumpout

## Messages

### `abort`

Abort an upload/download

Aborts a download or upload operation in progress.

### `download URL?`

Begin downloading

Begins a download operation from the URL specified in the argument. Any data is downloaded to the default path or the directory specified by the `defaultdir` attribute. If no argument is given, download begins from the URL specified by the `url_dl` attribute. If the argument *matrix* is given, data will be downloaded to a Jitter matrix, and output via the `jit.uldl` object's left (matrix) outlet.

### `upload local-file URL?`

Begin uploading

Begins an upload operation from the local file specified by the first argument, to the URL specified in the second argument. If no second argument is given, upload is to the URL specified by the `url_ul` attribute.

## Jitter Messages

### `bang`

### `clear`

### `exportattrs`

### `exportsummary`

### `getattributes`

### `getstate`

### `importattrs`

### `jit_matrix`

### `outputmatrix`

### `summary`

## Attributes

### defaultdir `(symbol, get/set)`

Default download directory

The default download directory (default = default path)

### convert `(int, get/set)`

Convert line breaks to Macintosh-style line breaks

When the flag is set (the default), the `jit.uldl` object will convert the line breaks in downloaded data (DOS or Unix-style) to Macintosh-style line breaks.

### dir_list `(int, get/set)`

List remote directories flag

List remote directories flag (FTP-only, default = 0) When the flag is set, the `jit.uldl` object will attempt to list the contents of a remote directory, if the URL specifies one. This feature is only available for FTP URLs. WINDOWS USERS: This functionality is not currently available.

### dirlist `(int, get/set)`

List remote directories flag

List remote directories flag (FTP-only, default = 0) Duplicates the functionality of the dir_list attribute.

### passive `(int, get/set)`

FTP passive mode flag

When the flag is set (the default) FTP connections will be made using passive mode.

### password `(symbol, get/set)`

Password, if required

The password, if required

### percent `(int, get/set)`

Upload/download percent report flag

Upload/download percent report flag (default = 0) When the flag is set, the periodic indications of a download operation's progress (as a floating point number between 0 and 1) are reported from the right outlet.

### report `(int, get/set)`

Upload/download status report flag

The upload/download status report flag (default = 0) When the flag is set, periodic status data is sent out the right outlet during data transfer operations.

### url_dl `(symbol, get/set)`

Download URL

The download URL (default = [none])

### url_ul `(symbol, get/set)`

Upload URL

The upload URL (default = [none])

### urldl `(symbol, get/set)`

Download URL

The download URL (default = [none])

### urlul `(symbol, get/set)`

Upload URL

The upload URL (default = [none])

### username `(symbol, get/set)`

Username, if needed for upload and download

The username, if needed for upload and download (default = [none])

## See Also

- [jit.qt.movie](jit.qt.movie.md)
- [jit.textfile](jit.textfile.md)
