import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">AlzDetect</h3>
            <p className="text-sm leading-relaxed">
              AI-powered Alzheimer's Disease detection using deep learning on MRI scans.
              Early detection can make a significant difference in patient outcomes.
            </p>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/detect" className="hover:text-white transition-colors">Detection</Link></li>
              <li><Link to="/about-alzheimers" className="hover:text-white transition-colors">About Alzheimer's</Link></li>
              <li><Link to="/about-project" className="hover:text-white transition-colors">About Project</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Disclaimer</h3>
            <p className="text-sm leading-relaxed">
              This tool is for educational and research purposes only. It is not a substitute
              for professional medical advice, diagnosis, or treatment.
            </p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} AlzDetect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
