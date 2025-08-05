'use client';
import { useSession } from 'next-auth/react';
import Link from 'next/link';

export default function Home() {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50">
      {/* Header */}
      <nav className="bg-white shadow-md border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">In</span>
              </div>
              <span className="font-bold text-xl text-gray-900">IndiaConnect</span>
            </Link>
            <div className="flex space-x-3">
              {session ? (
                <>
                  <Link href="/dashboard" className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300">
                    Dashboard
                  </Link>
                  <Link href="/profile" className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                    Profile
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/auth/signin" className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 py-2 rounded-lg font-medium transition-all duration-300">
                    Sign In
                  </Link>
                  <Link href="/auth/signup" className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                    Join Now
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to <span className="bg-gradient-to-r from-orange-500 to-green-600 bg-clip-text text-transparent">IndiaConnect</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect with India's top tech professionals, innovators, and entrepreneurs. Build your network in the world's largest IT ecosystem.
          </p>
          
          <div className="flex justify-center space-x-4 mb-12">
            {session ? (
              <>
                <Link href="/dashboard" className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                  Go to Dashboard
                </Link>
                <Link href="/profile" className="bg-white hover:bg-gray-50 text-gray-800 px-8 py-3 rounded-lg font-semibold text-lg border border-gray-300 transition-colors">
                  View Profile
                </Link>
              </>
            ) : (
              <>
                <Link href="/auth/signup" className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105">
                  Join IndiaConnect
                </Link>
                <Link href="/auth/signin" className="bg-white hover:bg-gray-50 text-gray-800 px-8 py-3 rounded-lg font-semibold text-lg border border-gray-300 transition-colors">
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🤝</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Connect Across India</h3>
            <p className="text-gray-600">Build meaningful professional relationships from Mumbai to Chennai, Delhi to Bangalore.</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">💡</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Share Innovation</h3>
            <p className="text-gray-600">Share your ideas, startup journeys, and professional insights with India's tech community.</p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🌟</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Grow Together</h3>
            <p className="text-gray-600">Discover opportunities in India's booming startup ecosystem and IT industry.</p>
          </div>
        </div>

        {/* Sample Posts Preview */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Recent Community Posts</h2>
          
          <div className="space-y-4">
            {/* Sample Post 1 - Indian Tech Professional */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">RS</span>
                </div>
                <div className="ml-3">
                  <h4 className="font-semibold text-gray-900">Rahul Sharma</h4>
                  <p className="text-sm text-gray-500">Software Engineer at Infosys • 2 hours ago</p>
                </div>
              </div>
              <p className="text-gray-800 leading-relaxed">
                Excited to share that I've successfully deployed our new microservices architecture on AWS! 
                The journey from monolith to microservices has been challenging but rewarding. Special thanks to my team in Bangalore! 🚀 #TechInnovation #IndianIT
              </p>
              <div className="flex items-center mt-4 space-x-6">
                <button className="text-gray-500 hover:text-blue-600 flex items-center space-x-2 transition-colors">
                  <span>👍</span>
                  <span className="text-sm font-medium">47 likes</span>
                </button>
                <button className="text-gray-500 hover:text-blue-600 flex items-center space-x-2 transition-colors">
                  <span>💬</span>
                  <span className="text-sm font-medium">12 comments</span>
                </button>
                <button className="text-gray-500 hover:text-blue-600 flex items-center space-x-2 transition-colors">
                  <span>📤</span>
                  <span className="text-sm font-medium">Share</span>
                </button>
              </div>
            </div>

            {/* Sample Post 2 - Indian Startup */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">PK</span>
                </div>
                <div className="ml-3">
                  <h4 className="font-semibold text-gray-900">Priya Kapoor</h4>
                  <p className="text-sm text-gray-500">Product Manager at Zomato • 4 hours ago</p>
                </div>
              </div>
              <p className="text-gray-800 leading-relaxed">
                Just completed an amazing networking session at the India Mobile Congress in Delhi! 
                Met incredible entrepreneurs building the future of Digital India. The innovation happening in our country is truly inspiring! 🇮🇳 #DigitalIndia #Entrepreneurship
              </p>
              <div className="flex items-center mt-4 space-x-6">
                <button className="text-gray-500 hover:text-blue-600 flex items-center space-x-2 transition-colors">
                  <span>👍</span>
                  <span className="text-sm font-medium">89 likes</span>
                </button>
                <button className="text-gray-500 hover:text-blue-600 flex items-center space-x-2 transition-colors">
                  <span>💬</span>
                  <span className="text-sm font-medium">15 comments</span>
                </button>
                <button className="text-gray-500 hover:text-blue-600 flex items-center space-x-2 transition-colors">
                  <span>📤</span>
                  <span className="text-sm font-medium">Share</span>
                </button>
              </div>
            </div>

            {/* Sample Post 3 - Indian Student/Internship */}
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">AM</span>
                </div>
                <div className="ml-3">
                  <h4 className="font-semibold text-gray-900">Arjun Mehta</h4>
                  <p className="text-sm text-gray-500">Full Stack Developer • IIT Delhi • 1 day ago</p>
                </div>
              </div>
              <p className="text-gray-800 leading-relaxed">
                Thrilled to announce that I've been selected for a summer internship at Flipkart! 
                Building this professional networking platform has been an incredible learning journey. 
                Ready for new challenges in e-commerce tech! 💪 #IITDelhi #FlipkartInternship #TechCareers
              </p>
              <div className="flex items-center mt-4 space-x-6">
                <button className="text-gray-500 hover:text-blue-600 flex items-center space-x-2 transition-colors">
                  <span>👍</span>
                  <span className="text-sm font-medium">156 likes</span>
                </button>
                <button className="text-gray-500 hover:text-blue-600 flex items-center space-x-2 transition-colors">
                  <span>💬</span>
                  <span className="text-sm font-medium">28 comments</span>
                </button>
                <button className="text-gray-500 hover:text-blue-600 flex items-center space-x-2 transition-colors">
                  <span>📤</span>
                  <span className="text-sm font-medium">Share</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-orange-500 to-green-600 text-white rounded-lg p-8 max-w-2xl mx-auto shadow-xl">
            <h3 className="text-2xl font-bold mb-4">Ready to Join India's Tech Community?</h3>
            <p className="text-orange-100 mb-6 leading-relaxed">
              Start building your professional network today. Connect with amazing professionals from Bangalore to Mumbai, Delhi to Chennai!
            </p>
            {session ? (
              <Link href="/dashboard" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg transition-colors inline-block">
                Go to Dashboard
              </Link>
            ) : (
              <Link href="/auth/signup" className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-lg transition-colors inline-block">
                Join IndiaConnect Now
              </Link>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-green-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">In</span>
              </div>
              <span className="font-bold text-xl">IndiaConnect</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md mx-auto">
              A professional networking platform built for India's tech community. 
              Connect, share, and grow in the world's largest IT hub.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-8">
            <div className="text-center">
              <h4 className="font-semibold text-lg mb-3">Indian Tech Cities</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Bangalore - Silicon Valley of India</li>
                <li>Hyderabad - Cyberabad</li>
                <li>Pune - IT Hub</li>
                <li>Chennai - Detroit of India</li>
              </ul>
            </div>
            
            <div className="text-center">
              <h4 className="font-semibold text-lg mb-3">Top Indian Companies</h4>
              <ul className="space-y-2 text-gray-400">
                <li>TCS, Infosys, Wipro</li>
                <li>Flipkart, Zomato, Paytm</li>
                <li>BYJU'S, Unacademy</li>
                <li>Ola, Swiggy, PhonePe</li>
              </ul>
            </div>
            
            <div className="text-center">
              <h4 className="font-semibold text-lg mb-3">Built With</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Next.js 15 - React Framework</li>
                <li>MongoDB Atlas - Cloud Database</li>
                <li>NextAuth.js - Authentication</li>
                <li>Made in India with ❤️</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-500 text-sm">
              &copy; 2024 IndiaConnect. Proudly built in India for the Indian tech community. 🇮🇳
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
