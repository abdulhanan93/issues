import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const images = ["/city1.avif", "/city2.avif", "/city3.avif", "/city4.avif"];

  return (
    <section>
      <h2 className="text-3xl font-bold mb-4">Welcome to Local Problem Solver</h2>
      <p className="mb-6 text-gray-600">
        Help your city by reporting problems like potholes, garbage, and broken lights.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {images.map((img, idx) => (
          <div key={idx} className="rounded overflow-hidden shadow-md group">
            <Image src={img} alt={`City ${idx}`} width={400} height={250} className="object-cover" />
            <div className="p-2 text-center">
              <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      <Link href="/report">
        <button className="bg-green-600 text-white px-5 py-3 rounded hover:bg-green-700">
          ➕ Report New Issue
        </button>
      </Link>
    </section>
  );
}
