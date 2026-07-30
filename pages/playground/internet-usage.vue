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
			<UFormField label="Country">
				<USelectMenu
					class="w-64"
					v-model="selectedCountry"
					:items="countries"
					icon="i-heroicons-flag"
					placeholder="Select a country..."
					:search-input="{ placeholder: 'Search countries...' }"
				/>
			</UFormField>

			<UFormField label="Continent">
				<USelectMenu
					class="w-64"
					v-model="selectedContinent"
					:items="continents"
					icon="i-heroicons-globe-europe-africa"
					placeholder="Select a continent..."
					:search-input="{ placeholder: 'Search continents...' }"
				/>
			</UFormField>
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

watch(selectedCountry, async () => {
	const rawData = data.filter((d) => d.name === selectedCountry.value);
	const visData: DataPointVisualization[] = [];
	rawData.forEach((myData: CountryData) => {
		if (myData.name == selectedCountry.value) {
			myData.years.forEach((myYears) => {
				const entry: DataPointVisualization = {
					year: 0,
					lifeSatisfaction: 0,
					gdp: 0,
					internetUsage: 0,
				};
				if (myYears.year != null) {
					entry.year = myYears.year;
				}
				if (myYears.lifeSatisfaction != null) {
					entry.lifeSatisfaction = myYears.lifeSatisfaction;
				}
				if (myYears.gdp != null) {
					entry.gdp = myYears.gdp;
				}
				if (myYears.internetUsage != null) {
					entry.internetUsage = myYears.internetUsage;
				}
				visData.push(entry);
			});
		}
	});

	const dataStats: DataStats | undefined = getDataStats(visData);
	if (dataStats == undefined) {
		loadError.value = `No data available for ${selectedCountry.value || "the selected country"}.`;
		return;
	}
	loadError.value = "";
	updateChartData(visData, dataStats);
});

watch(selectedContinent, async () => {
	// Continent filtering isn't implemented yet — see currentChallenges below.
});

interface DataPointVisualization {
	year: number;
	lifeSatisfaction: number;
	gdp: number;
	internetUsage: number;
}

interface DataStats {
	yearMin: number;
	yearMax: number;
	lifeSatisfactionMin: number;
	lifeSatisfactionMax: number;
	gdpMin: number;
	gdpMax: number;
	internetUsageMin: number;
	internetUsageMax: number;
}

const getDataStats = (myData: DataPointVisualization[]) => {
	const yearMax = d3.greatest(myData, (d) => d.year);
	const yearMin = d3.least(myData, (d) => d.year);
	const lifeSatisfactionMin = d3.least(myData, (d) => d.lifeSatisfaction);
	const lifeSatisfactionMax = d3.greatest(myData, (d) => d.lifeSatisfaction);
	const gdpMax = d3.greatest(myData, (d) => d.gdp);
	const gdpMin = d3.least(myData, (d) => d.gdp);
	const internetUsageMax = d3.greatest(myData, (d) => d.internetUsage);
	const internetUsageMin = d3.least(myData, (d) => d.internetUsage);

	if (
		yearMin == undefined ||
		yearMax == undefined ||
		lifeSatisfactionMin == undefined ||
		lifeSatisfactionMax == undefined ||
		gdpMin == undefined ||
		gdpMax == undefined ||
		internetUsageMin == undefined ||
		internetUsageMax == undefined
	) {
		return;
	}

	const dataStats: DataStats = {
		yearMin: yearMin.year,
		yearMax: yearMax.year,
		lifeSatisfactionMin: lifeSatisfactionMin.lifeSatisfaction,
		lifeSatisfactionMax: lifeSatisfactionMax.lifeSatisfaction,
		gdpMin: gdpMin.gdp,
		gdpMax: gdpMax.gdp,
		internetUsageMin: internetUsageMin.internetUsage,
		internetUsageMax: internetUsageMax.internetUsage,
	};

	return dataStats;
};

// Three independent metrics (GDP, life satisfaction, internet usage) used to
// share one plot with three overlaid y-scales — a dual/triple-axis chart
// invites false correlation between unrelated scales. Each metric now gets
// its own single-axis small multiple on a shared x (year) scale instead.
interface MetricDef {
	label: string;
	accessor: (d: DataPointVisualization) => number;
	maxValue: number;
}

