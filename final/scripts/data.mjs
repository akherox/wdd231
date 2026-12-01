const parksUrl = 'data/parks.json';

export async function getParks() {
  try {
    const response = await fetch(parksUrl);
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    const data = await response.json();
    return data.parks;
  } catch (error) {
    console.error(`Could not load the parks data: ${error.message}`);
    return [];
  }
}
