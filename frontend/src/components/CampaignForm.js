

import React, { useState, useEffect } from 'react';

const defaultForm = {
  name: '',
  platform: 'meta',
  budget_daily: '',
  product_name: '',
  product_category: '',
  product_description: '',
  product_features: '',
  product_price: '',
  landing_url: '',
  target_age: '25-34',
  target_gender: 'all',
  target_income: 'middle',
  target_interests: '',
  target_description: '',
  objective: 'conversions',
  brand_tone: 'friendly',
  selling_points: '',
  special_offers: '',
};

const CampaignForm = ({ onCreated, onError, template, showToast }) => {
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    if (template) {
      setForm({ ...defaultForm, ...template });
    } else {
      setForm(defaultForm);
    }
  }, [template]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      setSuccess('Submitting campaign... This may take up to 30 seconds. Please wait.');
      const res = await fetch('http://localhost:8080/campaigns/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          platform: form.platform,
          budget_daily: parseFloat(form.budget_daily),
          product_name: form.product_name,
          product_category: form.product_category,
          product_description: form.product_description,
          product_features: form.product_features,
          product_price: form.product_price,
          landing_url: form.landing_url,
          target_age: form.target_age,
          target_gender: form.target_gender,
          target_income: form.target_income,
          target_interests: form.target_interests,
          target_description: form.target_description,
          objective: form.objective,
          brand_tone: form.brand_tone,
          selling_points: form.selling_points,
          special_offers: form.special_offers,
        }),
      });
      if (!res.ok) throw new Error('Failed to create campaign');
  setSuccess('Campaign created! Your campaign is being processed. It will appear in the list shortly.');
  setForm(defaultForm);
  if (onCreated) onCreated(); // trigger parent to refresh campaign list immediately
  if (showToast) showToast('Campaign created successfully!', 'success');
    } catch (err) {
      setError(err.message);
      setSuccess(null);
      if (onError) onError(err.message);
      if (showToast) showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-6">Create New Campaign</h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Campaign Basic Info */}
        <div>
          <h4 className="text-lg font-medium text-gray-800 mb-4">Campaign Details</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Campaign Name *</label>
              <input name="name" value={form.name} onChange={handleChange} required type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Summer Sale Campaign" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Platform *</label>
              <select name="platform" value={form.platform} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="meta">Meta (Facebook/Instagram)</option>
                <option value="google">Google Ads</option>
                <option value="both">Both Platforms</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Daily Budget ($) *</label>
              <input name="budget_daily" value={form.budget_daily} onChange={handleChange} required type="number" min="1" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="100" />
            </div>
          </div>
        </div>

        {/* Product Information */}
        <div className="p-4 bg-blue-50 rounded-lg">
          <h4 className="text-lg font-medium text-gray-800 mb-4">Product Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
              <input name="product_name" value={form.product_name} onChange={handleChange} required type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Wireless Bluetooth Headphones" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Category</label>
              <select name="product_category" value={form.product_category} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="">Select Category</option>
                <option value="electronics">Electronics</option>
                <option value="fashion">Fashion & Apparel</option>
                <option value="beauty">Beauty & Cosmetics</option>
                <option value="home">Home & Garden</option>
                <option value="sports">Sports & Fitness</option>
                <option value="automotive">Automotive</option>
                <option value="food">Food & Beverage</option>
                <option value="software">Software & Apps</option>
                <option value="services">Services</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Product Description *</label>
            <textarea name="product_description" value={form.product_description} onChange={handleChange} required rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Describe your product in detail. What is it? What does it do? What makes it special?" />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Key Features (one per line)</label>
            <textarea name="product_features" value={form.product_features} onChange={handleChange} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="40-hour battery life\nNoise cancellation\nPremium sound quality\nComfortable design" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price/Value</label>
              <input name="product_price" value={form.product_price} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="$99.99 or Starting from $50" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Landing Page URL</label>
              <input name="landing_url" value={form.landing_url} onChange={handleChange} type="url" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="https://yourstore.com/product" />
            </div>
          </div>
        </div>

        {/* Target Audience */}
        <div className="p-4 bg-green-50 rounded-lg">
          <h4 className="text-lg font-medium text-gray-800 mb-4">Target Audience</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Age Range</label>
              <select name="target_age" value={form.target_age} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="18-24">18-24</option>
                <option value="25-34">25-34</option>
                <option value="35-44">35-44</option>
                <option value="45-54">45-54</option>
                <option value="55-64">55-64</option>
                <option value="65+">65+</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
              <select name="target_gender" value={form.target_gender} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="all">All</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Income Level</label>
              <select name="target_income" value={form.target_income} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="">Any</option>
                <option value="budget">Budget-conscious</option>
                <option value="middle">Middle-class</option>
                <option value="premium">Premium/Luxury</option>
              </select>
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Interests & Hobbies</label>
            <input name="target_interests" value={form.target_interests} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="music, fitness, technology, travel" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Target Customer Description</label>
            <textarea name="target_description" value={form.target_description} onChange={handleChange} rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="Young professionals who work from home and value quality audio for both work calls and music" />
          </div>
        </div>

        {/* Marketing Strategy */}
        <div className="p-4 bg-purple-50 rounded-lg">
          <h4 className="text-lg font-medium text-gray-800 mb-4">Marketing Strategy</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Campaign Objective</label>
              <select name="objective" value={form.objective} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="conversions">Conversions (Sales)</option>
                <option value="traffic">Traffic (Website Visits)</option>
                <option value="awareness">Awareness (Brand Recognition)</option>
                <option value="engagement">Engagement (Likes, Shares)</option>
                <option value="leads">Lead Generation</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Brand Tone</label>
              <select name="brand_tone" value={form.brand_tone} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="professional">Professional</option>
                <option value="friendly">Friendly & Approachable</option>
                <option value="luxury">Luxury & Sophisticated</option>
                <option value="playful">Fun & Playful</option>
                <option value="urgent">Urgent & Action-oriented</option>
                <option value="educational">Educational & Helpful</option>
              </select>
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">Unique Selling Points</label>
            <textarea name="selling_points" value={form.selling_points} onChange={handleChange} rows={2} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="What makes your product better than competitors? Special offers, guarantees, etc." />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Special Offers/Promotions</label>
            <input name="special_offers" value={form.special_offers} onChange={handleChange} type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" placeholder="20% off, Free shipping, Limited time offer" />
          </div>
        </div>

        {error && <div className="text-red-500 text-center">{error}</div>}
        {success && <div className="text-green-600 text-center">{success}</div>}
        <div className="flex justify-center">
          <button type="submit" disabled={loading} className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all font-medium text-lg disabled:opacity-60">
            {loading ? 'Creating (please wait)...' : 'Create AI-Powered Campaign'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CampaignForm;
