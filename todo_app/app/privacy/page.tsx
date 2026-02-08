export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Privacy Policy</h1>
          
          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-gray-600 dark:text-gray-300">
              Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you use TodoFlow.
            </p>
            
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Information We Collect</h2>
            <p className="text-gray-600 dark:text-gray-300">
              We collect information you provide directly to us, such as when you create an account, use our services, or communicate with us.
            </p>
            <ul className="list-disc pl-6 mt-2 text-gray-600 dark:text-gray-300">
              <li>Email address and account credentials</li>
              <li>Task and project information you create</li>
              <li>Usage data and preferences</li>
              <li>Device and browser information</li>
            </ul>
            
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">How We Use Your Information</h2>
            <p className="text-gray-600 dark:text-gray-300">
              We use the information we collect to provide, maintain, and improve our services.
            </p>
            <ul className="list-disc pl-6 mt-2 text-gray-600 dark:text-gray-300">
              <li>To provide and maintain our service</li>
              <li>To notify you about changes to our service</li>
              <li>To provide customer support</li>
              <li>To monitor the usage of our service</li>
              <li>To detect, prevent, and address technical issues</li>
            </ul>
            
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Data Security</h2>
            <p className="text-gray-600 dark:text-gray-300">
              We implement appropriate security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information.
            </p>
            
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Data Sharing</h2>
            <p className="text-gray-600 dark:text-gray-300">
              We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners.
            </p>
            
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Your Rights</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Depending on your location, you may have certain rights regarding your personal data:
            </p>
            <ul className="list-disc pl-6 mt-2 text-gray-600 dark:text-gray-300">
              <li>The right to access your personal data</li>
              <li>The right to rectification of inaccurate data</li>
              <li>The right to erasure of your data</li>
              <li>The right to restrict processing</li>
              <li>The right to data portability</li>
            </ul>
            
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Cookies</h2>
            <p className="text-gray-600 dark:text-gray-300">
              We use cookies and similar tracking technologies to track activity on our service and hold certain information.
            </p>
            
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Changes to This Privacy Policy</h2>
            <p className="text-gray-600 dark:text-gray-300">
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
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