import { useState } from 'react'
import { LuArrowUpRight, LuCheck, LuShieldCheck, LuCircleCheck, LuFuel, LuScale, LuCpu, LuShield } from 'react-icons/lu'
import { FaArrowRight } from 'react-icons/fa'
import { TbHandClick } from 'react-icons/tb'

function HowItWorks() {
  const [activeProcessStep, setActiveProcessStep] = useState(0)
  const processSteps = [
    {
      num: '01',
      title: 'ORDER',
      phase: '01 PHASE ALPHA',
      tag: 'ON-DEMAND REQUEST',
      heading: 'Place Your Order',
      desc: 'Choose your fuel quantity, select your delivery location and place your order through the TORVIX platform.',
      badges: ['Digital Metering', 'Geofenced Pin'],
      image: '/process_01.png',
    },

    {
      num: '02',
      title: 'SMART LOGISTICS',
      phase: '02 We Bring the Fuel',
      tag: 'PRECISION METERING',
      heading: 'We Bring the Fuel',
      desc: 'Our GPS-tracked delivery vehicles bring fuel directly to your business, facility or fleet location.',
      badges: ['Real-Time Telemetry', 'PESO Certified'],
      image: '/process_03.png',
    },

    {
      num: '03',
      title: 'DISPATCH',
      phase: '03 CALIBRATED FLOW',
      tag: 'AUTOMATED DISPATCH',
      heading: 'Receive & Verify',
      desc: 'Receive accurately measured fuel with transparent delivery details and verified quantity.',
      badges: ['NABL Certified', 'Zero Adulteration'],
      image: '/process_02.png',
    },
  ]

  return (
      <section id="how-it-works" className="process-section">
        <div className="container-fluid px-lg-5 px-3">
          {/* Section Header */}
          <div className="text-center mb-3">
            <div className="section-pill-badge d-inline-flex align-items-center gap-2 mb-3">
              <span className="pill-dot"></span>
              <span>THE PROCESS</span>
            </div>
            <h2 className="process-main-title mb-3">
              Fuel delivery, made effortless.
            </h2>
            <p className="process-main-subtitle mx-auto mb-0">
              From placing an order to receiving fuel at your doorstep, we make every step <span className='d-lg-block d-sm-inline'>simple, transparent and reliable.</span>
            </p>
          </div>

          {/* Stepper Progress Bar */}
          <div className="process-stepper-container mx-auto mb-3">
            <div className="d-flex align-items-center justify-content-between position-relative">
              {/* Connecting Line */}
              <div className="stepper-connecting-line">
                <div
                  className="stepper-progress-fill"
                  style={{
                    width: `${(activeProcessStep / (processSteps.length - 1)) * 100}%`,
                  }}
                ></div>
              </div>

              {/* Stepper Nodes */}
              {processSteps.map((step, sIdx) => {
                const isCompletedOrActive = sIdx <= activeProcessStep
                const isActive = sIdx === activeProcessStep
                return (
                  <div
                    key={step.num}
                    className={`stepper-node-wrapper text-center ${isActive ? 'active' : ''} ${isCompletedOrActive ? 'completed' : ''}`}
                    onClick={() => setActiveProcessStep(sIdx)}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="stepper-circle mx-auto d-flex align-items-center justify-content-center">
                      <span>{step.num}</span>
                    </div>
                    <span className="stepper-label mt-2 d-block">{step.title}</span>
                  </div>
                )
              })}
            </div>
          </div>

      
          <div className="process-cards-stack d-flex flex-column gap-lg-4 gap-md-4">
            {processSteps.map((step, index) => {
              const isReverse = index % 2 !== 0
              return (
                <div key={step.num} className="process-showcase-card mb-3">
                  <div className={`row align-items-center ${isReverse ? 'flex-lg-row-reverse' : ''}`}>
                    {/* Image Column */}
                    <div className="col-lg-7 mb-3">
                      <div className="process-image-frame position-relative">
                        <img
                          src={step.image}
                          alt={step.heading}
                          className="img-fluid process-mockup-img"
                        />
                        <div className="phase-pill-badge position-absolute">
                          <span className="badge-dot"></span>
                          <span>{step.phase}</span>
                        </div>
                      </div>
                    </div>

                    {/* Content Column */}
                    <div className="col-lg-5 ps-lg-4 mb-3">
                      <div className="process-content-block">
                        <div className="process-tag-line d-flex align-items-center gap-2 mb-2">
                          <span className="process-tag-icon"><TbHandClick /></span>
                          <span className="process-tag-text">{step.tag}</span>
                        </div>
                        <h3 className="process-step-heading">
                          {step.heading}
                        </h3>
                        <p className="process-step-desc">
                          {step.desc}
                        </p>

                        {/* Individual Badges */}
                        <div className="badges-box  flex-wrap align-items-center gap-3">
                          {step.badges.map((bText, bIdx) => (
                            <div key={bIdx} className="process-sub-badge d-flex align-items-center gap-2">
                              <span className="sub-badge-dot"></span>
                              <span className="sub-badge-text">{bText}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

  )
}

export default HowItWorks
