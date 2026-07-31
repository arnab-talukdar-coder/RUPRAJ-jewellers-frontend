import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import apiClient from '../api/apiClient';
import { useCart } from '../context/CartContext';
import './GoldRatePage.css';

const KARAT_COLORS = {
  '9 Karat': '#888888',
  '14 Karat': '#8c2131',
  '18 Karat': '#e4be5e',
  '22 Karat': '#c20000',
  '24 Karat': '#c8860a'
};

const GoldRatePage = () => {
  const { goldRates } = useCart();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState(7);
  // Show all karats by default so the chart looks full
  const [selectedKarats, setSelectedKarats] = useState(Object.keys(KARAT_COLORS));
  
  // Calculator state
  const [calcWeight, setCalcWeight] = useState('');
  const [calcMakingCharge, setCalcMakingCharge] = useState('');
  const [calcKarat, setCalcKarat] = useState('22 Karat');
  const [calcResult, setCalcResult] = useState(null);

  // Table selections
  const [todayKarat, setTodayKarat] = useState('22 Karat');
  const [historyKarat, setHistoryKarat] = useState('22 Karat');

  useEffect(() => {
    fetchHistory();
  }, [days]);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const res = await apiClient.get(`/gold-rate/history?days=${days}`);
      
      const rawData = Array.isArray(res.data) ? res.data : (Array.isArray(res.data?.data) ? res.data.data : []);
      
      // Format data for recharts: group by date
      const dataByDate = {};
      rawData.forEach(item => {
        const d = new Date(item.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' });
        if (!dataByDate[d]) dataByDate[d] = { date: d, originalDate: item.date };
        dataByDate[d][item.karat] = item.rate;
      });
      // Convert to array and sort by date
      const chartData = Object.values(dataByDate).sort((a, b) => new Date(a.originalDate) - new Date(b.originalDate));
      setHistory(chartData);
    } catch (error) {
      console.error("Failed to fetch gold rate history", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleKarat = (karat) => {
    if (karat === 'All Variants') {
      setSelectedKarats(Object.keys(KARAT_COLORS));
      return;
    }
    if (selectedKarats.includes(karat)) {
      setSelectedKarats(selectedKarats.filter(k => k !== karat));
    } else {
      setSelectedKarats([...selectedKarats, karat]);
    }
  };

  const calculateTotal = () => {
    const weight = parseFloat(calcWeight);
    const mcPercent = parseFloat(calcMakingCharge) || 0;
    if (!weight) return;

    // Use Live Rate if available from Context, fallback to last history
    const key = calcKarat.toLowerCase().replace(' karat', 'k');
    let ratePer10g = goldRates?.[key];
    
    if (!ratePer10g) {
      const latestDay = history[history.length - 1];
      ratePer10g = latestDay?.[calcKarat] || 0;
    }
    
    const ratePer1g = ratePer10g / 10;
    const baseMetalPrice = weight * ratePer1g;
    const makingChargeVal = baseMetalPrice * (mcPercent / 100);
    const subtotal = baseMetalPrice + makingChargeVal;
    
    // Add 3% GST (Standard in India for gold jewellery)
    const total = subtotal + (subtotal * 0.03);
    
    setCalcResult(Math.round(total));
  };

  return (
    <div className="gold-rate-page">
      <Helmet>
        <title>Gold Rate Trends | Rupraj Jewellers</title>
      </Helmet>

      <h1>Gold Rate Trends</h1>

      <div className="rate-controls">
        <div className="control-group">
          <span>Karatage :</span>
          <button 
            className={`pill-btn ${selectedKarats.length === 5 ? 'active' : ''}`}
            onClick={() => toggleKarat('All Variants')}
          >
            All Variants
          </button>
          {Object.keys(KARAT_COLORS).map(karat => (
            <button 
              key={karat}
              className={`pill-btn ${selectedKarats.includes(karat) ? 'active' : ''}`}
              onClick={() => toggleKarat(karat)}
            >
              <span className="karat-dot" style={{ backgroundColor: KARAT_COLORS[karat] }}></span>
              {karat}
            </button>
          ))}
        </div>

        <div className="control-group">
          <span>Period :</span>
          {[7, 14, 30].map(d => (
            <button 
              key={d}
              className={`pill-btn ${days === d ? 'active' : ''}`}
              onClick={() => setDays(d)}
            >
              {d} Days
            </button>
          ))}
        </div>
      </div>

      <div className="chart-container">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '100px 0' }}>Loading chart data...</div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={history} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#666' }} axisLine={false} tickLine={false} />
              <YAxis domain={['dataMin - 1000', 'dataMax + 1000']} tick={{ fontSize: 12, fill: '#666' }} axisLine={false} tickLine={false} tickFormatter={(val) => `₹${val.toLocaleString()}`} />
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
              <Legend />
              {selectedKarats.map(karat => (
                <Line 
                  key={karat}
                  type="monotone" 
                  dataKey={karat} 
                  stroke={KARAT_COLORS[karat]} 
                  strokeWidth={2}
                  dot={{ r: 3 }}
                  activeDot={{ r: 6 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="bottom-grid">
        {/* Today's Prices */}
        <div className="grid-section">
          <h3>
            Gold Price Today
            <select className="karat-dropdown" value={todayKarat} onChange={(e) => setTodayKarat(e.target.value)}>
              {Object.keys(KARAT_COLORS).map(k => <option key={k} value={k}>{k}</option>)}
            </select>
          </h3>
          <div className="table-wrapper">
            <table className="rate-table">
              <thead>
                <tr>
                  <th>Grammage</th>
                  <th>Today</th>
                  <th>Yesterday</th>
                </tr>
              </thead>
              <tbody>
                {[1, 8, 10, 100].map(gram => {
                  const key = todayKarat.toLowerCase().replace(' karat', 'k');
                  const liveRate = goldRates?.[key];
                  
                  const todayRec = history[history.length - 1] || {};
                  const yestRec = history[history.length - 2] || {};
                  
                  const baseToday10g = liveRate || todayRec[todayKarat] || 0;
                  const baseYest10g = yestRec[todayKarat] || 0;
                  
                  const todayRate = (baseToday10g / 10) * gram;
                  const yestRate = (baseYest10g / 10) * gram;
                  
                  const diff = todayRate - yestRate;
                  const diffPct = yestRate ? ((diff / yestRate) * 100).toFixed(2) : 0;
                  
                  return (
                    <tr key={gram}>
                      <td>{gram}G</td>
                      <td>
                        <strong>₹{Math.round(todayRate).toLocaleString()}</strong>
                        <span className={diff > 0 ? 'price-up' : diff < 0 ? 'price-down' : 'price-flat'}>
                          {diff > 0 ? '+' : ''}{Math.round(diff)} ({diffPct}%)
                        </span>
                      </td>
                      <td>₹{Math.round(yestRate).toLocaleString()}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* History Table */}
        <div className="grid-section">
          <h3>
            Gold Rate History
            <select className="karat-dropdown" value={historyKarat} onChange={(e) => setHistoryKarat(e.target.value)}>
              {Object.keys(KARAT_COLORS).map(k => <option key={k} value={k}>{k}</option>)}
            </select>
          </h3>
          <div className="table-wrapper">
            <table className="rate-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Rate (10g)</th>
                </tr>
              </thead>
              <tbody>
                {/* Show last 5 days */}
                {[...history].reverse().slice(0, 5).map((row, i) => (
                  <tr key={i}>
                    <td>{row.date}</td>
                    <td><strong>₹{(row[historyKarat] || 0).toLocaleString()}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Calculator */}
        <div className="grid-section">
          <div className="calculator-card">
            <h3>Gold Rate Calculator</h3>
            <input 
              type="number" 
              placeholder="Enter Gold in Grams (gms)" 
              className="calc-input" 
              value={calcWeight}
              onChange={(e) => setCalcWeight(e.target.value)}
            />
            
            <div className="calc-karat-grid">
              {Object.keys(KARAT_COLORS).map(k => (
                <label key={k}>
                  <input 
                    type="radio" 
                    name="calcKarat" 
                    value={k} 
                    checked={calcKarat === k}
                    onChange={(e) => setCalcKarat(e.target.value)}
                  />
                  {k}
                </label>
              ))}
            </div>

            <input 
              type="number" 
              placeholder="Enter Making Charges In %" 
              className="calc-input" 
              value={calcMakingCharge}
              onChange={(e) => setCalcMakingCharge(e.target.value)}
            />
            
            <p style={{ fontSize: '0.75rem', color: '#666', marginBottom: '15px' }}>*Final price includes 3% GST. Stone charges extra.</p>
            
            <button className="calc-btn" onClick={calculateTotal}>Calculate</button>
            
            <div className="calc-result">
              {calcResult ? `₹${calcResult.toLocaleString()}` : '₹ --,--'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GoldRatePage;