const updateChartData = async (
	data: DataPointVisualization[],
	dataStats: DataStats
) => {
	if (!chart.value) {
		return;
	}

	// Keep only one chart instance when filters change.
	d3.select(chart.value).selectAll("svg").remove();

	const metrics: MetricDef[] = [
		{
			label: "GDP per Capita",
			accessor: (d) => d.gdp,
			maxValue: dataStats.gdpMax + 100,
		},
		{
			label: "Happiness and Life Satisfaction",
			accessor: (d) => d.lifeSatisfaction,
			maxValue: dataStats.lifeSatisfactionMax + 2,
		},
		{
			label: "Internet Usage (% of Population)",
			accessor: (d) => d.internetUsage,
			maxValue: dataStats.internetUsageMax + 5,
		},
	];

	// Declare the chart dimensions and margins.
	const width = 928;
	const marginTop = 36;
	const marginRight = 30;
	const marginLeft = 56;
	const plotHeight = 130;
	const plotGap = 40;
	const xAxisHeight = 26;
	const height =
		marginTop + metrics.length * plotHeight + (metrics.length - 1) * plotGap + xAxisHeight;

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

		const y = d3
			.scaleLinear()
			.domain([0, metric.maxValue])
			.range([plotTop + plotHeight, plotTop])
			.nice();

		const line = d3
			.line<DataPointVisualization>()
			.x((d) => x(d.year))
			.y((d) => y(metric.accessor(d)));

		svg.append("text")
			.attr("x", marginLeft)
			.attr("y", plotTop - 10)
			.attr("fill", CHART_TEXT_SECONDARY)
			.attr("text-anchor", "start")
			.attr("style", "font-size: 12px; font-weight: 600;")
			.text(metric.label);

		svg.append("g")
			.attr("transform", `translate(${marginLeft},0)`)
			.call(d3.axisLeft(y).ticks(4))
			.call((g) => g.select(".domain").remove());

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
	});
};

onMounted(async () => {
	await composeData();
	fillSelects();
	//updateChartData(data);
});

const composeData = async () => {
	const dataInternetUsage = await d3.csv(
		"/data/UNdata_Export_20240623_internet-usage.csv"
	);
	const dataLifeSatisfaction = await d3.csv(
		"/data/happiness-cantril-ladder.csv"
	);
	const dataGDP = await d3.csv("/data/UNdata_Export_20240723_gdp.csv");

	// create data years array from 1990 to 2022
	const emptyYears: YearValue[] = [];

	d3.range(1990, 2023).forEach((d) => {
		emptyYears.push({ year: d });
	});

	let countriesNames: string[] = dataInternetUsage
		.map((d) => d["Country or Area"])
		.filter((d): d is string => d !== undefined);
	//remove duplicates
	countriesNames = [...new Set(countriesNames)];

	// fill data with countries
	countriesNames.forEach((d) => {
		data.push(new CountryData(d, structuredClone(emptyYears)));
	});

	// fill data with values
	data.forEach((d) => {
		dataInternetUsage.forEach((d2) => {
			if (d.name === d2["Country or Area"]) {
				const yearNumber = Number(d2.Year);
				d.years.forEach((yearEntry) => {
					if (
						yearEntry.year === yearNumber &&
						d2.Value !== undefined
					) {
						yearEntry.internetUsage = +d2.Value;
					}
				});
			}
		});

		dataLifeSatisfaction.forEach((d2) => {
			if (d.name === d2["Country or Area"]) {
				const yearNumber = Number(d2.Year);
				d.years.forEach((yearEntry) => {
					if (
						yearEntry.year === yearNumber &&
						d2.Value !== undefined
					) {
						yearEntry.lifeSatisfaction = +d2.Value;
					}
				});
			}
		});

		dataGDP.forEach((d2) => {
			if (d.name === d2["Country or Area"]) {
				const yearNumber = Number(d2.Year);
				d.years.forEach((yearEntry) => {
					if (
						yearEntry.year === yearNumber &&
						d2.Value !== undefined
					) {
						yearEntry.gdp = +d2.Value;
					}
				});
			}
		});
	});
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
