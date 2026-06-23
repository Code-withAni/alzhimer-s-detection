const stageConfig = {
  'Non Demented': {
    color: 'bg-green-100 text-green-800 border-green-200',
    icon: (
      <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    bgGradient: 'from-green-50 to-emerald-50',
  },
  'Verymild Demented': {
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    icon: (
      <svg className="w-8 h-8 text-yellow-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
      </svg>
    ),
    bgGradient: 'from-yellow-50 to-amber-50',
  },
  'Mild Demented': {
    color: 'bg-orange-100 text-orange-800 border-orange-200',
    icon: (
      <svg className="w-8 h-8 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    bgGradient: 'from-orange-50 to-red-50',
  },
  'Moderate Demented': {
    color: 'bg-red-100 text-red-800 border-red-200',
    icon: (
      <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
      </svg>
    ),
    bgGradient: 'from-red-50 to-rose-50',
  },
}

function PredictionResult({ result }) {
  if (!result) return null

  const { prediction, confidence, description } = result
  const config = stageConfig[prediction] || stageConfig['Non Demented']

  const confidenceColor = confidence >= 90 ? 'text-green-600' : confidence >= 70 ? 'text-yellow-600' : 'text-orange-600'

  return (
    <div className={"animate-slide-up bg-gradient-to-br " + config.bgGradient + " rounded-2xl p-8 border " + config.color}>
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 bg-white/80 backdrop-blur-sm rounded-xl shadow-sm">
          {config.icon}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-500 mb-1">Predicted Stage</p>
          <h3 className="text-2xl font-bold text-gray-900">{prediction}</h3>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-600">Confidence</span>
          <span className={"text-lg font-bold " + confidenceColor}>{confidence}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div
            className={"h-full rounded-full transition-all duration-1000 ease-out " + (confidence >= 90 ? 'bg-green-500' : confidence >= 70 ? 'bg-yellow-500' : 'bg-orange-500')}
            style={{ width: confidence + '%' }}
          ></div>
        </div>
      </div>

      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6">
        <h4 className="font-semibold text-gray-900 mb-2">Stage Description</h4>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  )
}

export { stageConfig }
export default PredictionResult