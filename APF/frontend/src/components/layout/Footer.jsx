export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">NutriNexus</h3>
            <p className="text-gray-400">
              Your personal nutrition platform connecting you with expert dietitians and AI-powered nutrition guidance.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-gray-400">
              <li>1:1 Dietitian Consultations</li>
              <li>AI Nutrition Assistant</li>
              <li>Ingredient Scanner</li>
              <li>Meal Planning</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Health Profile</li>
              <li>Progress Tracking</li>
              <li>Diet Plans</li>
              <li>Grocery Lists</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <p className="text-gray-400">
              support@nutrinexus.com
            </p>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 NutriNexus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

