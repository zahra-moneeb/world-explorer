import { getCountries } from "@/lib/countries";

export async function GET() {
  try {
    return Response.json(await getCountries());
  } catch (error) {
    console.error("Countries API failed:", error);
    return Response.json(
      { error: "Unable to load countries right now. Please try again later." },
      { status: 502 }
    );
  }
}