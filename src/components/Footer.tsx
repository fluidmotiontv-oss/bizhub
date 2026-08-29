import React from 'react';
import { Waves, MapPin, Phone, Shield, Anchor, Heart } from 'lucide-react';
import { EMERGENCY_CONTACTS } from '../data/portWaikatoInfo';

interface FooterProps {
  onOpenSubmitModal: () => void;
  onOpenTideModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSubmitModal, onOpenTideModal }) => {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2.5 text-white">
              <div className="p-2 bg-teal-600 text-white rounded-xl">
                <Waves className="w-5 h-5" />
              </div>
              <span className="text-base font-bold font-serif">Port Waikato Hub</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              A community initiative connecting residents, holidaymakers, food truck pop-ups, and artisans in Port Waikato, New Zealand.
            </p>
            <div className="flex items-center gap-1 text-slate-500 text-[11px]">
              <MapPin className="w-3.5 h-3.5 text-teal-400" />
              <span>Sunset Beach & Lower Waikato River</span>
            </div>
          </div>

          {/* Directory Shortcuts */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">
              Explore Directories
            </h4>
            <ul className="space-y-2">
              <li>
                <a href="#directory" className="hover:text-teal-300 transition-colors">
                  Pop-Ups & Coffee Carts
                </a>
              </li>
              <li>
                <a href="#directory" className="hover:text-teal-300 transition-colors">
                  Art at the Port & Galleries
                </a>
              </li>
              <li>
                <a href="#directory" className="hover:text-teal-300 transition-colors">
                  Essential Town Trades & Builders
                </a>
              </li>
              <li>
                <a href="#directory" className="hover:text-teal-300 transition-colors">
                  Sunset Beach Holiday Park & Stay
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Actions & Live Data */}
          <div>
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">
              Community Tools
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={onOpenSubmitModal} className="text-teal-400 hover:underline font-semibold">
                  + Submit New Ad or Listing
                </button>
              </li>
              <li>
                <button onClick={onOpenTideModal} className="hover:text-teal-300 transition-colors">
                  Live Tide Chart & Surf Report
                </button>
              </li>
              <li>
                <span className="text-slate-500">
                  Moderated Local Triage Queue
                </span>
              </li>
            </ul>
          </div>

          {/* Emergency & Safety Contacts */}
          <div>
            <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5" /> Emergency Contacts
            </h4>
            <ul className="space-y-1.5 text-slate-300">
              {EMERGENCY_CONTACTS.map((contact, idx) => (
                <li key={idx} className="flex justify-between items-center py-1 border-b border-slate-900">
                  <span className="text-slate-400 text-[11px] truncate max-w-[150px]">{contact.name}</span>
                  <a href={`tel:${contact.phone}`} className="font-bold text-amber-300 hover:underline">
                    {contact.phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>© {new Date().getFullYear()} Port Waikato Community Hub. Made for Sunset Beach & River Mouth Locals.</p>
          <p className="flex items-center gap-1">
            <span>Coastal Aotearoa New Zealand</span>
            <Anchor className="w-3.5 h-3.5 text-teal-400 ml-1" />
          </p>
        </div>

      </div>
    </footer>
  );
};
