import React from 'react'
import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { LuArrowUpRight, LuCheck, LuShieldCheck, LuMapPin, LuVolume2, LuVolumeX, LuMaximize2, LuPlay, LuPause, LuCircleCheck, LuFuel, LuScale, LuCpu, LuShield } from 'react-icons/lu'
import { MdOutlineVerified } from 'react-icons/md'
import { FaArrowRight } from 'react-icons/fa'
import { TbHandClick } from 'react-icons/tb'

function Home() {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [selectedQuality, setSelectedQuality] = useState('4K')
  const [showQualityMenu, setShowQualityMenu] = useState(false)
  const [activeFeatureCard, setActiveFeatureCard] = useState(0)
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

  const featureCards = [
    {
      id: '01',
      title: 'Quality You Can Trust',
      desc: 'Reliable fuel sourcing with quality checks to ensure dependable fuel for your operations. Each dispatch undergoes lab-calibrated density and flashpoint testing prior to vehicle injection.',
      tags: ['EURO VI SPEC ASSURED', 'ZERO ADULTERATION SEAL'],
    },
    {
      id: '02',
      title: 'Accurate Every Time',
      desc: 'Integrated micro-motion mass flow meters stamped and verified by legal metrology departments provide absolute dispenser precision with zero invoice discrepancy.',
      tags: ['LEGAL METROLOGY CERTIFIED'],
    },
    {
      id: '03',
      title: 'Delivered to Your Location',
      desc: 'Direct mobile bows bring primary and backup fuel supplies straight to your construction fleet, remote mining sites, hospital gen-sets, or logistic transit depots.',
      tags: ['GEOFENCED ON-SITE DROP'],
    },
    {
      id: '04',
      title: 'Keep Operations Moving',
      desc: 'Eliminate dead-mile runs to retail gas stations. Routine scheduled overnight top-ups make certain your equipment wakes up ready for high-output shifts.',
      tags: ['ZERO DOWNTIME GUARANTEE'],
    },
    {
      id: '05',
      title: 'Smarter Fuel Management',
      desc: 'Access deep consumption analytics, tank telemetry, asset-level accounting, and automatic re-order threshold configurations through a single unified enterprise dashboard.',
      tags: ['API & ERP INTEGRATION'],
    },
    {
      id: '06',
      title: 'Safety & Transparency',
      desc: 'PESO and hazardous materials certified tankers with automatic emergency cutoff valves, spark arrestors, and end-to-end geofenced digital receipts.',
      tags: ['PESO COMPLIANT'],
    },
  ]

  const qualityOptions = [
    { label: '4K Ultra HD', value: '4K', src: '/truck_01.mp4' },
    { label: '1080p HD', value: '1080p', src: '/truck_02.mp4' },
    { label: '720p', value: '720p', src: '/truck_02.mp4' },
  ]

  const handleQualityChange = (opt, e) => {
    e.stopPropagation()
    const prevTime = videoRef.current ? videoRef.current.currentTime : 0
    const wasPaused = videoRef.current ? videoRef.current.paused : false
    setSelectedQuality(opt.value)
    setShowQualityMenu(false)
    if (videoRef.current) {
      videoRef.current.src = opt.src
      videoRef.current.currentTime = prevTime
      if (!wasPaused) {
        videoRef.current.play().catch(() => { })
      }
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime)
      setDuration(videoRef.current.duration || 0)
    }
  }

  const togglePlay = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play()
        setIsPlaying(true)
      } else {
        videoRef.current.pause()
        setIsPlaying(false)
      }
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
      setIsMuted(videoRef.current.muted)
    }
  }

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (!document.fullscreenElement) {
        videoRef.current.requestFullscreen().catch(() => { })
      } else {
        document.exitFullscreen().catch(() => { })
      }
    }
  }

  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds === 0) return '00:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const handleSeek = (e) => {
    e.stopPropagation()
    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const width = rect.width
    if (videoRef.current && duration) {
      const newTime = (clickX / width) * duration
      videoRef.current.currentTime = newTime
      setCurrentTime(newTime)
    }
  }
  const features = [
    { icon: <LuCheck size={16} />, text: '24/7 Availability' },
    { icon: <LuShieldCheck size={16} />, text: 'Verified Quality' },
    { icon: <LuMapPin size={16} />, text: 'GPS-Tracked' },
  ]

  const stats = [
    {
      value: '24/7',
      label: 'FUEL AVAILABILITY',
      sub: 'Automated dispatch around the clock',
    },
    {
      value: '100%',
      label: 'QUANTITY TRANSPARENCY',
      sub: 'NABL accredited flow meters',
    },
    {
      value: 'GPS',
      label: 'LIVE TRACKING',
      sub: 'Real-time geofenced telemetry',
    },
    {
      value: 'PAN INDIA',
      label: 'DELIVERY NETWORK',
      sub: '48+ hubs across industrial corridors',
    },
  ]

  return (
    <>
      <section id="home" className="hero-section">
        <div className="container-fluid px-lg-5 px-3">
          <div className="row align-items-center">
            <div className="col-lg-6 col-md-12 col-sm-12 mb-lg-0 mb-3">
              <div className="hero-badge d-inline-flex align-items-center">
                <span>SMARTER FUEL DELIVERY</span>
              </div>

              <h1 className="hero-title">
                Fuel delivery. <br />
                <span className="hero-title-highlight">Reimagined.</span>
              </h1>

              <p className="hero-description">
                Reliable doorstep diesel delivery for businesses, <span className='d-lg-block d-sm-inline'>industries and commercial fleets. Order smarter, save</span> time and keep operations moving.
              </p>

              <div className="hero-cta-group d-flex flex-wrap align-items-center gap-3 ">
                <a href="javascript:void(0)" className="thm-lg-btn d-inline-flex align-items-center justify-content-center gap-2">
                  <span>Order Fuel Now</span>
                  <LuArrowUpRight className="arrow-icon" />
                </a>
                <a href="javascript:void(0)" className="thm-lg-btn outline d-inline-flex align-items-center justify-content-center">
                  <span>Explore Solutions</span>
                </a>
              </div>

              <div className="hero-features-row d-flex flex-wrap align-items-center gap-3">
                {features.map((feat, index) => (
                  <div key={index} className="feature-pill d-inline-flex align-items-center gap-2">
                    <span className="feature-icon">{feat.icon}</span>
                    <span className="feature-text">{feat.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-6 col-md-12 col-sm-12">
              <div className="hero-image-wrapper">
                <img
                  src="/fuel_01.png"
                  alt="TORVIX Fuel Delivery Tanker"
                  className="hero-main-img img-fluid"
                />

                <div className="floating-card status-card d-flex align-items-center gap-3">
                  <div className="status-avatar-box d-flex align-items-center justify-content-center">
                    <span className="avatar-dot"></span>
                  </div>
                  <div className="card-info">
                    <div className="card-top-tag d-flex align-items-center gap-1">
                      <span className='delivery-status'>DELIVERY STATUS</span>
                      <span className="tag-dot"></span>
                    </div>
                    <h6 className="card-title mb-0">VEHICLE EN ROUTE</h6>
                    <p className="card-subtext mb-0">ETA 18 Mins • Tanker #TX-409</p>
                  </div>
                </div>

                {/* Floating Card: Fuel Quality (Bottom-Right) */}
                <div className="floating-card quality-card d-flex align-items-center gap-3">
                  <div className="quality-avatar-box d-flex align-items-center justify-content-center">
                    <MdOutlineVerified size={18} />

                  </div>
                  <div className="card-info">
                    <div className="card-top-tag">
                      <span>FUEL QUALITY</span>
                    </div>
                    <h6 className="card-title mb-0">VERIFIED &amp; SEALED</h6>
                    <p className="card-subtext mb-0">Density: 832 kg/m³ • Euro VI Std</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

  


      <section id="industries" className="why-torvix-section">
        <div className="container-fluid px-lg-5 px-3">
          <div className="row align-items-center mb-4">
            <div className="col-lg-6">
              <div className="section-pill-badge d-inline-flex align-items-center gap-2 mb-3">
                <span className="pill-dot"></span>
                <span>WHY TORVIX</span>
              </div>
              <h2 className="why-title mb-0">
                Why businesses choose <br />
                <strong>TORVIX.</strong>
              </h2>
            </div>
            <div className="col-lg-6">
              <p className="why-subtitle mb-0">
                We make fuel procurement simpler, smarter and more reliable. From ordering to delivery, every step is designed around your operations.
              </p>
            </div>
          </div>


          <div className="fleet-video-card" onClick={togglePlay}>
            <video
              ref={videoRef}
              src="/truck_02.mp4"
              className="fleet-video-player"
              autoPlay
              muted
              loop
              playsInline
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleTimeUpdate}
            />

            {/* Video Overlay Badge (Top Left - YouTube-style Interactive Quality Switcher) */}
            <div
              className="video-spec-badge d-inline-flex align-items-center gap-2"
              onClick={(e) => {
                e.stopPropagation()
                setShowQualityMenu(!showQualityMenu)
              }}
              title="Click to change video quality"
            >
              <span className="rec-dots d-inline-flex gap-1">
                <span className="rec-dot green"></span>
                <span className="rec-dot lime pulse"></span>
              </span>
              <span className="spec-text">
                {selectedQuality === '4K' ? '4K ULTRA HD' : `${selectedQuality} HD`} • FLEET DISPATCH
              </span>
              <span className="quality-pill-tag">{selectedQuality}</span>

              {/* YouTube Quality Dropdown Menu */}
              {showQualityMenu && (
                <div className="quality-dropdown-menu" onClick={(e) => e.stopPropagation()}>
                  <div className="dropdown-title">Video Quality</div>
                  {qualityOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      className={`quality-opt-btn ${selectedQuality === opt.value ? 'active' : ''}`}
                      onClick={(e) => handleQualityChange(opt, e)}
                    >
                      <span>{opt.label}</span>
                      {selectedQuality === opt.value && <LuCheck size={14} className="check-icon" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Video Player Controls Bar (Bottom) */}
            <div className="video-player-bar" onClick={(e) => e.stopPropagation()}>
              <div
                className="video-progress-container mb-2"
                onClick={handleSeek}
                role="slider"
                aria-label="Seek video"
              >
                <div
                  className="video-progress-filled"
                  style={{
                    width: duration ? `${(currentTime / duration) * 100}%` : '0%',
                  }}
                >
                  <span className="video-progress-thumb"></span>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between text-white video-controls-row">
                <div className="d-flex align-items-center gap-2">
                  <button
                    type="button"
                    className="video-ctrl-btn"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? <LuPause size={16} /> : <LuPlay size={16} />}
                  </button>
                  <span className="video-time">
                    {formatTime(currentTime)} / {formatTime(duration || 200)}
                  </span>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <button
                    type="button"
                    className="video-ctrl-btn"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted ? <LuVolumeX size={18} /> : <LuVolume2 size={18} />}
                  </button>
                  <button
                    type="button"
                    className="video-ctrl-btn"
                    onClick={toggleFullscreen}
                    aria-label="Fullscreen"
                  >
                    <LuMaximize2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Info Bar using Bootstrap Grid */}
          <div className="why-bottom-bar">
            <div className="row align-items-center mt-3">
              <div className="col-md-7 col-lg-6">
                <div className="d-flex align-items-center gap-2 documentary-tag">
                  <span className="status-dot-lime"></span>
                  <span className="tag-text">DOCUMENTARY: THE FUTURE OF ON-DEMAND ENERGY LOGISTICS</span>
                </div>
              </div>
              <div className="col-md-5 col-lg-6 text-md-end">
                <div className="precision-badge d-inline-flex align-items-center gap-2">
                  <span className="precision-label">AUTOMATED METERING PRECISION</span>
                  <span className="precision-val">&plusmn;0.02% Accuracy</span>
                  <LuCircleCheck size={16} className="precision-icon" />
                </div>
              </div>
            </div>
          </div>
          {/* SELECTABLE FEATURE CARDS GRID SECTION */}
          <div className="why-features-grid mt-3 pt-3">
            <div className="row">
              {featureCards.map((card, index) => {
                const isSelected = activeFeatureCard === index
                return (
                  <div key={card.id} className="col-md-6 col-lg-4 mb-3 ">
                    <div
                      className={`why-feature-card h-100 ${isSelected ? 'selected' : ''}`}
                      onClick={() => setActiveFeatureCard(index)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          setActiveFeatureCard(index)
                        }
                      }}
                    >
                      {/* Card Header with ID and Title */}
                      <div className="d-flex align-items-start justify-content-between mb-3 position-relative">
                        <h3 className="card-headline mb-0">
                          <span className="card-num">{card.id}</span>
                          <span className="card-sep">—</span>
                          <span className="card-name">{card.title}</span>
                        </h3>

                        {/* Checkmark icon for selected card or subtle index number */}
                        {isSelected ? (
                          <div className="selected-check-badge d-flex align-items-center justify-content-center">
                            <LuCheck size={14} />
                          </div>
                        ) : (
                          <span className="unselected-id">{card.id}</span>
                        )}
                      </div>

                      {/* Card Description */}
                      <p className="card-body-text mb-3">{card.desc}</p>

                      {/* Divider Line */}
                      <div className="card-divider mb-3"></div>

                      {/* Card Tags */}
                      <div className="card-tags-row d-flex flex-wrap gap-2 mt-auto">
                        {card.tags.map((tag, tIdx) => (
                          <span key={tIdx} className="feature-spec-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="custom-commitments-banner mt-3 d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
              <p className="banner-text mb-0">
                Need custom volume commitments or scheduled deliveries?
              </p>
              <a href="javascript:void(0)" className="banner-link d-inline-flex align-items-center gap-1">
                Talk to an Energy Advisor  <FaArrowRight />

              </a>
            </div>
          </div>
        </div>
      </section>



  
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

      <section id="contact" className="cta-banner-section">
        <div className="container-fluid px-lg-5 px-3">
          <div className="cta-dark-card">
            <div className="row align-items-center">
              {/* Left Column: Heading & Description */}
              <div className="col-12 col-lg-8 col-xl-9">
                <div className="cta-onboarding-badge d-inline-flex align-items-center gap-2 mb-2">
                  <span className="onboarding-dot"></span>
                  <span className="onboarding-text">INSTANT OPERATIONAL ONBOARDING</span>
                </div>
                <h2 className="cta-card-heading text-white mb-3">
                  Ready to simplify your fuel supply?
                </h2>
                <p className="cta-card-subtext mb-0">
                  Experience a smarter way to manage fuel delivery. Connect your commercial fleet or <span className='d-lg-block d-sm-inline'>heavy infrastructure to TORVIX logistics today.</span>
                </p>
              </div>

              {/* Right Column: CTA Button */}
              <div className="col-12 col-lg-4 col-xl-3 text-lg-end">
                <a href="javascript:void(0)"
                  className="btn-cta-lime d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <span>Get Started Today</span>
                  <LuArrowUpRight size={18} className="cta-arrow" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section id="solutions" className="solutions-section">
        <div className="container-fluid px-lg-5 px-3">
          <div className="row align-items-end mb-4">
            <div className="col-12 col-lg-8">
              <div className="section-pill-badge d-inline-flex align-items-center gap-2 mb-3">
                <span className="pill-dot"></span>
                <span>WHAT WE OFFER</span>
              </div>
              <h2 className="solutions-main-title mb-3">
                Fuel solutions built around your <span className='d-lg-block d-sm-inline'>business.</span>
              </h2>
              <p className="solutions-main-subtitle mb-0">
                From individual fuel orders to large-scale fleet requirements, discover a <span className='d-lg-block d-sm-inline'>smarter way to source and manage fuel with precision telemetry.</span>
              </p>
            </div>
            <div className="col-12 col-lg-4 text-lg-end">
              <a href="javascript:void(0)" className="view-all-link d-inline-flex align-items-center gap-1">
                <span>View all solutions</span>
                <LuArrowUpRight size={16} />
              </a>
            </div>
          </div>

          {/* Featured Showcase Card (Split 2-Column Box) */}
          <div className="featured-solution-box">
            <div className="row align-items-stretch">
              {/* Left Column: Image with Overlays */}
              <div className="col-lg-7">
                <div className="solution-img-wrapper position-relative h-100">
                  <img
                    src="/offer_01.png"
                    alt="Business Fuel Delivery"
                    className="solution-featured-img w-100 h-100"
                  />
                  {/* Top-Left Telemetry Badge */}
                  <div className="solution-overlay-badge d-inline-flex align-items-center gap-2 position-absolute">
                    <span className="badge-dot"></span>
                    <span>DISPATCH READY • LIVE TELEMETRY</span>
                  </div>

                  {/* Bottom-Left Flow Accuracy Card */}
                  <div className="flow-accuracy-card d-flex align-items-center gap-3 position-absolute">
                    <div className="flow-icon-box d-flex align-items-center justify-content-center">
                      <span className="flow-icon-meter"><LuFuel /></span>
                    </div>
                    <div>
                      <div className="flow-tag">FLOW ACCURACY</div>
                      <div className="flow-val">&plusmn;0.1%</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Content & Benefits */}
              <div className="col-lg-5 d-flex flex-column justify-content-center p-4 p-md-5 bg-white">
                <div className="solution-category-pill d-inline-flex align-items-center gap-2 mb-3 align-self-start">
                  <span className="pill-dot"></span>
                  <span>BUSINESS FUEL DELIVERY</span>
                </div>

                <h3 className="featured-solution-heading">
                  Fuel at your doorstep.
                  <span className='d-lg-block d-sm-inline'>Operations without </span> interruption.
                </h3>

                <p className="featured-solution-desc">
                  Get high-quality diesel delivered directly to your business location, eliminating unnecessary fuel station trips and reducing operational downtime with zero volumetric drift.
                </p>

                {/* Checklist of features */}
                <div className="solution-features-list d-flex flex-column gap-3 mb-4">
                  <div className="d-flex align-items-start gap-3">
                    <div className="solution-check-icon">
                      <LuCheck size={14} />
                    </div>
                    <div>
                      <h6 className="feat-title mb-1">Flexible delivery scheduling</h6>
                      <p className="feat-subtext mb-0">Custom delivery windows tailored to operational shifts and site availability.</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="solution-check-icon">
                      <LuCheck size={14} />
                    </div>
                    <div>
                      <h6 className="feat-title mb-1">Transparent quantity measurement</h6>
                      <p className="feat-subtext mb-0">Certified digital flow meters with direct printout & zero volumetric loss.</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-start gap-3">
                    <div className="solution-check-icon">
                      <LuCheck size={14} />
                    </div>
                    <div>
                      <h6 className="feat-title mb-1">GPS-tracked vehicles</h6>
                      <p className="feat-subtext mb-0">Live telematics and real-time transit visibility with geofenced arrival notifications.</p>
                    </div>
                  </div>
                </div>

                <a href="javascript:void(0)" className="thm-btn d-inline-flex align-items-center justify-content-center gap-2 align-self-start">
                  Discover Business Delivery <LuArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* 3 Solutions Cards Row (Bootstrap Grid) */}
          <div className="row">
            {/* Card 1: On-Demand Delivery */}
            <div className="col-12 col-md-6 col-lg-4 mb-lg-0 mb-3">
              <div className="solution-card d-flex flex-column">
                <div className="solution-card-img-frame mb-3 position-relative">
                  <img src="/offer_01.png" alt="On-Demand Delivery" className="img-fluid w-100 rounded-3" />
                  <span className="card-floating-idx position-absolute">01</span>
                </div>
                <h4 className="solution-card-title mb-2">On-Demand Delivery</h4>
                <p className="solution-card-desc mb-0">
                  Order high-grade diesel whenever your operations need it. Rapid response refuels for emergency generators and isolated field units.
                </p>
                <div className="mt-auto">
                  <a href="javascript:void(0)" className="solution-card-link d-inline-flex align-items-center gap-1">
                    <span>Explore on-demand</span>
                    <LuArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>

            {/* Card 2: Fleet Fuel Management */}
            <div className="col-md-6 col-lg-4 mb-lg-0 mb-3" >
              <div className="solution-card h-100 p-3 p-xl-4 d-flex flex-column">
                <div className="solution-card-img-frame mb-3 position-relative">
                  <img src="/offer_02.png" alt="Fleet Fuel Management" className="img-fluid w-100 rounded-3" />
                  <span className="card-floating-idx position-absolute">02</span>
                </div>
                <h4 className="solution-card-title mb-2">Fleet Fuel Management</h4>
                <p className="solution-card-desc mb-0">
                  Manage fuel supply for multiple commercial vehicles across regional hubs with unified reporting, automated replenishment, and consumption telemetry.
                </p>
                <div className="mt-auto">
                  <a href="javascript:void(0)" className="solution-card-link d-inline-flex align-items-center gap-1">
                    <span>Explore fleet services</span>
                    <LuArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>

            {/* Card 3: Industrial Fuel Supply */}
            <div className="col-md-6 col-lg-4 mb-lg-0 mb-3">
              <div className="solution-card  d-flex flex-column">
                <div className="solution-card-img-frame mb-3 position-relative">
                  <img src="/offer_03.png" alt="Industrial Fuel Supply" className="img-fluid w-100 rounded-3" />
                  <span className="card-floating-idx position-absolute">03</span>
                </div>
                <h4 className="solution-card-title mb-2">Industrial Fuel Supply</h4>
                <p className="solution-card-desc mb-0">
                  Reliable bulk fuel procurement for energy-intensive industrial operations, manufacturing sites, and continuous primary power plants.
                </p>
                <div className="mt-auto">
                  <a href="javascript:void(0)" className="solution-card-link d-inline-flex align-items-center gap-1">
                    <span>Explore industrial supply</span>
                    <LuArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Help Banner */}
          <div className="solution-help-banner d-flex flex-column flex-md-row align-items-md-center justify-content-between  gap-3">
            <div>
              <h5 className="help-banner-title mb-0">Not sure which solution fits your business?</h5>
              <p className="help-banner-sub mb-0">Let's find the right fuel delivery approach for your operational schedule and fleet density.</p>
            </div>
            <a href="javascript:void(0)" className="thm-btn d-inline-flex align-items-center justify-content-center gap-2">
            Speak With Our Team <LuArrowUpRight size={16} />
              
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT TORVIX & MISSION SECTION */}
      <section id="about-us" className="about-torvix-section ">
        <div className="container-fluid px-lg-5 px-3">
          <div className="row align-items-center mb-3">
            <div className="col-lg-6 col-md-12 mb-lg-0 mb-3">
              <div className="section-pill-badge d-inline-flex align-items-center gap-2 mb-3">
                <span className="pill-dot"></span>
                <span>ABOUT TORVIX</span>
              </div>
              <h2 className="about-main-title mb-3">
                Moving fuel. Moving 
                <span className='d-lg-block d-sm-inline'>businesses. Moving <span className="highlight-forward">forward.</span></span>
              </h2>
              <p className="about-main-desc mb-3">
                TORVIX is transforming how businesses access fuel. We combine<span className='d-lg-block d-sm-inline'> technology, reliable delivery infrastructure, and transparent processes to</span> make fuel procurement simpler, smarter, and more convenient.
              </p>
              <div className="mb-4">
                <a href="javascript:void(0)" className="thm-btn d-inline-flex align-items-center gap-2">
                  <span>Discover Our Story</span>
                  <LuArrowUpRight size={16} />
                </a>
              </div>
              <div className="established-stat-line d-flex flex-wrap align-items-center gap-2">
                <span>ESTABLISHED 2018</span>
                <span className="stat-bullet">•</span>
                <span>48+ REGIONAL CORRIDORS</span>
                <span className="stat-bullet">•</span>
                <span className="on-time-highlight">99.98% ON-TIME PRECISION</span>
              </div>
            </div>

            <div className="col-lg-6 col-md-12 ">
              <div className="about-img-frame position-relative">
                <img
                  src="/about_01.jpg"
                  alt="TORVIX Verified Field Crew"
                  className="img-fluid about-primary-img w-100"
                />
                <div className="about-top-badge d-inline-flex align-items-center gap-2 position-absolute">
                  <span className="badge-dot"></span>
                  <span>VERIFIED FIELD CREW • GPS DIRECT DISPATCH</span>
                </div>
                <div className="about-safety-badge d-inline-flex align-items-center gap-2 position-absolute">
                  <LuShieldCheck size={14} className="safety-shield" />
                  <span>SAFETY AUDIT RATING: 100% PESO COMPLIANT</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className='our-mission-section'>
        <div className='container-fluid px-lg-5 px-3'>
          <div className='row'>
    
          <div className="text-center mb-lg-5 mb-3">
            <div className="section-pill-badge d-inline-flex align-items-center gap-2 mb-2">
              <span className="pill-dot"></span>
              <span>OUR MISSION</span>
            </div>
            <h2 className="mission-title mb-3">
              Making fuel access simpler, safer and <span className='d-lg-block d-sm-inline'>smarter.</span>
            </h2>
            <p className="mission-subtitle ">
              We believe fuel delivery should work around businesses, not the other way around. Our mission is to <span className='d-lg-block d-sm-inline'>bring convenience, transparency and reliability to every delivery.</span>
            </p>
          </div>

          </div>

          <div className="row mb-lg-5 md-lg-3">

            <div className=" col-sm-12 col-md-6 col-lg-3 mb-lg-0 mb-3">
              <div className="mission-card  d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="mission-num">01</span>
                  <div className="mission-icon-box">
                    <MdOutlineVerified size={18} />
                  </div>
                </div>
                <h5 className="mission-card-title mb-2">RELIABILITY</h5>
                <p className="mission-card-desc mb-0">
                  Dependable fuel delivery designed around your operational needs with zero downtime tolerance.
                </p>
              </div>
            </div>

      
            <div className=" col-sm-12 col-md-6 col-lg-3 mb-lg-0 mb-3">
              <div className="mission-card d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="mission-num">02</span>
                  <div className="mission-icon-box">
                    <LuScale size={18} />
                  </div>
                </div>
                <h5 className="mission-card-title mb-2">TRANSPARENCY</h5>
                <p className="mission-card-desc mb-0">
                  Clear pricing, accurate measurements and complete delivery visibility verified by certified meters.
                </p>
              </div>
            </div>

        
            <div className="col-sm-12 col-md-6 col-lg-3 mb-lg-0 mb-3"  >
              <div className="mission-card  d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="mission-num">03</span>
                  <div className="mission-icon-box">
                    <LuCpu size={18} />
                  </div>
                </div>
                <h5 className="mission-card-title mb-2">INNOVATION</h5>
                <p className="mission-card-desc mb-0">
                  Technology-driven processes, predictive consumption APIs, and algorithmic route scheduling.
                </p>
              </div>
            </div>


            <div className=" col-sm-12 col-md-6 col-lg-3 mb-lg-0 mb-3">
              <div className="mission-card  d-flex flex-column">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <span className="mission-num">04</span>
                  <div className="mission-icon-box">
                    <LuShield size={18} />
                  </div>
                </div>
                <h5 className="mission-card-title mb-2">RESPONSIBILITY</h5>
                <p className="mission-card-desc mb-0">
                  Safety-conscious operations, hazardous cargo compliance, and lower-emission fuel transport methods.
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </section>


      <section className='infra-main-section'>
        <div className="container-fuild px-lg-5 px-3">
          <div className='row'>
            <div className='col-lg-12'>
                <div className="fleet-infra-card position-relative overflow-hidden">
            <img
              src="/about_02.jpg"
              alt="TORVIX National Logistics & Fleet Operations Network"
              className="fleet-infra-bg-img w-100"
            />
            {/* Overlay Gradient & Content */}
            <div className="fleet-infra-overlay d-flex flex-column justify-content-end p-4 p-md-5">
              <div className="fleet-infra-tag d-inline-flex align-items-center gap-2 mb-2 align-self-start">
                <span className="infra-tag-dot"></span>
                <span>FLEET OPERATIONS INFRASTRUCTURE</span>
              </div>
              <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-3">
                <div>
                  <h3 className="fleet-infra-heading text-white">
                    Built to keep businesses moving.
                  </h3>
                  <p className="fleet-infra-subtext mb-0">
                    TORVIX National Logistics &amp; Fleet Operations Network spanning key interstate industrial corridors.
                  </p>
                </div>
                <a href="javascript:void(0)" className="depots-connected-badge d-inline-flex align-items-center gap-2 align-self-start align-self-md-auto">
                  <LuMapPin size={15} className="pin-icon" /> All Depots Connected Live
                  
                </a>
              </div>
            </div>
          </div>

            </div>

          </div>

        </div>
      </section>

          {/* <section className="hero-stats-wrapper">
        <div className="container-fluid px-lg-5 px-3">
          <div className="row stats-grid">
            {stats.map((item, index) => (
              <div key={index} className="col-sm-6 col-lg-3 stat-col">
                <div className="stat-card">
                  <div className="stat-header d-flex align-items-center gap-2">
                    <h2 className="stat-value mb-0">{item.value}</h2>
                    <span className="stat-dot"></span>
                  </div>
                  <h6 className="stat-label">{item.label}</h6>
                  <p className="stat-sub mb-0">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
  </section> */}


    </>

  )
}

export default Home