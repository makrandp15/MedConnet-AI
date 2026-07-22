import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Download, RefreshCw, User, Calendar, Stethoscope, 
  Activity, AlertTriangle, CheckCircle2, ChevronRight, 
  Info, FileText, Lightbulb
} from 'lucide-react';
import { cn } from '../utils/utils';

// Default Mock Data
const DEFAULT_DATA = {
  patient: {
    name: "Alex Johnson",
    age: "34",
    date: "July 12, 2026",
    doctor: "Dr. Sarah Miller",
    reportType: "Comprehensive Metabolic Panel & CBC"
  },
  summary: "Your blood test indicates mostly normal parameters. However, your Vitamin D levels are lower than the recommended range, and your LDL Cholesterol is slightly elevated. All other metabolic markers are functioning optimally.",
  results: [
    { name: "Hemoglobin", value: "14.2", unit: "g/dL", range: "13.8 - 17.2", status: "normal" },
    { name: "Vitamin D (25-OH)", value: "18", unit: "ng/mL", range: "20.0 - 50.0", status: "low" },
    { name: "LDL Cholesterol", value: "135", unit: "mg/dL", range: "< 100", status: "high" },
    { name: "Fasting Glucose", value: "92", unit: "mg/dL", range: "70 - 100", status: "normal" },
  ],
  recommendations: [
    "Consider a Vitamin D supplement or increasing safe sun exposure (consult with your doctor).",
    "Incorporate more cardiovascular exercise to help manage LDL cholesterol.",
    "Reduce intake of saturated fats and increase dietary fiber.",
    "Maintain your current excellent hydration and blood sugar levels."
  ],
  terms: [
    { term: "LDL Cholesterol", definition: "Often called 'bad' cholesterol because a high LDL level leads to a buildup of cholesterol in your arteries." },
    { term: "Vitamin D (25-OH)", definition: "A test to determine if you have a vitamin D deficiency. Vitamin D is essential for healthy bones and immune function." },
    { term: "Hemoglobin", definition: "A protein in your red blood cells that carries oxygen to your body's organs and tissues and transports carbon dioxide from your organs and tissues back to your lungs." }
  ]
};

