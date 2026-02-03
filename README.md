# Purchase Order Form - React Assessment

A comprehensive React-based Purchase Order form application built with React, Vite, Bootstrap, and modern validation techniques.

## Project Overview

This project implements a fully functional Purchase Order form with the following features:
- Purchase Order Details management
- Talent/Employee Selection with REQ management
- Real-time form validation
- Responsive design using Bootstrap
- Read-only submission view
- Form reset functionality

## Features

### Purchase Order Details Section
- **Client Name**: Single selection dropdown (mandatory)
- **Purchase Order Type**: Group or Individual PO selection (mandatory)
- **Purchase Order Number**: Alphanumeric text input (mandatory)
- **Received On**: Date picker input (mandatory)
- **Received From**: Name and Email fields (mandatory)
- **PO Start Date**: Date picker (mandatory)
- **PO End Date**: Date picker with validation against start date (mandatory)
- **Budget**: Numeric input (max 5 digits, mandatory)
- **Currency**: Dropdown selector (USD, EUR, GBP, INR)

### Talent Details Section
- **Job Title/REQ Name**: Dynamic dropdown based on selected client (mandatory)
- **REQ ID/Assignment ID**: Auto-filled based on job title selection (mandatory)
- **Talents Listing**: Checkbox selection with talent name and email
- **REQ Section Management**:
  - Individual PO: Allows selection of exactly one talent
  - Group PO: Requires selection of at least two talents per REQ
  - "Add Another" button visible only for Group PO type
  - Remove section button for multiple sections

### Form Validation
- All mandatory fields are validated before submission
- Email format validation for received from email
- Budget numeric format validation (5 digits maximum)
- Date range validation (PO End Date cannot be before PO Start Date)
- Talent selection count validation based on PO type
- Real-time error message display
- Error clearing when user modifies field

### Form Behavior
- Form submission displays all data in read-only mode
- Edit button allows users to modify submitted data
- Reset button clears entire form for fresh submission
- Form state is preserved until explicitly reset

## Tech Stack

- **React 18**: Modern React with functional components and hooks
- **Vite**: Fast build tool and development server
- **Bootstrap 5**: Responsive CSS framework
- **React DatePicker**: Date input component with validation
- **HTML5**: Semantic markup
- **CSS3**: Custom styling with responsive design

## Project Structure

```
src/
├── components/
│   ├── PurchaseOrderForm.jsx          # Main form component
│   └── PurchaseOrderForm.css          # Form styling
├── App.jsx                             # Main App component
├── App.css                             # App styling
├── main.jsx                            # React entry point
├── index.css                           # Global styles
└── assets/                             # Static assets
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps to Run

1. **Clone or Navigate to Project Directory**
   ```bash
   cd d:\Projects\Ownai
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```
   
   Or if dependencies are already installed, skip to step 3.

3. **Install Additional Packages** (if needed)
   ```bash
   npm install bootstrap react-datepicker
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Access the Application**
   - Open your browser and navigate to `http://localhost:5173/`
   - The development server will automatically reload on code changes

## Available Scripts

```bash
# Start development server with hot module reload
npm run dev

# Build optimized production bundle
npm run build

# Preview production build locally
npm run preview

# Lint code (if ESLint is configured)
npm run lint
```

## Form Usage Guide

### Filling Out the Form

1. **Select Client Name**
   - Choose from available clients in the dropdown
   - This populates available Job Titles

2. **Select Purchase Order Type**
   - Choose between "Group PO" (multiple talents) or "Individual PO" (single talent)

3. **Enter Purchase Order Details**
   - Fill in PO Number with alphanumeric characters
   - Select Received On date
   - Enter Received From contact information
   - Select PO Start and End dates (End date must be after Start date)
   - Enter Budget amount (numeric, max 5 digits)
   - Select currency

4. **Select Talents** (REQ Section)
   - Select a Job Title from the dropdown
   - REQ ID auto-fills based on selection
   - Check talent names to select them
   - For Individual PO: Select exactly 1 talent
   - For Group PO: Select at least 2 talents per REQ, use "Add Another" to add more REQs

5. **Submit or Reset**
   - Click "Submit" to save and view read-only summary
   - Click "Reset" to clear the form and start over
   - In read-only view, click "Edit Form" to make changes

### Validation Rules

