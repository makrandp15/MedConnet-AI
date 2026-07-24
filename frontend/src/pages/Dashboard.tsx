import { useAuth } from '../context/AuthContext';
import { LogOut, FileText, ChevronRight, Activity, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import api from '../utils/api';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await api.get('/api/reports');
        setReports(response.data);
      } catch (error) {
        console.error("Failed to fetch reports:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const openReport = (report: any) => {
    navigate('/results', {
      state: {
        extractedData: report.extractedData,
        extractedText: report.extractedText,
        taskId: report.task_id
      }
    });
  };

  return (
    <div className="flex-1 p-4 md:p-8 bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
            <p className="text-slate-500 mt-1">Welcome back, {user?.first_name || user?.email}</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => navigate('/upload')}
              className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-sm"
            >
              <Plus size={18} />
              Analyze New Report
            </button>
          </div>
        </div>
        
        {/* Reports Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2 text-slate-800">
              <Activity className="w-5 h-5 text-primary-600" />
              <h2 className="text-lg font-bold">Your Saved Reports</h2>
            </div>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-medium">
              {reports.length} Reports
            </span>
          </div>

          {loading ? (
            <div className="p-12 text-center text-slate-500">
              <div className="animate-spin w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full mx-auto mb-4"></div>
              Loading your reports...
            </div>
          ) : reports.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No reports yet</h3>
              <p className="text-slate-500 max-w-md mx-auto mb-6">
                You haven't saved any medical reports to your account yet. Upload and analyze a document to get started.
              </p>
              <button 
                onClick={() => navigate('/upload')}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors shadow-sm font-medium"
              >
                Upload Document
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {reports.map((report, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={report.task_id || idx}
                  onClick={() => openReport(report)}
                  className="p-6 hover:bg-slate-50 transition-colors cursor-pointer group flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center shrink-0">
                      <FileText className="w-6 h-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-700 transition-colors">
                        {report.title}
                      </h3>
                      <p className="text-sm text-slate-500 mb-2">{report.date}</p>
                      <p className="text-slate-600 text-sm line-clamp-2">
                        {report.summary}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-primary-600 font-medium whitespace-nowrap self-end md:self-auto opacity-0 group-hover:opacity-100 transition-opacity">
                    View Results
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
