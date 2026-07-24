import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Zap, Shield, ArrowRight, Activity, LogIn, UserPlus, ArrowDown, Star, CheckCircle } from 'lucide-react';
import { cn } from '../utils/utils';
import { useAuth } from '../context/AuthContext';

export default function Landing() {
  const { isAuthenticated } = useAuth();
  
  return (
    <div className="flex-1 flex flex-col w-full bg-white">
      {/* Hero Section */}
      <section className="w-full min-h-[90vh] flex flex-col justify-center px-4 md:px-12 relative overflow-hidden bg-slate-900">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0" 
          style={{ 
            backgroundImage: "url('/hero-bg.jpg')", 
            backgroundSize: "cover", 
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat"
          }} 
        />
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-transparent pointer-events-none" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-5xl relative z-10 text-left pt-20 pb-32"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-300 text-sm font-medium mb-8 border border-teal-500/20">
            <Activity className="w-4 h-4" />
            <span>AI-Powered Medical Analysis</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 max-w-4xl leading-tight">
            Understand your medical reports in <span className="font-serif italic text-primary-600">plain English</span>
          </h1>
          
          <p className="text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
            Upload your blood tests, scans, and lab reports. MedConnect-AI extracts the data and gives you clear, personalized explanations of what your results actually mean.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-start w-full">
            <Link 
              to={isAuthenticated ? "/upload" : "/register"}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-white bg-primary-600 hover:bg-primary-700 rounded-lg transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              Analyze Report <ArrowRight className="w-5 h-5" />
            </Link>
            
            <Link 
              to="/upload" 
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-semibold text-white bg-transparent border border-white rounded-lg hover:bg-white/10 transition-all"
            >
              View Sample Reports
            </Link>
          </div>
        </motion.div>

        {/* Bottom Status Elements */}
        <div className="absolute bottom-8 left-0 w-full px-4 md:px-12 flex justify-between items-end z-10 pointer-events-none">
          {/* Scroll Indicator */}
          <div className="flex flex-col items-center text-slate-400 gap-2 opacity-80">
            <span className="text-xs font-bold tracking-widest uppercase writing-vertical-rl">Scroll</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </div>

          {/* Social Proof Pill */}
          <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-full py-2 px-4 flex items-center gap-4 shadow-xl">
            <div className="flex items-center gap-1 text-orange-400 font-bold text-sm">
              <Star className="w-4 h-4 fill-current" />
              4.9
            </div>
            <div className="w-px h-6 bg-white/20" />
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-slate-900 flex items-center justify-center text-white text-xs font-bold">JD</div>
                <div className="w-8 h-8 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-white text-xs font-bold">AS</div>
                <div className="w-8 h-8 rounded-full bg-purple-500 border-2 border-slate-900 flex items-center justify-center text-white text-xs font-bold">MK</div>
              </div>
              <span className="text-sm font-medium text-white">10k+ Reports Analyzed</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="w-full py-24 bg-white px-4 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-bold tracking-widest text-primary-600 uppercase mb-3">About Us</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 leading-tight">
              Demystifying Healthcare Data
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Our mission is to empower patients by making complex medical terminology accessible to everyone. We believe that understanding your own health shouldn't require a medical degree.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Using state-of-the-art artificial intelligence, MedConnect-AI bridges the gap between intricate lab results and actionable, easy-to-digest insights. Your health data, finally made clear.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full aspect-square md:aspect-[4/3] bg-slate-100 rounded-3xl border border-slate-200 flex flex-col items-center justify-center p-8 relative overflow-hidden"
          >
            <Activity className="w-24 h-24 text-slate-300 mb-4" />
            <p className="text-slate-400 font-medium">Medical AI Illustration</p>
            {/* Decorative circles */}
            <div className="absolute top-10 left-10 w-32 h-32 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute top-10 right-10 w-32 h-32 bg-teal-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-32 h-32 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="w-full py-24 bg-slate-50 border-t border-slate-200 px-4 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-widest text-primary-600 uppercase mb-3">Pricing</h2>
            <h3 className="text-4xl font-extrabold text-slate-900 mb-4">Simple, transparent pricing</h3>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">Choose the plan that fits your needs. No hidden fees.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Basic Plan */}
            <PricingCard 
              title="Basic"
              price="Free"
              description="Perfect for trying out our medical analysis."
              features={[
                "3 Reports per month",
                "Standard AI Analysis",
                "Export to PDF",
                "Basic Medical Dictionary"
              ]}
              buttonText="Choose Basic"
              delay={0}
            />
            
            {/* Pro Plan */}
            <PricingCard 
              title="Pro"
              price="$9.99"
              period="/mo"
              description="For individuals who want deeper insights."
              features={[
                "Unlimited Reports",
                "Advanced Clinical AI Model",
                "Historical Trend Tracking",
                "Priority Support",
                "Diet & Lifestyle Recommendations"
              ]}
              buttonText="Choose Pro"
              isPopular={true}
              delay={0.1}
            />
            
            {/* Family Plan */}
            <PricingCard 
              title="Family"
              price="$19.99"
              period="/mo"
              description="Manage health records for the whole family."
              features={[
                "Everything in Pro",
                "Up to 5 Family Members",
                "Shared Dashboard Access",
                "Pediatric & Geriatric Modes",
                "Dedicated Account Manager"
              ]}
              buttonText="Choose Family"
              delay={0.2}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function PricingCard({ 
  title, 
  price, 
  period = "", 
  description, 
  features, 
  buttonText, 
  isPopular = false,
  delay 
}: { 
  title: string, 
  price: string, 
  period?: string, 
  description: string, 
  features: string[], 
  buttonText: string,
  isPopular?: boolean,
  delay: number
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        "bg-white rounded-3xl p-8 flex flex-col relative",
        isPopular ? "border-2 border-primary-600 shadow-xl scale-105 z-10" : "border border-slate-200 shadow-sm"
      )}
    >
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          Most Popular
        </div>
      )}
      <h4 className="text-xl font-bold text-slate-900 mb-2">{title}</h4>
      <p className="text-slate-500 text-sm mb-6 min-h-[40px]">{description}</p>
      
      <div className="mb-8">
        <span className="text-4xl font-extrabold text-slate-900">{price}</span>
        {period && <span className="text-slate-500 font-medium">{period}</span>}
      </div>
      
      <ul className="space-y-4 mb-8 flex-1">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3 text-slate-700">
            <CheckCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      
      <button 
        className={cn(
          "w-full py-4 rounded-xl font-bold transition-all",
          isPopular 
            ? "bg-primary-600 text-white hover:bg-primary-700" 
            : "bg-slate-100 text-slate-900 hover:bg-slate-200"
        )}
      >
        {buttonText}
      </button>
    </motion.div>
  );
}

