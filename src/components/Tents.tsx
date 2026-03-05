export default function Tents() {
  const tents = [
    {
      title: 'Frame Tents',
      description: 'Modern aluminum frame tents perfect for outdoor events with clean aesthetics',
      image: 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Pole Tents',
      description: 'Classic and elegant pole tents ideal for weddings and large gatherings',
      image: 'https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      title: 'Marquee Tents',
      description: 'Luxurious marquee tents for premium events and celebrations',
      image: 'https://images.pexels.com/photos/169190/pexels-photo-169190.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
  ];

  return (
    <section id="tents" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4">
            Tent & Event Setup Solutions
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Professional tent installations for any weather and venue requirements
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tents.map((tent, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={tent.image}
                  alt={tent.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#5B2C87]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#2C2C2C] mb-3 group-hover:text-[#5B2C87] transition-colors">
                  {tent.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {tent.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
