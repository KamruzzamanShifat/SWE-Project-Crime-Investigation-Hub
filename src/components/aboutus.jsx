const AboutUs = () => {
  return (
    <div className="w-[90%] mx-auto my-12 p-10 rounded-xl bg-gray-900 border border-[#c8b79a]/40 text-center">
      
      <h1 className="text-4xl font-bold text-[#c8b79a] mb-10 uppercase tracking-wide">
        About Us
      </h1>


      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-[#c8b79a] mb-4">Our Mission</h2>
        <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto">
          At <span className="text-[#c8b79a] font-semibold">Crime Investigation Hub</span>, 
          our mission is to recreate the thrill and logic of real-world detective work.  
          We aim to provide students, enthusiasts, and mystery-lovers with a platform where
          investigation meets technology — solving cases, uncovering truths, and 
          building critical thinking along the way.
        </p>
      </section>

      
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-[#c8b79a] mb-4">What We Do</h2>
        <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto mb-6">
          Through our interactive platform, users can:
        </p>
        <ul className="text-gray-300 list-disc list-inside max-w-2xl mx-auto space-y-2 text-left">
          <li>Read case stories inspired by real investigations.</li>
          <li>Analyze crime scenes and track clues like detectives.</li>
          <li>Apply to become an investigator and contribute to solving mysteries.</li>
          <li>Collaborate with others in unraveling complex case files.</li>
        </ul>
      </section>

      
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-[#c8b79a] mb-4">Why This Project</h2>
        <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto">
          This project was developed as part of our university showcase — a way to demonstrate 
          how storytelling, design, and software development can come together to create a unique 
          learning experience. Beyond the code, our aim was to build something immersive, engaging, 
          and meaningful that reflects our creativity and teamwork.
        </p>
      </section>

      
      <section className="mb-12">
        <h2 className="text-2xl font-semibold text-[#c8b79a] mb-4">Our Vision</h2>
        <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto">
          Looking forward, we plan to expand <span className="text-[#c8b79a] font-semibold">Crime Investigation Hub</span> 
          into a more interactive experience. Future versions may include AI-driven suspects, 
          multiplayer case-solving, and even VR crime scene simulations.  
          Our goal is to blur the line between entertainment and education.
        </p>
      </section>

      
      <section>
        <h2 className="text-2xl font-semibold text-[#c8b79a] mb-6">Meet the Team</h2>
        <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
          <div className="p-6 bg-gray-800 rounded-lg border border-[#c8b79a]/30 shadow-lg">
            <h3 className="text-xl text-[#c8b79a] font-bold">Adnan</h3>
            <p className="text-gray-400">Frontend Developer</p>
          </div>
          <div className="p-6 bg-gray-800 rounded-lg border border-[#c8b79a]/30 shadow-lg">
            <h3 className="text-xl text-[#c8b79a] font-bold">Teammate 2</h3>
            <p className="text-gray-400">Backend Developer</p>
          </div>
          <div className="p-6 bg-gray-800 rounded-lg border border-[#c8b79a]/30 shadow-lg">
            <h3 className="text-xl text-[#c8b79a] font-bold">Teammate 3</h3>
            <p className="text-gray-400">UI/UX Designer</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
