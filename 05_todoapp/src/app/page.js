import { Button } from "@/components/ui/button";
import connectDB from "@/lib/db";
import Image from "next/image";

export default async function Home() {

  await connectDB();
  
  return (
    <h1>hello</h1>
  );
}
