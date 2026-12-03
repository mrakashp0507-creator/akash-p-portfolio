import { useState } from 'react';
import { profile } from '../data/config';

export default function ProfileImage() {
  const [broken, setBroken] = useState(false);
  return (
    <div className="photo-frame">
      {!broken ? (
        <img
          src={profile.photo}
          alt={`${profile.name} — portrait`}
          onError={() => setBroken(true)}
        />
      ) : (
        <div className="photo-fallback">
          Add your photo at <code>public/profile.jpg</code>
        </div>
      )}
    </div>
  );
}