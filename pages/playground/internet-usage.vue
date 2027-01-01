<template>
	<div class="container">
		<h1>Percentage of individuals using the internet</h1>
		<p>
			D3 experiments to visualize the percentage of individuals using the
			internet from UN data (<a
				href="http://data.un.org/Data.aspx?d=ITU&f=ind1Code%3aI99H#ITU"
				target="_blank"
				>http://data.un.org/Data.aspx?d=ITU&f=ind1Code%3aI99H#ITU</a
			>
			&
			<a
				href="http://data.un.org/Data.aspx?q=gdp&d=SNAAMA&f=grID%3a101%3bcurrID%3aUSD%3bpcFlag%3a1"
				target="_blank"
				>http://data.un.org/Data.aspx?q=gdp&d=SNAAMA&f=grID%3a101%3bcurrID%3aUSD%3bpcFlag%3a1</a
			>) and
			<a
				href="https://ourworldindata.org/happiness-and-life-satisfaction"
				target="_blank"
				>https://ourworldindata.org/happiness-and-life-satisfaction</a
			>
		</p>

		<div class="current-challenges">
			<h2>TODOS:</h2>
			<div v-for="challenge in currentChallenges" :key="challenge.name">
				<div
					class="challenge-item"
					:class="{ 'challenge-item-done': challenge.done }"
				>
					{{ challenge.name }}
				</div>
				<div class="challenge-description" v-if="challenge.description">
					{{ challenge.description }}
				</div>
			</div>
		</div>

		<h2>Chart</h2>
		<div class="filters">
			<div>
				<label class="form-label" for="country-select">Country</label>
				<select
					id="country-select"
					v-model="selectedCountry"
					class="form-select"
				>
					<option v-for="name in countries" :key="name" :value="name">
						{{ name }}
					</option>
				</select>
			</div>

			<div>
				<label class="form-label" for="continent-select"
					>Continent</label
				>
				<select
					id="continent-select"
					v-model="selectedContinent"
					class="form-select"
				>
					<option v-for="name in continents" :key="name">
						{{ name }}
					</option>
				</select>
			</div>
		</div>

		<p v-if="loadError" class="load-error">{{ loadError }}</p>
		<div class="scene-container">
			<div ref="chart"></div>
		</div>
	</div>
</template>

<script setup lang="ts">
import * as d3 from "d3";
import { onMounted, ref, watch } from "vue";

import {
	CountryData,
	type YearValue,
} from "@/components/playground/types/dataInterfaces";
import { CHART_PRIMARY, CHART_TEXT_SECONDARY } from "@/utils/chartTokens";

const chart = ref<HTMLElement | null>(null);
const countries = ref<string[]>([]);
const continents = ref<string[]>([]);
const selectedCountry = ref<string>("");
const selectedContinent = ref<string>("");
const loadError = ref<string>("");

interface Challenge {
	name: string;
	description?: string;
	done: boolean;
}

const currentChallenges: Challenge[] = [];
currentChallenges.push({
	name: "add labels to the chart (scales and lines)",
	done: true,
});
currentChallenges.push({
	name: "style the chart title (= country name)",
	done: true,
});
currentChallenges.push({ name: "add a legend", done: false });
currentChallenges.push({ name: "add a tooltip", done: false });
currentChallenges.push({ name: "add a filter", done: false });
currentChallenges.push({
	name: "implement continents functionality",
	done: false,
});

const data: CountryData[] = [];

watch(selectedCountry, () => {
	const country = data.find((d) => d.name === selectedCountry.value);
	if (country) updateChartData(country.years);
});

watch(selectedContinent, async () => {
	// Continent filtering isn't implemented yet — see currentChallenges below.
});

// Three independent metrics (GDP, life satisfaction, internet usage) used to
// share one plot with three overlaid y-scales — a dual/triple-axis chart
// invites false correlation between unrelated scales. Each metric now gets
// its own single-axis small multiple on a shared x (year) scale instead.
interface MetricDef {
	label: string;
	// undefined = no value reported for that year, which is not the same as 0
	accessor: (d: YearValue) => number | undefined;
	/** Room above the highest value. */
	headroom: number;
}

const metrics: MetricDef[] = [
	{ label: "GDP per Capita", accessor: (d) => d.gdp, headroom: 100 },
	{
		label: "Happiness and Life Satisfaction",
		accessor: (d) => d.lifeSatisfaction,
		headroom: 2,
	},
	{
		label: "Internet Usage (% of Population)",
		accessor: (d) => d.internetUsage,
		headroom: 5,
	},
];

