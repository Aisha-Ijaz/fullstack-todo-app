export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Terms of Service</h1>
          
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-300">
              Welcome to TodoFlow. These terms and conditions outline the rules and regulations for the use of our application.
            </p>
            
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Acceptance of Terms</h2>
            <p className="text-gray-600 dark:text-gray-300">
              By accessing and using TodoFlow, you accept and agree to be bound by the terms and provisions of this agreement.
            </p>
            
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">License to Use</h2>
            <p className="text-gray-600 dark:text-gray-300">
              TodoFlow grants you a limited, non-exclusive, non-transferable license to use the application for your personal or internal business purposes.
            </p>
            
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">User Responsibilities</h2>
            <p className="text-gray-600 dark:text-gray-300">
              You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer.
            </p>
            
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Data and Privacy</h2>
            <p className="text-gray-600 dark:text-gray-300">
              We are committed to protecting your privacy. Please review our Privacy Policy to understand our practices regarding your data.
            </p>
            
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Limitation of Liability</h2>
            <p className="text-gray-600 dark:text-gray-300">
              TodoFlow shall not be liable for any indirect, incidental, special, consequential, or punitive damages.
            </p>
            
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Changes to Terms</h2>
            <p className="text-gray-600 dark:text-gray-300">
              We reserve the right to modify these terms at any time. Continued use of the application constitutes acceptance of the revised terms.
            </p>
            
            <div className="mt-12 text-center">
              <p className="text-gray-600 dark:text-gray-400">
                Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}