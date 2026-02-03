import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './PurchaseOrderForm.css';

/**
 * PurchaseOrderForm Component
 * Manages Purchase Order form with multiple sections including PO details, talents, and validation
 */
const PurchaseOrderForm = () => {
  // State for form submission view
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  // State for Purchase Order Details
  const [poDetails, setPoDetails] = useState({
    clientName: '',
    poType: '',
    poNo: '',
    receivedOn: null,
    receivedFromName: '',
    receivedFromEmail: '',
    poStartDate: null,
    poEndDate: null,
    budget: '',
    currency: 'USD'
  });

  // State for Talent Sections
  const [talentSections, setTalentSections] = useState([
    {
      id: 1,
      jobTitle: '',
      reqId: '',
      selectedTalents: {}
    }
  ]);

  // State for validation errors
  const [errors, setErrors] = useState({});

  // Mock data for dropdowns
  const clients = [
    { value: 'client1', label: 'Acme Corporation' },
    { value: 'client2', label: 'Tech Solutions Inc' },
    { value: 'client3', label: 'Global Services Ltd' }
  ];

  const poTypes = [
    { value: 'group', label: 'Group PO' },
    { value: 'individual', label: 'Individual PO' }
  ];

  // Mock data for Job Titles based on client (would normally come from API)
  const jobTitlesByClient = {
    client1: [
      { value: 'req1', label: 'Senior React Developer' },
      { value: 'req2', label: 'Backend Engineer' },
      { value: 'req3', label: 'DevOps Engineer' }
    ],
    client2: [
      { value: 'req4', label: 'UI/UX Designer' },
      { value: 'req5', label: 'Full Stack Developer' },
      { value: 'req6', label: 'QA Engineer' }
    ],
    client3: [
      { value: 'req7', label: 'Project Manager' },
      { value: 'req8', label: 'Business Analyst' },
      { value: 'req9', label: 'Solutions Architect' }
    ]
  };

  // Mock data for talents based on REQ
  const talentsByReq = {
    req1: [
      { id: 't1', name: 'John Smith', email: 'john@example.com' },
      { id: 't2', name: 'Sarah Johnson', email: 'sarah@example.com' },
      { id: 't3', name: 'Michael Brown', email: 'michael@example.com' },
      { id: 't4', name: 'Emily Davis', email: 'emily@example.com' }
    ],
    req2: [
      { id: 't5', name: 'David Wilson', email: 'david@example.com' },
      { id: 't6', name: 'Jessica Martinez', email: 'jessica@example.com' },
      { id: 't7', name: 'Robert Garcia', email: 'robert@example.com' }
    ],
    req3: [
      { id: 't8', name: 'Amanda Lee', email: 'amanda@example.com' },
      { id: 't9', name: 'Christopher Taylor', email: 'chris@example.com' },
      { id: 't10', name: 'Lisa Anderson', email: 'lisa@example.com' },
      { id: 't11', name: 'James Thomas', email: 'james@example.com' }
    ],
    req4: [
      { id: 't12', name: 'Rachel White', email: 'rachel@example.com' },
      { id: 't13', name: 'Kevin Harris', email: 'kevin@example.com' }
    ],
    req5: [
      { id: 't14', name: 'Nicole Clark', email: 'nicole@example.com' },
      { id: 't15', name: 'Matthew Lewis', email: 'matthew@example.com' },
      { id: 't16', name: 'Elizabeth Walker', email: 'elizabeth@example.com' }
    ],
    req6: [
      { id: 't17', name: 'Daniel Hall', email: 'daniel@example.com' },
      { id: 't18', name: 'Jennifer Allen', email: 'jennifer@example.com' }
    ],
    req7: [
      { id: 't19', name: 'Charles Young', email: 'charles@example.com' },
      { id: 't20', name: 'Mary King', email: 'mary@example.com' },
      { id: 't21', name: 'Thomas Wright', email: 'thomas@example.com' }
    ],
    req8: [
      { id: 't22', name: 'Patricia Lopez', email: 'patricia@example.com' },
      { id: 't23', name: 'Mark Hill', email: 'mark@example.com' },
      { id: 't24', name: 'Linda Scott', email: 'linda@example.com' }
    ],
    req9: [
      { id: 't25', name: 'Steven Green', email: 'steven@example.com' },
      { id: 't26', name: 'Karen Adams', email: 'karen@example.com' },
      { id: 't27', name: 'Paul Nelson', email: 'paul@example.com' }
    ]
  };

  /**
   * Handle PO Details field changes
   */
  const handlePoDetailsChange = (field, value) => {
    setPoDetails(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  /**
   * Handle talent section field changes
   */
  const handleTalentSectionChange = (sectionId, field, value) => {
    setTalentSections(prev =>
      prev.map(section =>
        section.id === sectionId
          ? { ...section, [field]: value, selectedTalents: field === 'jobTitle' ? {} : section.selectedTalents }
          : section
      )
    );
    const fieldName = `talent_${sectionId}_${field}`;
    if (errors[fieldName]) {
      setErrors(prev => ({
        ...prev,
        [fieldName]: ''
      }));
    }
  };

  /**
   * Handle talent selection toggle
   */
  const handleTalentToggle = (sectionId, talentId) => {
    setTalentSections(prev =>
      prev.map(section =>
        section.id === sectionId
          ? {
              ...section,
              selectedTalents: {
                ...section.selectedTalents,
                [talentId]: !section.selectedTalents[talentId]
              }
            }
          : section
      )
    );
  };

  /**
   * Add another talent section (only for Group PO)
   */
  const handleAddAnotherSection = () => {
    const newId = Math.max(...talentSections.map(s => s.id), 0) + 1;
    setTalentSections(prev => [
      ...prev,
      {
        id: newId,
        jobTitle: '',
        reqId: '',
        selectedTalents: {}
      }
    ]);
  };

  /**
   * Remove a talent section
   */
  const handleRemoveSection = (sectionId) => {
    if (talentSections.length > 1) {
      setTalentSections(prev => prev.filter(section => section.id !== sectionId));
    }
  };

  /**
   * Validate all form fields
   */
  const validateForm = () => {
    const newErrors = {};

    // PO Details Validation
    if (!poDetails.clientName) newErrors.clientName = 'Client Name is required';
    if (!poDetails.poType) newErrors.poType = 'Purchase Order Type is required';
    if (!poDetails.poNo) newErrors.poNo = 'Purchase Order No. is required';
    if (!poDetails.receivedOn) newErrors.receivedOn = 'Received On is required';
    if (!poDetails.receivedFromName) newErrors.receivedFromName = 'Received From Name is required';
    if (!poDetails.receivedFromEmail) {
      newErrors.receivedFromEmail = 'Received From Email is required';
    } else if (!isValidEmail(poDetails.receivedFromEmail)) {
      newErrors.receivedFromEmail = 'Invalid email format';
    }
    if (!poDetails.poStartDate) newErrors.poStartDate = 'PO Start Date is required';
    if (!poDetails.poEndDate) newErrors.poEndDate = 'PO End Date is required';
    if (poDetails.poStartDate && poDetails.poEndDate && poDetails.poEndDate < poDetails.poStartDate) {
      newErrors.poEndDate = 'PO End Date cannot be before PO Start Date';
    }
    if (!poDetails.budget) newErrors.budget = 'Budget is required';
    else if (!/^\d{1,5}$/.test(poDetails.budget)) {
      newErrors.budget = 'Budget must be numeric with maximum 5 digits';
    }

    // Talent Sections Validation
    talentSections.forEach(section => {
      if (!section.jobTitle) {
        newErrors[`talent_${section.id}_jobTitle`] = 'Job Title is required';
      }
      if (!section.reqId) {
        newErrors[`talent_${section.id}_reqId`] = 'REQ ID is required';
      }

      const selectedCount = Object.values(section.selectedTalents).filter(Boolean).length;

      if (poDetails.poType === 'individual') {
        if (selectedCount !== 1) {
          newErrors[`talent_${section.id}_talents`] = 'Please select exactly one talent';
        }
      } else if (poDetails.poType === 'group') {
        if (selectedCount < 2) {
          newErrors[`talent_${section.id}_talents`] = 'Please select at least two talents';
        }
      }
    });

    // For Group PO, at least one section must have talents
    if (poDetails.poType === 'group' && talentSections.length === 0) {
      newErrors.talentSections = 'At least one REQ section with talents is required for Group PO';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Validate email format
   */
  const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  /**
   * Handle form submission
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      // Prepare data for display
      const formData = {
        poDetails,
        talentSections: talentSections.map(section => ({
          ...section,
          selectedTalentsList: section.selectedTalents
        }))
      };

      setSubmittedData(formData);
      setIsSubmitted(true);

      // Log to console
      console.log('Form Submitted Successfully:', formData);
    }
  };

  /**
   * Handle form reset
   */
  const handleReset = () => {
    setPoDetails({
      clientName: '',
      poType: '',
      poNo: '',
      receivedOn: null,
      receivedFromName: '',
      receivedFromEmail: '',
      poStartDate: null,
      poEndDate: null,
      budget: '',
      currency: 'USD'
    });
    setTalentSections([
      {
        id: 1,
        jobTitle: '',
        reqId: '',
        selectedTalents: {}
      }
    ]);
    setErrors({});
    setIsSubmitted(false);
    setSubmittedData(null);
  };

  // Get available job titles for current client
  const availableJobTitles = poDetails.clientName ? jobTitlesByClient[poDetails.clientName] || [] : [];

  // If form is submitted, show read-only view
  if (isSubmitted && submittedData) {
    return <SubmittedFormView data={submittedData} onEdit={handleReset} />;
  }

  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h2 className="mb-0">Purchase Order Form</h2>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {/* Purchase Order Details Section */}
            <div className="form-section mb-4">
              <h4 className="section-title">Purchase Order Details</h4>
              <div className="row">
                {/* Client Name */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Client Name <span className="required">*</span>
                  </label>
                  <select
                    className={`form-select ${errors.clientName ? 'is-invalid' : ''}`}
                    value={poDetails.clientName}
                    onChange={(e) => handlePoDetailsChange('clientName', e.target.value)}
                  >
                    <option value="">-- Select Client --</option>
                    {clients.map(client => (
                      <option key={client.value} value={client.value}>
                        {client.label}
                      </option>
                    ))}
                  </select>
                  {errors.clientName && <div className="invalid-feedback d-block">{errors.clientName}</div>}
                </div>

                {/* PO Type */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Purchase Order Type <span className="required">*</span>
                  </label>
                  <select
                    className={`form-select ${errors.poType ? 'is-invalid' : ''}`}
                    value={poDetails.poType}
                    onChange={(e) => handlePoDetailsChange('poType', e.target.value)}
                  >
                    <option value="">-- Select PO Type --</option>
                    {poTypes.map(type => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                  {errors.poType && <div className="invalid-feedback d-block">{errors.poType}</div>}
                </div>

                {/* PO Number */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Purchase Order No. <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.poNo ? 'is-invalid' : ''}`}
                    value={poDetails.poNo}
                    onChange={(e) => handlePoDetailsChange('poNo', e.target.value)}
                    placeholder="Enter PO Number"
                  />
                  {errors.poNo && <div className="invalid-feedback d-block">{errors.poNo}</div>}
                </div>

                {/* Received On */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Received On <span className="required">*</span>
                  </label>
                  <DatePicker
                    selected={poDetails.receivedOn}
                    onChange={(date) => handlePoDetailsChange('receivedOn', date)}
                    className={`form-control ${errors.receivedOn ? 'is-invalid' : ''}`}
                    placeholderText="Select Date"
                    dateFormat="yyyy-MM-dd"
                  />
                  {errors.receivedOn && <div className="invalid-feedback d-block">{errors.receivedOn}</div>}
                </div>

                {/* Received From - Name */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Received From - Name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.receivedFromName ? 'is-invalid' : ''}`}
                    value={poDetails.receivedFromName}
                    onChange={(e) => handlePoDetailsChange('receivedFromName', e.target.value)}
                    placeholder="Enter Name"
                  />
                  {errors.receivedFromName && <div className="invalid-feedback d-block">{errors.receivedFromName}</div>}
                </div>

                {/* Received From - Email */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    Received From - Email <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    className={`form-control ${errors.receivedFromEmail ? 'is-invalid' : ''}`}
                    value={poDetails.receivedFromEmail}
                    onChange={(e) => handlePoDetailsChange('receivedFromEmail', e.target.value)}
                    placeholder="Enter Email"
                  />
                  {errors.receivedFromEmail && <div className="invalid-feedback d-block">{errors.receivedFromEmail}</div>}
                </div>

                {/* PO Start Date */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    PO Start Date <span className="required">*</span>
                  </label>
                  <DatePicker
                    selected={poDetails.poStartDate}
                    onChange={(date) => handlePoDetailsChange('poStartDate', date)}
                    className={`form-control ${errors.poStartDate ? 'is-invalid' : ''}`}
                    placeholderText="Select Date"
                    dateFormat="yyyy-MM-dd"
                  />
                  {errors.poStartDate && <div className="invalid-feedback d-block">{errors.poStartDate}</div>}
                </div>

                {/* PO End Date */}
                <div className="col-md-6 mb-3">
                  <label className="form-label">
                    PO End Date <span className="required">*</span>
                  </label>
                  <DatePicker
                    selected={poDetails.poEndDate}
                    onChange={(date) => handlePoDetailsChange('poEndDate', date)}
                    className={`form-control ${errors.poEndDate ? 'is-invalid' : ''}`}
                    placeholderText="Select Date"
                    dateFormat="yyyy-MM-dd"
                    minDate={poDetails.poStartDate}
                  />
                  {errors.poEndDate && <div className="invalid-feedback d-block">{errors.poEndDate}</div>}
                </div>

                {/* Budget */}
                <div className="col-md-4 mb-3">
                  <label className="form-label">
                    Budget <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.budget ? 'is-invalid' : ''}`}
                    value={poDetails.budget}
                    onChange={(e) => handlePoDetailsChange('budget', e.target.value.replace(/\D/g, ''))}
                    placeholder="0"
                    maxLength="5"
                  />
                  {errors.budget && <div className="invalid-feedback d-block">{errors.budget}</div>}
                </div>

                {/* Currency */}
                <div className="col-md-2 mb-3">
                  <label className="form-label">Currency</label>
                  <select
                    className="form-select"
                    value={poDetails.currency}
                    onChange={(e) => handlePoDetailsChange('currency', e.target.value)}
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                    <option value="INR">INR</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Talent Details Section */}
            <div className="form-section mb-4">
              <h4 className="section-title">Talent Details</h4>

              {/* Render talent sections */}
              {talentSections.map((section, index) => (
                <TalentSection
                  key={section.id}
                  section={section}
                  sectionIndex={index}
                  totalSections={talentSections.length}
                  availableJobTitles={availableJobTitles}
                  poType={poDetails.poType}
                  talents={talentsByReq[section.jobTitle] || []}
                  errors={errors}
                  onJobTitleChange={(value) => {
                    const selectedJobTitle = availableJobTitles.find(jt => jt.value === value);
                    handleTalentSectionChange(section.id, 'jobTitle', value);
                    handleTalentSectionChange(section.id, 'reqId', selectedJobTitle ? `${selectedJobTitle.value}-${section.id}` : '');
                  }}
                  onTalentToggle={(talentId) => handleTalentToggle(section.id, talentId)}
                  onRemove={() => handleRemoveSection(section.id)}
                />
              ))}

              {/* Add Another button - only visible for Group PO */}
              {poDetails.poType === 'group' && (
                <button
                  type="button"
                  className="btn btn-outline-primary mt-3"
                  onClick={handleAddAnotherSection}
                >
                  + Add Another
                </button>
              )}
            </div>

            {/* Form Actions */}
            <div className="form-actions">
              <button type="submit" className="btn btn-primary btn-lg">
                Submit
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-lg ms-2"
                onClick={handleReset}
              >
                Reset
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

/**
 * TalentSection Component - Represents a single REQ/Job Title section
 */
const TalentSection = ({
  section,
  sectionIndex,
  totalSections,
  availableJobTitles,
  poType,
  talents,
  errors,
  onJobTitleChange,
  onTalentToggle,
  onRemove
}) => {
  return (
    <div className="talent-section card mb-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5>REQ Section {sectionIndex + 1}</h5>
          {totalSections > 1 && (
            <button
              type="button"
              className="btn btn-sm btn-danger"
              onClick={onRemove}
              title="Remove this section"
            >
              ✕ Remove
            </button>
          )}
        </div>

        <div className="row">
          {/* Job Title */}
          <div className="col-md-6 mb-3">
            <label className="form-label">
              Job Title / REQ Name <span className="required">*</span>
            </label>
            <select
              className={`form-select ${errors[`talent_${section.id}_jobTitle`] ? 'is-invalid' : ''}`}
              value={section.jobTitle}
              onChange={(e) => onJobTitleChange(e.target.value)}
            >
              <option value="">-- Select Job Title --</option>
              {availableJobTitles.map(job => (
                <option key={job.value} value={job.value}>
                  {job.label}
                </option>
              ))}
            </select>
            {errors[`talent_${section.id}_jobTitle`] && (
              <div className="invalid-feedback d-block">{errors[`talent_${section.id}_jobTitle`]}</div>
            )}
          </div>

          {/* REQ ID */}
          <div className="col-md-6 mb-3">
            <label className="form-label">
              REQ ID / Assignment ID <span className="required">*</span>
            </label>
            <input
              type="text"
              className={`form-control ${errors[`talent_${section.id}_reqId`] ? 'is-invalid' : ''}`}
              value={section.reqId}
              readOnly
              placeholder="Auto-filled"
            />
            {errors[`talent_${section.id}_reqId`] && (
              <div className="invalid-feedback d-block">{errors[`talent_${section.id}_reqId`]}</div>
            )}
          </div>
        </div>

        {/* Talents List */}
        {talents.length > 0 && (
          <div className="talents-list mt-3">
            <label className="form-label">
              Select Talents {poType === 'individual' ? '(One)' : '(Minimum Two for Group PO)'} <span className="required">*</span>
            </label>
            <div className={`alert alert-warning ${errors[`talent_${section.id}_talents`] ? '' : 'd-none'}`} role="alert">
              {errors[`talent_${section.id}_talents`]}
            </div>
            <div className="talent-checkboxes">
              {talents.map(talent => (
                <div key={talent.id} className="form-check talent-item">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id={`talent_${section.id}_${talent.id}`}
                    checked={section.selectedTalents[talent.id] || false}
                    onChange={() => onTalentToggle(talent.id)}
                  />
                  <label className="form-check-label" htmlFor={`talent_${section.id}_${talent.id}`}>
                    <strong>{talent.name}</strong> - {talent.email}
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        {talents.length === 0 && section.jobTitle && (
          <div className="alert alert-info mt-3">
            No talents available for this REQ. Please select a different job title.
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * SubmittedFormView Component - Displays submitted form data in read-only mode
 */
const SubmittedFormView = ({ data, onEdit }) => {
  return (
    <div className="container mt-5 mb-5">
      <div className="card shadow">
        <div className="card-header bg-success text-white">
          <h2 className="mb-0">Purchase Order - Submitted Successfully</h2>
        </div>
        <div className="card-body">
          <div className="alert alert-success" role="alert">
            <strong>✓ Form submitted successfully!</strong> Your purchase order has been saved.
          </div>

          {/* PO Details - Read Only */}
          <div className="form-section mb-4">
            <h4 className="section-title">Purchase Order Details</h4>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">Client Name:</label>
                <p className="text-muted">{data.poDetails.clientName}</p>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">Purchase Order Type:</label>
                <p className="text-muted">{data.poDetails.poType === 'group' ? 'Group PO' : 'Individual PO'}</p>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">Purchase Order No.:</label>
                <p className="text-muted">{data.poDetails.poNo}</p>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">Received On:</label>
                <p className="text-muted">{data.poDetails.receivedOn?.toLocaleDateString()}</p>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">Received From - Name:</label>
                <p className="text-muted">{data.poDetails.receivedFromName}</p>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">Received From - Email:</label>
                <p className="text-muted">{data.poDetails.receivedFromEmail}</p>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">PO Start Date:</label>
                <p className="text-muted">{data.poDetails.poStartDate?.toLocaleDateString()}</p>
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label fw-bold">PO End Date:</label>
                <p className="text-muted">{data.poDetails.poEndDate?.toLocaleDateString()}</p>
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label fw-bold">Budget:</label>
                <p className="text-muted">{data.poDetails.budget} {data.poDetails.currency}</p>
              </div>
            </div>
          </div>

          {/* Talent Details - Read Only */}
          <div className="form-section mb-4">
            <h4 className="section-title">Talent Details</h4>
            {data.talentSections.map((section, index) => (
              <div key={section.id} className="card mb-3">
                <div className="card-body">
                  <h5>REQ Section {index + 1}</h5>
                  <div className="row mb-3">
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Job Title:</label>
                      <p className="text-muted">{section.jobTitle}</p>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold">REQ ID:</label>
                      <p className="text-muted">{section.reqId}</p>
                    </div>
                  </div>
                  <label className="form-label fw-bold">Selected Talents:</label>
                  <ul className="list-unstyled">
                    {Object.entries(section.selectedTalentsList).map(([talentId, isSelected]) =>
                      isSelected ? (
                        <li key={talentId} className="mb-2">
                          <span className="badge bg-info">✓</span> Talent ID: {talentId}
                        </li>
                      ) : null
                    )}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Form Actions */}
          <div className="form-actions">
            <button
              type="button"
              className="btn btn-primary btn-lg"
              onClick={onEdit}
            >
              Edit Form
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PurchaseOrderForm;
