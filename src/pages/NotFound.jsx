export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-24 text-center">
      <h1 className="text-5xl font-extrabold text-blue-800">404</h1>
      <p className="mt-2 text-gray-700">The page you’re looking for doesn’t exist.</p>
      <a className="mt-6 inline-flex bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700" href="/">Go home</a>
    </section>
  );
}
