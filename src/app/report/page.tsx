"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function ReportPage() {
  const [issue, setIssue] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (issue.trim()) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 2000);
      setIssue("");
    }   
  };

  const images = ["/pathol2.avif", "/garbadge.jpg", "/streetlight.jpg", "/water.jpg"];

  return (
    <section>
      <h2 className="text-3xl font-bold mb-4">Report an Issue</h2>
      <form onSubmit={handleSubmit} className="mb-6 space-y-3">
        <input
          type="text"
          value={issue}
          onChange={(e) => setIssue(e.target.value)}
          placeholder="Describe your issue..."
          className="w-full border p-2 rounded"
        />
        <div className="flex gap-3">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Submit Report
          </button>
          <Link href="/">
            <button
              type="button"
              className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
            >
              Go Back
            </button>
          </Link>
        </div>
      </form>

      {submitted && (
        <p className="text-green-600 font-semibold mb-4">
          ✅ Issue successfully reported!
        </p>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {images.map((img, i) => (
          <div key={i} className="rounded overflow-hidden shadow-md text-center">
            <Image src={img} alt={`Issue ${i}`} width={400} height={250} className="object-cover" />
            <button className="m-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Mark Example
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
