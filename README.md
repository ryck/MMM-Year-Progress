# MMM-Year-Progress

This is a module for [MagicMirror²](https://github.com/MagicMirrorOrg/MagicMirror).

This module tracks the progress of the year / month / week.

## Inspiration

- [@year_progress](https://twitter.com/year_progress?lang=en)
- [year_progress](http://progressbarserver.appspot.com/)
- [Progress Bar](https://itunes.apple.com/us/app/progress-bar/id1441939775)

## Screenshots

### Classic


| ![](/screenshots/screenshot_classic.png) |
| :------------- |
| _classic ASCII mode_ |

### Modern

| ![](/screenshots/screenshot_default.png) | ![](/screenshots/screenshot_yellow.png) |
| :------------- | :--------------- |
| _default accent_ | _yellow accent_ |

| ![](/screenshots/screenshot_green.png) | ![](/screenshots/screenshot_purple.png) |
| :------------- | :--------------- |
| _green accent_ | _purple accent_ |

## Installation

```bash
cd ~/MagicMirror/modules
git clone https://github.com/ryck/MMM-Year-Progress
```

## Update

```bash
cd ~/MagicMirror/modules/MMM-Year-Progress
git pull
```

## Config

The entry in `config.js` can include the following options:

| Option           | Description                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------- |
| `accent`         | Hex/RGB/CSS color used for the progress bars.<br><br>**Type:** `string`<br>**Default:** `#999` |
| `trackers`       | Space-separated list choosing which trackers to show (`year`, `month`, `week`). Separate each tracker with a single space, not commas.<br><br>**Type:** `string`<br>**Default:** `"year month week"` |
| `modern`         | Use the modern CSS-based progress bars (`true`) or fall back to ASCII blocks for legacy browsers (`false`). Browsers without `color-mix()` support show the modern bars in a solid accent color.<br><br>**Type:** `boolean`<br>**Default:** `false` |
| `labels`         | Show a label under each bar, right-aligned: the year (`2026`), the month name (in your MagicMirror² language) and the ISO week (`Week 50`).<br><br>**Type:** `boolean`<br>**Default:** `true` |
| `updateInterval` | How often the progress bars are redrawn (milliseconds).<br><br>**Type:** `integer`<br>**Default:** `60 * 1000` (1 minute)  |

Here is an example of an entry in `config.js`

```js
{
	module: 'MMM-Year-Progress',
	position: 'bottom_left',
	header: 'Progress',
	config: {
		accent: '#61e9f3ff',
		trackers: 'year week', // note the space-separated values
		modern: true, // set false for ASCII bars (better legacy compatibility)
		labels: true, // year / month / week label under each bar
		updateInterval: 60 * 60 * 1000,
	}
},
```

## Dependencies

- Time itself

## Thanks To...

- [Michael Teeuw](https://github.com/MichMich) for the [MagicMirror²](https://github.com/MagicMirrorOrg/MagicMirror/) framework that made this module possible.
