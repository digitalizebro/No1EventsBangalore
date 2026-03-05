export default function Occasions() {
  const occasions = [
    {
      image: "https://images.unsplash.com/photo-1519741497674-611481863552",
      title: "Wedding",
      description: "Create your dream wedding with elegant decor and setup"
    },
    {
      image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3",
      title: "Birthday Party",
      description: "Memorable birthday celebrations with vibrant themes"
    },
    {
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df",
      title: "Corporate Event",
      description: "Professional setups for conferences and meetings"
    },
    {
      image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf",
      title: "Baby Shower",
      description: "Adorable setups to celebrate new beginnings"
    },
    {
      image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622",
      title: "Anniversary",
      description: "Romantic settings for milestone celebrations"
    }
  ];

  return (
    <section id="occasions" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4">
            Events We Cover
          </h2>

          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></div>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From intimate gatherings to grand celebrations, we handle every occasion with care
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {occasions.map((occasion, index) => (
            <div
              key={index}
              className="group bg-[#F9F9FB] rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-3 overflow-hidden cursor-pointer"
            >
              
              {/* Image */}
              <div className="h-52 overflow-hidden">
                <img
                  src={`${occasion.image}?auto=format&fit=crop&w=800&q=80`}
                  alt={occasion.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-[#2C2C2C] mb-3 group-hover:text-[#5B2C87] transition-colors">
                  {occasion.title}
                </h3>

                <p className="text-gray-600 leading-relaxed">
                  {occasion.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}