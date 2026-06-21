// Build QR data strings for each QR type

export function buildWebsiteData({ url }) {
  return url || 'https://example.com';
}

export function buildTextData({ text }) {
  return text || 'Hello, World!';
}

export function buildEmailData({ email, subject, message }) {
  let data = `mailto:${email || ''}`;
  const params = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (message) params.push(`body=${encodeURIComponent(message)}`);
  if (params.length) data += `?${params.join('&')}`;
  return data;
}

export function buildPhoneData({ phone }) {
  return `tel:${phone || ''}`;
}

export function buildSMSData({ phone, message }) {
  return `smsto:${phone || ''}:${message || ''}`;
}

export function buildLocationData({ lat, lng }) {
  return `geo:${lat || '0'},${lng || '0'}`;
}

export function buildContactData({ name, phone, email, company, website }) {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${name || ''}`,
    `TEL:${phone || ''}`,
    `EMAIL:${email || ''}`,
    `ORG:${company || ''}`,
    `URL:${website || ''}`,
    'END:VCARD',
  ].join('\n');
}

export function buildQRData(type, formData) {
  switch (type) {
    case 'website': return buildWebsiteData(formData);
    case 'text':    return buildTextData(formData);
    case 'email':   return buildEmailData(formData);
    case 'phone':   return buildPhoneData(formData);
    case 'sms':     return buildSMSData(formData);
    case 'location':return buildLocationData(formData);
    case 'contact': return buildContactData(formData);
    default:        return '';
  }
}
