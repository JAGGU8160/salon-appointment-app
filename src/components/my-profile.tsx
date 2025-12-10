import { ArrowLeft, User, Mail, Phone, MapPin, Edit } from 'lucide-react';
import { Screen } from '../App';
import { useState } from 'react';

interface MyProfileProps {
  onNavigate: (screen: Screen) => void;
  userName: string;
}

export function MyProfile({ onNavigate, userName }: MyProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [email, setEmail] = useState(`${userName.toLowerCase()}@email.com`);
  const [phone, setPhone] = useState('+1 (555) 123-4567');
  const [address, setAddress] = useState('123 Main St, City, State 12345');

  const handleSave = () => {
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  return (
    <div className="flex flex-col min-h-screen bg-black">
      {/* Header */}
      <div 
        className="flex items-center bg-[#0C0C0C]"
        style={{
          padding: '16px',
          height: '64px',
          borderBottom: '1px solid #7A3EF5',
          gap: '16px'
        }}
      >
        <button 
          onClick={() => onNavigate('user-dashboard')} 
          className="text-white hover:text-[#7A3EF5]"
        >
          <ArrowLeft size={24} />
        </button>
        <span className="text-white">My Profile</span>
      </div>

      {/* Main Content */}
      <div 
        className="flex flex-col"
        style={{
          padding: '24px',
          gap: '20px'
        }}
      >
        {/* Profile Picture */}
        <div className="flex flex-col items-center" style={{ gap: '12px' }}>
          <div 
            className="bg-[#7A3EF5] rounded-full flex items-center justify-center text-white"
            style={{ width: '100px', height: '100px' }}
          >
            <User size={48} />
          </div>
          <h2 className="text-white">{userName}</h2>
        </div>

        {/* Info Fields */}
        <div className="flex flex-col" style={{ gap: '16px' }}>
          {/* Email */}
          <div className="flex flex-col" style={{ gap: '8px' }}>
            <label className="text-gray-400 flex items-center" style={{ gap: '8px' }}>
              <Mail size={16} />
              Email
            </label>
            {isEditing ? (
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#111] text-white rounded-lg outline-none focus:ring-1 focus:ring-purple-500"
                style={{ padding: '12px', border: '1px solid #333' }}
              />
            ) : (
              <div className="bg-[#111] text-white rounded-lg" style={{ padding: '12px' }}>
                {email}
              </div>
            )}
          </div>

          {/* Phone */}
          <div className="flex flex-col" style={{ gap: '8px' }}>
            <label className="text-gray-400 flex items-center" style={{ gap: '8px' }}>
              <Phone size={16} />
              Phone
            </label>
            {isEditing ? (
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="bg-[#111] text-white rounded-lg outline-none focus:ring-1 focus:ring-purple-500"
                style={{ padding: '12px', border: '1px solid #333' }}
              />
            ) : (
              <div className="bg-[#111] text-white rounded-lg" style={{ padding: '12px' }}>
                {phone}
              </div>
            )}
          </div>

          {/* Address */}
          <div className="flex flex-col" style={{ gap: '8px' }}>
            <label className="text-gray-400 flex items-center" style={{ gap: '8px' }}>
              <MapPin size={16} />
              Address
            </label>
            {isEditing ? (
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="bg-[#111] text-white rounded-lg outline-none focus:ring-1 focus:ring-purple-500"
                style={{ padding: '12px', border: '1px solid #333' }}
              />
            ) : (
              <div className="bg-[#111] text-white rounded-lg" style={{ padding: '12px' }}>
                {address}
              </div>
            )}
          </div>
        </div>

        {/* Edit Button */}
        {isEditing ? (
          <div className="flex" style={{ gap: '12px' }}>
            <button
              onClick={() => setIsEditing(false)}
              className="flex-1 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
              style={{ padding: '16px' }}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="flex-1 bg-[#7A3EF5] text-white rounded-lg hover:bg-[#6A2EE5] transition-colors flex items-center justify-center"
              style={{ padding: '16px', gap: '8px' }}
            >
              <Edit size={20} />
              Save Changes
            </button>
          </div>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-[#7A3EF5] text-white rounded-lg hover:bg-[#6A2EE5] transition-colors flex items-center justify-center"
            style={{ padding: '16px', gap: '8px' }}
          >
            <Edit size={20} />
            Edit Profile
          </button>
        )}
      </div>
    </div>
  );
}
