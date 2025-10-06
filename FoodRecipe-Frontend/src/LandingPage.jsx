import {
  ChefHat,
  Search,
  PlusCircle,
  Clock,
  Utensils,
  Award,
  ArrowRight,
  Instagram,
  Twitter,
  Facebook,
  Github,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col justify-between">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="w-full px-10 py-6 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <ChefHat className="h-8 w-8 text-[#4CAF50]" />
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#4CAF50] to-[#2E7D32]">
              CulinaryCanvas
            </h1>
          </div>
          <div className="flex items-center space-x-6">
            <Link to="/login">
              <button className="hidden md:block px-6 py-2.5 text-[#4CAF50] font-medium hover:text-[#2E7D32] transition-colors">
                Log in
              </button>
            </Link>
            <Link to="/signup">
              <button className="hidden md:block px-6 py-2.5 bg-[#4CAF50] text-white font-medium rounded-full hover:bg-[#2E7D32] transition-all shadow-md hover:shadow-lg">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden flex-grow">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#E8F5E9] rounded-full opacity-70 blur-3xl"></div>
          <div className="absolute top-48 -left-24 w-80 h-80 bg-[#A5D6A7] rounded-full opacity-60 blur-3xl"></div>
          <div className="absolute -bottom-24 right-48 w-64 h-64 bg-[#E8F5E9] rounded-full opacity-70 blur-3xl"></div>
        </div>
        <div className="relative z-10 w-full px-10 py-32 md:py-40">
          <div className="flex flex-col md:flex-row items-center max-w-7xl mx-auto">
            <div className="w-full md:w-1/2 mb-20 md:mb-0">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-10">
                <span className="block text-[#2E2E2E]">Discover & Share</span>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#4CAF50] to-[#2E7D32]">
                  Delicious Recipes
                </span>
              </h1>
              <p className="text-lg md:text-xl text-[#9E9E9E] mb-12 max-w-lg">
                Your ultimate platform for finding, creating, and sharing culinary masterpieces from around the world.
              </p>
              <div className="flex flex-col sm:flex-row space-y-5 sm:space-y-0 sm:space-x-6">
                <button className="px-10 py-4 bg-[#4CAF50] text-white font-medium rounded-xl hover:bg-[#2E7D32] transition-all shadow-lg hover:shadow-xl flex items-center justify-center">
                  <span>Start Cooking</span>
                  <ArrowRight className="ml-3 h-5 w-5" />
                </button>
                <button className="px-10 py-4 bg-white text-[#2E2E2E] font-medium rounded-xl border border-[#A5D6A7] hover:bg-[#E8F5E9] transition-all shadow-md hover:shadow-lg">
                  Explore Recipes
                </button>
              </div>
              <div className="mt-14 flex items-center">
                <div className="ml-4">
                  <p className="text-sm font-medium text-[#2E2E2E]">Joined by 10,000+ food lovers</p>
                  <div className="flex items-center mt-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <svg key={i} className="w-4 h-4 text-[#4CAF50]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="ml-1 text-sm text-[#9E9E9E]">4.9/5 from 2,000+ reviews</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full md:w-1/2 relative">
              <div className="relative mx-auto w-full max-w-md">
                <div className="absolute inset-0 bg-[#E8F5E9] rounded-3xl transform rotate-3 scale-105"></div>
                <div className="relative bg-white rounded-3xl shadow-xl overflow-hidden border border-[#E8F5E9]">
                  <div className="bg-[#4CAF50] px-8 py-5">
                    <h3 className="text-xl font-bold text-white">Featured Recipe</h3>
                  </div>
                  <div className="p-8 space-y-5">
                    <h4 className="font-bold text-xl text-gray-800">Homemade Margherita Pizza</h4>
                    <div className="flex items-start">
                      <ChefHat className="h-5 w-5 text-[#4CAF50] mt-1 mr-2 flex-shrink-0" />
                      <div>
                        <h5 className="font-medium text-gray-900">Instructions</h5>
                        <p className="text-gray-700">
                          Stretch dough, add sauce, fresh mozzarella, and basil. Bake at 500°F until crust is golden.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <Utensils className="h-5 w-5 text-[#4CAF50] mt-1 mr-2 flex-shrink-0" />
                      <div>
                        <h5 className="font-medium text-gray-900">Ingredients</h5>
                        <ul className="list-disc list-inside text-gray-700 grid grid-cols-2 gap-1">
                          <li>Pizza dough</li>
                          <li>Tomato sauce</li>
                          <li>Fresh mozzarella</li>
                          <li>Fresh basil</li>
                          <li>Olive oil</li>
                          <li>Salt and pepper</li>
                        </ul>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-[#E8F5E9] flex items-center justify-center mr-3">
                          <span className="text-[#4CAF50] font-medium">I</span>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Cuisine</p>
                          <p className="font-medium text-gray-900">Italian</p>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-[#E8F5E9] flex items-center justify-center mr-3">
                          <span className="text-[#4CAF50] font-medium">V</span>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Dietary</p>
                          <p className="font-medium text-gray-900">Vegetarian</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="w-full px-6 py-24 bg-gradient-to-b from-white to-[#E8F5E9]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to Cook Like a Pro</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              CulinaryCanvas provides all the tools you need to discover, create, and share amazing recipes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard icon={<Search className="h-8 w-8 text-[#4CAF50]" />} title="Find Recipes" description="Search our extensive collection of recipes by ingredient, cuisine, or dietary preference." />
            <FeatureCard icon={<PlusCircle className="h-8 w-8 text-[#4CAF50]" />} title="Create & Share" description="Add your own recipes to our collection and share them with the community." />
            <FeatureCard icon={<Clock className="h-8 w-8 text-[#4CAF50]" />} title="Save Time" description="Quickly find recipes that match your available ingredients and time constraints." />
            <FeatureCard icon={<Award className="h-8 w-8 text-[#4CAF50]" />} title="Premium Recipes" description="Access exclusive recipes from professional chefs and culinary experts." />
          </div>

          <div className="mt-24 bg-white rounded-3xl shadow-xl overflow-hidden border border-[#E8F5E9]">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 md:p-12 flex items-center">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">How It Works</h3>
                  <div className="space-y-6">
                    <StepItem number="01" title="Search for Recipes" description="Find recipes based on ingredients you have, cuisine type, or dietary preferences." />
                    <StepItem number="02" title="Create Your Own" description="Add your signature dishes to our growing collection of culinary masterpieces." />
                    <StepItem number="03" title="Save Favorites" description="Keep track of recipes you love for quick access whenever you need them." />
                    <StepItem number="04" title="Share with Friends" description="Share your favorite recipes with friends and family with just a few clicks." />
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-[#4CAF50] to-[#2E7D32] p-8 md:p-12 flex items-center">
                <div className="text-white">
                  <h3 className="text-2xl md:text-3xl font-bold mb-6">Why Choose CulinaryCanvas?</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start"><CheckIcon />Extensive collection of recipes from around the world</li>
                    <li className="flex items-start"><CheckIcon />User-friendly interface for easy recipe management</li>
                    <li className="flex items-start"><CheckIcon />Advanced search functionality to find exactly what you need</li>
                    <li className="flex items-start"><CheckIcon />Community of food lovers sharing their culinary creations</li>
                    <li className="flex items-start"><CheckIcon />Regular updates with new features and recipes</li>
                  </ul>
                  <button className="mt-8 px-6 py-3 bg-white text-[#4CAF50] font-medium rounded-xl hover:bg-[#E8F5E9] transition-all shadow-md hover:shadow-lg">Learn More</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-6 py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#E8F5E9] rounded-full opacity-70 blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#A5D6A7] rounded-full opacity-70 blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-[#4CAF50] to-[#2E7D32] rounded-3xl overflow-hidden shadow-2xl">
            <div className="px-6 py-24 md:p-12 text-center md:text-left md:flex md:items-center md:justify-between">
              <div className="md:max-w-2xl mb-8 md:mb-0">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Start Your Culinary Journey?</h2>
                <p className="text-white/90 text-lg mb-0 md:pr-12">
                  Join thousands of food enthusiasts who are discovering, creating, and sharing amazing recipes every day.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
                <button className="px-8 py-4 bg-white text-[#4CAF50] font-medium rounded-xl hover:bg-[#E8F5E9] transition-all shadow-lg hover:shadow-xl">Get Started Free</button>
                <button className="px-8 py-4 bg-[#2E7D32] text-white font-medium rounded-xl border border-[#4CAF50] hover:bg-[#4CAF50] transition-all shadow-lg hover:shadow-xl">View Recipes</button>
              </div>
            </div>
          </div>
          <div className="mt-24 text-center">
            <h3 className="text-2xl md:text-3xl font-bold mb-12">Trusted by Home Cooks Worldwide</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
              {["Tasty", "FoodNetwork", "Epicurious", "AllRecipes"].map((brand) => (
                <div key={brand} className="flex items-center justify-center">
                  <span className="text-xl md:text-2xl font-bold text-gray-400">{brand}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white">
        <div className="w-full px-6 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
              <div>
                <div className="flex items-center space-x-2 mb-6">
                  <ChefHat className="h-8 w-8 text-[#4CAF50]" />
                  <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#4CAF50] to-[#2E7D32]">
                    CulinaryCanvas
                  </h2>
                </div>
                <p className="text-gray-400 mb-6">
                  Your ultimate platform for finding, creating, and sharing culinary masterpieces from around the world.
                </p>
                <div className="flex space-x-4">
                  <SocialLink icon={<Facebook className="h-5 w-5" />} />
                  <SocialLink icon={<Twitter className="h-5 w-5" />} />
                  <SocialLink icon={<Instagram className="h-5 w-5" />} />
                  <SocialLink icon={<Github className="h-5 w-5" />} />
                </div>
              </div>
              <div>
                <h4 className="font-bold mb-4">Company</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>About Us</li>
                  <li>Careers</li>
                  <li>Blog</li>
                  <li>Press</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Support</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Help Center</li>
                  <li>Contact Us</li>
                  <li>Privacy Policy</li>
                  <li>Terms of Service</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Quick Links</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Recipes</li>
                  <li>Submit Recipe</li>
                  <li>Explore Categories</li>
                  <li>Community</li>
                </ul>
              </div>
            </div>
            <div className="text-center text-gray-500 border-t border-gray-800 pt-6">
              &copy; {new Date().getFullYear()} CulinaryCanvas. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-start hover:shadow-xl transition-shadow">
      <div className="mb-4">{icon}</div>
      <h4 className="text-xl font-semibold mb-2">{title}</h4>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function StepItem({ number, title, description }) {
  return (
    <div className="flex items-start">
      <div className="w-10 h-10 rounded-full bg-[#4CAF50] text-white font-bold flex items-center justify-center mr-4">{number}</div>
      <div>
        <h5 className="font-semibold text-gray-900">{title}</h5>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}

function CheckIcon() {
  return <svg className="w-5 h-5 text-white mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 00-1.414 0L8 12.586 4.707 9.293a1 1 0 00-1.414 1.414l4 4a1 1 0 001.414 0l8-8a1 1 0 000-1.414z" clipRule="evenodd" /></svg>;
}

function SocialLink({ icon }) {
  return <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-[#4CAF50] transition-colors">{icon}</button>;
}

