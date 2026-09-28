const countriesUrl = "https://api.sampleapis.com/countries/countries";
const metadataUrl = "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";

export async function getCountries() {
  const [countriesResponse, metadataResponse] = await Promise.all([
    fetch(countriesUrl, { next: { revalidate: 86400 } }),
    fetch(metadataUrl, { next: { revalidate: 86400 } }),
  ]);

  if (!countriesResponse.ok || !metadataResponse.ok) {
    throw new Error("Unable to load country data from the configured sources.");
  }

  const [countryData, metadata] = await Promise.all([
    countriesResponse.json(),
    metadataResponse.json(),
  ]);

  if (!Array.isArray(countryData) || !Array.isArray(metadata)) {
    throw new Error("The country data source returned an unexpected response.");
  }

  const metadataByCode = new Map(metadata.map((country) => [country.cca2, country]));

  return countryData.flatMap((country) => {
    const details = metadataByCode.get(country.abbreviation);

    if (!details) {
      return [];
    }

    return [{
      ...details,
      capital: country.capital ? [country.capital] : details.capital || [],
      currencies: details.currencies || (country.currency ? {
        [country.currency]: { name: country.currency },
      } : {}),
      flags: {
        png: `https://flagcdn.com/w320/${details.cca2.toLowerCase()}.png`,
        svg: `https://flagcdn.com/${details.cca2.toLowerCase()}.svg`,
        alt: `${details.name.common} flag`,
      },
      maps: {
        googleMaps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(details.name.common)}`,
      },
      population: country.population || details.population || 0,
      timezones: details.timezones || [],
    }];
  });
}

export async function getCountryByCode(code) {
  const countries = await getCountries();
  return countries.find((country) => country.cca3.toLowerCase() === code.toLowerCase());
}