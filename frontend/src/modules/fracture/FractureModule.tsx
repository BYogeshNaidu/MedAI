import React from 'react';
import { RadiographWorkstation } from '../../components/workstation/RadiographWorkstation';
export const FractureModule: React.FC<{ initialStudyId?: string; onBack?: () => void }> = props => <RadiographWorkstation kind="fracture" {...props} />;
