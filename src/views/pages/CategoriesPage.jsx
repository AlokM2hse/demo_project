import { useEffect, useState } from "react";
import LinearLoader from "@/views/components/LinearLoader";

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
    }, 100); 

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LinearLoader />;
  }

  return (
    <div className="">
      <h1 className="text-2xl font-bold mb-6">Available Courses</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition"
          >
            <img
              src={course.image}
              alt={course.title}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h2 className="text-lg font-semibold">{course.title}</h2>
              <p className="text-gray-600 text-sm mt-2">{course.description}</p>
              <button className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesPage;
