import { Link } from 'react-router-dom';
import {
  FaCheckCircle, FaAward, FaUsers, FaBed, FaConciergeBell,
  FaArrowRight, FaLeaf, FaGlobe, FaHeart, FaStar,
} from 'react-icons/fa';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Button from '../components/common/Button';

const stats = [
  { value: '15+', label: 'Years Experience', icon: FaAward },
  { value: '200+', label: 'Luxury Rooms', icon: FaBed },
  { value: '50K+', label: 'Happy Guests', icon: FaUsers },
  { value: '24/7', label: 'Guest Service', icon: FaConciergeBell },
];

const values = [
  { icon: FaStar,  title: 'Excellence',        desc: 'Every detail thoughtfully designed. Every service held to the highest standard.' },
  { icon: FaHeart, title: 'Warm Hospitality',  desc: 'Our staff is dedicated to making every guest feel genuinely welcomed.' },
  { icon: FaLeaf,  title: 'Sustainability',    desc: 'We care about our environment and operate with green practices.' },
  { icon: FaGlobe, title: 'Global Standards',  desc: 'Certified and recognised by international hospitality organisations.' },
];

const team = [
  { name: 'Akbar Yusupov',   role: 'General Manager',       image: 'https://randomuser.me/api/portraits/men/36.jpg',   desc: '20 years in the hospitality industry.' },
  { name: 'Zulfiya Nazarova', role: 'Guest Relations',       image: 'https://randomuser.me/api/portraits/women/55.jpg', desc: 'Responsible for every guest\'s satisfaction.' },
  { name: 'Bahodir Mirzayev', role: 'Executive Chef',        image: 'https://randomuser.me/api/portraits/men/62.jpg',   desc: 'International cuisine specialist.' },
];

const PageHeader = ({ image, eyebrow, title, subtitle }) => (
  <div className="relative overflow-hidden" style={{ paddingTop: 80 }}>
    <div className="absolute inset-0">
      <img src={image} alt="" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/25" />
    </div>
    <div className="relative container-custom py-20">
      <p className="text-xs font-semibold tracking-widest uppercase text-[#CDB47A] mb-3 animate-fade-in-down">
        {eyebrow}
      </p>
      <h1 className="font-serif font-bold text-white mb-4 animate-fade-in-up"
        style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)', lineHeight: 1.12 }}>
        {title}
      </h1>
      <p className="text-white/65 max-w-lg animate-fade-in-up stagger-2" style={{ fontSize: '1rem' }}>
        {subtitle}
      </p>
    </div>
  </div>
);

const About = () => (
  <>
    <Navbar />
    <main className="bg-[#F8F7F4]">

      <PageHeader
        image="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80"
        eyebrow="About Us"
        title="A New Definition of Luxury"
        subtitle="Since 2009, South Hotel has delivered unforgettable experiences with world-class hospitality."
      />

      {/* Stats bar */}
      <div className="bg-white border-b border-[#E8E5DF]">
        <div className="container-custom py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="text-center group" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 rounded-2xl bg-[#B89B5E]/10 flex items-center justify-center mx-auto mb-2 group-hover:bg-[#B89B5E]/20 transition-colors">
                  <s.icon className="text-[#B89B5E] text-lg" />
                </div>
                <p className="font-serif text-3xl font-bold text-[#B89B5E] mb-0.5">{s.value}</p>
                <p className="text-[#6B6B6B] text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <section className="section-padding bg-[#F8F7F4]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="animate-fade-in-left">
              <p className="section-eyebrow mb-3">Our Story</p>
              <h2 className="section-title">15 Years of <span style={{ color: '#B89B5E', fontStyle: 'italic' }}>Tradition</span></h2>
              <div className="space-y-4 text-[#4B4B4B] text-sm leading-relaxed mt-4">
                <p>South Hotel opened in 2009 in the heart of Tashkent. Since then, we have continuously grown with one goal — to provide every guest with an exceptional level of service.</p>
                <p>Our architecture blends modern and traditional styles. Every room, every corner was carefully designed to create a unique atmosphere.</p>
                <p>Our mission: every guest leaves with beautiful memories.</p>
              </div>
              <div className="grid grid-cols-2 gap-2.5 mt-7">
                {['5-Star certified','ISO 9001 standard','Eco-friendly hotel','International awards','Best Hotel 2023','24/7 professional service'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <FaCheckCircle className="text-[#B89B5E] flex-shrink-0 text-xs" />
                    <span className="text-xs text-[#4B4B4B]">{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link to="/contact"><Button icon={FaArrowRight} iconPosition="right">Contact Us</Button></Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 animate-fade-in-right">
              <img src="https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80" alt="Lobby" className="rounded-2xl w-full h-56 object-cover" />
              <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80" alt="Restaurant" className="rounded-2xl w-full h-56 object-cover mt-8" />
              <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&q=80" alt="Pool" className="rounded-2xl w-full h-44 object-cover" />
              <img src="https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&q=80" alt="Spa" className="rounded-2xl w-full h-44 object-cover mt-4" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="section-eyebrow mb-2">Our Values</p>
            <h2 className="section-title">What We <span style={{ color: '#B89B5E', fontStyle: 'italic' }}>Stand For</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <div key={i} className="group p-6 rounded-2xl bg-[#F8F7F4] border border-[#E8E5DF] hover:border-[#B89B5E]/40 hover:bg-white hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#B89B5E]/10 flex items-center justify-center mb-4 group-hover:bg-[#B89B5E]/20 transition-colors">
                  <v.icon className="text-[#B89B5E] text-lg" />
                </div>
                <h3 className="text-sm font-semibold text-[#171717] mb-1.5 group-hover:text-[#B89B5E] transition-colors">{v.title}</h3>
                <p className="text-xs text-[#6B6B6B] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-[#F8F7F4]">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="section-eyebrow mb-2">Our Team</p>
            <h2 className="section-title">Meet Our <span style={{ color: '#B89B5E', fontStyle: 'italic' }}>Experts</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            {team.map((m, i) => (
              <div key={i} className="text-center group">
                <div className="w-24 h-24 mx-auto mb-4 rounded-2xl overflow-hidden border-2 border-[#E8E5DF] group-hover:border-[#B89B5E]/40 transition-all duration-300">
                  <img src={m.image} alt={m.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <p className="font-semibold text-[#171717] text-sm mb-0.5">{m.name}</p>
                <p className="text-[#B89B5E] text-xs font-medium mb-1.5">{m.role}</p>
                <p className="text-[#9A9A9A] text-xs">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1920&q=80" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/65" />
        </div>
        <div className="relative container-custom text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
            Ready for Your Next Stay?
          </h2>
          <p className="text-white/65 max-w-md mx-auto mb-8">
            Book your room at South Hotel today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/rooms">
              <Button size="lg" className="bg-[#B89B5E] text-white hover:bg-[#9A8048] border-0">
                Explore Rooms
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="border-white/50 text-white hover:bg-white hover:text-[#171717]">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </main>
    <Footer />
  </>
);

export default About;
