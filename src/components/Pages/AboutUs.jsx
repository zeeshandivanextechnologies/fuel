import { Link } from 'react-router-dom'
import { LuArrowUpRight, LuCheck, LuShieldCheck, LuCircleCheck, LuFuel, LuScale, LuCpu, LuShield } from 'react-icons/lu'
import { MdOutlineVerified } from 'react-icons/md'
import { FaArrowRight } from 'react-icons/fa'

function AboutUs() {
  return (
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
  )
}

export default AboutUs
