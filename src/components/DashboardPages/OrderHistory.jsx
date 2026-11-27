import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  LuFileSpreadsheet,
  LuDownload,
  LuFileText,
  LuCircleCheck,
  LuFuel,
  LuWallet,
  LuSearch,
  LuEye,
  LuPrinter,
  LuMail,
  LuQrCode,
  LuFlaskConical,
  LuGauge,
  LuRefreshCw,
  LuHeadphones,
  LuCirclePlus,
  LuColumns3,
  LuX,
} from 'react-icons/lu'
import { VscVerified } from 'react-icons/vsc'

function OrderHistory() {
  const [activeTab, setActiveTab] = useState('All History & Invoices')
  const [searchQuery, setSearchQuery] = useState('')
  const [quickFilter, setQuickFilter] = useState('All Records (31)')
  const [selectedInvoice, setSelectedInvoice] = useState(null)

  const handleDownloadInvoice = (inv) => {
    const esc = (s) => String(s || '').replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
    const lines = [
      'TORVIX ENERGY DISPATCH PVT. LTD. - TAX INVOICE',
      `Invoice ID: ${inv.id || 'TORVIX-INV'}`,
      `Order ID: ${inv.orderId || 'N/A'}`,
      `Date: ${inv.date || 'N/A'}`,
      `Tax / GST: ${inv.tax || inv.gst || 'Included'}`,
      `Total Amount: ${inv.total || inv.amount || 'N/A'}`,
      'Supplier GSTIN: 09AABCT9921K1Z8',
      'Buyer GSTIN: 07AAACM4821P1ZT',
    ]
    const streamContent = [
      'BT',
      '/F1 14 Tf',
      '50 750 Td',
      `(${esc(lines[0])}) Tj`,
      '/F1 11 Tf',
      ...lines.slice(1).map((l) => `0 -22 Td (${esc(l)}) Tj`),
      'ET',
    ].join('\n')

    const objs = [
      '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
      '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
      '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
      `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
      '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    ]

    let pdf = '%PDF-1.4\n'
    const offsets = [0]
    for (const obj of objs) {
      offsets.push(pdf.length)
      pdf += obj
    }
    const xrefPos = pdf.length
    pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`
    for (let i = 1; i <= objs.length; i++) {
      pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
    }
    pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`

    const blob = new Blob([pdf], { type: 'application/pdf' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${(inv.id || 'TORVIX-Invoice').replace(/[^a-zA-Z0-9-_]/g, '')}.pdf`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  useEffect(() => {
    const val = selectedInvoice ? 'hidden' : ''
    document.documentElement.style.overflow = val
    document.body.style.overflow = val
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [selectedInvoice])

  const tabs = [
    'All History & Invoices',
    'Past Orders Table',
    'Tax Invoices & Billing Docs',
    'Inspect Sample Invoice',
    'Empty State Preview',
  ]

  const quickFilters = [
    'All Records (31)',
    'Completed & Paid (28)',
    'Active Delivery (2)',
    'Pending Billing (1)',
    'High-Speed Diesel (HSD)',
    'Bulk Fuel Supply',
  ]

  const orders = [
    {
      id: '#ORD-TORVIX-2024-1025',
      grade: 'High-Speed Diesel + Bulk',
      date: '24 Oct 2024',
      qty: '3,000 L',
      location: 'Noida Industrial Hub (Yard C-12)',
      amount: '₹ 3,03,275.60',
      payStatus: 'Paid',
      orderStatus: 'Delivered',
    },
    {
      id: '#ORD-TORVIX-2024-0842',
      grade: 'HSD BS-VI Ultra Clean',
      date: '18 Oct 2024',
      qty: '2,500 L',
      location: 'Manesar Depot Phase 4',
      amount: '₹ 2,24,050.00',
      payStatus: 'Net 30 Reconciled',
      orderStatus: 'Delivered',
    },
    {
      id: '#ORD-TORVIX-2024-0731',
      grade: 'Bulk Diesel Supply',
      date: '11 Oct 2024',
      qty: '4,000 L',
      location: 'Okhla Phase II Heavy Yard',
      amount: '₹ 3,49,600.00',
      payStatus: 'Paid',
      orderStatus: 'Delivered',
    },
    {
      id: '#ORD-TORVIX-2024-0619',
      grade: 'High-Speed Diesel',
      date: '02 Oct 2024',
      qty: '1,500 L',
      location: 'Bhiwadi Logistics Hub',
      amount: '₹ 1,34,430.00',
      payStatus: 'UPI Verified',
      orderStatus: 'Delivered',
    },
    {
      id: '#ORD-TORVIX-2024-0550',
      grade: 'Fleet Fuel Supply',
      date: '24 Sep 2024',
      qty: '3,000 L',
      location: 'Noida Industrial Hub',
      amount: '₹ 2,62,200.00',
      payStatus: 'Paid',
      orderStatus: 'Out for Delivery',
    },
    {
      id: '#ORD-TORVIX-2024-0412',
      grade: 'Industrial Fuel',
      date: '14 Sep 2024',
      qty: '5,000 L',
      location: 'Manesar Depot Yard 2',
      amount: '₹ 4,37,100.00',
      payStatus: 'Paid',
      orderStatus: 'Delivered',
    },
  ]

  const invoices = [
    {
      inv: 'INV-TORVIX-2024-0842',
      badge: 'PAID · E-WAY',
      ref: '#ORD-TORVIX-2024-0842',
      date: '18 Oct 2024',
      type: 'HSD (BS-VI) — 2,500 L',
      total: '₹ 2,24,050.00',
      tax: 'Incl. ₹ 35,160 CGST+SGST',
    },
    {
      inv: 'INV-TORVIX-2024-0731',
      badge: 'PAID · RTGS',
      ref: '#ORD-TORVIX-2024-0731',
      date: '11 Oct 2024',
      type: 'Bulk Diesel Dispense — 4,000 L',
      total: '₹ 3,49,600.00',
      tax: 'Incl. ₹ 54,840 GST',
    },
    {
      inv: 'INV-TORVIX-2024-0619',
      badge: 'PAID · CORP CARD',
      ref: '#ORD-TORVIX-2024-0619',
      date: '02 Oct 2024',
      type: 'High-Speed Diesel — 1,500 L',
      total: '₹ 1,34,430.00',
      tax: 'Incl. ₹ 21,080 GST',
    },
  ]

  const filteredOrders = orders.filter(
    (o) =>
      o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.grade.toLowerCase().includes(searchQuery.toLowerCase()) ||
      o.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const showTable = activeTab === 'All History & Invoices' || activeTab === 'Past Orders Table'
  const showInvoices = activeTab === 'All History & Invoices' || activeTab === 'Tax Invoices & Billing Docs'
  const showInspector = activeTab === 'All History & Invoices' || activeTab === 'Inspect Sample Invoice'
  const showEmpty = activeTab === 'All History & Invoices' || activeTab === 'Empty State Preview'

  return (
    <div className="dash-home-wrapper py-4">
      <div className="container-fluid px-lg-5 px-3">
        {/* Top Header */}
        <div className="row align-items-center mb-3">
          <div className="col-lg-8">
            <div className="dash-pill-greens d-inline-flex align-items-center gap-2 mb-2">
              <span className="dash-dot-green"></span>
              <span>FINANCIAL RECORDS &amp; AUDIT TRAIL</span>
            </div>
            <h2 className="dash-section-title mb-1">Order History &amp; Invoices</h2>
            <p className="dash-section-sub mb-0">
              Access your previous fuel orders, invoices and payment records in one place with automated reconciliation and GST ITC compliance.
            </p>
          </div>
          <div className="col-lg-4 text-lg-end">
            <div className="d-inline-flex flex-wrap gap-2">
              <button type="button" className="fp-view-btn d-inline-flex align-items-center gap-2 px-3 py-2">
                <LuFileSpreadsheet size={15} />
                <span>Export CSV / Ledger</span>
              </button>
              <button type="button" className="dash-add-btn d-inline-flex align-items-center gap-2 px-3 py-2">
                <LuDownload size={15} />
                <span>Download Statements</span>
              </button>
            </div>
          </div>
        </div>

        {/* View Tabs */}
        <div className="cp-state-tabs d-flex flex-wrap align-items-center gap-2 mb-3">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`cp-state-btn ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 4 Stat Cards */}
        <div className="row  mb-3">
          <div className="col-12 col-sm-6 col-xl-3">
            <div className="dash-card h-100">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="fp-price-unit">TOTAL DISPATCH ORDERS</span>
                <div className="map-pin-sm" >
                  <LuFileText size={20} />
                </div>
              </div>
              <div className="d-flex align-items-baseline gap-2 mb-1">
                <span className="process-step-heading fw-800">31</span>
                <span className="clr">+4 this month</span>
              </div>
              <div className="dash-user-role">All-time recorded dispatches</div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <div className="dash-card h-100">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="fp-price-unit">COMPLETED ORDERS</span>
                <div className="map-pin-sm" >
                  <LuCircleCheck size={20} />
                </div>
              </div>
              <div className="d-flex align-items-baseline gap-2 mb-1">
                <span className="process-step-heading fw-800">28</span>
                <span className="fp-price-unit">90.3% Fulfilled</span>
              </div>
              <div className="dash-user-role">Successfully metered and reconciled</div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <div className="dash-card h-100">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="fp-price-unit">TOTAL FUEL PURCHASED</span>
                <div className="map-pin-sm" >
                  <LuFuel size={20} />
                </div>
              </div>
              <div className="d-flex align-items-baseline gap-1 mb-1">
                <span className="process-step-heading fw-800">87,500</span>
                <span className="fp-price-unit">L</span>
              </div>
              <div className="dash-user-role">HSD &amp; Bulk Industrial Diesel</div>
            </div>
          </div>

          <div className="col-12 col-sm-6 col-xl-3">
            <div className="dash-card h-100">
              <div className="d-flex align-items-center justify-content-between mb-2">
                <span className="fp-price-unit">TOTAL AMOUNT SPENT</span>
                <div className="map-pin-sm">
                  <LuWallet size={20} />
                </div>
              </div>
              <div className="mb-1">
                <span className="process-step-heading fw-800" >₹ 77,23,275.60</span>
              </div>
              <div className="dash-user-role">Fully tax invoiced &amp; ITC claimed</div>
            </div>
          </div>
        </div>

        {/* Search & Quick Filters */}
        <div className="dash-card mb-3 p-3">
          <div className="row align-items-center mb-3">
            <div className="col-lg-4">
              <div className="fp-search-box d-flex align-items-center gap-2">
                <LuSearch size={15} className="text-muted flex-shrink-0" />
                <input
                  type="text"
                  className="fp-search-input"
                  placeholder="Search by Order ID, Invoice Number, Fuel Grade, or Depot..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="col-lg-2">
              <select className="form-select dash-select">
                <option>FY 2024-25 (Apr - Mar)</option>
                <option>FY 2023-24</option>
              </select>
            </div>
            <div className="col-lg-2">
              <select className="form-select dash-select">
                <option>All Products</option>
                <option>High-Speed Diesel</option>
                <option>Bulk Diesel Supply</option>
              </select>
            </div>
            <div className="col-lg-2">
              <select className="form-select dash-select">
                <option>All Statuses</option>
                <option>Delivered</option>
                <option>Out for Delivery</option>
              </select>
            </div>
            <div className="col-lg-2 d-flex align-items-center gap-2">
              <select className="form-select dash-select">
                <option>Newest First</option>
                <option>Oldest First</option>
              </select>
              <button type="button" className="fp-specs-link border-0 bg-transparent" onClick={() => setSearchQuery('')}>
                Clear
              </button>
            </div>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <span className="dash-rate-label me-1">QUICK FILTERS:</span>
            {quickFilters.map((qf) => (
              <button
                key={qf}
                type="button"
                className={`fp-cat-pill ${quickFilter === qf ? 'active' : ''}`}
                onClick={() => setQuickFilter(qf)}
              >
                {quickFilter === qf && <span className="fp-cat-dot"></span>}
                {qf}
              </button>
            ))}
          </div>
        </div>

        {/* Past Orders Table */}
        {showTable && (
          <div className="dash-card mb-3">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
              <div className="d-flex align-items-center gap-2">
                <h5 className="dash-card-heading mb-0">Past Orders</h5>
                <span className="fp-count-pill">Showing {filteredOrders.length} of 31 transactions</span>
              </div>
              <button type="button" className="fp-view-btn d-inline-flex align-items-center gap-1">
                <LuColumns3 size={14} /> Column Visibility
              </button>
            </div>

            <div className="table-responsive">
              <table className="table dash-orders-table align-middle mb-0">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>ORDER ID &amp; GRADE</th>
                    <th>ORDER DATE</th>
                    <th>QUANTITY</th>
                    <th>DELIVERY LOCATION</th>
                    <th>ORDER AMOUNT</th>
                    <th>PAYMENT STATUS</th>
                    <th>ORDER STATUS</th>
                    <th className="text-end">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((ord, index) => (
                    <tr key={ord.id}>
                        <td>{index + 1}</td>
                      <td>
                        <div className="fw-bold text-dark">{ord.id}</div>
                        <div className="dash-stat-sub">{ord.grade}</div>
                      </td>
                      <td>{ord.date}</td>
                      <td className="fw-semibold">{ord.qty}</td>
                      <td>{ord.location}</td>
                      <td className="fw-bold">{ord.amount}</td>
                      <td>
                        <span className="dash-pill-green fz-12">{ord.payStatus}</span>
                      </td>
                      <td>
                        <span className={`dash-state-pill fz-14 ${ord.orderStatus === 'Delivered' ? 'delivered' : 'processing'}`}>
                          {ord.orderStatus}
                        </span>
                      </td>
                      <td className="text-end">
                        <div className="d-inline-flex align-items-center gap-1">
                          <button type="button" className="fp-view-btn">Details</button>
                          <button type="button" className="fp-view-btn d-inline-flex align-items-center gap-1">
                            <LuFileText size={12} /> Invoice
                          </button>
                          <button type="button" className="fp-view-btn px-2" aria-label="Download">
                            <LuDownload size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 pt-3 mt-3 border-top-light">
              <span className="dash-stat-sub fz-14">Showing <strong>1 - 6</strong> of <strong>31</strong> total dispatch orders</span>
              <div className="d-inline-flex align-items-center gap-1">
                <button type="button" className="fp-view-btn" disabled>Previous</button>
                <button type="button" className="dash-add-btn ">1</button>
                <button type="button" className="fp-view-btn ">2</button>
                <button type="button" className="fp-view-btn ">3</button>
                <button type="button" className="fp-view-btn">Next</button>
              </div>
            </div>
          </div>
        )}

        {/* Invoices & Billing Documents */}
        {showInvoices && (
          <div className="mb-3">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
              <div>
                <h5 className="dash-card-heading mb-1">Invoices &amp; Billing Documents</h5>
                <p className="dash-stat-sub mb-0">Digitally signed tax invoices compliant with GST Rule 46 and NABL metered certificates.</p>
              </div>
              <span className="dash-pill-green">AUTO-RECONCILED GST ITC</span>
            </div>

            <div className="row ">
              {invoices.map((item) => (
                <div key={item.inv} className="col-12 col-md-4">
                  <div className="dash-card h-100 d-flex flex-column justify-content-between">
                    <div>
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="d-flex align-items-center gap-2">
                          <div className="map-pin-sm" >
                            <LuFileText size={20} />
                          </div>
                          <div>
                            <div className="fp-price-unit">TAX INVOICE</div>
                            <div className="onboarding-title fz-16">{item.inv}</div>
                          </div>
                        </div>
                        <span className="dash-pill-green">{item.badge}</span>
                      </div>

                      <div className="ro-dest-boxs mb-3">
                        <div className="d-flex justify-content-between dash-sum-row mb-0">
                          <span className='fp-price-unit fz-12'>Order Ref:</span>
                          <h6 className='onboarding-title mb-0'>{item.ref}</h6>
                        </div>
                        <div className="d-flex justify-content-between dash-sum-row mb-0">
                          <span className='fp-price-unit fz-12'>Date:</span>
                          <h6 className='onboarding-title mb-0'>{item.date}</h6>
                        </div>
                        <div className="d-flex justify-content-between dash-sum-row mb-0">
                          <span className='fp-price-unit fz-12'>Fuel Type:</span>
                          <h6 className='onboarding-title mb-0'>{item.type}</h6>
                        </div>
                      </div>

                      <div className="mb-3">
                        <div className="fp-price-unit fz-12">BILLED TO</div>
                        <div className="onboarding-title fz-16 mb-1">Malhotra Heavy Infra &amp; Fleet Operations</div>
                        <div className="fp-price-unit fz-12">GSTIN: 07AAACN4821P1ZT</div>
                      </div>
                    </div>

                    <div>
                      <div className="d-flex align-items-center justify-content-between mb-3 pt-2 border-top-light">
                        <span className="fp-price-unit fz-16">TOTAL AMOUNT</span>
                        <div className="text-end">
                          <div className="mission-card-title fz-16">{item.total}</div>
                          <div className="fp-price-unit fz-12 lh-0">{item.tax}</div>
                        </div>
                      </div>
                      <div className="row">
                        <div className="col-lg-6">
                          <button
                            type="button"
                            onClick={() => setSelectedInvoice(item)}
                            className="fp-view-btn w-100 d-inline-flex align-items-center justify-content-center gap-1 "
                          >
                            <LuEye size={14} /> View
                          </button>
                        </div>
                        <div className="col-lg-6">
                          <button
                            type="button"
                            onClick={() => handleDownloadInvoice(item)}
                            className="dash-add-btn w-100 d-inline-flex align-items-center justify-content-center gap-1"
                          >
                            <LuDownload size={14} /> PDF
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Formal Tax Invoice Inspector */}
        {showInspector && (
          <div className="dash-card mb-3">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3 pb-3 ">
              <div className="d-flex align-items-center gap-2">
                <div className="map-pin-sm">
                  <VscVerified size={20} />
                </div>
                <div>
                  <div className="d-flex align-items-center gap-2">
                    <h5 className="dash-card-heading mb-0">Formal Tax Invoice Inspector</h5>
                    <span className="dash-pill-green">GST RULE 46 VALID</span>
                  </div>
                  <div className="dash-stat-sub">Live inspection of digital delivery challan and tax record</div>
                </div>
              </div>
              <div className="d-flex flex-wrap gap-2">
                <button type="button" className="fp-view-btn d-inline-flex align-items-center gap-1">
                  <LuPrinter size={14} /> Print
                </button>
                <button type="button" className="fp-view-btn d-inline-flex align-items-center gap-1">
                  <LuMail size={14} /> Send to Accounts
                </button>
                <button type="button" className="dash-add-btn d-inline-flex align-items-center gap-1">
                  <LuDownload size={14} /> Certified PDF
                </button>
              </div>
            </div>

            <div className="ro-item-box">
              <div className="d-flex align-items-start justify-content-between flex-wrap gap-3 pb-3 mb-3 border-bottom-light">
                <div className="d-flex align-items-start gap-3">
                  <img src="/torvix_logo_001.png" alt="TORVIX" style={{ height: '40px' }} />
                  <div>
                    <h6 className="dash-card-heading mb-1 fw-800">TORVIX GLOBAL ENERGY SYSTEMS</h6>
                    <div className="torvic-certi mb-1">Industrial Mobility &amp; Precision Dispensary Division</div>
                    <div className="torvic-certi torvix-inc">CIN: U23209HR2021PTC098812 | PESO Lic: #PESO-DL-2023-9912</div>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <div className="text-end">
                    <div className="dash-kicker fw-800">ORIGINAL TAX INVOICE</div>
                    <div className="onboarding-title" >INV-TORVIX-2024-0842</div>
                    <div className="torvic-certi fz-10">Date of Issue: 18 Oct 2024</div>
                  </div>
                  <LuQrCode size={42} className="text-dark" />
                </div>
              </div>

        
              <div className="row mb-3">
                <div className="col-md-6">
                  <div className=" consignor-cards  h-100">
                    <div className="dash-rate-label mb-1 fw-700">SUPPLIER (CONSIGNOR)</div>
                    <div className="dash-loc-name fz-16">TORVIX Global Energy Systems Pvt. Ltd.</div>
                    <div className="fuel-para fz-12 mb-1">Plot 42, Sector 18, Cyber City Phase 2, Gurugram, Haryana - 122002, India</div>
                    <div className="dash-helper-text">
                    <h5 className='mb-0 established-stat-line'><span className='torvic-certi fz-12'>GSTIN:</span>  06AAACT0000A1Z5 </h5>

                    <h6 className='mb-0 established-stat-line'> <span className='torvic-certi fz-12'> State Code:</span> 06 (Haryana)</h6>
                    
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="consignor-cards  h-100">
                    <div className="dash-rate-label mb-1 fw-700">BILLED TO (CONSIGNEE)</div>
                    <div className="dash-loc-name fz-16">Malhotra Heavy Infra &amp; Fleet Operations Pvt. Ltd.</div>
                    <div className="fuel-para fz-12 mb-1">Yard C-12, Sector 62 Industrial Corridor, Noida, Uttar Pradesh - 201309, India</div>
                    <div className="dash-helper-text">
                    <h5 className='mb-0 established-stat-line'><span className='torvic-certi fz-12'>GSTIN:</span>  06AAACT0000A1Z5 </h5>

                    <h6 className='mb-0 established-stat-line'> <span className='torvic-certi fz-12'> State Code:</span> 06 (Haryana)</h6>
                    
                    </div>
                  </div>
                </div>
              </div>

              {/* Line Item Table */}
              <div className="table-responsive mb-3">
                <table className="table dash-orders-table align-middle mb-0 bg-white rounded-3">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>DESCRIPTION OF GOODS</th>
                      <th>HSN CODE</th>
                      <th>QUANTITY</th>
                      <th>UNIT RATE</th>
                      <th>TAXABLE VAL</th>
                      <th>CGST (9%)</th>
                      <th>SGST (9%)</th>
                      <th className="text-end">TOTAL (INR)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>01</td>
                      <td>
                        <div className="fw-bold">High-Speed Diesel (BS-VI Ultra Low Sulfur)</div>
                        <div className="dash-stat-sub">Automated Smart-Bowser Metered Dispensation</div>
                      </td>
                      <td>2710</td>
                      <td className="fw-semibold">2,500 L</td>
                      <td>₹ 75.95</td>
                      <td>₹ 1,89,875.00</td>
                      <td>₹ 17,088.75</td>
                      <td>₹ 17,088.75</td>
                      <td className="text-end fw-bold">₹ 2,24,050.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Certificate & Totals */}
              <div className="row mb-3">
                <div className=" col-lg-7">
                  <div className="consignor-cards h-100">
                    <div className="login-label mb-2 clr fw-700">NABL Batch Quality &amp; Metrology Dispatch Certificate</div>
                    <ul className="list-unstyled mb-0 dash-stat-sub row g-2">
                      <li className="col-12 col-sm-6">
                        <span>Batch No:</span> <strong>TOR-BS6-DEL-8921</strong>
                      </li>
                      <li className="col-12 col-sm-6">
                        <span>Recorded Density:</span> <strong>832.1 kg/m³ @ 15°C</strong>
                      </li>
                      <li className="col-12 col-sm-6">
                        <span>Sulfur Content:</span> <strong>&lt; 9.4 ppm (BS-VI compliant)</strong>
                      </li>
                      <li className="col-12 col-sm-6">
                        <span>Flashpoint:</span> <strong>41.5°C (PESO Certified)</strong>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="col-lg-5">
                  <div className="consignor-cards h-100">
                    <div className="d-flex justify-content-between dash-sum-row">
                      <span className='torvic-certi'>Subtotal (Taxable):</span>
                      <h6   className='mb-0'>₹ 1,89,875.00</h6>
                    </div>
                    <div className="d-flex justify-content-between dash-sum-row">
                      <span className='torvic-certi'>CGST (9.0%):</span>
                      <h6 className='mb-0'>₹ 17,088.75</h6>
                    </div>
                    <div className="d-flex justify-content-between dash-sum-row pb-2 border-bottom-light">
                      <span className='torvic-certi'>SGST (9.0%):</span>
                      <h6 className='mb-0'>₹ 17,088.75</h6>
                    </div>
                    <div className="d-flex justify-content-between align-items-center pt-2 mb-2">
                      <strong className='torvic-certi'>Total Invoice Value:</strong>
                      <h6 className="clr mb-0" style={{ fontSize: '18px' }}>₹ 2,24,050.00</h6>
                      
                    </div>

                    <div className="d-flex justify-content-end align-items-center">
                        <span className='torvic-certi fz-10'>Amount in words: Two Lakh Twenty-Four Thousand Fifty Rupees Only</span>
                    </div>

                  </div>
                </div>
              </div>

              <div className="fp-bulk-note d-flex align-items-center justify-content-between flex-wrap gap-2">
                <div className="d-flex align-items-center gap-2">
                  <LuCircleCheck size={16} className="clr" />
                <div className='d-flex flex-column'>
                     <h6 className='mb-1 login-label clr fz-16 fw-700'>PAID IN FULL · RECONCILED</h6> 
                 <h5 className='dash-fuel-desc mb-0'>Corporate Fleet Net Banking · Ref: #HDFC-NET-9918230</h5>
                </div>
                </div>
                <span className="dash-fuel-desc">Cryptographically Signed E-Challan</span>
              </div>
            </div>
          </div>
        )}


        {showEmpty && (
          <div className="dash-card mb-3">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3 pb-3 border-bottom-light">
              <div>
                <h5 className="dash-card-heading mb-1">Zero Records Preview</h5>
                <p className="dash-stat-sub mb-0">Layout fallback state when filters match zero transactions or for newly onboarded accounts</p>
              </div>
              <span className="fp-count-pill">STATE PREVIEW</span>
            </div>

            <div className="ro-dest-box oh-empty-box text-center mx-auto">
              <div className="dash-stat-icon oh-empty-icon mx-auto mb-3">
                <LuFuel size={22} />
              </div>
              <h5 className="dash-card-heading mb-2">No Previous Orders Found</h5>
              <p className="dash-stat-sub oh-empty-desc mx-auto mb-3">
                Your fuel orders and digitally signed invoices will automatically populate here once you schedule your first automated fuel drop.
              </p>
              <div className="d-flex justify-content-center flex-wrap gap-2">
                <Link to="/dispatch/fuel-procurement" className="dash-add-btn d-inline-flex align-items-center gap-2 px-3 py-2">
                  <LuCirclePlus size={15} /> Place Your First Order
                </Link>
                <Link to="/dispatch/fuel-procurement" className="fp-view-btn px-3 py-2">
                  View Fuel Catalogue
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Bottom 4 Features Strip */}
        <div className="row">
          {[
            { icon: <LuFlaskConical size={18} />, title: 'BS-VI Lab Certified', desc: 'NABL ISO/IEC 17025 Tested' },
            { icon: <LuGauge size={18} />, title: 'Legal Metrology Flow Meters', desc: 'Certified 0.1% accuracy seal' },
            { icon: <LuRefreshCw size={18} />, title: 'Instant GST ITC Sync', desc: 'Direct GSTR-2B reflection' },
            { icon: <LuHeadphones size={18} />, title: '24/7 Energy Advisory Ops', desc: 'Instant reconciliation desk' },
          ].map((item, idx) => (
            <div key={idx} className="col-lg-3 col-md-6 col-sm-12 mb-3">
              <div className="fuel-quality-box">
                <div className="fuel-quality-icon-box">
                  <span>{item.icon}</span>
                </div>
                <div className="fuel-quality-content">
                  <h5>{item.title}</h5>
                  <p>{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Invoice View Modal */}
        {selectedInvoice && (
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            role="dialog"
            style={{ backgroundColor: 'rgba(15, 23, 42, 0.55)' }}
            onClick={() => setSelectedInvoice(null)}
          >
            <div
              className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg"
              role="document"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
                <div className="modal-header bg-light border-bottom px-4 py-3 d-flex align-items-center justify-content-between">
                  <div>
                    <div className="d-flex align-items-center flex-wrap gap-2 mb-1">
                      <h5 className="dash-card-heading mb-0">Tax Invoice · {selectedInvoice.id}</h5>
                      <span className="dash-state-pill delivered fz-12">GST RULE 46 VERIFIED</span>
                    </div>
                    <div className="dash-stat-sub fz-12">
                      Order {selectedInvoice.orderId} · Issued {selectedInvoice.date}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="fp-view-btn p-2 d-inline-flex align-items-center justify-content-center"
                    onClick={() => setSelectedInvoice(null)}
                    aria-label="Close"
                  >
                    <LuX size={16} />
                  </button>
                </div>

                <div className="modal-body p-4 d-flex flex-column gap-4">
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <div className="ro-dest-box p-3 h-100">
                        <div className="dash-stat-label mb-1">SUPPLIER</div>
                        <div className="fw-semibold text-dark fz-13-5">TORVIX Energy Dispatch Pvt. Ltd.</div>
                        <div className="dash-stat-sub fz-12">GSTIN: 09AABCT9921K1Z8 · Mathura Terminal</div>
                      </div>
                    </div>
                    <div className="col-12 col-md-6">
                      <div className="ro-dest-box p-3 h-100">
                        <div className="dash-stat-label mb-1">BUYER</div>
                        <div className="fw-semibold text-dark fz-13-5">Malhotra Heavy Infra &amp; Fleet Ops</div>
                        <div className="dash-stat-sub fz-12">GSTIN: 07AAACM4821P1ZT · State Code 07</div>
                      </div>
                    </div>
                  </div>

                  <div className="ro-dest-box p-3">
                    <div className="dash-stat-label mb-2">INVOICE BREAKDOWN</div>
                    <div className="d-flex justify-content-between mb-2 fz-13">
                      <span className="dash-stat-sub">Document Reference</span>
                      <strong className="text-dark">{selectedInvoice.id}</strong>
                    </div>
                    <div className="d-flex justify-content-between mb-2 fz-13">
                      <span className="dash-stat-sub">Applicable GST (18% · HSN 2710)</span>
                      <strong className="text-dark">{selectedInvoice.tax || selectedInvoice.gst || 'Included'}</strong>
                    </div>
                    <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                      <strong className="text-dark">Total Invoice Value</strong>
                      <strong className="text-green fz-20">{selectedInvoice.total || selectedInvoice.amount}</strong>
                    </div>
                  </div>

                  <div className="ro-dest-box p-3 d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <div className="d-flex align-items-center gap-2">
                      <LuQrCode size={22} className="text-green flex-shrink-0" />
                      <div>
                        <div className="fw-semibold text-dark fz-13">e-Invoice IRN Verified</div>
                        <div className="dash-stat-sub fz-11">Digitally signed &amp; synced with GSTR-2B</div>
                      </div>
                    </div>
                    <span className="dash-pill-green">ITC ELIGIBLE</span>
                  </div>
                </div>

                <div className="modal-footer bg-light border-top px-4 py-3 d-flex justify-content-between gap-2">
                  <button
                    type="button"
                    className="fp-view-btn px-4 py-2 flex-grow-1"
                    onClick={() => setSelectedInvoice(null)}
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="dash-add-btn d-inline-flex align-items-center justify-content-center gap-2 px-4 py-2 border-0 flex-grow-1"
                  >
                    <LuPrinter size={15} />
                    <span>Print / Save PDF</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default OrderHistory