const updateChartData = (data: YearValue[]) => {
	if (!chart.value) {
		return;
	}

	// Keep only one chart instance when filters change.
	d3.select(chart.value).selectAll("svg").remove();

	// Declare the chart dimensions and margins.
	const width = 928;
	const marginTop = 60;
	const marginRight = 30;
	const marginLeft = 56;
	const plotHeight = 130;
	const plotGap = 40;
	const xAxisHeight = 26;
	const height =
		marginTop +
		metrics.length * plotHeight +
		(metrics.length - 1) * plotGap +
		xAxisHeight;

	// Create the SVG container.
	const svg = d3
		.select(chart.value)
		.append("svg")
		.attr("viewBox", `0 0 ${width} ${height}`)
		.attr("style", "max-width: 100%; height: auto;");

	svg.append("text")
		.attr("x", marginLeft)
		.attr("y", 22)
		.attr("fill", "currentColor")
		.attr("text-anchor", "start")
		.attr("style", "font-size: 22px; font-weight: 600;")
		.text(selectedCountry.value || "");

	const yearMin = 1990;
	const yearMax = 2025;

	// Shared x (year) scale — every subplot reads off the same axis.
	const x = d3
		.scaleLinear()
		.domain([yearMin, yearMax])
		.range([marginLeft, width - marginRight])
		.nice();

	metrics.forEach((metric, i) => {
		const plotTop = marginTop + i * (plotHeight + plotGap);
		const isPresent = (d: YearValue | undefined) =>
			d !== undefined && metric.accessor(d) !== undefined;
		const maxValue = d3.max(data, metric.accessor);

		const y = d3
			.scaleLinear()
			.domain([0, (maxValue ?? 0) + metric.headroom])
			.range([plotTop + plotHeight, plotTop])
			.nice();

		const line = d3
			.line<YearValue>()
			.defined(isPresent)
			.x((d) => x(d.year))
			.y((d) => y(metric.accessor(d) ?? 0));

		svg.append("text")
			.attr("x", marginLeft)
			.attr("y", plotTop - 10)
			.attr("fill", CHART_TEXT_SECONDARY)
			.attr("text-anchor", "start")
			.attr("style", "font-size: 12px; font-weight: 600;")
			.text(metric.label);

		if (maxValue === undefined) {
			svg.append("text")
				.attr("x", marginLeft)
				.attr("y", plotTop + plotHeight / 2)
				.attr("fill", CHART_TEXT_SECONDARY)
				.attr("style", "font-size: 12px;")
				.text("No data for this country in the source dataset.");
		} else {
			svg.append("g")
				.attr("transform", `translate(${marginLeft},0)`)
				.call(d3.axisLeft(y).ticks(4))
				.call((g) => g.select(".domain").remove());
		}

		if (i === metrics.length - 1) {
			svg.append("g")
				.attr("transform", `translate(0,${plotTop + plotHeight})`)
				.call(d3.axisBottom(x).tickFormat((d) => String(d)));
		}

		svg.append("path")
			.datum(data)
			.attr("fill", "none")
			.attr("stroke", CHART_PRIMARY)
			.attr("stroke-width", 1.5)
			.attr("d", line);

		// A year without neighbours has no line segment, so mark it with a dot.
		svg.append("g")
			.selectAll("circle")
			.data(
				data.filter(
					(d, j) =>
						isPresent(d) &&
						!isPresent(data[j - 1]) &&
						!isPresent(data[j + 1])
				)
			)
			.join("circle")
			.attr("cx", (d) => x(d.year))
			.attr("cy", (d) => y(metric.accessor(d) ?? 0))
			.attr("r", 2)
			.attr("fill", CHART_PRIMARY);
	});
};

onMounted(async () => {
	try {
		await composeData();
	} catch {
		loadError.value = "Could not load the data. Please reload the page.";
		return;
	}
	fillSelects();
});

