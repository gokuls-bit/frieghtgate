'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';

// A simple loading spinner component
const Spinner = () => <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>;

// A reusable input component
const Input = (props) => (
  <input
    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
    {...props}
  />
);

const initialFormState = {
  name: '',
  code: '',
  baseRate: '',
  coverage: '',
};

export default function AdminProvidersPage() {
  const { data: session, status } = useSession();
  const [providers, setProviders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(initialFormState);

  const fetchProviders = async () => {
    try {
      const res = await fetch('/api/providers');
      const data = await res.json();
      setProviders(data);
    } catch (error) {
      console.error("Failed to fetch providers:", error);
      alert("Error fetching providers.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProviders();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/providers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          baseRate: parseFloat(formData.baseRate),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create provider');
      }

      setFormData(initialFormState); // Reset form
      await fetchProviders(); // Refresh list
      alert('Provider created successfully!');
    } catch (error) {
      console.error(error);
      alert('Error creating provider.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === "loading") {
    return <p className="text-center p-10">Loading session...</p>;
  }

  if (session?.user?.role !== 'admin') {
    return <p className="text-center p-10 text-red-500">Access Denied. You must be an admin to view this page.</p>;
  }

  return (
    <div className="container mx-auto p-8 font-sans">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Admin: Manage Providers</h1>
      
      {/* Create Provider Form */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-2xl font-semibold mb-4">Add New Provider</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input name="name" value={formData.name} onChange={handleInputChange} placeholder="Provider Name" required />
            <Input name="code" value={formData.code} onChange={handleInputChange} placeholder="Provider Code (e.g., GMI)" required />
            <Input name="baseRate" value={formData.baseRate} onChange={handleInputChange} type="number" step="0.01" placeholder="Base Rate (%)" required />
            <Input name="coverage" value={formData.coverage} onChange={handleInputChange} placeholder="Coverage Description" required />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-blue-300 flex items-center justify-center"
          >
            {isSubmitting ? <Spinner /> : 'Add Provider'}
          </button>
        </form>
      </div>

      {/* Providers List */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4">Existing Providers</h2>
        {isLoading ? (
          <p>Loading providers...</p>
        ) : (
          <div className="space-y-3">
            {providers.map((provider) => (
              <div key={provider._id} className="p-4 border rounded-md flex justify-between items-center">
                <div>
                  <p className="font-bold">{provider.name} ({provider.code})</p>
                  <p className="text-sm text-gray-600">{provider.coverage}</p>
                </div>
                <p className="font-semibold text-blue-600">{provider.baseRate}%</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}