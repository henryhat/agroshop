import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const stats = [
  { number: "25+", label: "Years in Business" },
  { number: "Over 300", label: "Happy Farmers" },
  { number: "100+", label: "Products Available" },
  { number: "23+", label: "States Reached" },
  { number: "5", label: "Branches Nationwide" },
];

const values = [
  {
    icon: "🌱",
    title: "Quality First",
    description:
      "Every product we sell is carefully selected and tested to meet the highest agricultural standards.",
  },
  {
    icon: "🤝",
    title: "Farmer Focused",
    description:
      "We understand the challenges farmers face and provide solutions that are practical and affordable.",
  },
  {
    icon: "🚚",
    title: "Reliable Delivery",
    description:
      "We deliver across Nigeria promptly so your farm operations are never delayed.",
  },
  {
    icon: "💰",
    title: "Fair Pricing",
    description:
      "We offer competitive prices because we believe every farmer deserves access to quality supplies.",
  },
];

const team = [
  {
    name: "Mr Mumeen Ademola Odeyale",
    role: "Founder & CEO",
    description: "Over 25 years experience in agricultural supply and farming.",
    emoji: "👨🏿‍🌾",
  },
//   {
//     name: "Mrs. Funke Adeyemi",
//     role: "Operations Manager",
//     description:
//       "Ensures smooth delivery and customer satisfaction across all orders.",
//     emoji: "👩🏿‍💼",
//   },
//   {
//     name: "Tunde Adeyemi",
//     role: "Sales & Support",
//     description:
//       "Helps farmers choose the right products for their specific needs.",
//     emoji: "👨🏿‍💼",
//   },
];

const About = () => {
  return (
    <div className="min-h-screen bg-[#F7F4EE]">
      {/* Hero Banner */}
      <div className="bg-[#2D6A4F] py-20 px-6 text-center">
        <motion.p
          className="text-[#E9A61A] text-sm uppercase tracking-widest mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Our Story
        </motion.p>
        <motion.h1
          className="text-4xl md:text-5xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          About M & M Ventures 
        </motion.h1>
        <motion.p
          className="text-green-200 max-w-xl mx-auto text-base"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Empowering Nigerian farmers with quality supplies since 1998
        </motion.p>
      </div>

      {/* Our Story Section */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row gap-10 items-center">
          {/* Image */}
          <div className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-md">
            <img
              src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600"
              alt="Farm"
              className="w-full h-72 object-cover"
            />
          </div>

          {/* Text */}
          <div className="w-full md:w-1/2">
            <p className="text-[#E9A61A] text-sm uppercase tracking-widest font-semibold mb-2">
              Who Are We At M & M Ventures?
            </p>
            <h2 className="text-3xl font-bold text-[#1C1A14] mb-4">
              Built for Farmers, by Farmers
            </h2>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              M & M Ventures was founded in Ibadan, Oyo State with one simple mission
              — to make quality farm supplies accessible and affordable for
              every Nigerian farmer, whether small scale or commercial. Our head office now sits at Idanre, Ondo State.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              From agrochemicals and fertilizers to harvest sacks and farm
              equipment, we source only the best products and deliver them
              directly to your doorstep across Nigeria.
            </p>
            <Link
              to="/shop"
              className="inline-block bg-[#2D6A4F] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#E9A61A] hover:text-[#1C1A14] transition-colors duration-300"
            >
              Browse Our Products
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-[#2D6A4F] py-14 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <p className="text-4xl font-bold text-[#E9A61A]">{stat.number}</p>
              <p className="text-green-200 text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Our Values */}
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="text-center mb-10">
          <p className="text-[#E9A61A] text-sm uppercase tracking-widest font-semibold mb-2">
            What Drives Us
          </p>
          <h2 className="text-3xl font-bold text-[#1C1A14]">Our Core Values</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <p className="text-4xl mb-3">{value.icon}</p>
              <h3 className="text-[#1C1A14] font-bold text-lg mb-2">
                {value.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-[#E9A61A] text-sm uppercase tracking-widest font-semibold mb-2">
              The Face Behind M & M Ventures 
            </p>
            <h2 className="text-3xl font-bold text-[#1C1A14]">Meet the Team</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="text-center bg-[#F7F4EE] rounded-2xl p-6 shadow-sm"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                viewport={{ once: true }}
              >
                <p className="text-6xl mb-4">{member.emoji}</p>
                <h3 className="text-[#1C1A14] font-bold text-base">
                  {member.name}
                </h3>
                <p className="text-[#2D6A4F] text-sm font-semibold mt-1 mb-2">
                  {member.role}
                </p>
                <p className="text-gray-500 text-sm">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-[#1C1A14] py-16 px-6 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Ready to Stock Your Farm?
        </h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto text-sm">
          Browse our full catalog of agrochemicals, equipment and harvest sacks
          — all at farmer-friendly prices.
        </p>
        <Link
          to="/shop"
          className="inline-block bg-[#2D6A4F] text-white px-10 py-3 rounded-full font-semibold hover:bg-[#E9A61A] hover:text-[#1C1A14] transition-colors duration-300"
        >
          Shop Now
        </Link>
      </div>
    </div>
  );
};

export default About;
