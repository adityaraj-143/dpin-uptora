'use client'
import {
  Activity,
  Globe,
  Lock,
  Zap,
  Shield,
  TrendingUp,
  Check,
  ArrowRight,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

function App() {
  const router = useRouter();

  return (
    <div className='smin-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900'>
      <main className='pt-10'>
        <section className='max-w-7xl mx-auto px-6 py-10 text-center'>
          <div className='inline-block mb-4 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full'>
            <span className='text-emerald-400 text-sm font-medium'>
              Powered by Decentralized Infrastructure
            </span>
          </div>
          <h1 className='text-5xl md:text-7xl font-bold text-white mb-6 leading-tight'>
            Uptime Monitoring,
            <br />
            <span className='text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400'>
              Redefined
            </span>
          </h1>
          <p className='text-xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed'>
            Monitor your infrastructure with confidence using a globally
            distributed network of independent nodes. No single point of
            failure. Always reliable. Truly decentralized.
          </p>
          <div className='flex flex-col sm:flex-row gap-4 justify-center'>
            <button
              onClick={() => router.push('/dashboard')}
              className='inline-flex items-center gap-2 transform-gpu origin-center bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold text-lg transition-all hover:scale-105'
            >
              Start Monitoring
              <ArrowRight className='w-5 h-5' />
            </button>

            <button className='bg-slate-700/50 hover:bg-slate-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors border border-slate-600'>
              View Demo
            </button>
          </div>

          <div className='mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto'>
            <div className='text-center'>
              <div className='text-3xl font-bold text-white mb-1'>99.9%</div>
              <div className='text-slate-400 text-sm'>Network Uptime</div>
            </div>
            <div className='text-center'>
              <div className='text-3xl font-bold text-white mb-1'>150+</div>
              <div className='text-slate-400 text-sm'>Global Nodes</div>
            </div>
            <div className='text-center'>
              <div className='text-3xl font-bold text-white mb-1'>5M+</div>
              <div className='text-slate-400 text-sm'>Checks Daily</div>
            </div>
            <div className='text-center'>
              <div className='text-3xl font-bold text-white mb-1'>&lt;50ms</div>
              <div className='text-slate-400 text-sm'>Avg Response</div>
            </div>
          </div>
        </section>

        <section id='features' className='max-w-7xl mx-auto px-6 py-20'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-bold text-white mb-4'>
              Why Choose DePIN Monitor
            </h2>
            <p className='text-xl text-slate-300'>
              Built on decentralized infrastructure for unmatched reliability
            </p>
          </div>

          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
            <div className='bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-8 hover:border-emerald-500/50 transition-all hover:shadow-xl hover:shadow-emerald-500/10'>
              <div className='w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4'>
                <Globe className='w-6 h-6 text-emerald-400' />
              </div>
              <h3 className='text-xl font-bold text-white mb-3'>
                Global Distribution
              </h3>
              <p className='text-slate-300 leading-relaxed'>
                Monitor from 150+ nodes across 60+ countries. Get accurate
                uptime data from where your users actually are.
              </p>
            </div>

            <div className='bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-8 hover:border-emerald-500/50 transition-all hover:shadow-xl hover:shadow-emerald-500/10'>
              <div className='w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4'>
                <Lock className='w-6 h-6 text-emerald-400' />
              </div>
              <h3 className='text-xl font-bold text-white mb-3'>
                Zero Trust Architecture
              </h3>
              <p className='text-slate-300 leading-relaxed'>
                Cryptographically verified checks ensure data integrity. No
                single entity can manipulate your monitoring data.
              </p>
            </div>

            <div className='bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-8 hover:border-emerald-500/50 transition-all hover:shadow-xl hover:shadow-emerald-500/10'>
              <div className='w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4'>
                <Zap className='w-6 h-6 text-emerald-400' />
              </div>
              <h3 className='text-xl font-bold text-white mb-3'>
                Real-Time Alerts
              </h3>
              <p className='text-slate-300 leading-relaxed'>
                Get instant notifications via Slack, Discord, email, or webhooks
                the moment an issue is detected.
              </p>
            </div>

            <div className='bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-8 hover:border-emerald-500/50 transition-all hover:shadow-xl hover:shadow-emerald-500/10'>
              <div className='w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4'>
                <Shield className='w-6 h-6 text-emerald-400' />
              </div>
              <h3 className='text-xl font-bold text-white mb-3'>
                No Single Point of Failure
              </h3>
              <p className='text-slate-300 leading-relaxed'>
                Decentralized architecture means your monitoring never goes
                down, even if individual nodes fail.
              </p>
            </div>

            <div className='bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-8 hover:border-emerald-500/50 transition-all hover:shadow-xl hover:shadow-emerald-500/10'>
              <div className='w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4'>
                <TrendingUp className='w-6 h-6 text-emerald-400' />
              </div>
              <h3 className='text-xl font-bold text-white mb-3'>
                Advanced Analytics
              </h3>
              <p className='text-slate-300 leading-relaxed'>
                Deep insights into performance metrics, response times, and
                uptime trends across all monitoring locations.
              </p>
            </div>

            <div className='bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-8 hover:border-emerald-500/50 transition-all hover:shadow-xl hover:shadow-emerald-500/10'>
              <div className='w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4'>
                <Activity className='w-6 h-6 text-emerald-400' />
              </div>
              <h3 className='text-xl font-bold text-white mb-3'>
                Status Pages
              </h3>
              <p className='text-slate-300 leading-relaxed'>
                Beautiful, customizable public status pages that keep your users
                informed during incidents.
              </p>
            </div>
          </div>
        </section>

        <section id='how-it-works' className='bg-slate-800/30 py-20'>
          <div className='max-w-7xl mx-auto px-6'>
            <div className='text-center mb-16'>
              <h2 className='text-4xl md:text-5xl font-bold text-white mb-4'>
                How It Works
              </h2>
              <p className='text-xl text-slate-300'>
                Simple setup, powerful insights
              </p>
            </div>

            <div className='grid md:grid-cols-3 gap-8'>
              <div className='text-center'>
                <div className='w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-emerald-500/30'>
                  <span className='text-2xl font-bold text-emerald-400'>1</span>
                </div>
                <h3 className='text-xl font-bold text-white mb-3'>
                  Add Your Services
                </h3>
                <p className='text-slate-300'>
                  Enter your website URLs, APIs, or server endpoints you want to
                  monitor. Set check intervals and notification preferences.
                </p>
              </div>

              <div className='text-center'>
                <div className='w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-emerald-500/30'>
                  <span className='text-2xl font-bold text-emerald-400'>2</span>
                </div>
                <h3 className='text-xl font-bold text-white mb-3'>
                  Network Checks
                </h3>
                <p className='text-slate-300'>
                  Our decentralized network of nodes automatically begins
                  monitoring from multiple global locations simultaneously.
                </p>
              </div>

              <div className='text-center'>
                <div className='w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-emerald-500/30'>
                  <span className='text-2xl font-bold text-emerald-400'>3</span>
                </div>
                <h3 className='text-xl font-bold text-white mb-3'>
                  Get Notified
                </h3>
                <p className='text-slate-300'>
                  Receive instant alerts when issues are detected. View detailed
                  analytics and share status pages with your team.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id='pricing' className='max-w-7xl mx-auto px-6 py-20'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-bold text-white mb-4'>
              Simple, Transparent Pricing
            </h2>
            <p className='text-xl text-slate-300'>
              Choose the plan that fits your needs
            </p>
          </div>

          <div className='grid md:grid-cols-3 gap-8 max-w-5xl mx-auto'>
            <div className='bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-8'>
              <h3 className='text-2xl font-bold text-white mb-2'>Starter</h3>
              <div className='mb-6'>
                <span className='text-4xl font-bold text-white'>$0</span>
                <span className='text-slate-400'>/month</span>
              </div>
              <ul className='space-y-3 mb-8'>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />5 monitors
                </li>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />
                  10 minute checks
                </li>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />
                  Email alerts
                </li>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />
                  30 day data retention
                </li>
              </ul>
              <button className='w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-semibold transition-colors'>
                Get Started
              </button>
            </div>

            <div className='bg-gradient-to-b from-emerald-500/10 to-slate-800/50 backdrop-blur border-2 border-emerald-500/50 rounded-xl p-8 relative'>
              <div className='absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-white px-4 py-1 rounded-full text-sm font-semibold'>
                Most Popular
              </div>
              <h3 className='text-2xl font-bold text-white mb-2'>
                Professional
              </h3>
              <div className='mb-6'>
                <span className='text-4xl font-bold text-white'>$29</span>
                <span className='text-slate-400'>/month</span>
              </div>
              <ul className='space-y-3 mb-8'>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />
                  50 monitors
                </li>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />1 minute checks
                </li>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />
                  All alert channels
                </li>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />1 year data
                  retention
                </li>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />
                  Custom status pages
                </li>
              </ul>
              <button className='w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-semibold transition-colors'>
                Get Started
              </button>
            </div>

            <div className='bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-8'>
              <h3 className='text-2xl font-bold text-white mb-2'>Enterprise</h3>
              <div className='mb-6'>
                <span className='text-4xl font-bold text-white'>Custom</span>
              </div>
              <ul className='space-y-3 mb-8'>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />
                  Unlimited monitors
                </li>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />
                  30 second checks
                </li>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />
                  Priority support
                </li>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />
                  Unlimited data retention
                </li>
                <li className='flex items-center gap-2 text-slate-300'>
                  <Check className='w-5 h-5 text-emerald-400' />
                  Custom integrations
                </li>
              </ul>
              <button className='w-full bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-semibold transition-colors'>
                Contact Sales
              </button>
            </div>
          </div>
        </section>

        <section className='bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 border-y border-emerald-500/20'>
          <div className='max-w-7xl mx-auto px-6 py-20 text-center'>
            <h2 className='text-4xl md:text-5xl font-bold text-white mb-6'>
              Ready to monitor with confidence?
            </h2>
            <p className='text-xl text-slate-300 mb-10 max-w-2xl mx-auto'>
              Join thousands of teams already using DePIN Monitor to ensure
              their services are always available.
            </p>
            <button className='bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105'>
              Start Free Trial
            </button>
          </div>
        </section>
      </main>

      <footer className='bg-slate-900 border-t border-slate-800'>
        <div className='max-w-7xl mx-auto px-6 py-12'>
          <div className='grid md:grid-cols-4 gap-8 mb-8'>
            <div>
              <div className='flex items-center gap-2 mb-4'>
                <Activity className='w-6 h-6 text-emerald-400' />
                <span className='text-xl font-bold text-white'>
                  DePIN Monitor
                </span>
              </div>
              <p className='text-slate-400 text-sm'>
                Decentralized uptime monitoring for the modern web.
              </p>
            </div>
            <div>
              <h4 className='text-white font-semibold mb-4'>Product</h4>
              <ul className='space-y-2'>
                <li>
                  <a
                    href='#'
                    className='text-slate-400 hover:text-white transition-colors text-sm'
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href='#'
                    className='text-slate-400 hover:text-white transition-colors text-sm'
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href='#'
                    className='text-slate-400 hover:text-white transition-colors text-sm'
                  >
                    Documentation
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className='text-white font-semibold mb-4'>Company</h4>
              <ul className='space-y-2'>
                <li>
                  <a
                    href='#'
                    className='text-slate-400 hover:text-white transition-colors text-sm'
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href='#'
                    className='text-slate-400 hover:text-white transition-colors text-sm'
                  >
                    Blog
                  </a>
                </li>
                <li>
                  <a
                    href='#'
                    className='text-slate-400 hover:text-white transition-colors text-sm'
                  >
                    Careers
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className='text-white font-semibold mb-4'>Legal</h4>
              <ul className='space-y-2'>
                <li>
                  <a
                    href='#'
                    className='text-slate-400 hover:text-white transition-colors text-sm'
                  >
                    Privacy
                  </a>
                </li>
                <li>
                  <a
                    href='#'
                    className='text-slate-400 hover:text-white transition-colors text-sm'
                  >
                    Terms
                  </a>
                </li>
                <li>
                  <a
                    href='#'
                    className='text-slate-400 hover:text-white transition-colors text-sm'
                  >
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className='border-t border-slate-800 pt-8 text-center text-slate-400 text-sm'>
            © 2024 DePIN Monitor. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
