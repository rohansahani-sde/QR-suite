import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { BookmarkPlus, Info } from 'lucide-react';
import QRTypeSelector from './QRTypeSelector';
import WebsiteForm from './QRForms/WebsiteForm';
import TextForm from './QRForms/TextForm';
import EmailForm from './QRForms/EmailForm';
import PhoneForm from './QRForms/PhoneForm';
import SMSForm from './QRForms/SMSForm';
import LocationForm from './QRForms/LocationForm';
import ContactForm from './QRForms/ContactForm';
import QRCustomizer from './QRCustomizer';
import LogoSelector from './LogoSelector';
import DownloadButtons from './DownloadButtons';
import { buildQRData } from '../utils/qrDataBuilders';

const FORM_DEFAULTS = {
  website:  { url: 'https://qrsuite.app' },
  text:     { text: 'Hello from QR Suite!' },
  email:    { email: '', subject: '', message: '' },
  phone:    { phone: '' },
  sms:      { phone: '', message: '' },
  location: { lat: '', lng: '' },
  contact:  { name: '', phone: '', email: '', company: '', website: '' },
};

const FORM_COMPONENTS = {
  website:  WebsiteForm,
  text:     TextForm,
  email:    EmailForm,
  phone:    PhoneForm,
  sms:      SMSForm,
  location: LocationForm,
  contact:  ContactForm,
};

export default function Generator({ qrHook, onQRGenerated }) {
  const [activeType, setActiveType] = useState('website');
  const [formData, setFormData] = useState(FORM_DEFAULTS);
  const [selectedLogo, setSelectedLogo] = useState('none');
  const panelRef = useRef(null);
  const previewRef = useRef(null);

  const { options, canvasReady, CANVAS_ID, updateData, updateOptions, renderQR } = qrHook;

  // Update QR data whenever form or type changes
  useEffect(() => {
    const data = buildQRData(activeType, formData[activeType]);
    updateData(data);
  }, [activeType, formData, updateData]);

  // Trigger an initial render once the canvas is in the DOM
  useEffect(() => {
    const data = buildQRData(activeType, formData[activeType]);
    renderQR(data, options);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Animate QR preview on update
  useEffect(() => {
    if (!previewRef.current) return;
    gsap.fromTo(
      previewRef.current,
      { scale: 0.93, opacity: 0.6 },
      { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.3)' }
    );
  }, [formData, options]);


  const handleTypeChange = (type) => {
    setActiveType(type);
    gsap.fromTo(
      panelRef.current,
      { x: 20, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }
    );
  };

  const handleFormChange = (patch) => {
    setFormData((prev) => ({
      ...prev,
      [activeType]: { ...prev[activeType], ...patch },
    }));
  };

  const handleLogoSelect = (id, dataUrl) => {
    setSelectedLogo(id);
    updateOptions({ logo: id, logoDataUrl: dataUrl });
  };

  const handleSaveToHistory = () => {
    const canvas = document.getElementById(CANVAS_ID);
    if (!canvas || !canvasReady) return;
    const snapshot = canvas.toDataURL('image/png');
    onQRGenerated({
      id: Date.now().toString(),
      type: activeType,
      dataUrl: snapshot,
      timestamp: new Date().toISOString(),
      label: buildQRData(activeType, formData[activeType]).slice(0, 50),
    });
  };

  const FormComponent = FORM_COMPONENTS[activeType];

  return (
    <section id="generator" className="py-24 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-14">
        <div className="section-label w-fit mx-auto mb-4">QR Generator</div>
        <h2 className="font-display font-black text-4xl sm:text-5xl text-charcoal">
          Create Your QR Code
        </h2>
        <p className="text-charcoal/50 mt-3 text-lg max-w-xl mx-auto">
          Choose a type, fill in the details, and your QR updates instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left panel — form */}
        <div className="lg:col-span-3 space-y-6">
          {/* Type selector */}
          <div className="card p-5">
            <QRTypeSelector active={activeType} onChange={handleTypeChange} />
          </div>

          {/* Form */}
          <div ref={panelRef} className="card p-6 space-y-6">
            <h3 className="font-bold text-charcoal text-lg capitalize">
              {activeType} QR Code
            </h3>
            <FormComponent data={formData[activeType]} onChange={handleFormChange} />
          </div>

          {/* Customization */}
          <div className="card p-6">
            <QRCustomizer options={options} onUpdate={updateOptions} />
          </div>

          {/* Logo */}
          <div className="card p-6">
            <LogoSelector selected={selectedLogo} onSelect={handleLogoSelect} />
          </div>
        </div>

        {/* Right panel — preview + download */}
        <div className="lg:col-span-2 space-y-5 lg:sticky lg:top-28 h-fit">
          <div className="card p-5 sm:p-6 flex flex-col items-center gap-5">
            <div className="flex items-center justify-between w-full">
              <span className="font-bold text-charcoal text-base">QR Preview</span>
              <div className="flex items-center gap-2 text-xs text-sage-600 font-semibold bg-sage-50 px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Live
              </div>
            </div>

            {/* Canvas */}
            <div
              ref={previewRef}
              className="rounded-2xl overflow-hidden shadow-lg ring-1 ring-sage-200/40"
            >
              <canvas
                id={CANVAS_ID}
                width={options.size}
                height={options.size}
                className="block"
                style={{ imageRendering: 'pixelated', maxWidth: '100%' }}
              />
            </div>

            {/* Save to history */}
            <button
              id="save-history-btn"
              onClick={handleSaveToHistory}
              disabled={!canvasReady}
              className="w-full btn-ghost text-sage-600 justify-center text-sm disabled:opacity-40"
            >
              <BookmarkPlus size={16} strokeWidth={2} />
              Save to History
            </button>

            {/* Downloads */}
            <div className="w-full">
              <DownloadButtons canvasId={CANVAS_ID} disabled={!canvasReady} />
            </div>
          </div>

          {/* Info card */}
          <div className="card p-5 bg-sage-50 border-sage-200/60">
            <p className="text-sm text-sage-700 font-medium leading-relaxed flex items-start gap-2">
              <Info size={15} className="text-sage-500 flex-shrink-0 mt-0.5" />
              <span><strong>Tip:</strong> Use <strong>H</strong> error correction (auto-enabled with logos) for best scannability when embedding images.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
