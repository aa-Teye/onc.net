import { useState } from 'react'
import { MomoGiveFlow } from './MomoGive'

const tiers = [
  {
    icon: 'favorite',
    name: 'Kingdom Seed Partner',
    amount: '',
    amountNum: 0,
    desc: 'Every seed counts. Join as a Kingdom Seed Partner with any regular monthly gift and be part of what God is building through Overcomers Nation.',
    highlight: false,
    placeholder: 'Enter amount (GHS)',
  },
  {
    icon: 'star',
    name: 'Covenant Partner',
    amount: 'GHS 100',
    amountNum: 100,
    desc: 'Step into a deeper level of commitment. Covenant Partners are the backbone of this ministry — fuelling outreaches, media and discipleship.',
    highlight: true,
    placeholder: null,
  },
  {
    icon: 'military_tech',
    name: 'Kingdom Champion',
    amount: 'GHS 500',
    amountNum: 500,
    desc: 'Champion the vision at the highest level. Kingdom Champions directly fund missions, ONBI scholarships and community outreaches.',
    highlight: false,
    placeholder: null,
  },
]

function PartnerForm({ tier, onClose }) {
  return (
    <MomoGiveFlow
      title={tier.name}
      defaultAmount={tier.amountNum || ''}
      defaultPurpose={`Partnership — ${tier.name}`}
      onClose={onClose}
    />
  )
}

export default function PartnershipSection() {
  const [selectedTier, setSelectedTier] = useState(null)

  return (
    <section className="py-[60px] sm:py-[100px] px-4 sm:px-8 bg-surface">
      <div className="max-w-[1280px] mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-secondary text-xs font-bold uppercase tracking-[0.3em]">Join the Vision</span>
          <h2
            className="text-[26px] sm:text-[40px] md:text-[52px] font-extrabold text-primary mt-3 leading-tight"
            style={{ letterSpacing: '-0.02em' }}
          >
            Become a Ministry Partner
          </h2>
          <p className="text-on-surface-variant mt-4 max-w-2xl mx-auto text-base leading-relaxed">
            Partnership is more than giving — it is a covenant relationship. When you partner with Overcomers Nation
            you share in every soul won, every life transformed and every community impacted.
          </p>
          <p className="text-secondary font-bold mt-3 text-sm italic">
            "And my God will supply every need of yours according to his riches in glory in Christ Jesus." — Phil 4:19
          </p>
        </div>

        {/* Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-5 sm:p-8 flex flex-col transition-all duration-300 ${
                tier.highlight
                  ? 'bg-primary text-on-primary shadow-2xl scale-[1.02]'
                  : 'bg-surface-container-low border border-outline-variant/30 hover:border-secondary/40 hover:shadow-lg'
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-secondary text-on-primary text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                style={{ background: tier.highlight ? 'rgba(255,214,91,0.15)' : 'rgba(0,17,58,0.06)' }}
              >
                <span className="material-symbols-outlined text-secondary text-[22px]">{tier.icon}</span>
              </div>

              <h3 className={`text-[20px] font-extrabold mb-1 ${tier.highlight ? 'text-white' : 'text-primary'}`}>
                {tier.name}
              </h3>
              <p className="text-sm font-bold mb-4 text-secondary">
                {tier.amount || 'Any Amount'}
              </p>
              <p className={`text-sm leading-relaxed mb-6 flex-1 ${tier.highlight ? 'text-white/70' : 'text-on-surface-variant'}`}>
                {tier.desc}
              </p>

              <button
                onClick={() => setSelectedTier(tier)}
                className={`w-full py-3 rounded-xl text-sm font-extrabold uppercase tracking-widest transition-all active:scale-95 ${
                  tier.highlight
                    ? 'bg-secondary text-on-primary hover:bg-secondary/90'
                    : 'bg-primary text-on-primary hover:bg-primary/90'
                }`}
              >
                Become a Partner
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-on-surface-variant text-sm">
          All amounts are in Ghanaian Cedis. International partners —&nbsp;
          <a href="/contact" className="text-secondary font-bold hover:underline">contact us</a> for details.
        </p>
      </div>

      {/* Modal */}
      {selectedTier && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center px-4"
          style={{ background: 'rgba(0,17,58,0.85)', backdropFilter: 'blur(8px)' }}
          onClick={e => { if (e.target === e.currentTarget) setSelectedTier(null) }}
        >
          <div className="bg-surface rounded-2xl w-full max-w-md shadow-2xl relative overflow-y-auto max-h-[90dvh]">
            <button
              onClick={() => setSelectedTier(null)}
              className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-surface-container text-on-surface-variant hover:bg-outline-variant transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">close</span>
            </button>
            <PartnerForm tier={selectedTier} onClose={() => setSelectedTier(null)} />
          </div>
        </div>
      )}

      <style>{`
        @keyframes livePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(0.85); }
        }
      `}</style>
    </section>
  )
}
