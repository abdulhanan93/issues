import Image from "next/image";

export default function Contact() {
  const images = ["/member1.jpg", "/member3.jpg", "/dr ali.jpg", "/member2.jpg"];

  return (
    <section>
      <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
      <p className="mb-6 text-gray-600">
        Have questions or suggestions? Reach out to our support team.
      </p>

      <form className="space-y-3 mb-6">
        <input type="text" placeholder="Your Name" className="w-full border p-2 rounded" />
        <input type="email" placeholder="Your Email" className="w-full border p-2 rounded" />
        <textarea placeholder="Message..." className="w-full border p-2 rounded h-24" />
        <div className="flex gap-3">
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Send Message
          </button>
          <button type="reset" className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400">
            Clear
          </button>
        </div>
      </form>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <div key={i} className="rounded overflow-hidden shadow-md text-center">
            <Image src={img} alt={`Team ${i}`} width={400} height={250} className="object-cover" />
            <button className="m-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
              Meet Member
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
