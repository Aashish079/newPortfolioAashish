import SyllabusPDFViewer from '../components/SyllabusPDFViewer';
import adexCertificatePDF from '../assets/AdexInternationalApprenticeship.pdf';

const AdexApprenticeshipCertificate = () => {
  return (
    <SyllabusPDFViewer
      pdfFile={adexCertificatePDF}
      title="Adex International - Cloud Apprenticeship"
      subtitle="Certificate of Completion"
      accentColor="teal"
    />
  );
};

export default AdexApprenticeshipCertificate;
