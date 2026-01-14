import React, { useState } from 'react';
import API from "../services/api";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ScatterChart, Scatter, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import {
  Film, TrendingUp, Users, Sparkles, Database, Brain
} from 'lucide-react';

const MoviePredictorDashboard = () => {
  const [activeTab, setActiveTab] = useState('predict');
  const [predictionResult, setPredictionResult] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [movieInput, setMovieInput] = useState({
    budget: 50,
    runtime: 120,
    genre: 'Action',
    releaseMonth: 'June',
    starPower: 7
  });

  /* ---------------- FIXED TAILWIND SEGMENT STYLES ---------------- */
  const segmentStyles = {
    purple: 'bg-purple-500/10 border border-purple-500/30',
    blue: 'bg-blue-500/10 border border-blue-500/30',
    green: 'bg-green-500/10 border border-green-500/30',
    yellow: 'bg-yellow-500/10 border border-yellow-500/30',
  };

  /* ---------------- REAL ML PREDICTION (BACKEND) ---------------- */
const predictSuccess = async () => {
  try {
    setIsLoading(true);

    const response = await API.post("/predict", movieInput);

    setPredictionResult(response.data);
  } catch (error) {
    console.error("Prediction API error:", error);
    alert("Prediction service not responding. Is backend running?");
  } finally {
    setIsLoading(false);
  }
};


  /* ---------------- MOCK GENAI CHAT ---------------- */
  const sendChatMessage = () => {
    if (!chatInput.trim()) return;

    setChatMessages(prev => [...prev, { role: 'user', content: chatInput }]);
    setChatInput('');
    setIsLoading(true);

    setTimeout(() => {
      let response = '';
      const lower = chatInput.toLowerCase();

      if (lower.includes('action') || lower.includes('thriller')) {
        response =
          '🎬 Action content performs best with high budgets and summer releases. Predicted success ~78%.';
      } else if (lower.includes('recommend')) {
        response =
          '🎯 Recommended investments: Sci-Fi (Q4), Horror (October), Romantic (Valentine season).';
      } else {
        response =
          '🤖 I analyze OTT content using ML prediction, clustering, SQL analytics, and GenAI insights.';
      }

      setChatMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsLoading(false);
    }, 1200);
  };

  /* ---------------- DATA ---------------- */
  const performanceData = [
    { genre: 'Action', avgSuccess: 72 },
    { genre: 'Comedy', avgSuccess: 65 },
    { genre: 'Drama', avgSuccess: 58 },
    { genre: 'Sci-Fi', avgSuccess: 68 },
    { genre: 'Horror', avgSuccess: 70 },
    { genre: 'Romance', avgSuccess: 55 }
  ];

  const audienceSegments = [
    { name: 'Binge Watchers', value: 35, color: '#8b5cf6' },
    { name: 'Casual Viewers', value: 28, color: '#3b82f6' },
    { name: 'Genre Loyalists', value: 22, color: '#10b981' },
    { name: 'New Releases Only', value: 15, color: '#f59e0b' }
  ];

  const clusterData = [
    { x: 45, y: 72 }, { x: 62, y: 58 }, { x: 78, y: 85 },
    { x: 30, y: 45 }, { x: 55, y: 68 }, { x: 70, y: 52 },
    { x: 85, y: 90 }, { x: 25, y: 38 }
  ];

  const monthlyTrends = [
    { month: 'Jan', success: 58 }, { month: 'Feb', success: 62 },
    { month: 'Mar', success: 55 }, { month: 'Apr', success: 60 },
    { month: 'May', success: 68 }, { month: 'Jun', success: 75 },
    { month: 'Jul', success: 78 }, { month: 'Aug', success: 72 },
    { month: 'Sep', success: 58 }, { month: 'Oct', success: 70 },
    { month: 'Nov', success: 65 }, { month: 'Dec', success: 80 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-3 mb-3">
            <Film className="w-12 h-12 text-purple-400" />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              OTT Content Intelligence Engine
            </h1>
          </div>
          <p className="text-gray-300">
            ML-Powered Movie Success Prediction & Audience Analytics
          </p>
          <div className="flex justify-center gap-4 mt-4 text-sm">
            <span className="flex items-center gap-1 bg-purple-500/20 px-3 py-1 rounded-full">
              <Brain className="w-4 h-4" /> ML Models
            </span>
            <span className="flex items-center gap-1 bg-blue-500/20 px-3 py-1 rounded-full">
              <Database className="w-4 h-4" /> SQL Analytics
            </span>
            <span className="flex items-center gap-1 bg-pink-500/20 px-3 py-1 rounded-full">
              <Sparkles className="w-4 h-4" /> GenAI Insights
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-700">
          {[
            { id: 'predict', label: 'Success Predictor', icon: TrendingUp },
            { id: 'analytics', label: 'Analytics Dashboard', icon: BarChart },
            { id: 'segments', label: 'Audience Segments', icon: Users },
            { id: 'genai', label: 'GenAI Assistant', icon: Sparkles }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 ${
                activeTab === tab.id
                  ? 'text-purple-400 border-b-2 border-purple-400'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <tab.icon className="w-5 h-5" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* ================= TABS CONTENT ================= */}

        {activeTab === 'predict' && (
          <div className="bg-white/5 rounded-lg p-6">
            <h3 className="text-xl font-bold mb-4">Movie Success Predictor</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Budget (in millions)</label>
                  <input
                    type="range"
                    min="10"
                    max="200"
                    value={movieInput.budget}
                    onChange={(e) => setMovieInput({...movieInput, budget: Number(e.target.value)})}
                    className="w-full"
                  />
                  <span className="text-sm text-gray-300">${movieInput.budget}M</span>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Runtime (minutes)</label>
                  <input
                    type="range"
                    min="60"
                    max="180"
                    value={movieInput.runtime}
                    onChange={(e) => setMovieInput({...movieInput, runtime: Number(e.target.value)})}
                    className="w-full"
                  />
                  <span className="text-sm text-gray-300">{movieInput.runtime} min</span>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Genre</label>
                  <select
                    value={movieInput.genre}
                    onChange={(e) => setMovieInput({...movieInput, genre: e.target.value})}
                    className="w-full p-2 rounded bg-white/10 text-white"
                  >
                    <option value="Action">Action</option>
                    <option value="Comedy">Comedy</option>
                    <option value="Drama">Drama</option>
                    <option value="Sci-Fi">Sci-Fi</option>
                    <option value="Horror">Horror</option>
                    <option value="Romance">Romance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Release Month</label>
                  <select
                    value={movieInput.releaseMonth}
                    onChange={(e) => setMovieInput({...movieInput, releaseMonth: e.target.value})}
                    className="w-full p-2 rounded bg-white/10 text-white"
                  >
                    <option value="January">January</option>
                    <option value="February">February</option>
                    <option value="March">March</option>
                    <option value="April">April</option>
                    <option value="May">May</option>
                    <option value="June">June</option>
                    <option value="July">July</option>
                    <option value="August">August</option>
                    <option value="September">September</option>
                    <option value="October">October</option>
                    <option value="November">November</option>
                    <option value="December">December</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Star Power (1-10)</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={movieInput.starPower}
                    onChange={(e) => setMovieInput({...movieInput, starPower: Number(e.target.value)})}
                    className="w-full"
                  />
                  <span className="text-sm text-gray-300">{movieInput.starPower}/10</span>
                </div>
                <button
                  onClick={predictSuccess}
                  disabled={isLoading}
                  className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 px-4 py-2 rounded font-medium"
                >
                  {isLoading ? 'Predicting...' : 'Predict Success'}
                </button>
              </div>
              <div className="flex items-center justify-center">
                {predictionResult ? (
                  <div className="text-center">
                    <div className={`text-6xl mb-4 ${predictionResult.prediction === 'Hit' ? 'text-green-400' : predictionResult.prediction === 'Moderate' ? 'text-yellow-400' : 'text-red-400'}`}>
                      {predictionResult.prediction === 'Hit' ? '🎉' : predictionResult.prediction === 'Moderate' ? '🤔' : '😞'}
                    </div>
                    <h4 className="text-2xl font-bold mb-2">{predictionResult.prediction}</h4>
                    <p className="text-gray-300">Success Score: {predictionResult.score}/100</p>
                    <p className="text-gray-300">Confidence: {predictionResult.confidence}%</p>
                  </div>
                ) : (
                  <div className="text-center text-gray-400">
                    <Brain className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>Adjust parameters and click Predict</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="text-lg font-bold mb-4">Genre Performance</h4>
                <BarChart width={400} height={300} data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="genre" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="avgSuccess" fill="#8884d8" />
                </BarChart>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="text-lg font-bold mb-4">Audience Segments</h4>
                <PieChart width={400} height={300}>
                  <Pie
                    data={audienceSegments}
                    cx={200}
                    cy={150}
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {audienceSegments.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="text-lg font-bold mb-4">Content Clustering</h4>
                <ScatterChart width={400} height={300} data={clusterData}>
                  <CartesianGrid />
                  <XAxis type="number" dataKey="x" name="Budget" />
                  <YAxis type="number" dataKey="y" name="Success" />
                  <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                  <Scatter name="Movies" dataKey="y" fill="#8884d8" />
                </ScatterChart>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h4 className="text-lg font-bold mb-4">Monthly Trends</h4>
                <LineChart width={400} height={300} data={monthlyTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="success" stroke="#8884d8" activeDot={{ r: 8 }} />
                </LineChart>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'segments' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Binge Watchers', color: 'purple', traits: '4+ hrs/day, series lovers' },
              { name: 'Casual Viewers', color: 'blue', traits: 'Weekend family viewers' },
              { name: 'Genre Loyalists', color: 'green', traits: 'High completion rate' },
              { name: 'New Releases Only', color: 'yellow', traits: 'Trend-driven users' }
            ].map(seg => (
              <div
                key={seg.name}
                className={`${segmentStyles[seg.color]} rounded-lg p-4`}
              >
                <h4 className="font-bold mb-1">{seg.name}</h4>
                <p className="text-sm text-gray-300">{seg.traits}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'genai' && (
          <div className="bg-white/5 rounded-lg p-4">
            <div className="h-72 overflow-y-auto mb-3">
              {chatMessages.map((m, i) => (
                <div key={i} className={`mb-2 ${m.role === 'user' ? 'text-right' : ''}`}>
                  <span className={`inline-block px-3 py-2 rounded ${
                    m.role === 'user' ? 'bg-purple-500' : 'bg-white/10'
                  }`}>
                    {m.content}
                  </span>
                </div>
              ))}
            </div>
            <input
              className="w-full p-3 rounded bg-white/10"
              placeholder="Ask about OTT strategy..."
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendChatMessage()}
            />
          </div>
        )}

      </div>
    </div>
  );
};

export default MoviePredictorDashboard;
