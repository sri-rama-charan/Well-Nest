import React, { useState } from 'react';

const ResourceHub = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('english');

  // Mock data - replace with actual data from your backend
  const resources = [
    {
      id: 1,
      title: 'Understanding Anxiety',
      type: 'video',
      category: 'anxiety',
      languages: ['english', 'hindi', 'telugu'],
      thumbnail: 'anxiety-thumbnail.jpg',
      duration: '15:30',
      description: 'Learn about anxiety triggers and coping mechanisms.'
    },
    {
      id: 2,
      title: 'Mindful Meditation Guide',
      type: 'audio',
      category: 'meditation',
      languages: ['english', 'hindi'],
      duration: '10:00',
      description: 'A guided meditation session for stress relief.'
    },
    {
      id: 3,
      title: 'Academic Stress Management',
      type: 'pdf',
      category: 'stress',
      languages: ['english', 'telugu'],
      pages: 12,
      description: 'Practical tips for managing academic pressure.'
    },
    // Add more resources here
  ];

  const categories = [
    { id: 'all', name: 'All Resources' },
    { id: 'anxiety', name: 'Anxiety' },
    { id: 'meditation', name: 'Meditation' },
    { id: 'stress', name: 'Stress Management' },
    { id: 'depression', name: 'Depression' },
    { id: 'sleep', name: 'Sleep Wellness' }
  ];

  const languages = [
    { id: 'english', name: 'English' },
    { id: 'hindi', name: 'Hindi' },
    { id: 'telugu', name: 'Telugu' }
  ];

  const filteredResources = resources.filter(resource => {
    if (selectedCategory !== 'all' && resource.category !== selectedCategory) {
      return false;
    }
    if (selectedLanguage !== 'english' && !resource.languages.includes(selectedLanguage)) {
      return false;
    }
    return true;
  });

  const ResourceCard = ({ resource }) => {
    const TypeIcon = () => {
      switch (resource.type) {
        case 'video':
          return (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          );
        case 'audio':
          return (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15.536a5 5 0 001.414 1.414m2.828-9.9a9 9 0 012.728-2.728" />
            </svg>
          );
        case 'pdf':
          return (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          );
        default:
          return null;
      }
    };

    return (
      <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
        <div className="flex items-start space-x-4">
          <div className="p-2 bg-blue-100 rounded-lg">
            <TypeIcon />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg">{resource.title}</h3>
            <p className="text-gray-600 text-sm mb-2">{resource.description}</p>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              {resource.duration && <span>{resource.duration}</span>}
              {resource.pages && <span>{resource.pages} pages</span>}
              <span className="capitalize">{resource.category}</span>
            </div>
          </div>
        </div>
        <div className="mt-4 flex justify-end">
          <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
            Access Resource
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Mental Wellness Resource Hub</h2>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-8">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Language
          </label>
          <select
            value={selectedLanguage}
            onChange={(e) => setSelectedLanguage(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
          >
            {languages.map(language => (
              <option key={language.id} value={language.id}>
                {language.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredResources.map(resource => (
          <ResourceCard key={resource.id} resource={resource} />
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No resources found for the selected filters.
        </div>
      )}
    </div>
  );
};

export default ResourceHub;