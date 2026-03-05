export default function Services() {
  const services = [
    {
      image: "https://images.unsplash.com/photo-1506157786151-b8491531f063",
      title: "Decorative Lighting",
      description: "Elegant lighting designs to illuminate your event"
    },
    {
      image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4",
      title: "Light Equipment Setup",
      description: "Professional installation of all lighting systems"
    },
    {
      image: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2",
      title: "Audio Speakers",
      description: "High-quality sound systems for crystal clear audio"
    },
    {
      image: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80",
      title: "Generators",
      description: "Reliable power backup for uninterrupted events"
    },
    {
      image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745",
      title: "Sound Systems",
      description: "Complete audio solutions for any venue size"
    },
    {
      image: "https://images.unsplash.com/photo-1497032205916-ac775f0649ae",
      title: "Live Music",
      description: "Talented performers to entertain your guests"
    },
    {
      image: "https://images.unsplash.com/photo-1503428593586-e225b39bddfe",
      title: "Event Anchoring",
      description: "Professional hosts to manage your event flow"
    }
  ];

  return (
    <section id="services" className="py-20 bg-[#F9F9FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4">
            Our Services
          </h2>

          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></div>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Complete event solutions with top-quality equipment and professional service
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden cursor-pointer"
            >

              {/* Image */}
              <div className="h-40 overflow-hidden">
                <img
                  src={`${service.image}?auto=format&fit=crop&w=800&q=80`}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-xl font-bold text-[#2C2C2C] mb-2 group-hover:text-[#5B2C87] transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}