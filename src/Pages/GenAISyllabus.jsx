import React from 'react';
import SyllabusPDFViewer from '../components/SyllabusPDFViewer';
import genAIPDF from '../assets/GenAI.pdf';

const GenAISyllabus = () => {
  return (
    <SyllabusPDFViewer
      pdfFile={genAIPDF}
      title="Generative AI"
      accentColor="purple"
    />
  );
};

export default GenAISyllabus;
