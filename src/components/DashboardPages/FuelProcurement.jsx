import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import {
    LuSearch,
    LuChevronDown,
    LuCircleCheck,
    LuArrowRight,
    LuShoppingCart,
    LuPlus,
    LuMinus,
    LuTrash2,
    LuShieldCheck,
    LuMapPin,
    LuCheck,
    LuFlaskConical,
    LuGauge,
    LuLock,
    LuTruck,
} from 'react-icons/lu'

function FuelProcurement() {
    const [searchQuery, setSearchQuery] = useState('')
    const [activeCategory, setActiveCategory] = useState('All Products')
    const [sortBy, setSortBy] = useState('Recommended')
    const [selectedLocation, setSelectedLocation] = useState('Noida Industrial Hub')
    const [quantity, setQuantity] = useState(1000)

    const fuelQualityFeatures = [
        {
            icon: <LuFlaskConical size={18} />,
            title: 'Verified Fuel Quality',
            desc: '100% BS-VI lab certified directly from refinery depots.',
        },
        {
            icon: <LuGauge size={18} />,
            title: 'Accurate Quantity',
            desc: 'Zero-tamper electronic flow meter with live ticket printout.',
        },
        {
            icon: <LuLock size={18} />,
            title: 'Secure Checkout',
            desc: 'Enterprise credit term lines, NEFT/RTGS, and instant UPI.',
        },
        {
            icon: <LuTruck size={18} />,
            title: 'Doorstep Delivery',
            desc: 'Direct fueling to equipment tanks, generators, and storage bays.',
        },
    ]

    const locations = [
        'Noida Industrial Hub',
        'Gurugram Logistics Park',
        'Manesar Auto Corridor',
        'Bhiwandi Freight Terminal',
    ]

    const sortOptions = [
        'Recommended',
        'Price: Low to High',
        'Price: High to Low',
        'Newest Grades',
    ]

    const baseRate = 89.62
    const subtotal = quantity * baseRate
    const gst = subtotal * 0.18
    const total = subtotal + gst

    const formatINR = (num) =>
        num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

    const categories = ['All Products', 'Diesel', 'Bulk Fuel', 'Industrial Supply']

    const products = [
        {
            id: 1,
            category: 'Diesel',
            img: '/diesel_01.png',
            title: 'High-Speed Diesel (HSD)',
            desc: 'Dependable diesel for commercial fleets and stationary industrial equipment with verified...',
            tags: ['BS-VI Standard', 'Commercial Grade'],
            price: '₹ 89.62',
            unit: '/ Litre',
        },
        {
            id: 2,
            category: 'Bulk Fuel',
            img: '/diesel_02.png',
            title: 'Bulk Diesel Supply',
            desc: 'Large-volume fuel supply for fleet operators, manufacturing plants, and heavy regional...',
            tags: ['Volume-Based Pricing', 'Scheduled Delivery'],
            price: 'Custom Pricing',
            unit: 'Volume scale rates',
        },
        {
            id: 3,
            category: 'Industrial Supply',
            img: '/diesel_03.png',
            title: 'Industrial Fuel Supply',
            desc: 'Dedicated fuel procurement agreements for large-scale operations, fixed schedules, and...',
            tags: ['Business Contracts', 'Scheduled Supply'],
            price: 'Request a Quote',
            unit: 'Customized enterprise tiers',
        },
        {
            id: 4,
            category: 'Bulk Fuel',
            img: '/diesel_04.png',
            title: 'Fleet Fuel Supply',
            desc: 'Convenient on-site fuel replenishment for transport and logistics operators across...',
            tags: ['Multiple Locations', 'Flexible Schedule'],
            price: 'Custom Pricing',
            unit: 'Network-wide rates',
        },
    ]


    

    const filteredProducts = products.filter((p) => {
        const matchesCat = activeCategory === 'All Products' || p.category === activeCategory
        const matchesSearch =
            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.desc.toLowerCase().includes(searchQuery.toLowerCase())
        return matchesCat && matchesSearch
    })

    return (
        <div className="dash-home-wrapper py-4">
            <div className="container-fluid px-lg-5 px-3">
                {/* Top Header Row */}
                <div className="row align-items-center mb-3">
                    <div className="col-lg-8">
                        <div className="dash-pill-greens d-inline-flex align-items-center gap-2 mb-2">
                            <span className="dash-dot-green"></span>
                            <span>FUEL PROCUREMENT</span>
                        </div>
                        <h2 className="dash-title mb-1">Explore Fuel Products</h2>
                        <p className="dash-para mb-0">
                            Find the right fuel for your fleet, facility and operational requirements with laboratory-calibrated dispensing precision.
                        </p>
                    </div>

                    <div className="col-lg-4 text-lg-end">
                        <div className="fp-location-card d-inline-flex align-items-center gap-3 text-start">
                            <div className="dash-stat-icon">
                                <LuMapPin size={17} />
                            </div>
                            <div>
                                <div className="fp-loc-label">DELIVERY LOCATION</div>
                                <div className="fp-loc-val">{selectedLocation}</div>
                            </div>
                            <div className="dropdown">
                                <button
                                    type="button"
                                    className="fp-change-link ms-2 border-0 bg-transparent p-0 d-inline-flex align-items-center gap-1"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    <span>Change</span>
                                    <FaArrowRight />
                                </button>
                                <ul className="dropdown-menu dropdown-menu-end dash-user-dropdown">
                                    <li className="dash-dropdown-header">
                                        <div className="dash-dd-name">Select Delivery Location</div>
                                    </li>
                                    <li><hr className="dropdown-divider my-1" /></li>
                                    {locations.map((loc) => (
                                        <li key={loc}>
                                            <button
                                                type="button"
                                                className="dropdown-item dash-dd-item d-flex align-items-center justify-content-between gap-2"
                                                onClick={() => setSelectedLocation(loc)}
                                            >
                                                <span>{loc}</span>
                                                {selectedLocation === loc && <LuCheck size={14} className="text-green" />}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search & Filter Bar */}
                <div className="dash-card mb-3 p-3">
                    <div className="row  align-items-center">
                        <div className="col-lg-5">
                            <div className="fp-search-box d-flex align-items-center gap-2">
                                <LuSearch size={16} className="text-muted flex-shrink-0" />
                                <input
                                    type="text"
                                    className="fp-search-input"
                                    placeholder="Search fuel products, grades or specifications..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className=" col-lg-4">
                            <div className="d-flex align-items-center gap-2 flex-wrap">
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        type="button"
                                        className={`fp-cat-pill ${activeCategory === cat ? 'active' : ''}`}
                                        onClick={() => setActiveCategory(cat)}
                                    >
                                        {activeCategory === cat && <span className="fp-cat-dot"></span>}
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="col-lg-3 text-lg-end">
                            <div className="dropdown d-inline-block">
                                <button
                                    type="button"
                                    className="fp-sort-btn d-inline-flex align-items-center gap-2"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    <span className='d-flex align-items-center gap-2'>Sort by: <h6 className='mb-0 sort-pf-title'>{sortBy}</h6></span>
                                    <LuChevronDown size={14} />
                                </button>
                                <ul className="dropdown-menu dropdown-menu-end dash-user-dropdown">
                                    {sortOptions.map((opt) => (
                                        <li key={opt}>
                                            <button
                                                type="button"
                                                className="dropdown-item dash-dd-item d-flex align-items-center justify-content-between gap-2"
                                                onClick={() => setSortBy(opt)}
                                            >
                                                <span>{opt}</span>
                                                {sortBy === opt && <LuCheck size={14} className="text-green" />}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Featured Product Card */}
                <div className="product-card mb-3">
                    <div className="row align-items-center">
                        <div className=" col-lg-5">
                            <div className="fp-featured-img-box">
                                <img
                                    src="/offer_03.png"
                                    alt="High-Speed Diesel (HSD)"
                                    className="img-fluid w-100 fp-featured-img"
                                />
                            </div>
                        </div>
                        <div className="col-lg-7">
                            <div className="d-flex align-items-center gap-2 mb-2 flex-wrap">
                                <span className="dash-fuel-tags">POPULAR CHOICE</span>
                                <span className="dash-fuel-nabl d-inline-flex align-items-center gap-1">
                                    <LuCircleCheck size={12} /> NABL Calibrated
                                </span>
                            </div>

                            <h3 className="fp-featured-title mb-2">High-Speed Diesel (HSD)</h3>
                            <p className="dash-section-sub mb-3">
                                Reliable BS-VI compliant diesel for commercial fleets, construction equipment, heavy generators, and mission-critical industrial manufacturing operations.
                            </p>

                            {/* 4 Mini Spec Boxes */}
                            <div className="row mb-3">
                                {['BS-VI Standard', 'Commercial Grade', 'Verified Dispensing', 'Doorstep Delivery'].map((spec) => (
                                    <div key={spec} className="col-md-6 col-lg-3">
                                        <div className="fp-spec-box d-flex align-items-center gap-2">
                                            <LuCircleCheck size={14} className="text-green flex-shrink-0" />
                                            <span>{spec}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Price & Order Action */}
                            <div className="fp-price-bar d-flex align-items-center justify-content-between flex-wrap gap-3">
                                <div>
                                    <div className="fp-price-main">
                                        ₹ 89.62 <span className="fp-price-unit">/ Litre</span>
                                    </div>
                                    <div className="dash-helper-text fz-14 fw-400">Minimum Order: Configurable (200 L)</div>
                                </div>
                                <div className="d-flex align-items-center gap-3">
                                    <a href="javascript:void(0)" className="fp-specs-link">Specs</a>
                                    <button type="button" className="btn-authorize px-3 d-inline-flex align-items-center gap-2">
                                        <span>Order This Fuel</span>
                                        <LuArrowRight size={15} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="row  align-items-start mb-3">
                    <div className="col-lg-7 col-xl-8">
                        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                            <div>
                                <h5 className="fuel-title mb-0">Available Fuel Products</h5>
                                <p className="fuel-para mb-0">Explore our complete range of fuel supply options.</p>
                            </div>
                            <span className="fp-count-pill">{filteredProducts.length} Certified Products</span>
                        </div>

                        <div className="row">
                            {filteredProducts.map((item) => (
                                <div key={item.id} className="col-md-6 mb-3">
                                    <div className="dash-card h-100 p-3">
                                        <div className="fp-grid-img-box mb-3">
                                            <img src={item.img} alt={item.title} className="img-fluid w-100 fp-grid-img" />
                                        </div>
                                        <h6 className="dash-fuel-title mb-1">{item.title}</h6>
                                        <p className="dash-fuel-desc mb-2 fz-14">{item.desc}</p>

                                        <div className="d-flex flex-wrap gap-2 mb-3">
                                            {item.tags.map((t) => (
                                                <span key={t} className="fp-tag-chip">{t}</span>
                                            ))}
                                        </div>

                                        <div className="d-flex align-items-center justify-content-between price-unit-box">
                                            <div className=''>
                                                <div className="fp-grid-price fz-16">{item.price}</div>
                                                <div className="dash-helper-text fz-14 fw-400">{item.unit}</div>
                                            </div>
                                            <button type="button" className="fp-view-btn d-inline-flex align-items-center gap-1">
                                                <span>View Product</span>
                                                <LuArrowRight size={13} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>


                    <div className="col-lg-5 col-xl-4">
                        <div className="dash-card">
                            <div className="d-flex align-items-center justify-content-between mb-3">
                                <div className="d-flex align-items-center gap-2">
                                    <div className="cart-icon">
                                        <LuShoppingCart size={17} />
                                    </div>
                                    <h5 className="dash-card-heading mb-0">Your Order</h5>
                                </div>
                                <span className="fp-count-pill">1 Item</span>
                            </div>

    
                            <div className="fp-selected-box mb-3">
                                <div className="d-flex align-items-center justify-content-between mb-1">
                                    <h6 className="select-kicker">PRE-SELECTED GRADE</h6>
                                    <button><LuTrash2 size={14} className="text-muted cursor-pointer" /></button>
                                </div>
                                <h5 className="dash-fuel-title mb-0 fz-16">High-Speed Diesel (HSD)</h5>
                                <p className="dash-stat-sub mb-2">BS-VI Standard - Direct Drop Dispensing</p>

                                <div className="d-flex align-items-center justify-content-between">
                                    <div className="fp-mini-qty d-inline-flex align-items-center gap-2">
                                        <button
                                            type="button"
                                            className="fp-qty-btn"
                                            onClick={() => setQuantity((q) => Math.max(200, q - 100))}
                                        >
                                            <LuMinus size={12} />
                                        </button>
                                        <h5 className='fty-liter-title'>
                                            {quantity.toLocaleString('en-IN')} Litres
                                        </h5>
                                        <button
                                            type="button"
                                            className="fp-qty-btn"
                                            onClick={() => setQuantity((q) => q + 100)}
                                        >
                                            <LuPlus size={12} />
                                        </button>
                                    </div>
                                    <h4 className='mb-0 fz-16 fw-700'>₹ {formatINR(subtotal)}</h4>
                                </div>
                            </div>

                            <div className="fp-order-summary-box mb-3">
                                <div className="d-flex justify-content-between ">
                                    <span className='fuel-list'>Fuel Quantity</span>
                                    <h6>{quantity.toLocaleString('en-IN')} L</h6>
                                </div>
                                <div className="d-flex justify-content-between ">
                                    <span className='fuel-list'>Delivery Charges</span>
                                    <h6 className="clr">FREE (Enterprise SLA)</h6>
                                </div>
                                <div className="d-flex justify-content-between  pb-2 border-bottom-light">
                                    <span className='fuel-list'>Applicable Taxes (GST 18%)</span>
                                    <h6>₹ {formatINR(gst)}</h6>
                                </div>
                                <div className="d-flex align-items-center justify-content-between pt-2">
                                    <div>
                                        <div className="dash-total-label fz-14 fw-600">ESTIMATED TOTAL</div>
                                        <div className="dash-helper-text fz-14 fw-400">Inclusive of cess &amp; calibrated metering</div>
                                    </div>
                                    <h5 className="dash-total-val mb-0 fz-16 fw-600 clr">₹ {formatINR(total)}</h5>
                                </div>
                            </div>

                            <button type="button" className="btn-authorize w-100 d-flex align-items-center justify-content-center gap-2 mb-3">
                                <span>Review Cart</span>
                                <LuArrowRight size={16} />
                            </button>

                            <div className="fp-bulk-note d-flex align-items-start gap-2">
                                <LuShieldCheck size={16} className="text-green flex-shrink-0 mt-1" />
                                <span>
                                    Need bulk volume contracts? Custom pricing slabs apply automatically above 5,000 Litres at checkout.
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='row'>
                    {fuelQualityFeatures.map((item, idx) => (
                        <div key={idx} className='col-lg-3 col-md-6 col-sm-12 mb-3'>
                            <div className='fuel-quality-box'>
                                <div className='fuel-quality-icon-box'>
                                    <span>{item.icon}</span>
                                </div>

                                <div className='fuel-quality-content'>
                                    <h5>{item.title}</h5>
                                    <p>{item.desc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default FuelProcurement
