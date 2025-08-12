import { useState } from 'react';
import usePageMeta from '../../hooks/usePageMeta';

const ContactUsPage = () => {
  usePageMeta('Contact Us', '/contact-favicon.png');

  const [contactData, setContactData] = useState({
    name: "",
    email: "",
    message: "",
  });

  function handleData(e) {
    const { name, value } = e.target
    console.log(name, value);
    setContactData((state) => {
      return { ...state, [name]: value }
    })
  }
  function handleSubmit(e) {
    e.preventDefault();
    console.log(contactData)
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6 text-slate-800">Contact Us</h1>
      <div className="bg-white p-8 rounded-lg shadow-md max-w-lg mx-auto">
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-700">Full Name</label>
            <input required value={contactData.name} onChange={handleData} type="text" name="name" id="name" className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email Address</label>
            <input required value={contactData.email} onChange={handleData} type="email" name="email" id="email" className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-700">Message</label>
            <textarea required value={contactData.message} onChange={handleData} id="message" name="message" rows="4" className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"></textarea>
          </div>
          <div>
            <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default ContactUsPage;