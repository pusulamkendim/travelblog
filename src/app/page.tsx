import { getTravels } from "@/lib/db";
import HomeClient from "./HomeClient";

export const revalidate = 60;

export default async function Home() {
  const travels = await getTravels();
  return <HomeClient travels={travels} />;
}
