import Cardsection from "@/components/Clientdetail/Cardsection";
import HeroSection from "@/components/Clientdetail/Herosection";
import Statesection from "@/components/Clientdetail/Statesection";
import { Cardo } from "next/font/google";



export default async function ClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero Section */}
      <HeroSection id={id} />

      {/* Stats Cards */}
      <Statesection />

      {/* Detail Cards */}
      <Cardsection />

    </div>
  );
}