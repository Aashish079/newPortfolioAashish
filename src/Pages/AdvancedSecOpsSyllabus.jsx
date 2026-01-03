import React from 'react';
import SyllabusPDFViewer from '../components/SyllabusPDFViewer';
import advOpsPDF from '../assets/AdvOps.pdf';

const AdvancedSecOpsSyllabus = () => {
  return (
    <SyllabusPDFViewer
      pdfFile={advOpsPDF}
      title="Advanced Security Operations"
      accentColor="red"
    />
  );
};

export default AdvancedSecOpsSyllabus;
