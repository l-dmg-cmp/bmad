import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { useCreateDeveloper } from '../hooks/useDeveloper';
import { CreateDeveloperData } from '../api/services/developerService';

const CreateDeveloperProfilePage: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<CreateDeveloperData>();
  const createDeveloper = useCreateDeveloper();

  const onSubmit: SubmitHandler<CreateDeveloperData> = data => {
    createDeveloper.mutate(data);
  };

  return (
    <div>
      <h1>Create Developer Profile</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="name">Name</label>
          <input id="name" {...register('name', { required: 'Name is required' })} />
          {errors.name && <span>{errors.name.message}</span>}
        </div>
        <div>
          <label htmlFor="title">Title</label>
          <input id="title" {...register('title', { required: 'Title is required' })} />
          {errors.title && <span>{errors.title.message}</span>}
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
        <button type="submit" disabled={createDeveloper.isLoading}>
          {createDeveloper.isLoading ? 'Creating...' : 'Create Profile'}
        </button>
        {createDeveloper.isError && <div>Error creating profile</div>}
      </form>
    </div>
  );
};

export default CreateDeveloperProfilePage;