// The three sources name some countries differently. Maps the names used by
// the GDP and life-satisfaction files to the one in the internet-usage file.
// Tanzania's GDP is left out on purpose: the UN reports its mainland and
// Zanzibar separately, and neither figure stands for the whole country.
const COUNTRY_ALIASES: Record<string, string> = {
	Bolivia: "Bolivia (Plurinational State of)",
	"China (mainland)": "China",
	"China, Hong Kong SAR": "China, Hong Kong Special Administrative Region",
	"Hong Kong": "China, Hong Kong Special Administrative Region",
	Congo: "Congo (Republic of the)",
	"Cote d'Ivoire": "Côte d'Ivoire",
	Curaçao: "Curacao",
	Czechia: "Czech Republic",
	"Democratic Republic of Congo": "Democratic Republic of the Congo",
	"Former Netherlands Antilles": "Netherland Antilles",
	Iran: "Iran (Islamic Republic of)",
	"Iran, Islamic Republic of": "Iran (Islamic Republic of)",
	"Kingdom of Eswatini": "Eswatini",
	Laos: "Lao People's Democratic Republic",
	"Micronesia (Federated States of)": "Micronesia",
	Nepal: "Nepal (Republic of)",
	Netherlands: "Netherlands (Kingdom of the)",
	Palestine: "State of Palestine",
	"Republic of Korea": "Korea (Republic  of)",
	"South Korea": "Korea (Republic  of)",
	"Republic of Moldova": "Moldova",
	"Republic of North Macedonia": "North Macedonia",
	Russia: "Russian Federation",
	Syria: "Syrian Arab Republic",
	Turkey: "Türkiye",
	"United Kingdom of Great Britain and Northern Ireland": "United Kingdom",
	"Venezuela (Bolivarian Republic of)": "Venezuela",
	Vietnam: "Viet Nam",
};

type Metric = Exclude<keyof YearValue, "year">;

const composeData = async () => {
	const [internetUsage, lifeSatisfaction, gdp] = await Promise.all([
		d3.csv("/data/UNdata_Export_20240623_internet-usage.csv"),
		d3.csv("/data/happiness-cantril-ladder.csv"),
		d3.csv("/data/UNdata_Export_20240723_gdp.csv"),
	]);

	const byCountry = new Map<string, Map<number, YearValue>>();
	for (const row of internetUsage) {
		const name = row["Country or Area"];
		if (!name || byCountry.has(name)) continue;
		byCountry.set(
			name,
			new Map(d3.range(1990, 2023).map((year) => [year, { year }]))
		);
	}

	const fill = (rows: d3.DSVRowArray<string>, metric: Metric) => {
		for (const row of rows) {
			const source = row["Country or Area"] ?? "";
			const country =
				byCountry.get(source) ??
				byCountry.get(COUNTRY_ALIASES[source] ?? "");
			const entry = country?.get(Number(row.Year));
			// An empty cell is a missing value, but Number("") would be 0
			if (entry && row.Value?.trim()) entry[metric] = Number(row.Value);
		}
	};
	fill(internetUsage, "internetUsage");
	fill(lifeSatisfaction, "lifeSatisfaction");
	fill(gdp, "gdp");

	for (const [name, years] of byCountry) {
		data.push(new CountryData(name, [...years.values()]));
	}
};

const fillSelects = () => {
	data.map((d) => countries.value.push(d.name));

	const continentsNames: string[] = [
		"Africa",
		"Europe",
		"North America",
		"Central America",
		"Caribbean",
		"South America",
		"Oceania",
		"Asia",
	];
	continentsNames.map((d) => continents.value.push(d));

	if (countries.value.length > 0) {
		selectedCountry.value = countries.value[0] ?? "";
	}

	if (continents.value.length > 0) {
		selectedContinent.value = continents.value[0] ?? "";
	}
};

const continentAfrica = [
	"Angola",
	"Algeria",
	"Benin",
	"Botswana",
	"Burkina Faso",
	"Burundi",
	"Cameroon",
	"Cabo Verde",
	"Central African Republic",
	"Chad",
	"Comoros",
	"Congo (Republic of the)",
	"Côte d'Ivoire",
	"Democratic Republic of the Congo",
	"Djibouti",
	"Egypt",
	"Equatorial Guinea",
	"Eritrea",
	"Eswatini",
	"Ethiopia",
	"Gabon",
	"Gambia",
	"Ghana",
	"Guinea",
	"Guinea-Bissau",
	"Kenya",
	"Lesotho",
	"Liberia",
	"Libya",
	"Madagascar",
	"Malawi",
	"Mali",
	"Mauritania",
	"Mauritius",
	"Mayotte",
	"Morocco",
	"Mozambique",
	"Namibia",
	"Niger",
	"Nigeria",
	"Reunion",
	"Rwanda",
	"Sao Tome and Principe",
	"Senegal",
	"Seychelles",
	"Sierra Leone",
	"Somalia",
	"South Africa",
	"South Sudan",
	"Sudan",
	"Swaziland",
	"Tanzania",
	"Togo",
	"Tunisia",
	"Uganda",
	"Western Sahara",
	"Zambia",
	"Zimbabwe",
];

