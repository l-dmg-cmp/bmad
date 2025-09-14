import React, { useState, useEffect } from 'react';
import { adminService } from '../../api/services/adminService';
import { Specialty } from '../../types/specialty';

const SpecialtyManager: React.FC = () => {
  const [specialties, setSpecialties] = useState<Specialty[]>([]);
  const [newSpecialtyName, setNewSpecialtyName] = useState('');
  const [editingSpecialty, setEditingSpecialty] = useState<Specialty | null>(null);

  useEffect(() => {
    fetchSpecialties();
  }, []);

  const fetchSpecialties = async () => {
    // Note: adminService does not currently have a getSpecialties method.
    // This will need to be added to fetch and display existing specialties.
    // For now, this component will manage state locally.
  };

  const handleCreateSpecialty = async () => {
    if (!newSpecialtyName.trim()) return;
    try {
      const newSpecialty = await adminService.createSpecialty({ name: newSpecialtyName });
      setSpecialties([...specialties, newSpecialty.data]);
      setNewSpecialtyName('');
    } catch (error) {
      console.error('Failed to create specialty:', error);
    }
  };

  const handleUpdateSpecialty = async () => {
    if (!editingSpecialty || !editingSpecialty.name.trim()) return;
    try {
      const updatedSpecialty = await adminService.updateSpecialty(editingSpecialty.id, { name: editingSpecialty.name });
      setSpecialties(specialties.map(s => s.id === updatedSpecialty.data.id ? updatedSpecialty.data : s));
      setEditingSpecialty(null);
    } catch (error) {
      console.error('Failed to update specialty:', error);
    }
  };

  const handleDeleteSpecialty = async (id: number) => {
    try {
      await adminService.deleteSpecialty(id);
      setSpecialties(specialties.filter(s => s.id !== id));
    } catch (error) {
      console.error('Failed to delete specialty:', error);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Manage Specialties</h2>
      <div className="mb-4">
        <input
          type="text"
          value={newSpecialtyName}
          onChange={(e) => setNewSpecialtyName(e.target.value)}
          placeholder="New specialty name"
          className="border p-2 mr-2"
        />
        <button onClick={handleCreateSpecialty} className="bg-blue-500 text-white p-2">Add Specialty</button>
      </div>
      <ul>
        {specialties.map(specialty => (
          <li key={specialty.id} className="flex items-center justify-between p-2 border-b">
            {editingSpecialty && editingSpecialty.id === specialty.id ? (
              <input
                type="text"
                value={editingSpecialty.name}
                onChange={(e) => setEditingSpecialty({ ...editingSpecialty, name: e.target.value })}
                className="border p-2"
              />
            ) : (
              <span>{specialty.name}</span>
            )}
            <div>
              {editingSpecialty && editingSpecialty.id === specialty.id ? (
                <button onClick={handleUpdateSpecialty} className="bg-green-500 text-white p-2 mr-2">Save</button>
              ) : (
                <button onClick={() => setEditingSpecialty(specialty)} className="bg-yellow-500 text-white p-2 mr-2">Edit</button>
              )}
              <button onClick={() => handleDeleteSpecialty(specialty.id)} className="bg-red-500 text-white p-2">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SpecialtyManager;