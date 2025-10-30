import Image from "next/image";

export default function MyReports() {
  const images = ["/clean1.jpg", "/clean2.jpg", "/clean3.jpg", "/clean4.jpg"];

  return (
    <section>
      <h2 className="text-3xl font-bold mb-4">My Reports</h2>
      <p className="mb-6 text-gray-600">
        Here are the issues you’ve reported recently. Track their progress!
      </p>

      <div className="mb-6 space-y-3">
        <div className="flex justify-between border-b pb-2">
          <span>Pothole near Main Street</span>
          <button className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600">
            View Status
          </button>
        </div>
        <div className="flex justify-between border-b pb-2">
          <span>Garbage cleared at Sector 12</span>
          <button className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700">
            View Details
          </button>
        </div>
        <div className="flex justify-between border-b pb-2">
          <span>Broken Streetlight — Pending</span>
          <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
            Report Again
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <div key={i} className="rounded overflow-hidden shadow-md text-center">
            <Image src={img} alt={`Report ${i}`} width={400} height={250} className="object-cover" />
            <button className="m-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              View Photo
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
