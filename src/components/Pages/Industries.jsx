import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { LuArrowUpRight, LuCheck, LuShieldCheck, LuCircleCheck, LuFuel, LuScale, LuCpu, LuShield, LuVolume2, LuVolumeX, LuMaximize2, LuPlay, LuPause } from 'react-icons/lu'
import { FaArrowRight } from 'react-icons/fa'
import { TbHandClick } from 'react-icons/tb'

function Industries() {
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [selectedQuality, setSelectedQuality] = useState('4K')
  const [showQualityMenu, setShowQualityMenu] = useState(false)
  const [activeFeatureCard, setActiveFeatureCard] = useState(0)

  const togglePlay = () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      videoRef.current.play()
      setIsPlaying(true)
    } else {
      videoRef.current.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = (e) => {
    e?.stopPropagation()
    if (!videoRef.current) return
    videoRef.current.muted = !videoRef.current.muted
    setIsMuted(videoRef.current.muted)
  }

  const handleTimeUpdate = () => {
    if (!videoRef.current) return
    setCurrentTime(videoRef.current.currentTime || 0)
    setDuration(videoRef.current.duration || 0)
  }

  const handleSeek = (e) => {
    e?.stopPropagation()
    if (!videoRef.current) return
    const newTime = Number(e.target.value)
    videoRef.current.currentTime = newTime
    setCurrentTime(newTime)
  }

  const toggleFullscreen = (e) => {
    e?.stopPropagation()
    if (videoRef.current?.requestFullscreen) {
      videoRef.current.requestFullscreen()
    }
  }

  const formatTime = (secs) => {
    const m = Math.floor((secs || 0) / 60)
    const s = Math.floor((secs || 0) % 60)
    return `${m}:${s < 10 ? '0' : ''}${s}`
  }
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

  return (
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



  
  )
}

export default Industries
