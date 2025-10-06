import React, { useEffect, useState } from "react";
import axios from "axios";
import {jwtDecode} from "jwt-decode";

const MyRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    title: "",
    cuisine: "",
    maxTime: "",
  });
  const [availableCuisines, setAvailableCuisines] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

  const fetchMyRecipes = async (filterParams = {}) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        setError("User is not authenticated.");
        return;
      }

      const decodedToken = jwtDecode(token);
      const userId = decodedToken.id;

      const response = await axios.get(`http://localhost:8080/api/recipes/user`, {
        headers: { Authorization: `Bearer ${token}` },
        params: filterParams,
      });

      setRecipes(response.data);
    } catch (error) {
      console.error("Error fetching recipes:", error);
      setError("Failed to fetch recipes. Please try again.");
    }
  };

  const fetchCuisines = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/recipes/cuisines");
      setAvailableCuisines(response.data);
    } catch (error) {
      console.error("Error fetching cuisines:", error);
    }
  };

  useEffect(() => {
    fetchMyRecipes(filters);
    fetchCuisines();
  }, [filters]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    fetchMyRecipes(filters);
  };

  const clearFilters = () => {
    setFilters({ title: "", cuisine: "", maxTime: "" });
  };

  return (
    <div className="container mx-auto px-8 py-16">
      {/* Sticky Header */}
      <header className="sticky top-0 z-20 bg-gradient-primary shadow-lg rounded-b-xl mb-8 animate-fade-in">
        <div className="flex items-center justify-between py-4 px-6">
          <h1 className="text-4xl font-bold font-heading text-primary drop-shadow-lg tracking-tight">My Recipes</h1>
          {/* Floating Action Button */}
          <button className="fab btn-primary bg-gradient-accent shadow-xl animate-fab-bounce" aria-label="Add New Recipe">
            <svg className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </header>

      {/* Glassy Filters UI */}
      <div className="glassy-card p-6 space-y-4 animate-fade-in-up">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-heading font-bold text-gradient-primary">Recipe Filters</h2>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center text-primary hover:text-primary-dark transition-transform duration-300"
          >
            {isExpanded ? "Hide Filters" : "Show Filters"}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className={`h-5 w-5 ml-2 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleFilterSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            value={filters.title}
            onChange={handleInputChange}
            placeholder="Search recipes..."
            className="w-full p-3 rounded-lg border border-border focus:border-primary focus:ring-2 focus:ring-primary-light transition-shadow duration-200 font-body text-lg bg-glassy-card backdrop-blur-sm"
          />

          {isExpanded && (
            <div className="grid md:grid-cols-2 gap-4">
              <select
                name="cuisine"
                value={filters.cuisine}
                onChange={handleInputChange}
                className="p-3 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary-light transition-shadow duration-200 font-body text-lg bg-glassy-card backdrop-blur-sm"
              >
                <option value="">All Cuisines</option>
                {availableCuisines.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>

              <input
                type="number"
                name="maxTime"
                value={filters.maxTime}
                onChange={handleInputChange}
                placeholder="Max Time"
                className="p-3 border border-border rounded-lg focus:border-primary focus:ring-2 focus:ring-primary-light transition-shadow duration-200 font-body text-lg bg-glassy-card backdrop-blur-sm"
              />
            </div>
          )}

          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={clearFilters}
              className="btn-primary bg-gradient-accent animate-btn-ripple"
            >
              Clear
            </button>
            <button type="submit" className="btn-primary bg-gradient-primary animate-btn-ripple">
              Apply Filters
            </button>
          </div>
        </form>
      </div>

      {/* Recipe Cards */}
      {error && <p className="text-red-500 mt-4 font-body animate-fade-in">{error}</p>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {recipes.map((recipe, idx) => (
          <div
            key={recipe.id}
            className="glassy-card p-6 rounded-xl shadow-xl border border-gradient-primary backdrop-blur-lg hover:scale-105 hover:shadow-2xl transition-transform duration-300 relative animate-fade-in-up"
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            {/* Card Gradient Header */}
            <div className="bg-gradient-primary rounded-t-xl px-4 py-2 mb-3 flex items-center justify-between">
              <h2 className="text-2xl font-heading font-bold text-white tracking-tight">{recipe.title}</h2>
              <span className="badge badge-accent animate-badge-pop">{recipe.cuisine}</span>
            </div>
            <p className="text-body text-lg font-body text-text-secondary mb-2">{recipe.description}</p>
            {/* Quick Actions Overlay */}
            <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl flex items-center justify-center">
              <button className="btn-primary bg-gradient-accent mx-2 animate-btn-ripple">View</button>
              <button className="btn-primary bg-gradient-primary mx-2 animate-btn-ripple">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyRecipes;
