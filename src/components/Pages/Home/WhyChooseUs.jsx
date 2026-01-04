const features = [
  "Expert Faculty",
  "Practical Training",
  "Placement Support",
  "Affordable Fees",
];

const WhyChooseUs = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Why Choose Us</h2>

        <div className="grid md:grid-cols-4 gap-6 text-center">
          {features.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-semibold text-lg">{item}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
