import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LocateFixed, Mic, MicOff, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { parseNaturalSearchQuery } from '@/utils/parseSearchQuery';

type SearchTabKey =
  | 'Buy'
  | 'Rent'
  | 'New Launch'
  | 'Commercial'
  | 'Plots/Land'
  | 'Projects';

interface TabConfig {
  key: SearchTabKey;
  label: string;
  hasDot?: boolean;
  placeholder: string;
  defaultCategory: string;
}

const SEARCH_TABS: TabConfig[] = [
  {
    key: 'Buy',
    label: 'Buy',
    placeholder: 'Search "3 BHK in Indiranagar, Bengaluru"',
    defaultCategory: 'All Residential',
  },
  {
    key: 'Rent',
    label: 'Rent',
    placeholder: 'Search "Flats for rent in Bandra West, Mumbai"',
    defaultCategory: 'All Residential',
  },
  {
    key: 'New Launch',
    label: 'New Launch',
    hasDot: true,
    placeholder: 'Search "New launch projects in Whitefield"',
    defaultCategory: 'All Residential',
  },
  {
    key: 'Commercial',
    label: 'Commercial',
    placeholder: 'Search "Office space in MG Road or BKC"',
    defaultCategory: 'Commercial Space',
  },
  {
    key: 'Plots/Land',
    label: 'Plots/Land',
    placeholder: 'Search "Residential plots in Jaipur or Goa"',
    defaultCategory: 'Plot / Land',
  },
  {
    key: 'Projects',
    label: 'Projects',
    placeholder: 'Search "Upcoming residential projects in India"',
    defaultCategory: 'All Residential',
  },
];

