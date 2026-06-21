import { Globe, Type, Mail, Phone, MessageSquare, MapPin, User } from 'lucide-react';

const QR_TYPES = [
  { id: 'website',  label: 'Website',  Icon: Globe },
  { id: 'text',     label: 'Text',     Icon: Type },
  { id: 'email',    label: 'Email',    Icon: Mail },
  { id: 'phone',    label: 'Phone',    Icon: Phone },
  { id: 'sms',      label: 'SMS',      Icon: MessageSquare },
  { id: 'location', label: 'Location', Icon: MapPin },
  { id: 'contact',  label: 'Contact',  Icon: User },
];

export default function QRTypeSelector({ active, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
      {QR_TYPES.map(({ id, label, Icon }) => (
        <button
          key={id}
          id={`tab-${id}`}
          onClick={() => onChange(id)}
          className={active === id ? 'tab-btn-active' : 'tab-btn-inactive'}
        >
          <Icon size={15} strokeWidth={2} />
          {label}
        </button>
      ))}
    </div>
  );
}
