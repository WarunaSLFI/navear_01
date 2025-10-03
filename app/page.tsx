export default function HomePage() {
  return (
    <div className="pt-20 p-8"> {/* pt-20 ensures content is below fixed navbar */}
      <h1 className="text-4xl font-bold mb-4">Welcome to Navear</h1>
      <p className="text-lg text-gray-700">
        This is your homepage. Use the navbar above to navigate!
      </p>
    </div>
  );
}

