import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useCreateBusiness } from '../hooks/useBusiness';
import { CreateBusinessData } from '../api/services/businessService';

const CreateBusinessProfilePage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<CreateBusinessData>();
  const createBusiness = useCreateBusiness();

  const onSubmit: SubmitHandler<CreateBusinessData> = data => {
    createBusiness.mutate(data);
  };

  return (
    <div>
      <h1>Create Business Profile</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="name">Name</label>
          <input id="name" {...register('name', { required: 'Name is required' })} />
          {errors.name && <span>{errors.name.message}</span>}
        </div>
        <div>
          <label htmlFor="bio">Bio</label>
          <textarea id="bio" {...register('bio', { required: 'Bio is required' })} />
          {errors.bio && <span>{errors.bio.message}</span>}
        </div>
        <div>
          <label htmlFor="location">Location</label>
          <input id="location" {...register('location', { required: 'Location is required' })} />
          {errors.location && <span>{errors.location.message}</span>}
        </div>
        <button type="submit" disabled={createBusiness.isLoading}>
          {createBusiness.isLoading ? 'Creating...' : 'Create Profile'}
        </button>
        {createBusiness.isError && <div>Error creating profile</div>}
      </form>
    </div>
  );
};

export default CreateBusinessProfilePage;