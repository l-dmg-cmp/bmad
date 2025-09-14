import React from 'react';
import { useForm } from 'react-hook-form';
import { BusinessProfile } from '../../api/business';
import Button from '../atoms/Button';
import Input from '../atoms/Input';

interface BusinessProfileFormProps {
  onSubmit: (data: Omit<BusinessProfile, 'id'>) => void;
  initialData?: BusinessProfile;
  isSubmitting: boolean;
}

const BusinessProfileForm: React.FC<BusinessProfileFormProps> = ({ onSubmit, initialData, isSubmitting }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<Omit<BusinessProfile, 'id'>>({
    defaultValues: initialData,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        id="name"
        label="Business Name"
        {...register('name', { required: 'Business name is required' })}
        error={errors.name?.message}
      />

      {/* Add other form fields for the business profile here */}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Save Profile'}
      </Button>
    </form>
  );
};

export default BusinessProfileForm;