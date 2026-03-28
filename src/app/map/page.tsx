import { getTravels } from "@/lib/db";
import MapClient from "./MapClient";

export const revalidate = 60;

export default async function MapPage() {
  const travels = await getTravels();
  return <MapClient travels={travels} />;
}
