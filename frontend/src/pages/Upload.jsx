import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, CheckCircle, X, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isHovering, setIsHovering] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [patientId, setPatientId] = useState('');
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleFileChange = (selectedFile) => {
    if (selectedFile && selectedFile.type.startsWith('image/')) {
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    } else {
      toast.error('Please select a valid image file (JPEG, PNG)');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsHovering(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const clearFile = () => {
    setFile(null);
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async () => {
    if (!file) return toast.error('Please upload an MRI scan');
    if (!patientId.trim()) return toast.error('Please enter a Patient ID');

    setIsProcessing(true);
    const toastId = toast.loading('Uploading and analyzing scan...');

    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('patient_id', patientId);

      const uploadRes = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      const { imagePath } = uploadRes.data;

      const predictRes = await axios.post('http://localhost:5000/api/predict', {
        patient_id: patientId,
        imagePath
      });

      toast.success('Analysis complete!', { id: toastId });
      navigate(`/results/${predictRes.data.id}`, { state: { result: predictRes.data } });

    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || 'Processing failed. Is backend running?', { id: toastId });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">New Scan Analysis</h1>
        <p className="text-gray-600 dark:text-gray-400">Upload an MRI image for AI-powered tumor detection.</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Patient Configuration
          </label>
          <input
            type="text"
            value={patientId}
            onChange={(e) => setPatientId(e.target.value)}
            placeholder="Enter Patient ID (e.g. PID-10293)"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div
          onDragOver={(e) => { e.preventDefault(); setIsHovering(true); }}
          onDragLeave={() => setIsHovering(false)}
          onDrop={handleDrop}
          onClick={() => !file && fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
            file ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/10' :
            isHovering ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' :
            'border-gray-300 dark:border-gray-700 hover:border-gray-400 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/50'
          }`}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/jpeg, image/png"
            onChange={(e) => handleFileChange(e.target.files[0])}
          />

          <AnimatePresence mode="wait">
            {!file ? (
              <motion.div
                key="upload-prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-6"
              >
                <UploadCloud className="h-16 w-16 text-gray-400 mb-4" />
                <p className="text-lg font-medium text-gray-900 dark:text-white mb-1">
                  Click or drag and drop to upload
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  JPEG, PNG sizes up to 10MB
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="file-preview"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative"
              >
                <button
                  onClick={(e) => { e.stopPropagation(); clearFile(); }}
                  className="absolute -top-4 -right-4 p-2 bg-red-100 text-red-600 hover:bg-red-200 rounded-full z-10"
                >
                  <X className="h-5 w-5" />
                </button>
                <img 
                  src={preview} 
                  alt="MRI Preview" 
                  className="max-h-64 mx-auto rounded-lg shadow-md mb-4"
                />
                <div className="flex items-center justify-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>{file.name}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!file || !patientId.trim() || isProcessing}
          className="w-full flex items-center justify-center py-4 px-6 text-white font-semibold bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-xl transition-colors shadow-lg shadow-blue-500/20"
        >
          {isProcessing ? (
            <>
              <Loader2 className="animate-spin h-5 w-5 mr-3" />
              Processing MRI...
            </>
          ) : (
            'Analyze Scan'
          )}
        </button>
      </div>
    </div>
  );
};

export default Upload;
