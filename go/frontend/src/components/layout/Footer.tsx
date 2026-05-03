import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full glass-dark border-t border-white/5 py-12 mt-20">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-accent flex items-center justify-center font-bold text-lg">
              D
            </div>
            <span className="font-poppins font-bold text-lg">Design Dreamer</span>
          </div>
          <p className="text-slate-400 text-sm">
            Create. Edit. Grow. Earn. The all-in-one digital marketing and creative studio platform.
          </p>
        </div>
        
        <div>
          <h4 className="font-semibold mb-4 text-white">Product</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="#" className="hover:text-primary transition-colors">Photo Editor</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Video Editor</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">AI Image Generator</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-white">Resources</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="#" className="hover:text-primary transition-colors">Community</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Tutorials</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Support</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-white">Legal</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-white/5 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} Design Dreamer. All rights reserved.
      </div>
    </footer>
  );
}
