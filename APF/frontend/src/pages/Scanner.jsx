import { useState } from 'react';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { FaUpload, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

export default function Scanner() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const handleScan = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);

      const response = await api.post('/scanner/scan', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      setResult(response.data);
    } catch (error) {
      console.error('Error scanning:', error);
      alert('Failed to scan image. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getSafetyColor = (rating) => {
    if (rating >= 8) return 'text-green-600';
    if (rating >= 5) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">Ingredient Scanner</h1>
        <p className="text-gray-600 mb-8">Upload an image of a product label to analyze ingredients</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="card">
            <h2 className="text-2xl font-bold mb-4">Upload Image</h2>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
              {preview ? (
                <div>
                  <img
                    src={preview}
                    alt="Preview"
                    className="max-w-full h-auto rounded-lg mb-4"
                  />
                  <button
                    onClick={() => {
                      setSelectedFile(null);
                      setPreview(null);
                    }}
                    className="text-sm text-gray-600 hover:text-gray-800"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div>
                  <FaUpload className="text-4xl text-gray-400 mx-auto mb-4" />
                  <label className="btn-primary cursor-pointer inline-block">
                    Choose Image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                  <p className="text-sm text-gray-500 mt-2">PNG, JPG up to 10MB</p>
                </div>
              )}
            </div>
            {selectedFile && (
              <button
                onClick={handleScan}
                disabled={loading}
                className="btn-primary w-full mt-4"
              >
                {loading ? 'Scanning...' : 'Scan Ingredients'}
              </button>
            )}
          </div>

          <div className="card">
            <h2 className="text-2xl font-bold mb-4">Analysis Results</h2>
            {result ? (
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold">Safety Rating</span>
                    <span className={`text-2xl font-bold ${getSafetyColor(result.safetyRating)}`}>
                      {result.safetyRating}/10
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        result.safetyRating >= 8 ? 'bg-green-600' :
                        result.safetyRating >= 5 ? 'bg-yellow-600' : 'bg-red-600'
                      }`}
                      style={{ width: `${(result.safetyRating / 10) * 100}%` }}
                    ></div>
                  </div>
                </div>

                {result.harmfulIngredients && result.harmfulIngredients.length > 0 && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-red-700 mb-2">
                      <FaExclamationTriangle />
                      <span className="font-semibold">Harmful Ingredients Detected</span>
                    </div>
                    <ul className="list-disc list-inside text-sm">
                      {result.harmfulIngredients.map((ingredient, index) => (
                        <li key={index}>{ingredient}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="bg-gray-50 rounded-xl p-4">
                  <h3 className="font-semibold mb-2">Analysis</h3>
                  <p className="text-sm text-gray-700 whitespace-pre-wrap">{result.analysis}</p>
                </div>

                {result.extractedText && (
                  <div className="bg-gray-50 rounded-xl p-4">
                    <h3 className="font-semibold mb-2">Extracted Text</h3>
                    <p className="text-xs text-gray-600 whitespace-pre-wrap">{result.extractedText}</p>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center text-gray-500 py-12">
                <FaCheckCircle className="text-6xl mx-auto mb-4 text-gray-300" />
                <p>Upload an image to see analysis results</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

