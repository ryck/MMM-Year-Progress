/* MagicMirror² Module: MMM-Year-Progress
 *
 * By Ricardo Gonzalez https://github.com/ryck/MMM-Year-Progress
 * MIT Licensed.
 */
Module.register("MMM-Year-Progress", {
	defaults: {
		accent: "#999",
		updateInterval: 60 * 1 * 1000, // Every minute
		trackers: "year month week",
		modern: false,
		labels: true,
	},
	start() {
		this.updateTimer = null;
		this.updateDom(0);
		this.scheduleDomUpdate();
	},

	scheduleDomUpdate() {
		const interval = Math.max(this.config.updateInterval, 1000);
		if (this.updateTimer) {
			clearInterval(this.updateTimer);
		}
		this.updateTimer = setInterval(() => this.updateDom(), interval);
	},
	suspend() {
		clearInterval(this.updateTimer);
		this.updateTimer = null;
	},

	resume() {
		this.updateDom();
		this.scheduleDomUpdate();
	},

	getStyles() {
		return ["MMM-Year-Progress.css"];
	},

	getTranslations() {
		return {
			en: "translations/en.json",
			es: "translations/es.json",
			de: "translations/de.json",
			fr: "translations/fr.json",
		};
	},
	//Define header for module.
	getHeader() {
		return this.data.header;
	},
	// Override dom generator.
	getDom() {
		const wrapper = document.createElement("div");
		wrapper.className = "progress-bar";
		wrapper.style.setProperty(
			"--mmm-year-progress-accent",
			this.config.accent || this.defaults.accent,
		);

		const dataTable = document.createElement("table");
		this.collectProgressData().forEach((rowData) => {
			dataTable.appendChild(this.buildRow(rowData));
		});

		wrapper.appendChild(dataTable);
		return wrapper;
	},

	collectProgressData() {
		const today = new Date();
		const year = today.getFullYear();
		const month = today.getMonth();
		const msPerDay = 24 * 60 * 60 * 1000;
		const startOfYear = new Date(year, 0, 1);
		// Math.round absorbs the ±1h DST shift between local midnights
		const dayOfYear =
			Math.round((new Date(year, month, today.getDate()) - startOfYear) / msPerDay) + 1;
		const daysInYear = Math.round((new Date(year + 1, 0, 1) - startOfYear) / msPerDay);
		const daysInMonth = new Date(year, month + 1, 0).getDate();
		const weekLength = 7;
		const locale = this.getLocale();
		const monthName = today.toLocaleString(locale, { month: "long" });
		const trackerData = {
			year: {
				type: "year",
				current: dayOfYear,
				total: daysInYear,
				label: String(year),
			},
			month: {
				type: "month",
				current: today.getDate(),
				total: daysInMonth,
				label: monthName.charAt(0).toLocaleUpperCase(locale) + monthName.slice(1),
			},
			week: {
				type: "week",
				current: today.getDay() || 7, // ISO weekday: Monday = 1, Sunday = 7
				total: weekLength,
				label: this.translate("WEEK", { week: this.getISOWeek(today) }),
			},
		};

		return this.getEnabledTrackers()
			.map((type) => trackerData[type])
			.filter(Boolean);
	},

	/**
	 * MagicMirror² leaves `locale` free-form: skip empty or invalid values (e.g. "", "en_GB")
	 * instead of letting Intl throw a RangeError
	 * @returns {string|undefined} A locale Intl accepts, or undefined for the system default
	 */
	getLocale() {
		for (const candidate of [config.locale, config.language]) {
			const locale = String(candidate ?? "").replace(/_/g, "-");
			try {
				if (locale && Intl.DateTimeFormat.supportedLocalesOf(locale).length) {
					return locale;
				}
			} catch {
				// invalid tag, try the next candidate
			}
		}
		return undefined;
	},

	/**
	 * ISO 8601 week number (weeks start on Monday, week 1 contains the first Thursday)
	 * @param {Date} date - Local date
	 * @returns {number} Week number (1-53)
	 */
	getISOWeek(date) {
		const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
		d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
		const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
		return Math.ceil(((d - yearStart) / (24 * 60 * 60 * 1000) + 1) / 7);
	},

	getEnabledTrackers() {
		const defaults = ["year", "month", "week"];
		const configured =
			this.config.trackers ?? this.defaults.trackers ?? defaults;
		let tokens;
		if (Array.isArray(configured)) {
			tokens = configured;
		} else if (typeof configured === "string") {
			tokens = configured.split(/\s+/);
		} else {
			tokens = defaults;
		}
		const normalized = Array.from(
			new Set(
				tokens
					.map((token) => token?.toString().trim().toLowerCase())
					.filter(Boolean),
			),
		);
		const valid = normalized.filter((token) => defaults.includes(token));
		return valid.length ? valid : defaults;
	},

	buildRow(data) {
		const row = document.createElement("tr");
		const percent = this.calculatePercent(data.current, data.total);
		const barClass = this.config.modern ? "modern" : "classic";
		const barContent = this.renderBarWithLabel(percent, data);

		row.appendChild(
			this.buildCell(
				`data numbers ${data.type}`,
				`${data.current}/${data.total}`,
			),
		);
		row.appendChild(
			this.buildCell(`data bar ${data.type} ${barClass}`, barContent),
		);
		row.appendChild(this.buildCell(`data percent ${data.type}`, `${percent}%`));

		return row;
	},

	buildCell(className, value) {
		const cell = document.createElement("td");
		cell.className = className;
		if (value instanceof Node) {
			cell.appendChild(value);
		} else {
			cell.textContent = value;
		}
		return cell;
	},

	renderBarWithLabel(percent, data) {
		const bar = this.renderBar(percent, data.type);
		if (!this.config.labels) {
			return bar;
		}
		// The wrapper shrinks to the bar's width, so the right-aligned label ends where the bar ends
		const wrapper = document.createElement("div");
		wrapper.className = "bar-wrap";
		const barLine = document.createElement("div");
		barLine.append(bar);
		const label = document.createElement("div");
		label.className = "progress-label xsmall dimmed";
		label.textContent = data.label;
		wrapper.append(barLine, label);
		return wrapper;
	},

	renderBar(percent, type) {
		return this.config.modern
			? this.renderModernBar(percent, type)
			: this.renderAsciiBar(percent);
	},

	renderModernBar(percent, type) {
		const track = document.createElement("div");
		track.className = `progress-track ${type || ""}`.trim();
		track.setAttribute("role", "progressbar");
		track.setAttribute("aria-valuenow", percent);
		track.setAttribute("aria-valuemin", "0");
		track.setAttribute("aria-valuemax", "100");

		const fill = document.createElement("div");
		fill.className = "progress-fill";
		fill.style.width = `${percent}%`;

		track.appendChild(fill);
		return track;
	},

	renderAsciiBar(percent) {
		let bar = "";
		for (let i = 5; i <= 100; i += 5) {
			bar += i <= percent ? "▓" : "░";
		}
		return bar;
	},

	calculatePercent(current, total) {
		if (!total) {
			return 0;
		}
		return Math.max(0, Math.min(100, Math.round((current / total) * 100)));
	},
});
