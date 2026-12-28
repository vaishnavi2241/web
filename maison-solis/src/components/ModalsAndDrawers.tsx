import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Heart,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Clock,
  Check,
  ArrowUpRight,
  Trash2,
} from 'lucide-react';
import { Residence, RESIDENCES, TIME_SLOTS } from '../data/residences';

interface QuickViewModalProps {
  residence: Residence | null;
  isShortlisted: boolean;
  onClose: () => void;
  onToggleShortlist: (id: string) => void;
  onBookViewing: (residenceId: string) => void;
}

export function QuickViewModal({
  residence,
  isShortlisted,
  onClose,
  onToggleShortlist,
  onBookViewing,
}: QuickViewModalProps) {
  const [imageIdx, setImageIdx] = useState(0);

  return (
    <AnimatePresence>
      {residence && (
        <motion.div
          key="quick-view-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        >
          <motion.div
            key={residence.id}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 border overflow-hidden max-h-[90vh]"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
              boxShadow: 'var(--shadow-modal)',
            }}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-9 h-9 flex items-center justify-center rounded-full border backdrop-blur-md transition-colors hover:border-[var(--accent-bronze)] cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-glass)',
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
              aria-label="Close quick view"
            >
              <X className="w-4 h-4" strokeWidth={1.25} />
            </button>

            {/* Left: Gallery Switcher */}
            <div className="lg:col-span-7 relative bg-[#161614] min-h-[280px] sm:min-h-[380px]">
              <img
                src={residence.gallery[imageIdx % residence.gallery.length]}
                alt={`${residence.name} view ${imageIdx + 1}`}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(0deg, rgba(16,15,13,0.65) 0%, transparent 100%)',
                }}
              />

              {/* Gallery controls */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {residence.gallery.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setImageIdx(idx)}
                      className="h-1 transition-all duration-300 cursor-pointer"
                      style={{
                        width: idx === imageIdx % residence.gallery.length ? '28px' : '12px',
                        backgroundColor:
                          idx === imageIdx % residence.gallery.length
                            ? '#E3D3B8'
                            : 'rgba(247,245,240,0.45)',
                      }}
                      aria-label={`View photograph ${idx + 1}`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() =>
                      setImageIdx(
                        (prev) => (prev - 1 + residence.gallery.length) % residence.gallery.length
                      )
                    }
                    className="w-8 h-8 flex items-center justify-center rounded-full backdrop-blur-md bg-[#161614]/55 text-[#F7F5F0] border border-[#F7F5F0]/20 cursor-pointer"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4" strokeWidth={1.25} />
                  </button>
                  <button
                    onClick={() =>
                      setImageIdx((prev) => (prev + 1) % residence.gallery.length)
                    }
                    className="w-8 h-8 flex items-center justify-center rounded-full backdrop-blur-md bg-[#161614]/55 text-[#F7F5F0] border border-[#F7F5F0]/20 cursor-pointer"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={1.25} />
                  </button>
                </div>
              </div>
            </div>

            {/* Right: Specs & Actions */}
            <div className="lg:col-span-5 p-6 sm:p-8 overflow-y-auto flex flex-col justify-between">
              <div>
                <p
                  className="text-[10px] tracking-[0.22em] uppercase mb-1.5"
                  style={{ color: 'var(--accent-bronze)' }}
                >
                  {residence.wing}
                </p>
                <h3
                  className="font-editorial text-3xl sm:text-[34px] leading-[1.06]"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {residence.name}
                </h3>
                <p
                  className="font-editorial text-2xl mt-2"
                  style={{ color: 'var(--accent-bronze)' }}
                >
                  {residence.priceDisplay}
                </p>

                <p
                  className="mt-4 text-[13px] leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {residence.summary}
                </p>

                <div
                  className="mt-6 pt-5 border-t grid grid-cols-2 gap-y-4 gap-x-3 text-[12px]"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.16em]" style={{ color: 'var(--text-muted)' }}>
                      Carpet Area
                    </p>
                    <p className="mt-0.5 font-medium" style={{ color: 'var(--text-primary)' }}>
                      {residence.carpetArea}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.16em]" style={{ color: 'var(--text-muted)' }}>
                      Outdoor Deck
                    </p>
                    <p className="mt-0.5 font-medium" style={{ color: 'var(--text-primary)' }}>
                      {residence.deckArea}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.16em]" style={{ color: 'var(--text-muted)' }}>
                      Clear Height
                    </p>
                    <p className="mt-0.5 font-medium" style={{ color: 'var(--text-primary)' }}>
                      {residence.ceilingHeight}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.16em]" style={{ color: 'var(--text-muted)' }}>
                      Allocation
                    </p>
                    <p className="mt-0.5 font-medium" style={{ color: 'var(--text-primary)' }}>
                      {residence.parking}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2 text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                  {residence.architecturalNotes.map((note, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        className="w-1 h-1 rounded-full mt-2 shrink-0"
                        style={{ backgroundColor: 'var(--accent-bronze)' }}
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-[10px] tracking-[0.14em] uppercase" style={{ color: 'var(--text-muted)' }}>
                  MahaRERA · {residence.reraId}
                </p>
              </div>

              <div className="mt-7 flex items-center gap-3">
                <button
                  onClick={() => onBookViewing(residence.id)}
                  className="shimmer-btn flex-1 py-3 px-4 flex items-center justify-center gap-2 text-[11px] font-medium tracking-[0.12em] uppercase cursor-pointer"
                  style={{
                    backgroundColor: 'var(--inverted-bg)',
                    color: 'var(--inverted-text)',
                  }}
                >
                  <span>Book Viewing</span>
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.25} />
                </button>
                <button
                  onClick={() => onToggleShortlist(residence.id)}
                  className="h-[42px] px-4 flex items-center gap-2 border text-[11px] tracking-[0.1em] uppercase transition-colors cursor-pointer"
                  style={{
                    borderColor: isShortlisted
                      ? 'var(--accent-bronze)'
                      : 'var(--border-hairline)',
                    color: isShortlisted
                      ? 'var(--accent-bronze)'
                      : 'var(--text-primary)',
                  }}
                >
                  <Heart
                    className="w-3.5 h-3.5"
                    strokeWidth={1.25}
                    fill={isShortlisted ? 'currentColor' : 'none'}
                  />
                  <span>{isShortlisted ? 'Saved' : 'Save'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ShortlistDrawerProps {
  isOpen: boolean;
  shortlistIds: string[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onSelectResidence: (residence: Residence) => void;
  onOpenBooking: () => void;
}

export function ShortlistDrawer({
  isOpen,
  shortlistIds,
  onClose,
  onRemove,
  onSelectResidence,
  onOpenBooking,
}: ShortlistDrawerProps) {
  const savedItems = RESIDENCES.filter((r) => shortlistIds.includes(r.id));

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[101] w-full max-w-md border-l flex flex-col"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-hairline)',
              boxShadow: 'var(--shadow-modal)',
            }}
          >
            <div
              className="p-6 border-b flex items-center justify-between"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div>
                <p
                  className="text-[10px] tracking-[0.24em] uppercase"
                  style={{ color: 'var(--accent-bronze)' }}
                >
                  Saved Selection
                </p>
                <h3
                  className="font-editorial text-2xl mt-0.5"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Private Shortlist ({savedItems.length})
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center rounded-full border cursor-pointer"
                style={{
                  borderColor: 'var(--border-hairline)',
                  color: 'var(--text-primary)',
                }}
                aria-label="Close shortlist drawer"
              >
                <X className="w-4 h-4" strokeWidth={1.25} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {savedItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <Heart
                    className="w-7 h-7 mb-3 opacity-35"
                    style={{ color: 'var(--accent-bronze)' }}
                    strokeWidth={1.25}
                  />
                  <p
                    className="font-editorial text-2xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    Your shortlist is quiet
                  </p>
                  <p
                    className="mt-2 text-[12.5px] max-w-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Save residences from the collection to compare floorplates or arrange a back-to-back private tour.
                  </p>
                </div>
              ) : (
                savedItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-3 border"
                    style={{
                      borderColor: 'var(--border-hairline)',
                      backgroundColor: 'var(--bg-surface)',
                    }}
                  >
                    <img
                      src={item.heroImage}
                      alt={item.name}
                      className="w-24 h-20 object-cover shrink-0 cursor-pointer"
                      onClick={() => {
                        onClose();
                        onSelectResidence(item);
                      }}
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p
                          className="font-editorial text-lg leading-tight truncate cursor-pointer hover:underline"
                          style={{ color: 'var(--text-primary)' }}
                          onClick={() => {
                            onClose();
                            onSelectResidence(item);
                          }}
                        >
                          {item.name}
                        </p>
                        <p
                          className="text-[11px] mt-0.5"
                          style={{ color: 'var(--accent-bronze)' }}
                        >
                          {item.priceDisplay} · {item.carpetArea}
                        </p>
                      </div>
                      <button
                        onClick={() => onRemove(item.id)}
                        className="self-start inline-flex items-center gap-1 text-[10px] tracking-[0.14em] uppercase opacity-65 hover:opacity-100 cursor-pointer"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <Trash2 className="w-3 h-3" strokeWidth={1.25} />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {savedItems.length > 0 && (
              <div
                className="p-6 border-t"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <button
                  onClick={() => {
                    onClose();
                    onOpenBooking();
                  }}
                  className="shimmer-btn w-full py-3.5 flex items-center justify-center gap-2 text-[11px] font-medium tracking-[0.14em] uppercase cursor-pointer"
                  style={{
                    backgroundColor: 'var(--inverted-bg)',
                    color: 'var(--inverted-text)',
                  }}
                >
                  <span>Arrange Private Viewing</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

interface BookingModalProps {
  isOpen: boolean;
  defaultResidenceId?: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  defaultResidenceId,
  onClose,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [residenceId, setResidenceId] = useState(
    defaultResidenceId || RESIDENCES[0].id
  );
  const [date, setDate] = useState('2026-12-30');
  const [slot, setSlot] = useState(TIME_SLOTS[4]);
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  const resetAndClose = () => {
    setConfirmed(false);
    onClose();
  };

  const selected =
    RESIDENCES.find((r) => r.id === residenceId) || RESIDENCES[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-[105] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-xl p-6 sm:p-9"
          >
            <button
              onClick={resetAndClose}
              className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-full border cursor-pointer"
              style={{
                borderColor: 'var(--border-hairline)',
                color: 'var(--text-primary)',
              }}
              aria-label="Close booking modal"
            >
              <X className="w-4 h-4" strokeWidth={1.25} />
            </button>

            {confirmed ? (
              <div className="py-10 text-center">
                <div
                  className="w-12 h-12 rounded-full border mx-auto flex items-center justify-center mb-5"
                  style={{
                    borderColor: 'var(--accent-bronze)',
                    color: 'var(--accent-bronze)',
                  }}
                >
                  <Check className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <p
                  className="text-[10px] tracking-[0.26em] uppercase"
                  style={{ color: 'var(--accent-bronze)' }}
                >
                  Appointment Reserved
                </p>
                <h3
                  className="font-editorial text-3xl sm:text-4xl mt-2"
                  style={{ color: 'var(--text-primary)' }}
                >
                  We look forward to welcoming you
                </h3>
                <p
                  className="mt-4 text-[13px] leading-relaxed max-w-sm mx-auto"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Your private viewing of <strong>{selected.name}</strong> is noted for{' '}
                  <strong>{date}</strong> at <strong>{slot}</strong>. Our private client
                  advisor will reach out with discreet arrival instructions.
                </p>
                <button
                  onClick={resetAndClose}
                  className="mt-8 px-8 py-3 border text-[11px] tracking-[0.14em] uppercase cursor-pointer hover:border-[var(--accent-bronze)]"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  Return to Maison Solis
                </button>
              </div>
            ) : (
              <>
                <p
                  className="text-[10px] tracking-[0.26em] uppercase"
                  style={{ color: 'var(--accent-bronze)' }}
                >
                  Private Client Office
                </p>
                <h3
                  className="font-editorial text-3xl sm:text-4xl mt-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Schedule a <span className="italic">Private Visit</span>
                </h3>
                <p
                  className="mt-2 text-[12.5px]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Appointments are hosted individually at the Worli Sea Face Viewing Pavilion.
                </p>

                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-[10px] tracking-[0.18em] uppercase mb-1.5"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Mehta"
                        className="w-full px-3.5 py-2.5 text-[13px] border bg-transparent outline-none focus:border-[var(--accent-bronze)]"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-primary)',
                        }}
                      />
                    </div>
                    <div>
                      <label
                        className="block text-[10px] tracking-[0.18em] uppercase mb-1.5"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Telephone
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98200 00000"
                        className="w-full px-3.5 py-2.5 text-[13px] border bg-transparent outline-none focus:border-[var(--accent-bronze)]"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-primary)',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="block text-[10px] tracking-[0.18em] uppercase mb-1.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav.mehta@domain.com"
                      className="w-full px-3.5 py-2.5 text-[13px] border bg-transparent outline-none focus:border-[var(--accent-bronze)]"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className="block text-[10px] tracking-[0.18em] uppercase mb-1.5"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Preferred Residence
                      </label>
                      <select
                        value={residenceId}
                        onChange={(e) => setResidenceId(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-[13px] border outline-none focus:border-[var(--accent-bronze)]"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          backgroundColor: 'var(--bg-surface)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {RESIDENCES.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name} ({r.priceDisplay})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase mb-1.5"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <Calendar className="w-3 h-3" strokeWidth={1.25} />
                        <span>Preferred Date</span>
                      </label>
                      <input
                        required
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-[13px] border bg-transparent outline-none focus:border-[var(--accent-bronze)]"
                        style={{
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-primary)',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase mb-2"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <Clock className="w-3 h-3" strokeWidth={1.25} />
                      <span>Viewing Slot</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TIME_SLOTS.map((t) => {
                        const isSelected = slot === t;
                        return (
                          <button
                            key={t}
                            type="button"
                            onClick={() => setSlot(t)}
                            className="px-3 py-1.5 text-[11px] border transition-colors cursor-pointer"
                            style={{
                              borderColor: isSelected
                                ? 'var(--accent-bronze)'
                                : 'var(--border-hairline)',
                              backgroundColor: isSelected
                                ? 'var(--bg-surface-elevated)'
                                : 'transparent',
                              color: isSelected
                                ? 'var(--text-primary)'
                                : 'var(--text-secondary)',
                            }}
                          >
                            {t}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="shimmer-btn mt-2 w-full py-3.5 flex items-center justify-center gap-2 text-[11px] font-medium tracking-[0.14em] uppercase cursor-pointer"
                    style={{
                      backgroundColor: 'var(--inverted-bg)',
                      color: 'var(--inverted-text)',
                    }}
                  >
                    <span>Confirm Private Appointment</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.25} />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
