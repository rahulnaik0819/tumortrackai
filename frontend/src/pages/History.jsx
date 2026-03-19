import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { Calendar, User, Search, ArrowRight } from 'lucide-react';

const History = () => {
  const [scans, setScans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/history');
        setScans(res.data);
      } catch (error) {
        console.error('Failed to fetch history', error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) {
    return <div className="p-12 text-center text-gray-500">Loading history...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Scan History</h1>
          <p className="text-gray-600 dark:text-gray-400">View previously analyzed MRI scans and reports.</p>
        </div>
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search Patient ID..." 
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      {scans.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-200 dark:border-gray-700/50">
          <p className="text-gray-500 dark:text-gray-400 text-lg mb-4">No scan history found.</p>
          <Link to="/upload" className="text-blue-600 hover:underline font-medium">Upload your first scan</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scans.map((scan) => (
            <div key={scan.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow group flex flex-col">
              <div className="h-48 bg-black relative overflow-hidden flex items-center justify-center">
                <img src={`http://localhost:5000${scan.original_image}`} alt="Scan" className="object-cover w-full h-full opacity-70 group-hover:opacity-100 transition-opacity" />
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${
                  scan.tumor_detected ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
                }`}>
                  {scan.tumor_detected ? 'Tumor\nDetected' : 'Clear'}
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm mb-1">
                      <User className="h-4 w-4" /> <span>{scan.patient_id}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                      <Calendar className="h-4 w-4" /> <span>{new Date(scan.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
                  <Link 
                    to={`/results/${scan.id}`} 
                    state={{ result: { ...scan, tumorDetected: !!scan.tumor_detected, imageUrl: scan.segmented_image } }}
                    className="flex justify-between items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300"
                  >
                    View Details <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