| Field | Rule |
|-------|------|
| Client Name | Required dropdown selection |
| PO Type | Required dropdown selection |
| PO Number | Required alphanumeric input |
| Received On | Required date selection |
| Received From Name | Required text input |
| Received From Email | Required valid email format |
| PO Start Date | Required date selection |
| PO End Date | Required, must be after start date |
| Budget | Required, numeric only, max 5 digits |
| Job Title | Required dropdown selection |
| Talents | Individual: exactly 1, Group: minimum 2 per REQ |

## Mock Data

The form includes mock data for:
- **Clients**: Acme Corporation, Tech Solutions Inc, Global Services Ltd
- **Job Titles**: Dynamically populated based on client selection
- **Talents**: Multiple talents per REQ with name and email information

This mock data can be replaced with API calls in production.

## Component Structure

### PurchaseOrderForm
Main component managing:
- Form state (PO details, talent sections)
- Validation logic
- Form submission and reset
- Conditional rendering (form vs read-only view)

### TalentSection
Sub-component for each REQ section managing:
- Job title dropdown
- REQ ID display
- Talent selection checkboxes
- Section removal functionality

### SubmittedFormView
Read-only display component showing:
- All submitted form data
- Formatted date displays
- Selected talents information
- Edit button to return to form

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Considerations

- React functional components with hooks for optimal re-rendering
- Conditional rendering to minimize DOM elements
- Efficient state management to avoid unnecessary updates
- Bootstrap CSS for lightweight responsive design
- Vite for fast development and optimized builds

## Accessibility Features

- Semantic HTML markup
- Form labels with required field indicators
- Error messages linked to form fields
- Keyboard navigation support
- Bootstrap accessibility features

## Testing Recommendations

1. **Manual Testing Checklist**:
   - [ ] All required fields show validation errors when empty
   - [ ] Email validation works for invalid formats
   - [ ] Budget only accepts numeric input
   - [ ] PO End Date cannot be before Start Date
   - [ ] Individual PO requires exactly 1 talent
   - [ ] Group PO requires at least 2 talents per REQ
   - [ ] "Add Another" button appears only for Group PO
   - [ ] Form resets properly
   - [ ] Read-only view displays all submitted data
   - [ ] Responsive design works on mobile devices

2. **Console Testing**:
   - Submit form to see logged data in browser console
   - Check for any React warnings or errors

## Future Enhancements

- Integration with backend API for real talent and client data
- Advanced talent filtering and search
- Multiple currency support with conversion
- Bulk import/export functionality
- Role-based access control
- Audit trail and version history
- Email notifications on form submission
- PDF export functionality
- Advanced reporting and analytics

## Troubleshooting

### Common Issues

**Issue**: Port 5173 is already in use
```bash
# Use a different port
npm run dev -- --port 3000
```

**Issue**: Bootstrap styles not loading
- Ensure `bootstrap` is installed: `npm install bootstrap`
- Check that import is in `main.jsx`

**Issue**: Date picker not working
- Ensure `react-datepicker` is installed: `npm install react-datepicker`
- Check CSS import in component

**Issue**: Form not resetting properly
- Clear browser cache and reload
- Check browser developer tools for console errors

## Code Quality & Best Practices

- **Functional Components**: All components use React functional components with hooks
- **State Management**: React hooks (useState) for local state management
- **Code Organization**: Modular component structure with single responsibility
- **Comments**: Comprehensive JSDoc comments for main functions
- **Naming Conventions**: Clear, descriptive variable and function names
- **CSS Organization**: Scoped CSS with responsive design patterns
- **Error Handling**: Graceful error handling with user-friendly messages
- **Validation**: Comprehensive client-side validation with clear feedback

## Implementation Highlights

### React Best Practices
- Uses only functional components with React hooks (useState)
- Proper state management with no unnecessary re-renders
- Component composition for reusability and maintainability
- Clear separation of concerns between form logic and display

### Form Validation
- Comprehensive client-side validation
- Real-time error feedback as user types
- Validation rules enforced before submission
- Clear error messages for each field

### Responsive Design
- Mobile-first approach with Bootstrap
- Proper grid layout with col-md-* classes
- Responsive form controls and buttons
- Optimized for all screen sizes

### Accessibility
- Semantic HTML labels for all form inputs
- ARIA-compatible error messages
- Keyboard navigation support
- Sufficient color contrast ratios

## License

This project is created as part of a React Assessment and can be used for educational purposes.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review browser console for error messages
3. Verify all dependencies are installed correctly
4. Check that Node.js version is v14 or higher

---

**Created**: February 2026  
**Version**: 1.0.0
