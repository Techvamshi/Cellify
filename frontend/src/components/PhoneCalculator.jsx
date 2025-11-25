import React, { useState } from 'react'

const PhoneCalculator = ({ brands }) => {
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedModel, setSelectedModel] = useState('')
  const [selectedCondition, setSelectedCondition] = useState('')
  const [selectedStorage, setSelectedStorage] = useState('')
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleBrandSelect = (brandId) => {
    setSelectedBrand(brandId)
    setSelectedModel('')
    setSelectedCondition('')
    setSelectedStorage('')
    setQuote(null)
  }

  const handleModelSelect = (model) => {
    setSelectedModel(model)
    setSelectedCondition('')
    setSelectedStorage('')
    setQuote(null)
  }

  const handleConditionSelect = (condition) => {
    setSelectedCondition(condition)
    calculateQuote(condition, selectedStorage)
  }

  const handleStorageSelect = (storage) => {
    setSelectedStorage(storage)
    calculateQuote(selectedCondition, storage)
  }

  const calculateQuote = async (condition, storage) => {
    if (selectedBrand && selectedModel && condition && storage) {
      setLoading(true)
      try {
        const response = await fetch('/api/get-quote', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            brand: selectedBrand,
            model: selectedModel,
            condition: condition,
            storage: storage
          })
        })
        const result = await response.json()
        setQuote(result)
      } catch (error) {
        console.error('Error calculating quote:', error)
        // Fallback calculation
        const basePrices = {
          'iPhone 15 Pro Max': 80000, 'iPhone 15 Pro': 70000, 'iPhone 15': 60000,
          'iPhone 14 Pro Max': 65000, 'iPhone 14 Pro': 55000, 'iPhone 14': 45000,
          'Galaxy S24 Ultra': 75000, 'Galaxy S24+': 60000, 'Galaxy S24': 50000,
          'Galaxy S23 Ultra': 55000, 'OnePlus 12': 45000, 'OnePlus 11': 35000,
          'Xiaomi 14': 40000, 'Xiaomi 13 Pro': 35000, 'Xiaomi 13': 30000
        }
        const conditionMultipliers = {'flawless': 0.85, 'good': 0.70, 'average': 0.55}
        const storageAddons = {'64GB': 0, '128GB': 2000, '256GB': 5000, '512GB': 8000}

        const basePrice = basePrices[selectedModel] || 20000
        const finalPrice = Math.floor(basePrice * conditionMultipliers[condition] + storageAddons[storage])

        setQuote({
          success: true,
          price: finalPrice,
          message: `Your ${selectedModel} in ${condition} condition is worth ₹${finalPrice.toLocaleString()}!`
        })
      } finally {
        setLoading(false)
      }
    }
  }

  const getSelectedBrand = () => {
    return brands.find(brand => brand.id === selectedBrand)
  }

  // Get condition styling based on selection
  const getConditionStyle = (conditionId, currentCondition) => {
    if (conditionId !== currentCondition) {
      return 'border-gray-200 hover:border-gray-400'
    }

    switch (conditionId) {
      case 'flawless':
        return 'border-green-500 bg-green-50'
      case 'good':
        return 'border-yellow-500 bg-yellow-50'
      case 'average':
        return 'border-red-500 bg-red-50'
      default:
        return 'border-gray-200'
    }
  }

  // Get condition text color
  const getConditionTextColor = (conditionId) => {
    switch (conditionId) {
      case 'flawless':
        return 'text-green-600'
      case 'good':
        return 'text-yellow-600'
      case 'average':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  return (
    <section id="calculator" className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              3-Step Instant Quote
            </span>
          </h2>
          <p className="text-gray-600 text-lg">Select your device and see the magic price! ✨</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 shadow-xl">
          {/* Step 1: Brand Selection */}
          <div className="mb-8">
            <label className="block text-lg font-semibold text-gray-800 mb-4">
              <i className="fas fa-mobile-alt mr-2 text-purple-500"></i>
              Step 1: Choose Your Brand
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {brands.map(brand => (
                <div
                  key={brand.id}
                  className={`brand-card bg-white rounded-xl p-4 text-center cursor-pointer border-2 transition duration-300 ${
                    selectedBrand === brand.id
                      ? 'border-purple-500 bg-purple-50'
                      : 'border-transparent hover:border-purple-500'
                  }`}
                  onClick={() => handleBrandSelect(brand.id)}
                >
                  <div className="text-3xl mb-2">{brand.logo}</div>
                  <div className="font-semibold text-gray-800">{brand.name}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Step 2: Model Selection */}
          {selectedBrand && (
            <div className="mb-8">
              <label className="block text-lg font-semibold text-gray-800 mb-4">
                <i className="fas fa-list mr-2 text-purple-500"></i>
                Step 2: Select Your Model
              </label>
              <select
                value={selectedModel}
                onChange={(e) => handleModelSelect(e.target.value)}
                className="w-full p-4 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 transition duration-300"
              >
                <option value="">Choose a model...</option>
                {getSelectedBrand()?.models.map(model => (
                  <option key={model} value={model}>{model}</option>
                ))}
              </select>
            </div>
          )}

          {/* Step 3: Condition & Storage */}
          {selectedModel && (
            <div className="space-y-6">
              <div>
                <label className="block text-lg font-semibold text-gray-800 mb-4">
                  <i className="fas fa-star mr-2 text-purple-500"></i>
                  Step 3: Tell Us About Your Phone
                </label>

                {/* Condition */}
                <div className="mb-6">
                  <div className="font-medium text-gray-700 mb-3">Condition:</div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      { id: 'flawless', label: '✨ Flawless', desc: 'No scratches, like new' },
                      { id: 'good', label: '👍 Good', desc: 'Minor signs of use' },
                      { id: 'average', label: '📱 Average', desc: 'Visible wear & tear' }
                    ].map(condition => (
                      <div
                        key={condition.id}
                        className={`condition-option bg-white rounded-xl p-4 cursor-pointer border-2 transition duration-300 ${getConditionStyle(condition.id, selectedCondition)}`}
                        onClick={() => handleConditionSelect(condition.id)}
                      >
                        <div className={`font-semibold mb-2 ${getConditionTextColor(condition.id)}`}>
                          {condition.label}
                        </div>
                        <div className="text-sm text-gray-600">{condition.desc}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Storage */}
                <div>
                  <div className="font-medium text-gray-700 mb-3">Storage Capacity:</div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['64GB', '128GB', '256GB', '512GB'].map(storage => (
                      <div
                        key={storage}
                        className={`storage-option bg-white rounded-xl p-4 text-center cursor-pointer border-2 transition duration-300 ${
                          selectedStorage === storage
                            ? 'border-purple-500 bg-purple-50'
                            : 'border-gray-200 hover:border-purple-500'
                        }`}
                        onClick={() => handleStorageSelect(storage)}
                      >
                        <div className="font-semibold text-gray-800">{storage}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quote Result */}
              {quote && (
                <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-2xl p-8 text-white text-center">
                  <div className="text-2xl font-bold mb-2">🎉 Your Phone is Worth!</div>
                  <div className="text-5xl font-bold mb-4">
                    ₹{quote.price?.toLocaleString()}
                  </div>
                  <div className="text-lg opacity-90 mb-6">Instant cash offer • Free doorstep pickup</div>
                  <button className="bg-white text-green-600 px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition duration-300">
                    🚀 SELL NOW & GET CASH
                  </button>
                </div>
              )}

              {loading && (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
                  <p className="mt-4 text-gray-600">Calculating your quote...</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default PhoneCalculator