
export async function recupererVols() {
  const prom = fetch("https://openskynetwork.github.io/opensky-api/");
  console.log(prom);
  if (!Response.ok) {
    await Response.json();
  }
}