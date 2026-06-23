const techStack = [
  {
    category: 'Frontend',
    items: ['React', 'Vite', 'Tailwind CSS', 'Axios', 'React Router'],
    color: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    category: 'Backend',
    items: ['Flask', 'Flask-CORS', 'Python 3', 'REST API'],
    color: 'bg-green-50 text-green-700 border-green-200',
  },
  {
    category: 'Machine Learning',
    items: ['TensorFlow 1.x', 'Inception v3', 'Transfer Learning', 'Frozen Graph (.pb)'],
    color: 'bg-purple-50 text-purple-700 border-purple-200',
  },
]

const pipelineSteps = [
  {
    step: '01',
    title: 'Image Upload',
    description: 'MRI brain scan image is uploaded via the React frontend and sent to the Flask API.',
  },
  {
    step: '02',
    title: 'Preprocessing',
    description: 'The image is resized to 299x299 pixels and normalized using mean=128 and std=128.',
  },
  {
    step: '03',
    title: 'TensorFlow Inference',
    description: 'The preprocessed image is fed into the frozen Inception v3 graph which runs a forward pass.',
  },
  {
    step: '04',
    title: 'Classification',
    description: 'The final layer outputs probabilities for each of the 4 classes using softmax activation.',
  },
  {
    step: '05',
    title: 'Result Generation',
    description: 'The top prediction with confidence score and stage description is returned as JSON.',
  },
]

function AboutProject() {
  return (
    <div className="min-h-screen pt-24 pb-12">
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 py-20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About The Project</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Leveraging deep learning for early Alzheimer&apos;s disease detection through MRI analysis.
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-8">Deep Learning Overview</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Deep learning is a subset of machine learning that uses artificial neural networks with
            multiple layers to progressively extract higher-level features from raw input. For image
            analysis, Convolutional Neural Networks (CNNs) are particularly effective at learning
            hierarchical representations of visual data.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Our model uses transfer learning with Inception v3, a state-of-the-art CNN architecture
            pre-trained on ImageNet. By leveraging this pre-trained model, we can achieve high accuracy
            even with a relatively small dataset of MRI scans.
          </p>
          <p className="text-gray-600 leading-relaxed">
            The model&apos;s final classification layer has been retrained specifically on Alzheimer&apos;s
            disease MRI data to distinguish between four stages: Non Demented, Very Mild Demented,
            Mild Demented, and Moderate Demented.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-12">How The Model Works</h2>
          <div className="space-y-6">
            {pipelineSteps.map((item, index) => (
              <div key={index} className="flex items-start gap-6 animate-slide-up" style={{ animationDelay: (index * 0.15) + 's' }}>
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary-600 text-white flex items-center justify-center font-bold text-lg">
                  {item.step}
                </div>
                <div className="flex-1 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-900 text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-8">TensorFlow Inference Process</h2>
          <div className="card">
            <p className="text-gray-600 leading-relaxed mb-4">
              Our project uses a <strong>TensorFlow 1.x frozen graph (.pb file)</strong> for inference.
              The frozen graph contains both the Inception v3 base architecture and the retrained
              classification layer with all weights embedded as constants.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              The inference process follows these steps:
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-600 mb-4">
              <li>Load the frozen graph from <code className="bg-gray-100 px-2 py-0.5 rounded text-sm">retrained_graph.pb</code></li>
              <li>Read and decode the uploaded MRI image</li>
              <li>Resize to 299x299 pixels (Inception v3 input size)</li>
              <li>Normalize pixels: <code className="bg-gray-100 px-2 py-0.5 rounded text-sm">(pixel - 128) / 128</code></li>
              <li>Feed through the graph and get softmax probabilities</li>
              <li>Return the class with highest confidence</li>
            </ol>
            <p className="text-gray-600 leading-relaxed">
              The model achieves strong classification accuracy across all four stages, making it a
              valuable tool for assisting in early detection efforts.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-8">Dataset Overview</h2>
          <div className="card">
            <p className="text-gray-600 leading-relaxed mb-4">
              The model was trained on a comprehensive dataset of MRI brain scans categorized into
              four classes representing different stages of Alzheimer&apos;s disease. The dataset includes
              thousands of images collected from various medical imaging sources.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Dataset distribution:
            </p>
            <div className="space-y-3 mb-4">
              {[
                { label: 'Non Demented', color: 'bg-green-500', pct: '40%' },
                { label: 'Very Mild Demented', color: 'bg-yellow-500', pct: '25%' },
                { label: 'Mild Demented', color: 'bg-orange-500', pct: '20%' },
                { label: 'Moderate Demented', color: 'bg-red-500', pct: '15%' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className={"w-3 h-3 rounded-full " + item.color}></div>
                  <span className="text-sm text-gray-700 flex-1">{item.label}</span>
                  <span className="text-sm font-medium text-gray-900">{item.pct}</span>
                </div>
              ))}
            </div>
            <p className="text-gray-600 leading-relaxed text-sm">
              Data augmentation techniques were applied during training to improve model robustness
              and generalization.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="section-title text-center mb-8">Technologies Used</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {techStack.map((stack, index) => (
              <div key={index} className={"rounded-xl p-6 border " + stack.color + " animate-slide-up"} style={{ animationDelay: (index * 0.1) + 's' }}>
                <h3 className="font-semibold mb-3">{stack.category}</h3>
                <ul className="space-y-2">
                  {stack.items.map((item, i) => (
                    <li key={i} className="text-sm flex items-center gap-2">
                      <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutProject