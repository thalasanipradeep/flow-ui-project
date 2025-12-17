// src/components/ResourceList.js
// booking-frontend/src/components/ResourceList.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ResourceList = () => {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    axios
      .get('http://localhost:5000/api/resources')  // your backend URL
      .then((res) => setResources(res.data))
      .catch((err) => console.error('Error fetching resources:', err));
  }, []);

  if (!resources.length) {
    return <p>No resources found.</p>;
  }

  return (
    <div>
      <h2>Resources</h2>
      <ul>
        {resources.map((r) => (
          <li key={r._id}>
            {r.name} - {r.type}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ResourceList;
