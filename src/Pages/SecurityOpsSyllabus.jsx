import React from 'react';
import SyllabusPDFViewer from '../components/SyllabusPDFViewer';
import sofPDF from '../assets/SOF.pdf';

const SecurityOpsSyllabus = () => {
  return (
    <SyllabusPDFViewer
      pdfFile={sofPDF}
      title="Security Operations Fundamentals"
      accentColor="blue"
    />
  );
};

export default SecurityOpsSyllabus;
