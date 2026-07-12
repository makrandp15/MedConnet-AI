import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Zap, Shield, ArrowRight, Activity } from 'lucide-react';
import { cn } from '../utils/utils';

export default function Landing() {
  return (
    <div className="flex-1 flex flex-col w-full bg-white">
      {/* Hero Section */}
      <section className="w-full py-24 lg:py-32 flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-100/50 blur-[100px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-100/50 blur-[100px]" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto flex flex-col items-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-8 border border-primary-100">
            <Activity className="w-4 h-4" />
            <span>AI-Powered Medical Analysis</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Understand your medical reports in <span className="text-primary-600">plain English</span>
          </h1>
          
          <p className="text-xl text-slate-600 mb-10 max-w-2xl leading-relaxed">
            Upload your blood tests, scans, and lab reports. MedConnect-AI extracts the data and gives you clear, personalized explanations of what your results actually mean.
          </p>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to="/upload" 
              className={cn(
                "inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-white",
                "bg-primary-600 rounded-full hover:bg-primary-700 hover:shadow-lg transition-all duration-300"
              )}
            >
              Analyze Your Report <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
          <p className="mt-4 text-sm text-slate-500">Secure, fast, and completely confidential.</p>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="w-full py-20 bg-slate-50 border-t border-slate-100 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How it works</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Our advanced AI processes your medical documents instantly to provide easy-to-understand insights.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<FileText className="w-8 h-8 text-primary-600" />}
              title="1. Upload Document"
              description="Simply drag and drop your PDF, JPG, or PNG medical reports into our secure system."
              delay={0.1}
            />
            <FeatureCard 
              icon={<Zap className="w-8 h-8 text-amber-500" />}
              title="2. AI Processing"
              description="Our specialized AI extracts the medical data and analyzes the results against standard ranges."
              delay={0.2}
            />
            <FeatureCard 
              icon={<Shield className="w-8 h-8 text-emerald-500" />}
              title="3. Get Insights"
              description="Receive a clear, plain-English summary of your results, highlighted abnormalities, and next steps."
              delay={0.3}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
    >
      <div className="w-14 h-14 rounded-xl bg-slate-50 flex items-center justify-center mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </motion.div>
  );
}
