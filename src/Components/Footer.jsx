import React from "react";
import { ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-card py-10 md:pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* TOP: Logo + Tagline (Perfectly Centered) */}
        <div className="flex flex-col items-center space-y-4 mb-10">
          {/* Wolf Logo */}
          {/* <div className="w-20 h-20 md:w-20 md:h-20 bg-primary rounded-full flex items-center justify-center border border-primary"> */}
          <svg viewBox="0 0 24 24" fill="none" className="w-7 h-7">
            <path
              d="M12 2L2 22H22L12 2Z"
              fill="currentColor"
              className="text-primary"
            />
          </svg>
          {/* </div> */}

          <div className="text-center space-y-2">
            <h3 className="text-2xl md:text-3xl font-bold tracking-widest text-primary">
              ApeX Studios
            </h3>
            <p className="text-secondary uppercase tracking-widest text-sm">
              Capturing love, honoring legacy
            </p>
          </div>
        </div>

        {/* BOTTOM: Contact + Copyright + Back to Top */}
        <div className="border-t border-primary/20 pt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-secondary">
            {/* LEFT: Contact Info */}
            <div className="text-center md:text-left space-y-1">
              <p>www.apexstudios.in</p>
              <p>hello@apexstudios.in</p>
              <p>+1 9876543210</p>
            </div>

            {/* RIGHT: Copyright + Back to Top */}
            <div className="flex flex-col items-center md:items-end space-y-4">
              <button
                onClick={scrollToTop}
                className="group p-3 rounded-full bg-primary/10 border border-primary/30 hover:bg-primary/20 transition-all duration-300"
                aria-label="Back to top"
              >
                <ArrowUp className="w-5 h-5 text-primary group-hover:-translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
        <div className="flex justify-center pt-5">
          <p className="text-secondary">© All rights reserved Apex Studios.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