export default function Results() {
  const navigate = useNavigate();
  const location = useLocation();
  const extractedText = location.state?.extractedText || "No text extracted from the document.";
  const extractedData = location.state?.extractedData;
  
  // Use extracted AI data if available, otherwise fallback to mock data
  const rawData = extractedData || DEFAULT_DATA;
  
  const MOCK_DATA = {
    patient: {
      name: rawData.patient?.name || "Unknown",
      age: rawData.patient?.age || "Unknown",
      date: rawData.patient?.date || "Unknown",
      doctor: rawData.patient?.doctor || "Unknown",
      reportType: rawData.patient?.reportType || "Unknown"
    },
    summary: rawData.error ? `Error: ${rawData.error}` : (rawData.summary || "No summary available."),
    results: rawData.results || [],
    recommendations: rawData.recommendations || [],
    terms: rawData.terms || []
  };

  return (
    <div className="flex-1 bg-slate-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Analysis Results</h1>
            <p className="text-slate-500">Report generated on {new Date().toLocaleDateString()}</p>
          </div>
          <div className="flex gap-3 w-full sm:w-auto">
            <button 
              onClick={() => navigate('/upload')}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium"
            >
              <RefreshCw className="w-4 h-4" />
              Analyze Another
            </button>
            <button 
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium shadow-sm"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left Column (Main Content) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* AI Summary Card */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
            >
              <div className="flex items-center gap-2 mb-4 text-primary-600">
                <Activity className="w-6 h-6" />
                <h2 className="text-xl font-bold text-slate-900">AI Summary</h2>
              </div>
              <p className="text-slate-700 leading-relaxed text-lg">
                {MOCK_DATA.summary}
              </p>
            </motion.section>

            {/* Extracted Text Section */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
            >
              <div className="flex items-center gap-2 mb-4 text-primary-600">
                <FileText className="w-6 h-6" />
                <h2 className="text-xl font-bold text-slate-900">Extracted Raw Text</h2>
              </div>
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 max-h-96 overflow-y-auto">
                <pre className="text-slate-700 text-sm whitespace-pre-wrap font-sans">
                  {extractedText}
                </pre>
              </div>
            </motion.section>

            {/* Test Results Table */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center gap-2">
                <FileText className="w-6 h-6 text-primary-600" />
                <h2 className="text-xl font-bold text-slate-900">Detailed Results</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-slate-500 text-sm">
                      <th className="p-4 font-medium border-b border-slate-100">Biomarker</th>
                      <th className="p-4 font-medium border-b border-slate-100">Result</th>
                      <th className="p-4 font-medium border-b border-slate-100 hidden sm:table-cell">Reference Range</th>
                      <th className="p-4 font-medium border-b border-slate-100">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_DATA.results.map((result, idx) => {
                      const isAbnormal = result.status !== 'normal';
                      return (
                        <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                          <td className="p-4 font-medium text-slate-900">{result.name}</td>
                          <td className="p-4">
                            <span className={cn(
                              "text-lg font-bold",
                              isAbnormal ? "text-red-600" : "text-slate-900"
                            )}>
                              {result.value}
                            </span>
                            <span className="text-slate-500 text-sm ml-1">{result.unit}</span>
                          </td>
                          <td className="p-4 text-slate-500 hidden sm:table-cell">{result.range}</td>
                          <td className="p-4">
                            <div className={cn(
                              "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold capitalize",
                              isAbnormal 
                                ? "bg-red-50 text-red-700 border border-red-100" 
                                : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                            )}>
                              {isAbnormal ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                              {result.status}
                            </div>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </motion.section>

            {/* Recommendations */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
            >
              <div className="flex items-center gap-2 mb-6">
                <Lightbulb className="w-6 h-6 text-amber-500" />
                <h2 className="text-xl font-bold text-slate-900">Actionable Recommendations</h2>
              </div>
              <ul className="space-y-4">
                {MOCK_DATA.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <div className="mt-1 bg-amber-100 text-amber-700 p-1 rounded-full shrink-0">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                    <p className="text-slate-700">{rec}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 bg-blue-50 rounded-xl text-sm text-blue-800 border border-blue-100 flex items-start gap-3">
                <Info className="w-5 h-5 shrink-0 mt-0.5" />
                <p><strong>Disclaimer:</strong> This AI-generated analysis is for informational purposes only and does not replace professional medical advice. Always consult your healthcare provider.</p>
              </div>
            </motion.section>
            
          </div>

          {/* Right Column (Sidebar) */}
          <div className="space-y-6">
            
            {/* Patient Info */}
            <motion.section 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
            >
              <h3 className="text-lg font-bold text-slate-900 mb-4">Report Details</h3>
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Patient</p>
                    <p className="font-medium text-slate-900">{MOCK_DATA.patient.name}, {MOCK_DATA.patient.age}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Date of Report</p>
                    <p className="font-medium text-slate-900">{MOCK_DATA.patient.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                    <Stethoscope className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">Ordering Physician</p>
                    <p className="font-medium text-slate-900">{MOCK_DATA.patient.doctor}</p>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Glossary / Terms */}
            <motion.section 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
              className="bg-primary-900 text-white rounded-2xl p-6 shadow-sm"
            >
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Info className="w-5 h-5 text-primary-300" />
                Medical Dictionary
              </h3>
              <div className="space-y-4">
                {MOCK_DATA.terms.map((item, idx) => (
                  <div key={idx} className="border-b border-primary-800 pb-4 last:border-0 last:pb-0">
                    <h4 className="font-semibold text-primary-200 mb-1">{item.term}</h4>
                    <p className="text-sm text-primary-100/80 leading-relaxed">{item.definition}</p>
                  </div>
                ))}
              </div>
            </motion.section>

          </div>
        </div>
      </div>
    </div>
  );
}
