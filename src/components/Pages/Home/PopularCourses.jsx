const courses = [
  "Web Development",
  "Data Science",
  "Android Development",
  "Digital Marketing",
];

const PopularCourses = () => {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Popular Courses
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <div
              key={index}
              className="border rounded-xl p-6 text-center shadow hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold mb-2">{course}</h3>
              <p className="text-gray-600 mb-4">Industry-focused training</p>
              <button className="text-indigo-600 font-semibold">
                Enroll Now →
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularCourses;
