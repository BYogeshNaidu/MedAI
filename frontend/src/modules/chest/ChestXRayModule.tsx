import React from 'react';
import { RadiographWorkstation } from '../../components/workstation/RadiographWorkstation';
export const ChestXRayModule: React.FC<{ initialStudyId?: string; onBack?: () => void }> = props => <RadiographWorkstation kind="chest_xray" {...props} />;
