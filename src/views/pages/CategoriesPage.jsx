import { useEffect, useState } from "react";
import LinearLoader from "@/views/components/LinearLoader";

const PlaceholderImage = ({ src, alt, className, onLoadComplete }) => {
  const [loaded, setLoaded] = useState(false);

  const handleLoad = () => {
    setLoaded(true);
    if (onLoadComplete) onLoadComplete(); // notify parent
  };

  return (
    <div className={`relative ${className}`}>
      {/* Placeholder (skeleton shimmer) */}
      {!loaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse rounded"></div>
      )}

      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        onLoad={handleLoad}
        onError={handleLoad}
      />
    </div>
  );
};

const CategoriesPage = () => {
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // Simulate API call with delay
    const timer = setTimeout(() => {
      setCourses([
        {
          id: 1,
          title: "React for Beginners",
          description: "Learn the basics of React, components, and state management.",
          image: "https://picsum.photos/seed/reactcourse/400/250",
        },
        {
          id: 2,
          title: "Advanced JavaScript",
          description: "Deep dive into closures, prototypes, and async programming.",
          image: "https://picsum.photos/seed/jscourse/400/250",
        },
        {
          id: 3,
          title: "Tailwind CSS Mastery",
          description: "Build modern, responsive UIs with Tailwind CSS.",
          image: "https://picsum.photos/seed/tailwindcourse/400/250",
        },
      ]);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LinearLoader />;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Available Courses</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
};

const CourseCard = ({ course }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition">
      {/* Image */}
      <PlaceholderImage
        src={course.image}
        alt={course.title}
        className="w-full h-40"
        onLoadComplete={() => setImageLoaded(true)}
      />

      {/* Show content only when image is loaded */}
      {imageLoaded ? (
        <div className="p-4">
          <h2 className="text-lg font-semibold">{course.title}</h2>
          <p className="text-gray-600 text-sm mt-2">{course.description}</p>
          <button className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">
            View Details
          </button>
        </div>
      ) : (
        // Placeholder skeleton for text
        <div className="p-4 space-y-2 animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          <div className="h-3 bg-gray-200 rounded w-full"></div>
          <div className="h-3 bg-gray-200 rounded w-5/6"></div>
          <div className="h-8 bg-gray-300 rounded w-24 mt-4"></div>
        </div>
      )}
    </div>
  );
};

export default CategoriesPage;
