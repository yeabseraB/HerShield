import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReportsTable from '../../components/admin/ReportsTable';
import { reportService } from '../../services/reportService';
import { mockReports } from '../../data/mockReports';
import { useLanguage } from '../../context/LanguageContext';

export default function Reports() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [reports, setReports] = useState(mockReports);

  useEffect(() => {
    reportService.list().then(setReports);
  }, []);

  return (
    <div className="space-y-5">
      <p className="text-sm text-ink/60">{t('admin.requests.subtitle')}</p>
      <ReportsTable reports={reports} onSelect={(r) => navigate(`/admin/reports/${encodeURIComponent(r.ref)}`)} />
    </div>
  );
}