export function HeroSearchPanel() {
  const [activeTab, setActiveTab] = useState<SearchTabKey>('Buy');
  const [propertyType, setPropertyType] = useState('All Residential');
  const [query, setQuery] = useState('');
  const [statusHint, setStatusHint] = useState<string | null>(null);
  const [listening, setListening] = useState(false);
  const [underline, setUnderline] = useState({ left: 0, width: 0 });
  const recognitionRef = useRef<any>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const navigate = useNavigate();

  const currentTab = SEARCH_TABS.find((t) => t.key === activeTab) || SEARCH_TABS[0];

  useEffect(() => {
    const btn = tabRefs.current[activeTab];
    if (btn) {
      setUnderline({ left: btn.offsetLeft, width: btn.offsetWidth });
    }
  }, [activeTab]);

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.abort();
      } catch {
        // ignore cleanup errors
      }
    };
  }, []);

  const handleTabChange = (tab: TabConfig) => {
    setActiveTab(tab.key);
    setPropertyType(tab.defaultCategory);
    setStatusHint(null);
  };

  const handleLocateMe = () => {
    setStatusHint(null);
    if (!navigator.geolocation) {
      setQuery('Bengaluru');
      setStatusHint('Geolocation unavailable — filled sample metro Bengaluru.');
      return;
    }
    setStatusHint('Detecting your area...');
    navigator.geolocation.getCurrentPosition(
      () => {
        setQuery('Bengaluru');
        setStatusHint('Location set to Bengaluru (demo preview).');
      },
      () => {
        setQuery('Mumbai');
        setStatusHint('Location permission declined — filled Mumbai.');
      },
      { timeout: 4000 }
    );
  };

  const stopVoiceSearch = () => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
    setListening(false);
    setStatusHint('Voice search stopped.');
  };

  const handleVoiceSearch = async () => {
    if (listening) {
      stopVoiceSearch();
      return;
    }

    if (!window.isSecureContext) {
      setStatusHint('Microphone requires HTTPS or localhost. Please type your search query.');
      return;
    }

    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => any; webkitSpeechRecognition?: new () => any })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => any }).webkitSpeechRecognition;

    if (!SpeechRec) {
      setStatusHint('Voice recognition is not supported in this browser. Please type your search.');
      return;
    }

    // Request microphone permission explicitly if mediaDevices is available
    if (navigator.mediaDevices?.getUserMedia) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((track) => track.stop());
      } catch (err: any) {
        if (err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError') {
          setStatusHint('Microphone permission was denied. Please allow mic access in your browser settings.');
        } else {
          setStatusHint('Could not access microphone. Please check your audio device.');
        }
        setListening(false);
        return;
      }
    }

    try {
      const recognition = new SpeechRec();
      recognitionRef.current = recognition;
      recognition.lang = 'en-IN';
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setListening(true);
        setStatusHint('Listening (en-IN)... Speak e.g. "2 BHK apartments in Mysore" or click mic to stop.');
      };

      recognition.onresult = (event: any) => {
        let finalTranscript = '';
        let interimTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const piece = event.results[i][0]?.transcript || '';
          if (event.results[i].isFinal) {
            finalTranscript += piece;
          } else {
            interimTranscript += piece;
          }
        }
        const spoken = (finalTranscript || interimTranscript).trim();
        if (spoken) {
          setQuery(spoken);
          if (finalTranscript) {
            setStatusHint(`Recognized: "${spoken}" — Press Search to view results.`);
          }
        }
      };

      recognition.onerror = (event: any) => {
        setListening(false);
        const code = event?.error;
        if (code === 'not-allowed' || code === 'service-not-allowed') {
          setStatusHint('Microphone permission denied. Please enable microphone access.');
        } else if (code === 'no-speech') {
          setStatusHint('No speech was detected. Click the mic and try speaking clearly.');
        } else if (code === 'audio-capture') {
          setStatusHint('No microphone found. Please connect a microphone.');
        } else if (code === 'aborted') {
          setStatusHint('Voice search stopped.');
        } else {
          setStatusHint('Voice recognition could not complete. Please type your search.');
        }
      };

      recognition.onend = () => {
        setListening(false);
      };

      recognition.start();
    } catch {
      setListening(false);
      setStatusHint('Voice recognition could not be started in this browser.');
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (listening) {
      stopVoiceSearch();
    }

    const trimmed = query.trim();
    const parsed = parseNaturalSearchQuery(trimmed);

    if (activeTab === 'Projects') {
      const params = new URLSearchParams();
      if (parsed.cleanedQuery || trimmed) params.set('q', parsed.cleanedQuery || trimmed);
      navigate(`/projects?${params.toString()}`);
      return;
    }

    const params = new URLSearchParams();

    // Determine listingType: parsed intent overrides only if user didn't pick a specific tab other than Buy
    let resolvedType: string | undefined;
    if (activeTab === 'Rent' || activeTab === 'Commercial') {
      resolvedType = activeTab;
    } else if (activeTab === 'Plots/Land') {
      resolvedType = 'Plots / Land';
    } else if (parsed.listingType) {
      resolvedType = parsed.listingType;
    } else {
      resolvedType = 'Buy';
    }
    if (resolvedType) params.set('type', resolvedType);

    const searchQ = parsed.cleanedQuery || trimmed;
    if (searchQ) params.set('q', searchQ);

    if (propertyType && propertyType !== 'All Residential') {
      params.set('category', propertyType);
    } else if (parsed.category) {
      params.set('category', parsed.category);
    }

    if (parsed.bhk) params.set('bhk', String(parsed.bhk));
    if (parsed.maxPrice) params.set('maxPrice', String(parsed.maxPrice));

    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div className="w-full rounded-2xl border border-[#142B35]/10 bg-white shadow-2xl overflow-hidden">
      {/* Top Tabs Row */}
      <div className="flex items-center overflow-x-auto border-b border-[#142B35]/10 px-4 sm:px-6">
        <div role="tablist" aria-label="Property search category" className="relative flex items-center gap-5 sm:gap-7">
          {SEARCH_TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                ref={(el) => {
                  tabRefs.current[tab.key] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleTabChange(tab)}
                className={cn(
                  'relative whitespace-nowrap py-4 text-sm font-medium transition-colors cursor-pointer',
                  isActive
                    ? 'font-semibold text-[#142B35]'
                    : 'text-[#263B43]/75 hover:text-[#142B35]'
                )}
              >
                <span className="relative inline-flex items-center">
                  {tab.label}
                  {tab.hasDot && (
                    <span
                      className="ml-1 -mt-2 h-1.5 w-1.5 rounded-full bg-red-500"
                      aria-hidden="true"
                    />
                  )}
                </span>
              </button>
            );
          })}
          {/* Sliding Underline Indicator */}
          <span
            aria-hidden="true"
            style={{
              transform: `translateX(${underline.left}px)`,
              width: `${underline.width}px`,
              transition: 'transform var(--motion-ui) var(--motion-ease), width var(--motion-ui) var(--motion-ease)',
            }}
            className="pointer-events-none absolute bottom-0 left-0 h-[3px] rounded-t-full bg-[var(--pv-primary)]"
          />
        </div>

        {/* Divider + Post Property FREE */}
        <div className="ml-auto flex items-center pl-4 sm:pl-6 shrink-0">
          <span className="mr-4 sm:mr-6 h-5 w-px bg-[#142B35]/12" aria-hidden="true" />
          <Link
            to="/post-property"
            className="inline-flex items-center gap-2 whitespace-nowrap py-4 text-sm font-medium text-[#263B43] hover:text-[#142B35] transition-colors"
          >
            Post Property
            <span className="rounded bg-[#2E7D32] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
              FREE
            </span>
          </Link>
        </div>
      </div>

      {/* Bottom Unified Search Bar (No Autocomplete Dropdown) */}
      <form
        onSubmit={handleSearch}
        className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-0 px-3 py-2.5 sm:px-4 sm:py-3"
      >
        {/* Left Category Select */}
        <div className="flex items-center border-b border-[#142B35]/10 pb-1.5 sm:border-b-0 sm:pb-0 sm:border-r sm:border-[#142B35]/12 sm:pr-3">
          <select
            aria-label="Property category"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="h-10 w-full sm:w-40 !bg-transparent !border-0 px-2 text-sm font-medium text-[#142B35] focus:outline-none cursor-pointer"
          >
            <option value="All Residential">All Residential</option>
            <option value="Apartment">Apartment</option>
            <option value="Flat">Flat</option>
            <option value="Independent House">Independent House</option>
            <option value="Villa">Villa</option>
            <option value="Farmhouse">Farmhouse</option>
            <option value="Row House">Row House</option>
            <option value="Showroom">Showroom</option>
            <option value="Office Space">Office Space</option>
            <option value="Commercial Building">Commercial Building</option>
            <option value="Retail Shop">Retail Shop</option>
            <option value="Plot / Land">Plot &amp; Land</option>
          </select>
        </div>

        {/* Middle Free-Type Input (No Dropdown) */}
        <div className="relative flex flex-1 items-center sm:pl-4">
          <Search className="h-4 w-4 shrink-0 text-[#263B43]/60" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={currentTab.placeholder}
            aria-label="Search city, locality, project, or PIN code"
            autoComplete="off"
            className="h-11 w-full !bg-transparent !border-0 px-3 text-sm text-[#142B35] placeholder:text-[#263B43]/55 focus:outline-none"
          />
        </div>

        {/* Right Action Icons + Search CTA */}
        <div className="flex items-center justify-end gap-2 pt-1 sm:pt-0 sm:pl-2">
          <button
            type="button"
            onClick={handleLocateMe}
            title="Use current location"
            aria-label="Use current location"
            className="flex h-11 w-11 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#F7F6F2] text-[#142B35] hover:bg-[#D7B98E]/30 transition-colors cursor-pointer"
          >
            <LocateFixed className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleVoiceSearch}
            title={listening ? 'Stop listening' : 'Voice search'}
            aria-label={listening ? 'Stop voice search' : 'Start voice search'}
            aria-pressed={listening}
            className={cn(
              'flex h-11 sm:h-10 items-center justify-center gap-1.5 rounded-full transition-colors cursor-pointer',
              listening
                ? 'bg-red-600 px-3 text-white animate-pulse'
                : 'w-11 sm:w-10 bg-[#F7F6F2] text-[#142B35] hover:bg-[#D7B98E]/30'
            )}
          >
            {listening ? (
              <>
                <MicOff className="h-4 w-4" />
                <span className="text-xs font-semibold">Stop</span>
              </>
            ) : (
              <Mic className="h-4 w-4" />
            )}
          </button>

          <button
            type="submit"
            className="h-11 sm:h-10 flex-1 sm:flex-initial rounded-xl bg-[#142B35] px-6 text-sm font-semibold text-white shadow-sm hover:bg-[#1e3d4b] active:scale-[0.98] transition-all cursor-pointer"
          >
            Search
          </button>
        </div>
      </form>

      {statusHint && (
        <div
          role="status"
          className={cn(
            'border-t px-5 py-2 text-xs flex items-center justify-between gap-2',
            listening
              ? 'border-red-200 bg-red-50 text-red-700 font-medium'
              : 'border-[#142B35]/8 bg-[#F7F6F2] text-[#263B43]/80'
          )}
        >
          <span>{statusHint}</span>
          {listening && (
            <button
              type="button"
              onClick={stopVoiceSearch}
              className="text-xs font-semibold underline cursor-pointer shrink-0"
            >
              Stop Listening
            </button>
          )}
        </div>
      )}
    </div>
  );
}
