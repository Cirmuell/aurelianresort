export type LeadStatus = 
  | 'new'
  | 'contacted'
  | 'viewing_scheduled'
  | 'viewing_completed'
  | 'application_submitted'
  | 'approved'
  | 'moved_in'
  | 'lost';

export type InteractionType = 'call' | 'email' | 'meeting' | 'viewing' | 'note' | 'sms';

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Lead {
  id: string;
  full_name: string;
  email: string | null;
  phone: string | null;
  source: string | null;
  status: LeadStatus;
  interested_in: string | null;
  budget_min: number | null;
  budget_max: number | null;
  preferred_bedrooms: number | null;
  preferred_location: string | null;
  notes: string | null;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
  apartments?: {
    title: string;
    location: string;
  } | null;
}

export interface Interaction {
  id: string;
  lead_id: string;
  type: InteractionType;
  subject: string | null;
  content: string | null;
  outcome: string | null;
  created_by: string | null;
  created_at: string;
  leads?: {
    full_name: string;
  } | null;
}

export interface Task {
  id: string;
  lead_id: string | null;
  title: string;
  description: string | null;
  priority: TaskPriority;
  due_date: string | null;
  completed: boolean;
  completed_at: string | null;
  assigned_to: string | null;
  created_by: string | null;
  created_at: string;
  updated_at: string;
  leads?: {
    full_name: string;
  } | null;
}

export const LEAD_STATUS_CONFIG: Record<LeadStatus, { label: string; color: string }> = {
  new: { label: 'New', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' },
  contacted: { label: 'Contacted', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' },
  viewing_scheduled: { label: 'Viewing Scheduled', color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' },
  viewing_completed: { label: 'Viewing Completed', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' },
  application_submitted: { label: 'Application', color: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400' },
  approved: { label: 'Approved', color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' },
  moved_in: { label: 'Moved In', color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400' },
  lost: { label: 'Lost', color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' },
};

export const PRIORITY_CONFIG: Record<TaskPriority, { label: string; color: string }> = {
  low: { label: 'Low', color: 'bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-400' },
  medium: { label: 'Medium', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' },
  high: { label: 'High', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' },
  urgent: { label: 'Urgent', color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' },
};

export const INTERACTION_TYPE_CONFIG: Record<InteractionType, { label: string; icon: string }> = {
  call: { label: 'Phone Call', icon: 'Phone' },
  email: { label: 'Email', icon: 'Mail' },
  meeting: { label: 'Meeting', icon: 'Users' },
  viewing: { label: 'Property Viewing', icon: 'Home' },
  note: { label: 'Note', icon: 'FileText' },
  sms: { label: 'SMS', icon: 'MessageSquare' },
};