const continentEurope = [
	"Albania",
	"Andorra",
	"Armenia",
	"Austria",
	"Azerbaijan",
	"Belarus",
	"Belgium",
	"Bosnia and Herzegovina",
	"Bulgaria",
	"Croatia",
	"Czech Republic",
	"Denmark",
	"Estonia",
	"Faroe Islands",
	"Finland",
	"France",
	"Germany",
	"Gibralatar",
	"Greece",
	"Hungary",
	"Iceland",
	"Ireland",
	"Italy",
	"Latvia",
	"Liechtenstein",
	"Lithuania",
	"Luxembourg",
	"Malta",
	"Moldova",
	"Monaco",
	"Montenegro",
	"Netherlands",
	"North Macedonia",
	"Norway",
	"Poland",
	"Portugal",
	"Romania",
	"Russian Federation",
	"San Marino",
	"Serbia",
	"Slovakia",
	"Slovenia",
	"Spain",
	"Sweden",
	"Switzerland",
	"Ukraine",
	"United Kingdom",
	"Vatican",
];

const continentNorthernAmerica = [
	"Bermuda",
	"Canada",
	"Greenland",
	"Saint Pierre and Miquelon",
	"United States",
];

const continentCentralAmerica = [
	"Belize",
	"Costa Rica",
	"El Salvador",
	"Guatemala",
	"Honduras",
	"Mexico",
	"Nicaragua",
	"Panama",
];

const continentCaribbean = [
	"Anguilla",
	"Antigua and Barbuda",
	"Aruba",
	"Bahamas",
	"Barbados",
	"British Virgin Islands",
	"Cayman Islands",
	"Cuba",
	"Curacao",
	"Dominica",
	"Dominican Republic",
	"Grenada",
	"Guadeloupe",
	"Haiti",
	"Jamaica",
	"Martinique",
	"Montserrat",
	"Puerto Rico",
	"Saint Kitts and Nevis",
	"Saint Lucia",
	"Saint Vincent and the Grenadines",
	"Trinidad and Tobago",
	"Turks and Caicos Islands",
	"United States Virgin Islands",
];

const continentSouthAmerica = [
	"Argentina",
	"Bolivia",
	"Brazil",
	"Chile",
	"Colombia",
	"Ecuador",
	"Falkland (Malvinas) Islands",
	"French Guiana",
	"Guyana",
	"Paraguay",
	"Peru",
	"Suriname",
	"Uruguay",
	"Venezuela",
];

const continentOceania = [
	"Australia",
	"Cook Islands",
	"Fiji",
	"French Polynesia",
	"Guam",
	"Kiribati",
	"Marshall Islands",
	"Micronesia",
	"Nauru",
	"New Caledonia",
	"New Zealand",
	"Niue",
	"Northern Marianas",
	"Palau",
	"Papua New Guinea",
	"Samoa",
	"Solomon Islands",
	"Tokelau",
	"Tonga",
	"Tuvalu",
	"Vanuatu",
	"Wallis and Futuna",
];

const continentAsia = [
	"Afghanistan",
	"Armenia",
	"Azerbaijan",
	"Bahrain",
	"Bangladesh",
	"Bhutan",
	"Brunei Darussalam",
	"Cambodia",
	"China",
	"China, Hong Kong Special Administrative Region",
	"China, Macao Special Administrative Region",
	"Cyprus",
	"Democratic People's Republic of Korea",
	"East Timor",
	"Georgia",
	"India",
	"Indonesia",
	"Iran (Islamic Republic of)",
	"Iraq",
	"Israel",
	"Japan",
	"Jordan",
	"Kazakhstan",
	"Korea (Republic of)",
	"Kuwait",
	"Kyrgyzstan",
	"Lao People's Democratic Republic",
	"Lebanon",
	"Malaysia",
	"Maldives",
	"Mongolia",
	"Myanmar",
	"Nepal",
	"Oman",
	"Pakistan",
	"Philippines",
	"Qatar",
	"Russia",
	"Saudi Arabia",
	"Singapore",
	"Sri Lanka",
	"State of Palestine",
	"Syrian Arab Republic",
	"Tajikistan",
	"Thailand",
	"Timor-Leste",
	"Türkiye",
	"Turkmenistan",
	"United Arab Emirates",
	"Uzbekistan",
	"Viet Nam",
	"Yemen",
];
</script>

<style scoped lang="scss">
.load-error {
	color: $secondary;
	font-size: 0.9rem;
}
.filters {
	display: flex;
	flex-direction: row;
	flex-wrap: wrap;
	gap: 1rem;
	margin-bottom: 2rem;
}
.challenge-item {
	display: flex;
	flex-direction: row;
	justify-content: space-between;
	align-items: center;
	margin-bottom: 1rem;
	border-bottom: 1px solid $primary;
}
.challenge-item-done {
	text-decoration: line-through;
}
</style>
