import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LuCheck,
  LuShieldCheck,
  LuLock,
  LuCreditCard,
  LuLandmark,
  LuBuilding2,
  LuQrCode,
  LuFileText,
  LuMapPin,
  LuCalendar,
  LuFuel,
  LuHeadphones,
  LuArrowRight,
  LuCircleCheck,
  LuPencil,
  LuLoader,
  LuTriangleAlert,
} from 'react-icons/lu'
import { VscVerified } from 'react-icons/vsc'

function CompletePayment() {
  const [selectedRail, setSelectedRail] = useState('upi')
  const [upiId, setUpiId] = useState('vikram.malhotra@okhdfcbank')
  const [paymentTab, setPaymentTab] = useState('1. Payment View')

  const paymentTabs = [
    '1. Payment View',
    '2. Processing State',
    '3. Order Success',
    '4. Payment Failure',
  ]

  return (
    <div className="dash-home-wrapper py-4">
      <div className="container-fluid px-lg-5 px-3">
        {/* Top Row: Breadcrumb & Stepper */}
        <div className="row align-items-center g-3 mb-3">
          <div className="col-12 col-lg-6">
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb ro-breadcrumb mb-0">
                <li className="breadcrumb-item">
                  <a href="javascript:void(0)">Order Fuel</a>
                </li>
                <li className="breadcrumb-item">
                  <a href="javascript:void(0)">Cart</a>
                </li>
                <li className="breadcrumb-item active" aria-current="page">
                  Payment &amp; Finalization
                </li>
              </ol>
            </nav>
          </div>
          <div className="col-12 col-lg-6 text-lg-end">
            <div className="ro-stepper d-inline-flex align-items-center gap-2 flex-wrap">
              <Link to="/dispatch/fuel-procurement" className="ro-step done d-inline-flex align-items-center gap-1">
                <span className="done-check"><LuCheck size={12} /></span> 1. Select Fuel
              </Link>
              <span className="ro-step-line"></span>
              <Link to="/dispatch/review-order" className="ro-step done d-inline-flex align-items-center gap-1">
                <span className="done-check"><LuCheck size={12} /></span> 2. Review Order
              </Link>
              <span className="ro-step-line"></span>
              <Link to="/dispatch/complete-payment" className="ro-step active d-inline-flex align-items-center gap-1">
                <span className="done-check">3</span> Payment
              </Link>
            </div>
          </div>
        </div>

        {/* Page Title & PCI-DSS Badge */}
        <div className="row align-items-center  mb-3">
          <div className="col-lg-8 mb-3">
            <h2 className="dash-section-title mb-1">Complete Your Payment</h2>
            <p className="dash-section-sub mb-0">
              Review transaction parameters, configure preferred settlement rails, and execute secure automated fuel dispatch for your regional fleet asset.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end">
            <div className="cp-pci-badge d-inline-flex align-items-center gap-2 text-start">
              <LuShieldCheck size={18} className="text-green flex-shrink-0" />
              <div>
                <div className="cp-pci-kicker">PCI-DSS 4.0 &amp; ISO 27001</div>
                <div className="cp-pci-title">End-to-End Encrypted Rail</div>
              </div>
            </div>
          </div>
        </div>


        <div className="row  align-items-start">
          <div className=" col-xl-8 d-flex flex-column gap-4 mb-3">
            {/* Payment State Tabs */}
            <div className="cp-state-tabs d-flex flex-wrap align-items-center gap-2 p-2">
              {paymentTabs.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`cp-state-btn ${paymentTab === tab ? 'active' : ''}`}
                  onClick={() => setPaymentTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {paymentTab === '1. Payment View' && (
              <>
                {/* Select Settlement Instrument Card */}
            <div className="dash-card">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                <div className="d-flex align-items-center gap-2">
                  <div className="dash-stat-icon">
                    <LuCreditCard size={17} />
                  </div>
                  <div>
                    <h5 className="dash-card-heading mb-0">Select Settlement Instrument</h5>
                    <div className="dash-stat-sub">Instant commercial clearance with zero processing surcharge</div>
                  </div>
                </div>
                <span className="fp-count-pill clr">ZERO SURCHARGE</span>
              </div>

              <div className="d-flex flex-column gap-3">
                {/* Option 1: UPI Instant Transfer */}
                <div
                  className={`cp-rail-box ${selectedRail === 'upi' ? 'active' : ''}`}
                  onClick={() => setSelectedRail('upi')}
                  role="button"
                  tabIndex={0}
                >
                  <div className="d-flex align-items-start justify-content-between gap-3">
                    <div className="d-flex align-items-start gap-3">
                      <div className={selectedRail === 'upi' ? 'map-pin-sm' : 'map-pin-sm-unselect'}>
                        <LuQrCode size={18} />
                      </div>
                      <div>
                        <div className="d-flex align-items-center gap-2 mb-0">
                          <h6 className="dash-fuel-title mb-0" >UPI Instant Transfer</h6>
                          <span className="dash-primary-badge">Fastest</span>
                        </div>
                        <p className="dash-fuel-desc mb-0">
                          Google Pay, PhonePe, BHIM, Paytm, CRED with zero authorization latency
                        </p>
                      </div>
                    </div>
                    <div className={`cp-radio ${selectedRail === 'upi' ? 'checked' : ''}`}>
                      {selectedRail === 'upi' && <span className="cp-radio-dot"></span>}
                    </div>
                  </div>

                  {selectedRail === 'upi' && (
                    <div className="mt-3" onClick={(e) => e.stopPropagation()}>
                      <div className="row align-items-center mb-2">
                        <div className="col-lg-9">
                          <div className="login-input-group verification-input-box d-flex align-items-center">
                            <input
                              type="text"
                              className="form-control login-input"
                              value={upiId}
                              onChange={(e) => setUpiId(e.target.value)}
                            />
                            <span className="sso-detect-badge">Verified Active</span>
                          </div>
                        </div>
                        <div className="col-lg-3">
                          <button type="button" style={{padding : "10px", borderRadius : "14px"}} className="thm-lg-btn fz-12 w-100  d-inline-flex align-items-center justify-content-center gap-1">
                            <VscVerified size={18} /> Validate VPA
                        

                          </button>
                        </div>
                      </div>
                      <div className="d-flex align-items-center flex-wrap gap-2">
                        <span className="dash-rate-label">SUPPORTED RAILS:</span>
                        {['GPay Corporate', 'PhonePe Business', 'Paytm Commercial', 'BHIM 2.0', 'CRED UPI'].map((r) => (
                          <span key={r} className="fp-tag-chips">{r}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

    
                <div
                  className={`cp-rail-box ${selectedRail === 'card' ? 'active' : ''}`}
                  onClick={() => setSelectedRail('card')}
                  role="button"
                  tabIndex={0}
                >
                  <div className="d-flex align-items-start justify-content-between gap-3">
                    <div className="d-flex align-items-start gap-3">
                      <div className={selectedRail === 'card' ? 'map-pin-sm' : 'map-pin-sm-unselect'}>
                        <LuCreditCard size={18} />
                      </div>
                      <div>
                        <h6 className="dash-fuel-title mb-0" >Corporate Credit / Fleet Debit Card</h6>
                        <p className="dash-fuel-desc mb-0">
                          Visa Business, Mastercard Enterprise, RuPay Commercial, Amex Corporate
                        </p>
                      </div>
                    </div>
                    <div className={`cp-radio ${selectedRail === 'card' ? 'checked' : ''}`}>
                      {selectedRail === 'card' && <span className="cp-radio-dot"></span>}
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-top-light" onClick={(e) => e.stopPropagation()}>
                    <div className="login-input-group verification-input-box d-flex align-items-center justify-content-between mb-2">
                      <input
                        type="text"
                        className="form-control login-input"
                        defaultValue="•••• •••• •••• 4892"
                      />
                      <span className="dash-rate-label flex-shrink-0">VISA FLEET VERIFIED</span>
                    </div>
                    <div className="row ">
                      <div className="col-sm-6 ">
                        <input
                          type="text"
                          className="form-control dash-select verification-input-box"
                          defaultValue="VIKRAM MALHOTRA - TORVIX LOGISTICS"
                        />
                      </div>
                      <div className="col-sm-3">
                        <input
                          type="text"
                          className="form-control dash-select text-center verification-input-box"
                          defaultValue="08 / 28"
                        />
                      </div>
                      <div className="col-sm-3">
                        <input
                          type="password"
                          className="form-control dash-select text-center verification-input-box"
                          defaultValue="•••"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Option 3: Net Banking */}
                <div
                  className={`cp-rail-box ${selectedRail === 'netbanking' ? 'active' : ''}`}
                  onClick={() => setSelectedRail('netbanking')}
                  role="button"
                  tabIndex={0}
                >
                  <div className="d-flex align-items-start justify-content-between gap-3">
                    <div className="d-flex align-items-start gap-3">
                      <div className="cp-rail-icon">
                        <LuLandmark size={18} />
                      </div>
                      <div>
                        <h6 className="dash-fuel-title mb-0">Net Banking (Corporate &amp; Retail)</h6>
                        <p className="dash-fuel-desc mb-0">
                          Direct integration with HDFC Bank, ICICI Bank, SBI Commercial, Axis Bank, and 45+ scheduled lenders
                        </p>
                      </div>
                    </div>
                    <div className={`cp-radio ${selectedRail === 'netbanking' ? 'checked' : ''}`}>
                      {selectedRail === 'netbanking' && <span className="cp-radio-dot"></span>}
                    </div>
                  </div>
                </div>

                {/* Option 4: Enterprise Credit Line */}
                <div
                  className={`cp-rail-box ${selectedRail === 'credit' ? 'active' : ''}`}
                  onClick={() => setSelectedRail('credit')}
                  role="button"
                  tabIndex={0}
                >
                  <div className="d-flex align-items-start justify-content-between gap-3">
                    <div className="d-flex align-items-start gap-3">
                      <div className="cp-rail-icon">
                        <LuBuilding2 size={18} />
                      </div>
                      <div>
                        <div className="d-flex align-items-center gap-2 mb-1 flex-wrap">
                          <h6 className="dash-fuel-title mb-0">Enterprise Credit Line (Net 30) / RTGS</h6>
                          <span className="tier-bagde contract-tier">Tier 1 Contract</span>
                        </div>
                        <p className="dash-fuel-desc mb-0">
                          Pre-cleared credit limit: ₹ 45,00,000.00 available. Automated corporate PO reconciliation applied
                        </p>
                      </div>
                    </div>
                    <div className={`cp-radio ${selectedRail === 'credit' ? 'checked' : ''}`}>
                      {selectedRail === 'credit' && <span className="cp-radio-dot"></span>}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Verified Tax & Invoicing Credentials Card */}
            <div className="dash-card">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                <div className="d-flex align-items-center gap-2">
                  <div className="dash-stat-icon">
                    <LuFileText size={17} />
                  </div>
                  <div>
                    <h5 className="dash-card-heading mb-0">Verified Tax &amp; Invoicing Credentials</h5>
                    <div className="dash-stat-sub">Automated GST input tax credit (ITC) mapping applied to this dispatch order</div>
                  </div>
                </div>
                <button type="button" className="fp-view-btn d-inline-flex align-items-center gap-1">
                  <LuPencil size={12} /> Edit Details
                </button>
              </div>

              <div className="row mb-3">
                <div className="col-12 col-md-6">
                  <div className="ro-dest-box h-100">
                    <div className="torvic-certi mb-1 fw-600">REGISTERED ENTITY</div>
                    <div className="remember-title fw-700 mb-1">Malhotra Heavy Infra &amp; Fleet Operations Pvt. Ltd.</div>
                    <div className="mission-card-desc fz-12">Sub-Division: Fleet Operations Unit 04</div>
                  </div>
                </div>
                <div className="col-12 col-md-6">
                  <div className="ro-dest-box h-100">
                    <div className="torvic-certi mb-1 fw-600">GSTIN IDENTIFIER</div>
                    <div className="d-flex align-items-center gap-2 mb-1">
                      <span className="remember-title fw-700 mb-1">07AAACN4821P1ZT</span>
                      <span className="dash-pill-green">Active GST</span>
                    </div>
                    <div className="mission-card-desc fz-12">HSN 2710 (Commercial High-Speed Diesel)</div>
                  </div>
                </div>
              </div>

              <div className="ro-dest-box">
                <div className="torvic-certi mb-1 fw-600">DESIGNATED BILLING ADDRESS</div>
                <div className="remember-title fw-700 mb-1">
                  Yard C-12, Sector 62 Industrial Corridor, Noida, Gautam Buddha Nagar, Uttar Pradesh — 201301
                </div>
                <div className="mission-card-desc fz-12">Tax State Code: 09 (Uttar Pradesh CGST + SGST Applicable)</div>
              </div>
            </div>

            {/* Authorize & Pay CTA */}
            <div>
              <button type="button" className="btn-authorize w-100 d-flex align-items-center justify-content-center gap-2 py-3 mb-2">
                <LuLock size={16} />
                <span>Authorize &amp; Pay Securely ₹ 3,03,275.60</span>
                <LuArrowRight size={17} />
              </button>
              <div className="text-center dash-helper-text fz-14 fw-500 mt-2">
                Transactions are cryptographically verified via RBI compliant 2-factor gateway. Fuel bowser will be locked for dispatch immediately upon clearance.
              </div>
            </div>
              </>
            )}

            {paymentTab === '2. Processing State' && (
              <div className="dash-card text-center py-5">
                <div className="dash-stat-icon mx-auto mb-3" style={{ width: '56px', height: '56px' }}>
                  <LuLoader size={26} className="cp-spin" />
                </div>
                <div className="dash-pill-green d-inline-flex align-items-center gap-2 mb-2">
                  <span className="dash-dot-green"></span>
                  <span>GATEWAY HANDSHAKE IN PROGRESS</span>
                </div>
                <h4 className="dash-section-title mb-2" style={{ fontSize: '22px' }}>Authorizing Settlement Rail...</h4>
                <p className="dash-section-sub mx-auto mb-3" style={{ maxWidth: '460px' }}>
                  Verifying ₹ 3,03,275.60 via RBI 2-factor encrypted gateway. Please do not refresh or close this terminal window.
                </p>
                <div className="ro-dest-box mx-auto text-start" style={{ maxWidth: '420px' }}>
                  <div className="d-flex justify-content-between dash-sum-row">
                    <span>Transaction Ref</span>
                    <strong>TXN-TRVX-889412</strong>
                  </div>
                  <div className="d-flex justify-content-between dash-sum-row mb-0">
                    <span>Settlement Rail</span>
                    <strong className="text-green">UPI Instant Transfer</strong>
                  </div>
                </div>
              </div>
            )}

            {paymentTab === '3. Order Success' && (
              <div className="dash-card text-center py-5">
                <div className="dash-stat-icon mx-auto mb-3" style={{ width: '56px', height: '56px', backgroundColor: '#A8D94E', color: '#191C19' }}>
                  <LuCircleCheck size={28} />
                </div>
                <div className="dash-pill-green d-inline-flex align-items-center gap-2 mb-2">
                  <span className="dash-dot-green"></span>
                  <span>SETTLEMENT CONFIRMED</span>
                </div>
                <h4 className="dash-section-title mb-2" style={{ fontSize: '22px' }}>Order Confirmed &amp; Bowser Locked!</h4>
                <p className="dash-section-sub mx-auto mb-3" style={{ maxWidth: '480px' }}>
                  Your payment of ₹ 3,03,275.60 has been cleared. Automated Bowser #TX-402 is scheduled for Noida Industrial Hub · Yard C-12.
                </p>
                <div className="ro-dest-box mx-auto text-start mb-3" style={{ maxWidth: '440px' }}>
                  <div className="d-flex justify-content-between dash-sum-row">
                    <span>Order ID</span>
                    <strong>#ORD-1025</strong>
                  </div>
                  <div className="d-flex justify-content-between dash-sum-row">
                    <span>Assigned Tanker</span>
                    <strong>#TX-402 (NABL Calibrated)</strong>
                  </div>
                  <div className="d-flex justify-content-between dash-sum-row mb-0">
                    <span>Delivery Window</span>
                    <strong className="text-green">Tomorrow, 10:00 AM - 02:00 PM</strong>
                  </div>
                </div>
                <div className="d-flex justify-content-center flex-wrap gap-3">
                  <Link to="/dispatch/order-tracking" className="dash-add-btn px-4 py-2 d-inline-flex align-items-center gap-2 text-decoration-none">
                    <span>Track Live Bowser</span>
                    <LuArrowRight size={15} />
                  </Link>
                  <button type="button" className="fp-view-btn px-4 py-2">
                    Download Tax Invoice (PDF)
                  </button>
                </div>
              </div>
            )}

            {paymentTab === '4. Payment Failure' && (
              <div className="dash-card text-center py-5">
                <div className="mx-auto mb-3 d-flex align-items-center justify-content-center" style={{ width: '56px', height: '56px', borderRadius: '14px', backgroundColor: '#FEF2F2', color: '#B91C1C' }}>
                  <LuTriangleAlert size={28} />
                </div>
                <div className="d-inline-flex align-items-center gap-2 mb-2 px-3 py-1 rounded-pill" style={{ backgroundColor: '#FEF2F2', color: '#B91C1C', fontSize: '10.5px', fontWeight: 700 }}>
                  AUTHORIZATION DECLINED
                </div>
                <h4 className="dash-section-title mb-2" style={{ fontSize: '22px' }}>Payment Authorization Failed</h4>
                <p className="dash-section-sub mx-auto mb-3" style={{ maxWidth: '460px' }}>
                  The settlement request for ₹ 3,03,275.60 could not be completed due to bank gateway timeout or corporate daily limit.
                </p>
                <div className="d-flex justify-content-center flex-wrap gap-3">
                  <button
                    type="button"
                    className="btn-authorize px-4 py-2 d-inline-flex align-items-center gap-2"
                    onClick={() => setPaymentTab('1. Payment View')}
                  >
                    <span>Retry Payment</span>
                    <LuArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    className="fp-view-btn px-4 py-2"
                    onClick={() => setPaymentTab('1. Payment View')}
                  >
                    Switch Settlement Rail
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="col-xl-4 mb-3">
            <div className="dash-card">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div className="d-flex align-items-center gap-2">
                  <h5 className="dash-card-heading mb-0">Order Summary</h5>
                  <span className="tier-badge">2 Deliveries</span>
                </div>
                <Link to="/dispatch/review-order" className="dash-audit-link">Edit Cart</Link>
              </div>

              {/* Drop Location & Window */}
              <div className="ro-hub-pill mb-3">
                <div className="d-flex align-items-start gap-2 mb-2 pb-2 border-bottom-light">
                  <LuMapPin size={15} className="text-green mt-1 flex-shrink-0" />
                  <div>
                    <div className="dash-rate-label">DROP LOCATION</div>
                    <div className="dash-loc-name">Noida Industrial Hub · Yard C-12</div>
                    <div className="dash-stat-sub">Sector 62, Gautam Buddha Nagar</div>
                  </div>
                </div>
                <div className="d-flex align-items-start gap-2">
                  <LuCalendar size={15} className="text-green mt-1 flex-shrink-0" />
                  <div>
                    <div className="dash-rate-label">ESTIMATED DELIVERY WINDOW</div>
                    <div className="dash-loc-name">Tomorrow, 25 Oct 2024</div>
                    <div className="dash-stat-sub">10:00 AM - 02:00 PM (Direct Bowser Dispense)</div>
                  </div>
                </div>
              </div>

              {/* Procured Line Items */}
              <div className="mb-3 pb-3 border-bottom-light">
                <div className="dash-rate-label mb-2">PROCURED LINE ITEMS</div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <div className="dash-stat-icon" >
                      <LuFuel size={14} />
                    </div>
                    <div>
                      <div className="dash-loc-name">High-Speed Diesel (HSD)</div>
                      <div className="dash-stat-sub">1,000 Litres @ ₹ 89.62 / L</div>
                    </div>
                  </div>
                  <strong style={{ fontSize: '13px' }}>₹ 89,620.00</strong>
                </div>
                <div className="d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center gap-2">
                    <div className="dash-stat-icon">
                      <LuFuel size={14} />
                    </div>
                    <div>
                      <div className="dash-loc-name">Bulk Diesel Supply (Bowser)</div>
                      <div className="dash-stat-sub">2,000 Litres @ ₹ 87.40 / L</div>
                    </div>
                  </div>
                  <strong style={{ fontSize: '13px' }}>₹ 1,74,800.00</strong>
                </div>
              </div>

              {/* Breakdown */}
              <div className="mb-3">
                <div className="d-flex justify-content-between dash-sum-row">
                  <span>Fuel Subtotal (3,000 Litres)</span>
                  <strong>₹ 2,64,420.00</strong>
                </div>
                <div className="d-flex justify-content-between dash-sum-row">
                  <span>Bowser Logistics &amp; Metering</span>
                  <strong className="clr fw-600">FREE (ENTERPRISE TIER)</strong>
                </div>
                <div className="d-flex justify-content-between dash-sum-row">
                  <span>Applicable GST (18% HSN 2710)</span>
                  <strong>₹ 47,595.60</strong>
                </div>
                <div className="d-flex justify-content-between dash-sum-row pb-3 border-bottom-light">
                  <span className="clr fz-14 fw-500">Bulk Volume Rebate (5% on 2,000L+)</span>
                  <strong className="clr fz-14 fw-500">- ₹ 8,740.00</strong>
                </div>
                <div className="d-flex align-items-end justify-content-between pt-3">
                  <div>
                    <div className="dash-total-label">GRAND TOTAL (NET PAYABLE)</div>
                    <h4 className="cp-grand-total mb-0">₹ 3,03,275.60</h4>
                  </div>
                  <span className="dash-pill-green">Tax Invoice</span>
                </div>
              </div>

              {/* Guarantees */}
              <div className="d-flex flex-column gap-2 mb-3">
                <div className="d-flex align-items-center gap-2 dash-stat-sub">
                  <LuCircleCheck size={14} className="text-green flex-shrink-0" />
                  <span>100% BS-VI Specification Lab Density Certified</span>
                </div>
                <div className="d-flex align-items-center gap-2 dash-stat-sub">
                  <LuFileText size={14} className="text-green flex-shrink-0" />
                  <span>Automated GST Input Credit (ITC) sync with GSTN</span>
                </div>
                <div className="d-flex align-items-center gap-2 dash-stat-sub">
                  <LuShieldCheck size={14} className="text-green flex-shrink-0" />
                  <span>PESO Approved Mobile Refueling Dispenser Units</span>
                </div>
              </div>

              {/* Urgent Dispatch Support */}
              <div className="ro-hub-pill d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-2">
                  <LuHeadphones size={15} className="text-green" />
                  <span className="dash-loc-name" style={{ fontSize: '12px' }}>Urgent Dispatch Support?</span>
                </div>
                <strong className="clr fw-700">+91 120 499 8200</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CompletePayment
