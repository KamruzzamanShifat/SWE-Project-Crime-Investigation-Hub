const ContactUs = () => {
  return (
    <div className="w-[90%] mx-auto my-12 p-10 rounded-xl bg-gray-900 border border-[#c8b79a]/40 text-center">
      
      <h1 className="text-4xl font-bold text-[#c8b79a] mb-10 uppercase tracking-wide">
        Contact Us
      </h1>

      
      <p className="text-gray-300 leading-relaxed max-w-3xl mx-auto mb-10">
        Have a question, suggestion, or case idea? Reach out to us at 
        <span className="text-[#c8b79a] font-semibold"> Crime Investigation Hub</span>. 
        We value every message and will get back to you as soon as possible.
      </p>

      
      <form className="max-w-3xl mx-auto text-left space-y-6">
        <div>
          <label className="block text-[#c8b79a] font-semibold mb-2">Name</label>
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-gray-800 border border-[#c8b79a]/30 text-gray-200 focus:outline-none focus:border-[#c8b79a]"
          />
        </div>

        <div>
          <label className="block text-[#c8b79a] font-semibold mb-2">Email</label>
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-gray-800 border border-[#c8b79a]/30 text-gray-200 focus:outline-none focus:border-[#c8b79a]"
          />
        </div>

        <div>
          <label className="block text-[#c8b79a] font-semibold mb-2">Message</label>
          <textarea
            placeholder="Your Message"
            rows="6"
            className="w-full p-3 rounded-lg bg-gray-800 border border-[#c8b79a]/30 text-gray-200 focus:outline-none focus:border-[#c8b79a]"
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-[#c8b79a] text-gray-900 font-bold py-3 px-6 rounded-lg hover:bg-[#b09f7a] transition-colors"
        >
          Send Message
        </button>
      </form>

      
      <div className="mt-12 text-gray-400">
        <p>Email: <span className="text-[#c8b79a]">contact@crimehub.com</span></p>
        <p>Phone: <span className="text-[#c8b79a]">+880 1234 567890</span></p>
      </div>
    </div>
  );
};

export default ContactUs;
