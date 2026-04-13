import TripForm from "@/components/TripForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-100 to-blue-300 p-10">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-extrabold text-blue-800 drop-shadow">
          JourneyAI
        </h1>
        <p className="text-lg text-blue-900 mt-2">
          Your personal AI-powered road trip planner
        </p>
      </div>

      <TripForm />
    </main>
  );
}
