import { Link } from 'react-router-dom'

const symptoms = [
  {
    title: 'Memory Loss',
    description: 'Forgetting recently learned information, important dates or events, asking for the same information repeatedly.',
    icon: 'M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z',
  },
  {
    title: 'Difficulty Planning',
    description: 'Trouble developing and following a plan, working with numbers, or concentrating on tasks.',
    icon: 'M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75',
  },
  {
    title: 'Confusion with Time',
    description: 'Losing track of dates, seasons, and the passage of time. Trouble understanding something if not happening immediately.',
    icon: 'M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Language Problems',
    description: 'Difficulty following or joining a conversation. Struggling with vocabulary, finding the right word, or calling things by the wrong name.',
    icon: 'M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155',
  },
  {
    title: 'Poor Judgment',
    description: 'Changes in decision-making ability, poor judgment with money, or reduced ability to respond to everyday problems.',
    icon: 'M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z',
  },
  {
    title: 'Withdrawal',
    description: 'Withdrawing from work or social activities, losing interest in hobbies, and avoiding social engagements.',
    icon: 'M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z',
  },
]

const riskFactors = [
  { title: 'Age', description: 'Risk increases significantly after age 65' },
  { title: 'Family History', description: 'Genetics play a role in risk' },
  { title: 'Heart Health', description: 'Cardiovascular risk factors increase risk' },
  { title: 'Head Injuries', description: 'Severe head trauma may increase risk' },
  { title: 'Lifestyle', description: 'Diet, exercise, and social engagement matter' },
]

function AboutAlzheimers() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 py-20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Alzheimer&apos;s Disease</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Understanding Alzheimer&apos;s is the first step toward early detection and better care.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-8">What is Alzheimer&apos;s Disease?</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Alzheimer&apos;s disease is a progressive neurodegenerative disorder that affects the brain&apos;s
            ability to function properly. It is the most common cause of dementia, accounting for
            60-80% of all dementia cases worldwide.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            The disease is characterized by the buildup of abnormal protein deposits in the brain,
            including amyloid plaques and tau tangles. These deposits damage and destroy brain cells,
            leading to progressive cognitive decline.
          </p>
          <p className="text-gray-600 leading-relaxed">
            While there is currently no cure for Alzheimer&apos;s disease, early detection and intervention
            can help manage symptoms, slow progression, and improve quality of life for patients and
            their families.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">Common Symptoms</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {symptoms.map((symptom, index) => (
              <div key={index} className="card animate-slide-up" style={{ animationDelay: (index * 0.1) + 's' }}>
                <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={symptom.icon} />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{symptom.title}</h3>
                <p className="text-sm text-gray-600">{symptom.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-8">Risk Factors</h2>
          <div className="space-y-4">
            {riskFactors.map((factor, index) => (
              <div key={index} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl animate-slide-up" style={{ animationDelay: (index * 0.1) + 's' }}>
                <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{factor.title}</h3>
                  <p className="text-sm text-gray-600">{factor.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-8">Importance of Early Detection</h2>
          <div className="card">
            <p className="text-gray-600 leading-relaxed mb-4">
              Early detection of Alzheimer&apos;s disease is crucial for several reasons. It allows for
              early intervention with medications and therapies that can help manage symptoms and
              potentially slow disease progression.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Early diagnosis also gives patients and their families more time to plan for the future,
              make important legal and financial decisions, and access support services and clinical trials.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our AI-powered detection tool aims to assist healthcare professionals by providing
              quick and accurate analysis of MRI scans, potentially enabling earlier intervention
              and better outcomes.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <svg className="w-12 h-12 mx-auto mb-4 text-yellow-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            <h2 className="text-2xl font-bold mb-4">Disclaimer</h2>
            <p className="text-blue-100 leading-relaxed">
              This tool is for educational and research purposes only. It is not a substitute for
              professional medical advice, diagnosis, or treatment. Always consult with qualified
              healthcare providers for medical decisions.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutAlzheimers