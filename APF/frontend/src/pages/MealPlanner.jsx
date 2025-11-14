import { useState } from 'react';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { FaShoppingCart, FaSave } from 'react-icons/fa';

export default function MealPlanner() {
  const [duration, setDuration] = useState(7);
  const [preferences, setPreferences] = useState('');
  const [mealPlan, setMealPlan] = useState(null);
  const [groceryList, setGroceryList] = useState(null);
  const [loading, setLoading] = useState(false);
  const [generatingGrocery, setGeneratingGrocery] = useState(false);

  const generateMealPlan = async () => {
    setLoading(true);
    try {
      const response = await api.post('/meal/generate-plan', {
        duration,
        preferences
      });
      setMealPlan(response.data.mealPlan);
    } catch (error) {
      console.error('Error generating meal plan:', error);
      alert('Failed to generate meal plan');
    } finally {
      setLoading(false);
    }
  };

  const generateGroceryList = async () => {
    if (!mealPlan) return;
    setGeneratingGrocery(true);
    try {
      const response = await api.post('/meal/grocery-list', { mealPlan });
      setGroceryList(response.data.groceryList);
    } catch (error) {
      console.error('Error generating grocery list:', error);
      alert('Failed to generate grocery list');
    } finally {
      setGeneratingGrocery(false);
    }
  };

  const saveMealPlan = async () => {
    if (!mealPlan) return;
    try {
      await api.post('/meal/save-plan', { mealPlan });
      alert('Meal plan saved successfully!');
    } catch (error) {
      console.error('Error saving meal plan:', error);
      alert('Failed to save meal plan');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-4xl font-bold mb-2">Meal Planner</h1>
        <p className="text-gray-600 mb-8">Generate personalized meal plans and grocery lists</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Meal Plan Generator */}
            <div className="card">
              <h2 className="text-2xl font-bold mb-4">Generate Meal Plan</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Duration (days)
                  </label>
                  <input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(parseInt(e.target.value))}
                    min="1"
                    max="30"
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Additional Preferences
                  </label>
                  <textarea
                    value={preferences}
                    onChange={(e) => setPreferences(e.target.value)}
                    rows={3}
                    className="input-field"
                    placeholder="Any specific preferences or requirements..."
                  />
                </div>
                <button
                  onClick={generateMealPlan}
                  disabled={loading}
                  className="btn-primary w-full"
                >
                  {loading ? 'Generating...' : 'Generate Meal Plan'}
                </button>
              </div>
            </div>

            {/* Meal Plan Display */}
            {mealPlan && (
              <div className="card">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold">
                    {duration}-Day Meal Plan
                  </h2>
                  <button
                    onClick={saveMealPlan}
                    className="btn-secondary flex items-center gap-2"
                  >
                    <FaSave />
                    Save Plan
                  </button>
                </div>
                <div className="space-y-4">
                  {mealPlan.meals.map((day, index) => (
                    <div key={index} className="border rounded-xl p-4">
                      <h3 className="font-bold text-lg mb-2">Day {day.day}</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {['breakfast', 'lunch', 'dinner', 'snacks'].map((mealType) => (
                          <div key={mealType} className="bg-gray-50 rounded-lg p-3">
                            <h4 className="font-semibold capitalize mb-2">{mealType}</h4>
                            {day[mealType]?.foods?.length > 0 ? (
                              <ul className="text-sm space-y-1">
                                {day[mealType].foods.map((food, foodIndex) => (
                                  <li key={foodIndex}>
                                    {typeof food === 'string' ? food : food.name}
                                  </li>
                                ))}
                              </ul>
                            ) : (
                              <p className="text-sm text-gray-500">Not specified</p>
                            )}
                            {day[mealType]?.calories && (
                              <p className="text-xs text-gray-600 mt-2">
                                {day[mealType].calories} cal
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Grocery List */}
          <div className="card">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold">Grocery List</h2>
              {mealPlan && (
                <button
                  onClick={generateGroceryList}
                  disabled={generatingGrocery}
                  className="btn-primary flex items-center gap-2 text-sm"
                >
                  <FaShoppingCart />
                  {generatingGrocery ? 'Generating...' : 'Generate'}
                </button>
              )}
            </div>
            {groceryList && groceryList.length > 0 ? (
              <div className="space-y-2">
                {groceryList.map((item, index) => (
                  <div key={index} className="flex justify-between items-center py-2 border-b last:border-0">
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-600">{item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-gray-500 py-12">
                <FaShoppingCart className="text-6xl mx-auto mb-4 text-gray-300" />
                <p>Generate a meal plan first to create a grocery list</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

