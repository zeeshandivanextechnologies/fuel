import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  LuPlus,
  LuSearch,
  LuMapPin,
  LuUser,
  LuPhone,
  LuTruck,
  LuPencil,
  LuTrash2,
  LuStar,
  LuFlaskConical,
  LuGauge,
  LuShieldCheck,
  LuHeadphones,
  LuX,
} from "react-icons/lu";

const INITIAL_LOCATIONS = [
  {
    id: 1,
    name: "Noida Industrial Hub",
    isPrimary: true,
    active: true,
    address:
      "Sector 62, Yard C-12, Phase II Industrial Corridor, Noida, Gautam Buddha Nagar, Uttar Pradesh 201301",
    officer: "Rajesh Kumar",
    phone: "+91 98110 24890",
    access: "12-Wheeler Tanker Compatible",
    mapQuery: "Sector+62,+Noida,+Uttar+Pradesh+201301",
  },
  {
    id: 2,
    name: "Manesar Fleet Yard",
    isPrimary: false,
    active: false,
    address: "Plot 118, IMT Manesar, Gurugram, Haryana 122051",
    officer: "Sunil Yadav",
    phone: "+91 99110 55667",
    access: "Heavy Tanker Access Gate 2",
    mapQuery: "IMT+Manesar,+Gurugram,+Haryana+122051",
  },
  {
    id: 3,
    name: "Okhla Phase II Depot",
    isPrimary: false,
    active: false,
    address:
      "Warehouse Row 4, Okhla Industrial Area Phase II, New Delhi 110020",
    officer: "Imran Shaikh",
    phone: "+91 98220 11223",
    access: "Rigid Truck Access",
    mapQuery: "Okhla+Industrial+Area+Phase+II,+New+Delhi+110020",
  },
  {
    id: 4,
    name: "Bhiwadi Logistics Hub",
    isPrimary: false,
    active: false,
    address: "RIICO Industrial Area, Phase III, Bhiwadi, Rajasthan 301019",
    officer: "Deepak Rana",
    phone: "+91 98100 77881",
    access: "Tanker Bay Access",
    mapQuery: "RIICO+Industrial+Area,+Bhiwadi,+Rajasthan+301019",
  },
];

