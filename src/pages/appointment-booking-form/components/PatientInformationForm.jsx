import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PatientInformationForm = ({ formData, onFormChange, errors, onValidation }) => {
  const [localErrors, setLocalErrors] = useState({});

  const appointmentReasons = [
    { value: 'routine-checkup', label: 'Routine Checkup' },
    { value: 'follow-up', label: 'Follow-up Visit' },
    { value: 'new-patient', label: 'New Patient Consultation' },
    { value: 'symptoms', label: 'Specific Symptoms' },
    { value: 'preventive', label: 'Preventive Care' },
    { value: 'other', label: 'Other' }
  ];

  const validateField = (name, value) => {
    let error = '';
    
    switch (name) {
      case 'fullName':
        if (!value?.trim()) {
          error = 'Full name is required';
        } else if (value?.trim()?.length < 2) {
          error = 'Name must be at least 2 characters';
        }
        break;
        
      case 'email':
        if (!value?.trim()) {
          error = 'Email address is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(value)) {
          error = 'Please enter a valid email address';
        }
        break;
        
      case 'phone':
        if (!value?.trim()) {
          error = 'Phone number is required';
        } else if (!/^\(\d{3}\) \d{3}-\d{4}$/?.test(value)) {
          error = 'Please enter a valid phone number';
        }
        break;
        
      case 'reason':
        if (!value) {
          error = 'Please select an appointment reason';
        }
        break;
        
      case 'reasonOther':
        if (formData?.reason === 'other' && !value?.trim()) {
          error = 'Please specify the reason for your appointment';
        }
        break;
        
      default:
        break;
    }
    
    return error;
  };

  const formatPhoneNumber = (value) => {
    const numbers = value?.replace(/\D/g, '');
    if (numbers?.length <= 3) return numbers;
    if (numbers?.length <= 6) return `(${numbers?.slice(0, 3)}) ${numbers?.slice(3)}`;
    return `(${numbers?.slice(0, 3)}) ${numbers?.slice(3, 6)}-${numbers?.slice(6, 10)}`;
  };

  const handleInputChange = (name, value) => {
    let processedValue = value;
    
    if (name === 'phone') {
      processedValue = formatPhoneNumber(value);
    }
    
    let error = validateField(name, processedValue);
    
    setLocalErrors(prev => ({
      ...prev,
      [name]: error
    }));
    
    onFormChange(name, processedValue);
    
    // Validate form completeness
    const updatedFormData = { ...formData, [name]: processedValue };
    const allErrors = { ...localErrors, [name]: error };
    
    const isFormValid = Object.values(allErrors)?.every(err => !err) &&
                       updatedFormData?.fullName &&
                       updatedFormData?.email &&
                       updatedFormData?.phone &&
                       updatedFormData?.reason &&
                       (updatedFormData?.reason !== 'other' || updatedFormData?.reasonOther);
    
    onValidation(isFormValid);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-foreground mb-2">Patient Information</h2>
        <p className="text-sm text-muted-foreground mb-6">
          Please provide your details to complete the appointment booking.
        </p>
      </div>
      <div className="space-y-4">
        <Input
          label="Full Name"
          type="text"
          placeholder="Enter your full name"
          value={formData?.fullName || ''}
          onChange={(e) => handleInputChange('fullName', e?.target?.value)}
          error={localErrors?.fullName || errors?.fullName}
          required
        />

        <Input
          label="Email Address"
          type="email"
          placeholder="Enter your email address"
          value={formData?.email || ''}
          onChange={(e) => handleInputChange('email', e?.target?.value)}
          error={localErrors?.email || errors?.email}
          description="We'll send appointment confirmation to this email"
          required
        />

        <Input
          label="Phone Number"
          type="tel"
          placeholder="(555) 123-4567"
          value={formData?.phone || ''}
          onChange={(e) => handleInputChange('phone', e?.target?.value)}
          error={localErrors?.phone || errors?.phone}
          description="We may call to confirm your appointment"
          required
        />

        <Select
          label="Reason for Appointment"
          placeholder="Select appointment reason"
          options={appointmentReasons}
          value={formData?.reason || ''}
          onChange={(value) => handleInputChange('reason', value)}
          error={localErrors?.reason || errors?.reason}
          required
        />

        {formData?.reason === 'other' && (
          <Input
            label="Please Specify"
            type="text"
            placeholder="Describe the reason for your appointment"
            value={formData?.reasonOther || ''}
            onChange={(e) => handleInputChange('reasonOther', e?.target?.value)}
            error={localErrors?.reasonOther || errors?.reasonOther}
            description="Please provide details about your appointment needs"
            required
          />
        )}
      </div>
      <div className="bg-accent rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0 w-5 h-5 bg-primary rounded-full flex items-center justify-center mt-0.5">
            <span className="text-xs text-primary-foreground font-bold">i</span>
          </div>
          <div>
            <h4 className="text-sm font-medium text-foreground mb-1">Important Information</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Please arrive 15 minutes before your appointment time</li>
              <li>• Bring a valid ID and insurance card</li>
              <li>• You can reschedule up to 24 hours in advance</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientInformationForm;