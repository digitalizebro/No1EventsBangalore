import { CheckCircle, Award, DollarSign, Users, Clock } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    { icon: CheckCircle, title: 'Professional Event Setup', description: 'Expert team ensuring flawless execution' },
    { icon: Award, title: 'High Quality Equipment', description: 'Premium gear for exceptional results' },
    { icon: DollarSign, title: 'Affordable Packages', description: 'Competitive pricing without compromising quality' },
    { icon: Users, title: 'Experienced Team', description: 'Years of expertise in event management' },
    { icon: Clock, title: 'On Time Service', description: 'Punctual setup and teardown guaranteed' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4">
            Why Choose Us
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We deliver excellence in every aspect of event management
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex items-start space-x-4 p-6 bg-[#F9F9FB] rounded-xl hover:bg-white hover:shadow-xl transition-all duration-300 cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex-shrink-0 w-14 h-14 bg-[#5B2C87] rounded-full flex items-center justify-center">
                <reason.icon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#2C2C2C] mb-2">
                  {reason.title}
                </h3>
                <p className="text-gray-600">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
