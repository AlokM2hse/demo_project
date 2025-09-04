import { useEffect, useState } from "react";
import LinearLoader from "@/views/components/LinearLoader";

const CourseCard = ({ course }) => {
  return (
    <div className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition">
      <img
        src={course.thumbnail}
        alt={course.title}
        className="w-full h-40 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-semibold">{course.title}</h2>
        <p className="text-gray-600 text-sm mt-2 line-clamp-3">
          {course.description}
        </p>
        <button className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">
          View Details
        </button>
      </div>
    </div>
  );
};

const CoursesPage = () => {
  const [loading, setLoading] = useState(true);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await fetch("https://dummyjson.com/products?limit=20");
        const data = await res.json();
        setCourses(data.products);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching courses:", error);
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);


  // if (loading) {
  //   return <LinearLoader />;
  // }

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

export default CoursesPage;
