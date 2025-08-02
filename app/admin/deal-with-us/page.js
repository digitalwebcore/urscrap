import React from 'react'
import DealWithUsPage from './DealWithUsPage';
import { cookies } from 'next/headers';

const page = async() => {
  const response = await fetch(process.env.NEXT_PUBLIC_SITE_URL + 'api/userside/deal-with-us', {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      // Add any other necessary headers here
      Cookie :  (await cookies()).toString(), // Pass cookies to the API
    },
  });

  if (!response.ok) {
    console.error('Failed to fetch deal with us data:', response.statusText);
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-red-500 text-2xl">!</span>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Error loading data</h3>
          <p className="text-gray-500">Failed to fetch deal with us data. Please try again later.</p>
        </div>
      </div>
    );
  }

  const data = await response.json();
  console.log('Deal with us data:', data);

  return <DealWithUsPage data={data.deals} count={data.count} />
}

export default page