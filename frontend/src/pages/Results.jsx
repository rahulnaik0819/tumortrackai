import React, { useEffect, useState } from 'react';
import { useLocation, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Results = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [result, setResult] = useState(location.state?.result || null);

  useEffect(() => {
    if (!result) {
      toast.error('Result not found or direct access not allowed.');
      navigate('/history');
    }
  }, [id, result, navigate]);

  const handleDownloadReport = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/report/${id}`);
      if (res.data.reportUrl) {
        window.open(`http://localhost:5000${res.data.reportUrl}`, '_blank');
      }
    } catch (error) {
      toast.error('Failed to generate report.');
    }
  };

  if (!result) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analysis Results</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Scan ID: {id}</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={handleDownloadReport}
            className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400 rounded-lg transition-colors font-medium border border-blue-200 dark:border-blue-800"
          >
            <Download className="h-4 w-4" /> Download PDF
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Image Comparison</h2>
            </div>
            <div className="flex flex-col md:flex-row p-6 gap-6">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500 mb-3 text-center">Original MRI</p>
                <div className="relative rounded-lg overflow-hidden bg-black aspect-square flex items-center justify-center">
                  <img src={`http://localhost:5000${result.imageUrl}`} alt="Original" className="max-h-full object-contain" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-500 mb-3 text-center">Segmented Output</p>
                <div className="relative rounded-lg overflow-hidden bg-black aspect-square flex items-center justify-center">
                  <img src={`http://localhost:5000${result.imageUrl}`} alt="Segmented" className="max-h-full object-contain filter hue-rotate-180 brightness-150" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`p-6 rounded-2xl border-2 ${
              result.tumorDetected 
                ? 'bg-red-50 border-red-200 dark:bg-red-900/10 dark:border-red-900/30 text-red-900 dark:text-red-300' 
                : 'bg-green-50 border-green-200 dark:bg-green-900/10 dark:border-green-900/30 text-green-900 dark:text-green-300'
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              {result.tumorDetected ? <AlertTriangle className="h-8 w-8 text-red-500" /> : <CheckCircle className="h-8 w-8 text-green-500" />}
              <h2 className="text-2xl font-bold">{result.tumorDetected ? 'Tumor Detected' : 'No Tumor Detected'}</h2>
            </div>
            {result.tumorDetected && (
              <p className="text-red-700/80 dark:text-red-400/80">
                The AI model has identified anomalous regions consistent with a brain tumor. Immediate clinical review is recommended.
              </p>
            )}
          </motion.div>

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Analysis Metrics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-500 flex items-center gap-2"><Info className="h-4 w-4" /> Confidence Score</span>
                <span className="font-bold text-gray-900 dark:text-white text-lg">{result.confidence}%</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-gray-100 dark:border-gray-700">
                <span className="text-gray-500">Severity</span>
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                  result.severity === 'High' ? 'bg-red-100 text-red-700' :
                  result.severity === 'Medium' ? 'bg-orange-100 text-orange-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {result.severity}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Estimated Size</span>
                <span className="font-bold text-gray-900 dark:text-white">{result.size}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
