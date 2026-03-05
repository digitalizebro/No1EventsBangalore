import { Award, Users, Target } from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 bg-[#F9F9FB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold text-[#2C2C2C] mb-4">
            About No 1 Events Bangalore
          </h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-8"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            No 1 Events Bangalore has been providing reliable event setup services since 2020. We specialize in event lighting, sound systems, tent setups and complete event arrangements for weddings, corporate events and private celebrations. Our goal is to create memorable experiences with professional equipment and creative setups.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <div className="w-16 h-16 bg-[#F3F0FA] rounded-full flex items-center justify-center mb-6 mx-auto">
              <Award className="w-8 h-8 text-[#5B2C87]" />
            </div>
            <h3 className="text-xl font-bold text-[#2C2C2C] text-center mb-3">Quality Service</h3>
            <p className="text-gray-600 text-center">Premium equipment and professional setup for every event</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="w-16 h-16 bg-[#F3F0FA] rounded-full flex items-center justify-center mb-6 mx-auto">
              <Users className="w-8 h-8 text-[#5B2C87]" />
            </div>
            <h3 className="text-xl font-bold text-[#2C2C2C] text-center mb-3">Experienced Team</h3>
            <p className="text-gray-600 text-center">Skilled professionals dedicated to your event success</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <div className="w-16 h-16 bg-[#F3F0FA] rounded-full flex items-center justify-center mb-6 mx-auto">
              <Target className="w-8 h-8 text-[#5B2C87]" />
            </div>
            <h3 className="text-xl font-bold text-[#2C2C2C] text-center mb-3">Client Focused</h3>
            <p className="text-gray-600 text-center">Tailored solutions to meet your unique event needs</p>
          </div>
        </div>
      </div>
    </section>
  );
}
