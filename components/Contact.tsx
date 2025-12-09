import React from 'react';
import Section from './Section';
import { RESUME_DATA } from '../constants';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <Section id="contact" title="Get In Touch" light>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        
        {/* Contact Info */}
        <div className="space-y-8">
          <div className="prose">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Let's Connect</h3>
            <p className="text-slate-600 mb-8">
              I am currently looking for entry-level opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow-sm">
              <div className="bg-blue-100 p-3 rounded-full text-blue-600">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Email</p>
                <a href={`mailto:${RESUME_DATA.contact.email}`} className="text-lg font-medium text-slate-900 hover:text-blue-600">
                  {RESUME_DATA.contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow-sm">
              <div className="bg-green-100 p-3 rounded-full text-green-600">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Phone</p>
                <a href={`tel:${RESUME_DATA.contact.phone}`} className="text-lg font-medium text-slate-900 hover:text-green-600">
                  {RESUME_DATA.contact.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center space-x-4 bg-white p-4 rounded-lg shadow-sm">
              <div className="bg-red-100 p-3 rounded-full text-red-600">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Location</p>
                <p className="text-lg font-medium text-slate-900">
                  {RESUME_DATA.contact.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Your Name</label>
              <input 
                type="text" 
                id="name"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors outline-none"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input 
                type="email" 
                id="email"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors outline-none"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
              <textarea 
                id="message"
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors outline-none"
                placeholder="How can I help you?"
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
            >
              <span>Send Message</span>
              <Send size={18} />
            </button>
          </form>
        </div>

      </div>
    </Section>
  );
};

export default Contact;