function DeliveryLocations() {
  const [locations, setLocations] = useState(INITIAL_LOCATIONS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGeoId, setSelectedGeoId] = useState(4);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newLoc, setNewLoc] = useState({
    name: "",
    address: "",
    officer: "",
    phone: "",
    access: "12-Wheeler Tanker Compatible",
  });

  const openEditModal = (loc) => {
    setEditingId(loc.id);
    setNewLoc({
      name: loc.name,
      address: loc.address,
      officer: loc.officer,
      phone: loc.phone,
      access: loc.access,
    });
    setShowAddModal(true);
  };

  useEffect(() => {
    const val = showAddModal ? "hidden" : "";
    document.documentElement.style.overflow = val;
    document.body.style.overflow = val;
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [showAddModal]);

  const handleAddLocation = (e) => {
    e.preventDefault();
    if (editingId) {
      setLocations((prev) =>
        prev.map((l) =>
          l.id === editingId
            ? { ...l, ...newLoc, mapQuery: encodeURIComponent(newLoc.address) }
            : l
        )
      );
    } else {
      const created = {
        id: Date.now(),
        name: newLoc.name,
        isPrimary: false,
        active: false,
        address: newLoc.address,
        officer: newLoc.officer,
        phone: newLoc.phone,
        access: newLoc.access,
        mapQuery: encodeURIComponent(newLoc.address),
      };
      setLocations((prev) => [created, ...prev]);
      setSelectedGeoId(created.id);
    }
    setEditingId(null);
    setNewLoc({
      name: "",
      address: "",
      officer: "",
      phone: "",
      access: "12-Wheeler Tanker Compatible",
    });
    setShowAddModal(false);
  };

  const filtered = locations.filter((loc) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      loc.name.toLowerCase().includes(q) ||
      loc.address.toLowerCase().includes(q) ||
      loc.officer.toLowerCase().includes(q) ||
      loc.phone.toLowerCase().includes(q)
    );
  });

  const selectedGeo =
    locations.find((l) => l.id === selectedGeoId) || locations[0];
  const primaryLoc = locations.find((l) => l.isPrimary);

  const setPrimary = (id) => {
    setLocations((prev) => prev.map((l) => ({ ...l, isPrimary: l.id === id })));
  };

  return (
    <div className="dash-home-wrapper py-4">
      <div className="container-fluid px-lg-5 px-3">
        <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-3">
          <div>
            <div className="dash-pill-green d-inline-flex align-items-center gap-2 mb-2">
              <span className="dash-dot-green"></span>
              <span>DELIVERY ENDPOINTS</span>
            </div>
            <h2 className="dash-section-title mb-1">Delivery Locations</h2>
            <p className="dash-section-sub mb-0">
              Manage the depots, yards and sites where TORVIX bowsers deliver.
              Changes apply to Quick Order, checkout and billing credentials.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="dash-add-btn fz-14 d-inline-flex align-items-center gap-2 border-0 align-self-start align-self-md-center"
          >
            <LuPlus size={16} />
            <span>Add location</span>
          </button>
        </div>


        <div className="row mb-3 align-items-center">
          <div className="col-lg-7">
              <div className="position-relative">
            <input
              type="text"
              className="form-control dash-select ps-5 mo-search-input"
              placeholder="Search by name, address, officer or phone"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          </div>

          <div className="col-lg-5 ">
            <div className="dash-stat-sub d-flex align-items-center gap-2 justify-content-end">
            <h6 className="mb-0 dash-section-sub">{locations.length} locations · Primary:{" "}</h6>
            <span className="dash-card-heading fz-16">{primaryLoc ? primaryLoc.name : "None"}</span>
          </div>

          </div>

        </div>

  

    
        <div className="row align-items-start">
          <div className="col-xl-8 col-lg-8">
            <div className="row">
              {filtered.map((loc) => {
                const isSelected = loc.id === selectedGeo?.id;
                return (
                  <div key={loc.id} className="col-md-6 mb-3">
                    <div
                      className={`dash-card h-100 d-flex flex-column justify-content-between ${
                        isSelected ? "as-yard-primary" : ""
                      }`}
                    >
                      <div>
                        <div className="d-flex align-items-center justify-content-between gap-2 mb-1">
                          <div className="d-flex align-items-center flex-wrap gap-2">
                            <h6 className="dash-card-heading mb-0">
                              {loc.name}
                            </h6>
                            {loc.isPrimary && (
                              <span className="dash-state-pill delivered fz-12">
                                PRIMARY
                              </span>
                            )}
                          </div>
                          {loc.active && (
                            <span className="dash-state-pill processing fz-12">
                              • ACTIVE
                            </span>
                          )}
                        </div>

                        <p className="dash-stat-sub mb-2 d-flex align-items-start gap-1">
                          <LuMapPin
                            size={14}
                            className="flex-shrink-0 mt-1 text-green"
                          />
                          <span>{loc.address}</span>
                        </p>

                        <div className="d-flex flex-wrap justify-content-between gap-2 mb-1">
                          <span className="d-inline-flex align-items-center gap-1 text-dark fw-medium">
                            <LuUser size={14} className="text-green" />{" "}
                            {loc.officer}
                          </span>
                          <span className="d-inline-flex align-items-center gap-1 dash-stat-sub">
                            <LuPhone size={14} className="flex-shrink-0 clr" /> {loc.phone}
                          </span>
                        </div>

                        <div className="dash-stat-sub mb-3 d-flex align-items-center gap-1">
                          <LuTruck size={14} className="flex-shrink-0 clr" />
                          <span className="fz-12">{loc.access}</span>
                        </div>
                      </div>

                      <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 pt-2 border-top">
                        <div className="d-flex align-items-center gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(loc)}
                            className="fp-view-btn  d-inline-flex align-items-center gap-1"
                          >
                            <LuPencil size={13} /> Edit
                          </button>
                          {!loc.isPrimary && (
                            <button
                              type="button"
                              onClick={() => setPrimary(loc.id)}
                              className="fp-view-btn  d-inline-flex align-items-center gap-1"
                            >
                              <LuStar size={13} /> Set primary
                            </button>
                          )}
                          <button
                            type="button"
                            className="fp-view-btn  d-inline-flex align-items-center gap-1"
                          >
                            <LuTrash2 size={13} /> Delete
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedGeoId(loc.id)}
                          className="btn btn-link p-0 text-green fw-semibold text-decoration-none"
                        >
                          {isSelected ? "Showing geo-fence" : "View geo-fence"}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Geo-fence Preview & Support */}
          <div className="col-xl-4 col-lg-4 ">
            {selectedGeo && (
              <div className="dash-card mb-3">
                <h5 className="dash-card-heading mb-1">
                  Geo-fence - {selectedGeo.name}
                </h5>
                <p className="dash-stat-sub mb-3 fz-12">
                  Unloading zone verified for tanker access.
                </p>
                <div className="ot-map-box mb-3">
                  <iframe
                    title={`Geo-fence ${selectedGeo.name}`}
                    src={`https://www.google.com/maps?q=${selectedGeo.mapQuery}&output=embed`}
                    className="w-100 h-100 border-0 rounded-3"
                    loading="lazy"
                  />
                </div>
                <p className="dash-stat-sub fz-12 mb-3">
                  {selectedGeo.address}
                </p>
                <Link
                  to="/dispatch/fuel-procurement"
                  className="dash-add-btn py-3 fz-14 w-100 d-inline-flex align-items-center justify-content-center text-decoration-none"
                >
                  Use for next order
                </Link>
              </div>
            )}

            <div className="dash-card mb-3">
              <h6 className="dash-card-heading mb-2">
                Need a site outside the delivery zone?
              </h6>
              <p className="dash-stat-sub fz-12 mb-3">
                We currently deliver in the Delhi-NCR industrial belt (PIN codes
                starting 110, 122, 201 and 301). Talk to us about new corridors.
              </p>
              <Link
                to="/dispatch/help-support"
                className="fp-view-btn  d-inline-flex align-items-center gap-2 fz-14"
              >
                Contact support
              </Link>
            </div>
          </div>
        </div>

        <div className="row mt-3">
          {[
            {
              icon: <LuFlaskConical size={18} />,
              title: "BS-VI Lab Certified",
              desc: "Direct refinery batch testing",
            },
            {
              icon: <LuGauge size={18} />,
              title: "Legal Metrology Flow Meters",
              desc: "Tamper-proof digital encoders",
            },
            {
              icon: <LuShieldCheck size={18} />,
              title: "PESO Certified Fleet",
              desc: "Industrial safety compliance",
            },
            {
              icon: <LuHeadphones size={18} />,
              title: "24/7 Dedicated Ops Desk",
              desc: "+91 120 499 8200",
            },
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

        {showAddModal && (
          <div
            className="modal fade show d-block torvix-modal-backdrop"
            tabIndex="-1"
            role="dialog"
            onClick={() => setShowAddModal(false)}
          >
            <div
              className="modal-dialog modal-dialog-centered modal-dialog-scrollable"
              role="document"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
                <div className="modal-header bg-light border-bottom p-3 justify-content-between">
                  <div>
                    <h5 className="dash-card-heading mb-0">
                      Add Delivery Location
                    </h5>
                    <div className="dash-stat-sub fz-12">
                      Register a new depot or industrial yard
                    </div>
                  </div>
                  <button
                    type="button"
                    className="fp-view-btn p-2 d-inline-flex align-items-center justify-content-center"
                    onClick={() => setShowAddModal(false)}
                    aria-label="Close"
                  >
                    <LuX size={16} />
                  </button>
                </div>

                <form onSubmit={handleAddLocation}>
                  <div className="modal-body p-3 d-flex flex-column gap-3">
                    <div>
                      <label className="form-label dash-stat-label">
                        Yard / Depot Name
                      </label>
                      <input
                        type="text"
                        className="form-control dash-select"
                        placeholder="e.g. Faridabad Logistics Park"
                        value={newLoc.name}
                        onChange={(e) =>
                          setNewLoc({ ...newLoc, name: e.target.value })
                        }
                        required
                      />
                    </div>
                    <div>
                      <label className="form-label dash-stat-label">
                        Full Delivery Address
                      </label>
                      <textarea
                        rows="2"
                        className="form-control dash-select"
                        placeholder="Plot / Sector, Industrial Area, City, State, PIN"
                        value={newLoc.address}
                        onChange={(e) =>
                          setNewLoc({ ...newLoc, address: e.target.value })
                        }
                        required
                      ></textarea>
                    </div>
                    <div className="row">
                      <div className="col-12 col-sm-6">
                        <label className="form-label dash-stat-label">
                          Yard Officer Name
                        </label>
                        <input
                          type="text"
                          className="form-control dash-select"
                          placeholder="e.g. Amit Sharma"
                          value={newLoc.officer}
                          onChange={(e) =>
                            setNewLoc({ ...newLoc, officer: e.target.value })
                          }
                          required
                        />
                      </div>

                      <div className="col-12 col-sm-6">
                        <label className="form-label dash-stat-label">
                          Officer Phone
                        </label>
                        <input
                          type="tel"
                          className="form-control dash-select"
                          placeholder="+91 98110 00000"
                          value={newLoc.phone}
                          onChange={(e) =>
                            setNewLoc({ ...newLoc, phone: e.target.value })
                          }
                          required
                        />
                      </div>
                      
                    </div>
                    <div>
                      <label className="form-label dash-stat-label">
                        Tanker Access / Coupling
                      </label>
                      <input
                        type="text"
                        className="form-control dash-select"
                        value={newLoc.access}
                        onChange={(e) =>
                          setNewLoc({ ...newLoc, access: e.target.value })
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="modal-footer bg-light border-top p-3 d-flex justify-content-between gap-2">
                    <button
                      type="button"
                      className="fp-view-btn py-3 fz-14 flex-grow-1"
                      onClick={() => setShowAddModal(false)}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="dash-add-btn py-3 fz-14  border-0 flex-grow-1"
                    >
                      {editingId ? 'Update Location' : 'Save Location'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DeliveryLocations;
