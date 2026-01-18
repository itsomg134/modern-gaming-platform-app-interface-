import React, { useState } from 'react';
import { Home, Search, Library, User, TrendingUp, Clock, Star, Download, Play, ChevronRight } from 'lucide-react';

const GamingPlatformApp = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedGame, setSelectedGame] = useState(null);

  const featuredGames = [
    { id: 1, title: "Cyber Warriors", genre: "Action", rating: 4.8, downloads: "10M+", image: "bg-gradient-to-br from-purple-600 to-blue-600" },
    { id: 2, title: "Racing Legends", genre: "Racing", rating: 4.6, downloads: "5M+", image: "bg-gradient-to-br from-red-600 to-orange-600" },
    { id: 3, title: "Mystery Island", genre: "Adventure", rating: 4.9, downloads: "8M+", image: "bg-gradient-to-br from-green-600 to-teal-600" }
  ];

  const trendingGames = [
    { id: 4, title: "Space Shooter X", genre: "Arcade", rating: 4.7, size: "45MB" },
    { id: 5, title: "Fantasy Quest", genre: "RPG", rating: 4.5, size: "120MB" },
    { id: 6, title: "Battle Royale Pro", genre: "Multiplayer", rating: 4.8, size: "98MB" },
    { id: 7, title: "Puzzle Master", genre: "Puzzle", rating: 4.6, size: "32MB" }
  ];

  const categories = [
    { name: "Action", icon: "⚔️" },
    { name: "Racing", icon: "🏎️" },
    { name: "Puzzle", icon: "🧩" },
    { name: "RPG", icon: "🎮" },
    { name: "Sports", icon: "⚽" },
    { name: "Strategy", icon: "🎯" }
  ];

  const GameCard = ({ game, featured = false }) => (
    <div 
      onClick={() => setSelectedGame(game)}
      className={`${featured ? 'min-w-[280px]' : ''} cursor-pointer transform transition-all hover:scale-105`}
    >
      <div className={`${featured ? game.image : 'bg-gradient-to-br from-indigo-600 to-purple-600'} rounded-xl h-40 flex items-end p-4 shadow-lg`}>
        <div className="text-white">
          <h3 className="font-bold text-lg">{game.title}</h3>
          <p className="text-sm opacity-90">{game.genre}</p>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-semibold">{game.rating}</span>
        </div>
        {featured ? (
          <span className="text-xs text-gray-500">{game.downloads}</span>
        ) : (
          <span className="text-xs text-gray-500">{game.size}</span>
        )}
      </div>
    </div>
  );

  const GameDetail = ({ game }) => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end z-50" onClick={() => setSelectedGame(null)}>
      <div className="bg-white w-full rounded-t-3xl p-6 max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="w-12 h-1 bg-gray-300 rounded-full mx-auto mb-6"></div>
        <div className={`${game.image || 'bg-gradient-to-br from-indigo-600 to-purple-600'} rounded-2xl h-48 mb-4`}></div>
        <h2 className="text-2xl font-bold mb-2">{game.title}</h2>
        <p className="text-gray-600 mb-4">{game.genre}</p>
        <div className="flex gap-6 mb-6">
          <div>
            <div className="flex items-center gap-1 mb-1">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="font-bold text-lg">{game.rating}</span>
            </div>
            <p className="text-xs text-gray-500">Rating</p>
          </div>
          <div>
            <div className="font-bold text-lg mb-1">{game.downloads || game.size}</div>
            <p className="text-xs text-gray-500">{game.downloads ? 'Downloads' : 'Size'}</p>
          </div>
          <div>
            <div className="font-bold text-lg mb-1">Everyone</div>
            <p className="text-xs text-gray-500">Age Rating</p>
          </div>
        </div>
        <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-full font-bold flex items-center justify-center gap-2 mb-3">
          <Download className="w-5 h-5" />
          Install
        </button>
        <button className="w-full border-2 border-purple-600 text-purple-600 py-4 rounded-full font-bold flex items-center justify-center gap-2">
          <Play className="w-5 h-5" />
          Play Demo
        </button>
        <div className="mt-6">
          <h3 className="font-bold mb-2">About this game</h3>
          <p className="text-gray-600 text-sm">
            Experience the ultimate gaming adventure with stunning graphics, immersive gameplay, and challenging levels. Join millions of players worldwide in this epic journey.
          </p>
        </div>
      </div>
    </div>
  );

  const HomeTab = () => (
    <div className="pb-24">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Featured Games</h2>
          <ChevronRight className="w-5 h-5 text-gray-400" />
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {featuredGames.map(game => (
            <GameCard key={game.id} game={game} featured />
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-bold mb-4">Categories</h2>
        <div className="grid grid-cols-3 gap-3">
          {categories.map(cat => (
            <div key={cat.name} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 text-center cursor-pointer hover:shadow-md transition-shadow">
              <div className="text-3xl mb-2">{cat.icon}</div>
              <p className="text-sm font-semibold">{cat.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Trending Now</h2>
          <TrendingUp className="w-5 h-5 text-orange-500" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          {trendingGames.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </div>
    </div>
  );

  const SearchTab = () => (
    <div className="pb-24">
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search games..."
            className="w-full pl-12 pr-4 py-4 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-600"
          />
        </div>
      </div>
      <h3 className="font-bold mb-3">Popular Searches</h3>
      <div className="flex flex-wrap gap-2">
        {['Action Games', 'Racing', 'RPG', 'Multiplayer', 'Offline Games'].map(tag => (
          <span key={tag} className="px-4 py-2 bg-gray-100 rounded-full text-sm cursor-pointer hover:bg-gray-200">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );

  const LibraryTab = () => (
    <div className="pb-24">
      <h2 className="text-2xl font-bold mb-6">My Library</h2>
      <div className="space-y-4">
        {[...featuredGames.slice(0, 2), trendingGames[0]].map(game => (
          <div key={game.id} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
            <div className={`${game.image || 'bg-gradient-to-br from-indigo-600 to-purple-600'} w-16 h-16 rounded-lg`}></div>
            <div className="flex-1">
              <h3 className="font-bold">{game.title}</h3>
              <p className="text-sm text-gray-500">{game.genre}</p>
            </div>
            <button className="p-2 bg-purple-600 text-white rounded-full">
              <Play className="w-5 h-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const ProfileTab = () => (
    <div className="pb-24">
      <div className="text-center mb-8">
        <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
          <User className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-2xl font-bold">Player Profile</h2>
        <p className="text-gray-500">Level 15 Gamer</p>
      </div>
      <div className="space-y-3">
        {['Account Settings', 'Download History', 'Payment Methods', 'Notifications', 'Help & Support', 'About'].map(item => (
          <div key={item} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100">
            <span className="font-semibold">{item}</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold">GameHub</h1>
          <div className="flex gap-2">
            <Clock className="w-6 h-6" />
          </div>
        </div>
        <p className="text-purple-100">Discover your next adventure</p>
      </div>

      {/* Content */}
      <div className="p-6">
        {activeTab === 'home' && <HomeTab />}
        {activeTab === 'search' && <SearchTab />}
        {activeTab === 'library' && <LibraryTab />}
        {activeTab === 'profile' && <ProfileTab />}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-md mx-auto">
        <div className="flex justify-around py-3">
          {[
            { id: 'home', icon: Home, label: 'Home' },
            { id: 'search', icon: Search, label: 'Search' },
            { id: 'library', icon: Library, label: 'Library' },
            { id: 'profile', icon: User, label: 'Profile' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg transition-colors ${
                activeTab === tab.id ? 'text-purple-600' : 'text-gray-400'
              }`}
            >
              <tab.icon className="w-6 h-6" />
              <span className="text-xs font-semibold">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Game Detail Modal */}
      {selectedGame && <GameDetail game={selectedGame} />}
    </div>
  );
};

export default GamingPlatformApp;