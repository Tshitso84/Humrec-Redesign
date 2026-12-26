import { useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import {
  ACCREDITATIONS,
  AccreditationKey,
  COURSES,
  PolicyType,
  QuoteDrawerOptions,
  SavedQuoteRecord,
  SavedRenewalRecord,
} from './data/humrecData';
import { Header } from './components/Header';
import { SiteFooter } from './components/SiteFooter';
import { QuoteDrawer } from './components/QuoteDrawer';
import { CourseDetailDrawer } from './components/CourseDetailDrawer';
import { AccreditationModal } from './components/AccreditationModal';
import { PolicyModal } from './components/PolicyModal';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { AccreditationsPage } from './pages/AccreditationsPage';
import { CorporatePage } from './pages/CorporatePage';
import { CompliancePackPage } from './pages/CompliancePackPage';
import { LocationsPage } from './pages/LocationsPage';
import { ContactPage } from './pages/ContactPage';
import { downloadProcurementPack, downloadVerificationLetterFile } from './utils/downloads';

const STORAGE_KEYS = {
  quotes: 'humrec_quote_requests_v1',
  renewals: 'humrec_renewal_alerts_v1',
  accreditationRefs: 'humrec_accreditation_refs_v1',
};

function readStoredRecord<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);
  const [quoteDrawerOptions, setQuoteDrawerOptions] = useState<QuoteDrawerOptions | null>(null);
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [activeAccreditationKey, setActiveAccreditationKey] = useState<AccreditationKey | null>(
    null,
  );
  const [activePolicy, setActivePolicy] = useState<PolicyType | null>(null);

  const [accreditationOverrides, setAccreditationOverrides] = useState<Record<string, string>>(
    () => readStoredRecord<Record<string, string>>(STORAGE_KEYS.accreditationRefs, {}),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.accreditationRefs,
        JSON.stringify(accreditationOverrides),
      );
    } catch {
      // Ignore storage quota issues in restricted browser contexts.
    }
  }, [accreditationOverrides]);

  const handleOpenQuote = (opts?: QuoteDrawerOptions) => {
    setQuoteDrawerOptions(opts ?? null);
    setQuoteDrawerOpen(true);
  };

  const handleSaveQuote = (record: SavedQuoteRecord) => {
    const existing = readStoredRecord<SavedQuoteRecord[]>(STORAGE_KEYS.quotes, []);
    try {
      window.localStorage.setItem(STORAGE_KEYS.quotes, JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage quota issues in restricted browser contexts.
    }
  };

  const handleRegisterRenewal = (record: SavedRenewalRecord) => {
    const existing = readStoredRecord<SavedRenewalRecord[]>(STORAGE_KEYS.renewals, []);
    try {
      window.localStorage.setItem(STORAGE_KEYS.renewals, JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage quota issues in restricted browser contexts.
    }
  };

  const handleQuoteFromDetail = (courseTitle: string) => {
    setActiveCourseId(null);
    window.setTimeout(() => handleOpenQuote({ course: courseTitle }), 50);
  };

  const handleChangeAccreditationRef = (key: AccreditationKey, value: string) => {
    setAccreditationOverrides((prev) => ({ ...prev, [key]: value }));
  };

  const activeCourse = activeCourseId
    ? (COURSES.find((c) => c.id === activeCourseId) ?? null)
    : null;

  const activeAccreditation = activeAccreditationKey
    ? ACCREDITATIONS[activeAccreditationKey]
    : null;

  const activeAccreditationRef = activeAccreditation
    ? (accreditationOverrides[activeAccreditation.key] ?? activeAccreditation.number)
    : '';

  return (
    <HashRouter>
      <ScrollToTop />
      <div id="top" className="min-h-screen flex flex-col pb-20 md:pb-0 bg-surface text-on-surface">
        <Header onOpenQuote={handleOpenQuote} />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onOpenQuote={handleOpenQuote}
                  onOpenAccreditation={setActiveAccreditationKey}
                  onOpenCourseDetail={setActiveCourseId}
                  onRegisterRenewal={handleRegisterRenewal}
                />
              }
            />
            <Route
              path="/courses"
              element={
                <CoursesPage
                  onOpenCourseDetail={setActiveCourseId}
                  onOpenQuote={handleOpenQuote}
                />
              }
            />
            <Route
              path="/accreditations"
              element={
                <AccreditationsPage
                  accreditationOverrides={accreditationOverrides}
                  onOpenAccreditation={setActiveAccreditationKey}
                />
              }
            />
            <Route path="/corporate" element={<CorporatePage onOpenQuote={handleOpenQuote} />} />
            <Route
              path="/compliance-pack"
              element={
                <CompliancePackPage
                  onDownloadPack={() => downloadProcurementPack(accreditationOverrides)}
                  onOpenQuote={handleOpenQuote}
                  onRegisterRenewal={handleRegisterRenewal}
                />
              }
            />
            <Route path="/locations" element={<LocationsPage onOpenQuote={handleOpenQuote} />} />
            <Route
              path="/contact"
              element={
                <ContactPage
                  onOpenQuote={handleOpenQuote}
                  onRegisterRenewal={handleRegisterRenewal}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <SiteFooter onOpenQuote={handleOpenQuote} onOpenPolicy={setActivePolicy} />

        <QuoteDrawer
          open={quoteDrawerOpen}
          initialOptions={quoteDrawerOptions}
          onClose={() => setQuoteDrawerOpen(false)}
          onSaveQuote={handleSaveQuote}
        />

        <CourseDetailDrawer
          course={activeCourse}
          onClose={() => setActiveCourseId(null)}
          onQuoteCourse={handleQuoteFromDetail}
        />

        <AccreditationModal
          accreditation={activeAccreditation}
          referenceNumber={activeAccreditationRef}
          onChangeReference={handleChangeAccreditationRef}
          onDownloadLetter={downloadVerificationLetterFile}
          onClose={() => setActiveAccreditationKey(null)}
        />

        <PolicyModal policyType={activePolicy} onClose={() => setActivePolicy(null)} />
      </div>
    </HashRouter>
  );
}
