import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, ShieldCheck, Zap } from 'lucide-react';

const Home = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Activity className="h-16 w-16 text-blue-600 dark:text-blue-400 mx-auto mb-6" />
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6 tracking-tight">
            Advanced MRI Tumor <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
              Detection & Segregation
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            Upload MRI scans to instantly detect, segment, and analyze brain tumors with state-of-the-art AI. Fast, accurate, and completely secure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/upload" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 rounded-full transition-all shadow-lg hover:shadow-blue-500/30"
            >
              Start Analysis <ArrowRight className="h-5 w-5" />
            </Link>
            <Link 
              to="/history" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-gray-900 bg-white border border-gray-200 hover:bg-gray-50 dark:text-white dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-gray-700 rounded-full transition-all"
            >
              View History
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-24">
        {[
          { icon: Zap, title: 'Instant Results', desc: 'Get accurate AI-driven segmentation and analysis in seconds.' },
          { icon: ShieldCheck, title: 'High Accuracy', desc: 'Powered by advanced U-Net architecture for clinical-grade precision.' },
          { icon: Activity, title: 'Detailed Reports', desc: 'Download comprehensive PDF reports with confidence metrics.' }
        ].map((feature, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 + 0.3 }}
            className="p-8 rounded-2xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 hover:shadow-xl transition-shadow"
          >
            <feature.icon className="h-10 w-10 text-blue-600 dark:text-blue-400 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
            <p className="text-gray-600 dark:text-gray-400">{feature.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Home;
