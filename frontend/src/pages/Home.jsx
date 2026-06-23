import { Link } from 'react-router-dom'

function Home() {
  return (
    <div>
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white/80 text-sm mb-8">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              AI-Powered Medical Imaging
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Alzheimer&apos;s Disease Detection using Deep Learning
            </h1>
            <p className="text-xl text-blue-100 leading-relaxed mb-8 max-w-2xl">
              Early detection of Alzheimer&apos;s disease through advanced deep learning analysis of MRI brain scans.
              Our AI model analyzes structural changes with high accuracy to identify early signs of cognitive decline.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/detect" className="btn-primary text-lg px-10 py-4 inline-flex items-center gap-2">
                Start Diagnosis
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link to="/about-alzheimers" className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold py-4 px-10 rounded-lg border border-white/20 transition-all duration-300">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Why Early Detection Matters</h2>
            <p className="section-subtitle">
              Early diagnosis of Alzheimer&apos;s disease can significantly improve quality of life and treatment outcomes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card text-center animate-slide-up">
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-blue-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Better Treatment Options</h3>
              <p className="text-gray-600">Early detection opens doors to more effective treatments and clinical trials that can slow disease progression.</p>
            </div>
            <div className="card text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-green-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">More Time for Planning</h3>
              <p className="text-gray-600">Early diagnosis gives patients and families valuable time to plan for the future and access support services.</p>
            </div>
            <div className="card text-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-purple-100 flex items-center justify-center">
                <svg className="w-8 h-8 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Improved Quality of Life</h3>
              <p className="text-gray-600">Early intervention can help maintain independence longer and improve overall quality of life for patients.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">About Alzheimer&apos;s Disease</h2>
            <p className="section-subtitle">
              Alzheimer&apos;s is a progressive neurodegenerative disease that affects millions worldwide.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-gray-600 leading-relaxed mb-4">
                Alzheimer&apos;s disease is the most common cause of dementia, accounting for 60-80% of cases.
                It is a progressive brain disorder that slowly destroys memory, thinking skills, and the
                ability to carry out simple tasks.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                The disease is named after Dr. Alois Alzheimer, who first described it in 1906.
                While age is the greatest known risk factor, Alzheimer&apos;s is not a normal part of aging.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our deep learning model analyzes MRI scans to detect patterns associated with different
                stages of Alzheimer&apos;s disease, assisting healthcare professionals in early diagnosis.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { number: '55M+', label: 'People affected worldwide', bg: 'bg-blue-50', color: 'text-blue-600' },
                { number: '2/3', label: 'Are women', bg: 'bg-purple-50', color: 'text-purple-600' },
                { number: '10M+', label: 'New cases per year', bg: 'bg-red-50', color: 'text-red-600' },
                { number: '1 in 3', label: "Seniors die with Alzheimer's", bg: 'bg-orange-50', color: 'text-orange-600' },
              ].map((stat, i) => (
                <div key={i} className={"rounded-xl p-6 text-center animate-slide-up " + stat.bg} style={{ animationDelay: (i * 0.1) + 's' }}>
                  <p className={"text-3xl font-bold mb-1 " + stat.color}>{stat.number}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home