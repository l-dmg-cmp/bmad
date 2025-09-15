import React from 'react';
import { useForm } from 'react-hook-form';
import { Business } from '../../types';
import Button from '../atoms/Button';
import Input from '../atoms/Input';

type BusinessFormData = Omit<Business, 'id'>;

interface BusinessProfileFormProps {
  onSubmit: (data: BusinessFormData) => void;
  initialData?: Business;
  isSubmitting: boolean;
}

const BusinessProfileForm: React.FC<BusinessProfileFormProps> = ({ onSubmit, initialData, isSubmitting }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<BusinessFormData>({
    defaultValues: initialData,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Input
        id="name"
        label="Business Name"
        {...register('name', { required: 'Business name is required' })}
        error={errors.name?.message}
      />
      
      <div>
        <label htmlFor="bio" className="block text-sm font-medium text-navy mb-2">
          About the Company
        </label>
        <textarea
          id="bio"
          {...register('bio', { required: 'A short bio is required' })}
          rows={4}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="What does your company do?"
        />
        {errors.bio && (
          <p className="mt-1 text-sm text-red-600">{errors.bio.message}</p>
        )}
      </div>

      <Input
        id="location"
        label="Location"
        {...register('location', { required: 'Location is required' })}
        error={errors.location?.message}
        placeholder="e.g., San Francisco, CA"
      />

      <Input
        id="profilePicture"
        label="Logo URL"
        {...register('profilePicture')}
        error={errors.profilePicture?.message}
        placeholder="https://your-company.com/logo.png"
      />

      <div className="pt-4">
        <Button type="submit" variant="primary" isLoading={isSubmitting} className="w-full">
          {isSubmitting ? 'Saving...' : 'Save Profile'}
        </Button>
      </div>
    </form>
  );
};

export default BusinessProfileForm;