
import type React from 'react';

export interface Feature {
  id: string;
  label: string;
  icon: React.ReactNode;
  promptText: string;
}

export type SelectedFeatures = Record<string, boolean>;
