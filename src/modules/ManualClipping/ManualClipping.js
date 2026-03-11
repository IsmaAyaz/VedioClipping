import React from 'react';
import ModuleHeader from '../../components/ModuleHeader.js';
import UploadZone from '../../components/UploadZone.js';
import StatBar from '../../components/StatBar.js';

export default function ManualClipping() {
  const stats = [
    { value: 'Frame', label: 'Precision' },
    { value: 'Multi', label: 'Clip Export' },
    { value: 'Live', label: 'Preview' },
  ];

  return React.createElement(
    'div',
    { style: { maxWidth: '100%' } },
    React.createElement(ModuleHeader, {
      badge: 'MANUAL EDITOR',
      title: 'Clip with',
      titleHighlight: 'frame precision',
      description: 'Upload your video and use the timeline editor to manually select, trim, and export exactly the clips you need.',
    }),
    React.createElement(UploadZone, {
      accepts: 'MP4, MOV, AVI, MKV',
      maxSize: 'Max 4 hours · Frame-level precision',
    }),
    React.createElement(StatBar, { stats })
  );
}
