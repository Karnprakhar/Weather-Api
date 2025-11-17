import React, { useState } from 'react';
import { Search, MapPin, Thermometer, Droplets, Wind, AlertCircle, Clock } from 'lucide-react';

const App = () => {
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const fetchData = async (loc) => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/weather', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ location: loc })
      });
      
      const result = await response.json();
      
      if (response.ok) {
        setData(result);
      } else {
        alert(result.error || 'Failed to fetch data');
      }
    } catch (error) {
      alert('Error: Make sure Python backend is running on port 5000');
    }
    setLoading(false);
  };

  const handleSearch = (e) => {
    if (location.trim()) {
      fetchData(location);
    }
  };

  const getAQIColor = (aqi) => {
    if (aqi <= 50) return 'from-green-500 to-emerald-500';
    if (aqi <= 100) return 'from-yellow-500 to-amber-500';
    if (aqi <= 150) return 'from-orange-500 to-orange-600';
    if (aqi <= 200) return 'from-red-500 to-red-600';
    if (aqi <= 300) return 'from-purple-500 to-purple-700';
    return 'from-rose-700 to-red-900';
  };

  const getAQIGlow = (aqi) => {
    if (aqi <= 50) return 'shadow-green-500/50';
    if (aqi <= 100) return 'shadow-yellow-500/50';
    if (aqi <= 150) return 'shadow-orange-500/50';
    if (aqi <= 200) return 'shadow-red-500/50';
    if (aqi <= 300) return 'shadow-purple-500/50';
    return 'shadow-rose-700/50';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 md:p-8">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
            PyCrew
          </h1>
          <p className="text-gray-300 text-lg">Real-time Weather & Air Quality Monitoring</p>
        </div>

        <div className="mb-12">
          <div className="max-w-2xl mx-auto">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300"></div>
              <div className="relative flex items-center bg-slate-800/50 backdrop-blur-xl rounded-2xl border border-slate-700/50 overflow-hidden">
                <MapPin className="ml-6 text-purple-400" size={24} />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch(e)}
                  placeholder="Enter location (colony, area, PIN code, or city)..."
                  className="flex-1 bg-transparent text-white px-4 py-5 outline-none placeholder-gray-400 text-lg"
                />
                <button
                  onClick={handleSearch}
                  disabled={loading}
                  className="m-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Search size={20} />
                      Search
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {data && (
          <div className="space-y-6">
            <div className="bg-slate-800/30 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-6 hover:border-purple-500/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl">
                  <MapPin className="text-purple-400" size={28} />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-white mb-2">Location</h2>
                  <p className="text-gray-300 text-sm mb-1">Search: <span className="text-purple-400">{data.location.input}</span></p>
                  <p className="text-gray-400 text-sm">{data.location.address}</p>
                  <p className="text-gray-500 text-xs mt-2">Coordinates: {data.location.lat}, {data.location.lon}</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-8 hover:border-blue-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-2xl">
                    <Thermometer className="text-blue-400" size={32} />
                  </div>
                  <h2 className="text-3xl font-bold text-white">Weather</h2>
                </div>

                <div className="space-y-6">
                  <div className="text-center py-6">
                    <div className="text-7xl font-bold text-white mb-2">{data.weather.temp}°</div>
                    <div className="text-2xl text-blue-300">{data.weather.condition}</div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-800/50 rounded-2xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Thermometer size={20} className="text-orange-400" />
                        <span className="text-gray-400 text-sm">Temperature</span>
                      </div>
                      <div className="text-2xl font-bold text-white">{data.weather.temp}°C</div>
                    </div>

                    <div className="bg-slate-800/50 rounded-2xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Droplets size={20} className="text-cyan-400" />
                        <span className="text-gray-400 text-sm">Humidity</span>
                      </div>
                      <div className="text-2xl font-bold text-white">{data.weather.humidity}%</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl rounded-3xl border border-slate-700/50 p-8 hover:border-purple-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl">
                    <Wind className="text-purple-400" size={32} />
                  </div>
                  <h2 className="text-3xl font-bold text-white">Air Quality</h2>
                </div>

                <div className="space-y-6">
                  <div className="flex flex-col items-center py-4">
                    <div className={`relative w-48 h-48 rounded-full bg-gradient-to-br ${getAQIColor(data.aqi.aqi)} shadow-2xl ${getAQIGlow(data.aqi.aqi)} flex items-center justify-center mb-4`}>
                      <div className="text-center">
                        <div className="text-6xl font-bold text-white">{data.aqi.aqi}</div>
                        <div className="text-sm text-white/80 font-semibold">AQI</div>
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-white mb-1">{data.aqi.category}</div>
                      <div className="text-sm text-gray-400">{data.aqi.station}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-800/50 rounded-2xl p-4">
                      <div className="text-gray-400 text-sm mb-1">PM2.5</div>
                      <div className="text-2xl font-bold text-white">{data.aqi.pm25}</div>
                    </div>
                    <div className="bg-slate-800/50 rounded-2xl p-4">
                      <div className="text-gray-400 text-sm mb-1">PM10</div>
                      <div className="text-2xl font-bold text-white">{data.aqi.pm10}</div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-amber-500/10 to-red-500/10 border border-amber-500/20 rounded-2xl p-4">
                    <div className="flex gap-3">
                      <AlertCircle className="text-amber-400 flex-shrink-0 mt-1" size={20} />
                      <div>
                        <div className="text-amber-300 font-semibold mb-1">Health Advice</div>
                        <div className="text-gray-300 text-sm">{data.aqi.advice}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-center text-gray-400 text-sm flex items-center justify-center gap-2">
              <Clock size={16} />
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
        )}

        {!data && !loading && (
          <div className="text-center py-20">
            <div className="w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full mx-auto mb-6 flex items-center justify-center">
              <Search className="text-purple-400" size={48} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Search for a Location</h3>
            <p className="text-gray-400">Enter any colony, area, PIN code, or city to view real-time data</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;