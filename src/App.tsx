/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Mail, Phone, MapPin, Users, History, Home, TreePalm as Tree, MessageSquare } from "lucide-react";

const COLORS = {
  maroon: "#800000",
  gold: "#D4AF37",
  cream: "#FDFBF7",
};

const MemberCard = ({ name, role, image }: { name: string; role: string; image: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white border-t-4 border-[#D4AF37] p-6 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow"
  >
    <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border-2 border-[#800000]">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
    </div>
    <h3 className="text-xl font-serif font-bold text-[#800000]">{name}</h3>
    <p className="text-gray-600 italic">{role}</p>
  </motion.div>
);

const TreeItem = ({ name, relation, children }: { name: string; relation: string; children?: React.ReactNode }) => (
  <div className="flex flex-col items-center">
    <div className="bg-[#800000] text-[#D4AF37] p-3 rounded-md border border-[#D4AF37] shadow-md min-w-[150px] text-center z-10">
      <div className="font-bold text-sm uppercase tracking-wider">{relation}</div>
      <div className="text-lg font-serif">{name}</div>
    </div>
    {children && (
      <div className="relative pt-8 flex gap-8">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-8 bg-[#D4AF37]"></div>
        {children}
      </div>
    )}
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] font-sans text-gray-800">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#800000] text-[#D4AF37] shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#D4AF37] rounded-full flex items-center justify-center text-[#800000] font-bold">J</div>
              <span className="font-serif text-xl font-bold tracking-tight">Jaini Family Heritage</span>
            </div>
            <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest">
              <a href="#home" className="hover:text-white transition-colors">Home</a>
              <a href="#about" className="hover:text-white transition-colors">About</a>
              <a href="#tree" className="hover:text-white transition-colors">Heritage</a>
              <a href="#members" className="hover:text-white transition-colors">Members</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-[#800000]">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://picsum.photos/seed/heritage/1920/1080?blur=2" 
            alt="Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#800000]/80"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#D4AF37] mb-4 drop-shadow-lg">
            Jaini Family Heritage
          </h1>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-white font-light tracking-widest uppercase mb-8">
            Legacy • Integrity • Prosperity
          </p>
          <a 
            href="#about" 
            className="inline-block px-8 py-3 border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#800000] transition-all duration-300 font-bold uppercase tracking-widest"
          >
            Explore Our History
          </a>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8 justify-center">
            <History className="text-[#800000]" size={32} />
            <h2 className="text-4xl font-serif font-bold text-[#800000] text-center">Our Story</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-lg leading-relaxed text-gray-700">
              <p>
                Founded in the late 19th century, the <span className="font-bold text-[#800000]">Jaini Family</span> heritage began with a vision of excellence and a commitment to community.
              </p>
              <p>
                Through generations of hard work and unwavering principles, we have grown into a legacy that spans multiple industries, always keeping our family values at the heart of everything we do.
              </p>
              <p>
                Today, we continue to build upon the foundation laid by our ancestors, blending traditional wisdom with modern innovation to serve our clients and honor our heritage.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-[#D4AF37] z-0"></div>
              <img 
                src="https://picsum.photos/seed/vintage/600/800" 
                alt="Vintage Family Office" 
                className="relative z-10 w-full h-auto shadow-2xl rounded-sm"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Family Tree Section */}
      <section id="tree" className="py-24 px-4 bg-[#FDFBF7] overflow-x-auto">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-16 justify-center">
            <Tree className="text-[#800000]" size={32} />
            <h2 className="text-4xl font-serif font-bold text-[#800000] text-center">Family Heritage</h2>
          </div>
          
          <div className="flex justify-center min-w-[800px] pb-12">
            <TreeItem name="Late Shri R.L. Jaini" relation="Founder">
              <div className="flex gap-16 relative">
                {/* Horizontal line connecting children */}
                <div className="absolute top-0 left-[25%] right-[25%] h-px bg-[#D4AF37]"></div>
                
                <TreeItem name="Mr. Anand Jaini" relation="Elder Son">
                  <div className="flex gap-8 relative">
                    <div className="absolute top-0 left-[25%] right-[25%] h-px bg-[#D4AF37]"></div>
                    <TreeItem name="Vikram Jaini" relation="Grandson" />
                    <TreeItem name="Siddharth Jaini" relation="Grandson" />
                  </div>
                </TreeItem>
                
                <TreeItem name="Mr. Suresh Jaini" relation="Younger Son">
                  <div className="flex gap-8 relative">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-0 bg-[#D4AF37]"></div>
                    <TreeItem name="Rahul Jaini" relation="Grandson" />
                  </div>
                </TreeItem>
              </div>
            </TreeItem>
          </div>
          <p className="text-center text-gray-500 italic mt-8">A legacy rooted in tradition, branching into the future.</p>
        </div>
      </section>

      {/* Members Section */}
      <section id="members" className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-4 mb-16 justify-center">
            <Users className="text-[#800000]" size={32} />
            <h2 className="text-4xl font-serif font-bold text-[#800000] text-center">Key Members</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <MemberCard 
              name="Anand Jaini" 
              role="Chairman & Managing Director" 
              image="https://picsum.photos/seed/man1/200/200" 
            />
            <MemberCard 
              name="Suresh Jaini" 
              role="Executive Director" 
              image="https://picsum.photos/seed/man2/200/200" 
            />
            <MemberCard 
              name="Vikram Jaini" 
              role="Head of Operations" 
              image="https://picsum.photos/seed/man3/200/200" 
            />
            <MemberCard 
              name="Siddharth Jaini" 
              role="Director of Strategy" 
              image="https://picsum.photos/seed/man4/200/200" 
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-[#600000] text-[#D4AF37]/60 text-center text-sm border-t border-[#D4AF37]/20">
        <p>&copy; {new Date().getFullYear()} Jaini Family Heritage. All Rights Reserved.</p>
        <p className="mt-2 text-xs tracking-widest uppercase">Preserving Legacy Since 1895</p>
      </footer>
    </div>
  );
}
