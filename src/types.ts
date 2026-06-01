/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type NavigationTab = "about" | "capabilities" | "work" | "contact" | null;

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  useCase: string;
  notes: string;
}

export interface MetricItem {
  label: string;
  value: string;
  subValue: string;
}

export interface CapabilityItem {
  title: string;
  description: string;
  technicalSpec: string;
}

export interface WorkProject {
  client: string;
  scale: string;
  description: string;
  impactLabel: string;
  impactValue: string;
}
