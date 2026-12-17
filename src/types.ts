export type PageRoute = 'home' | 'plans' | 'recruitment' | 'assessment';

export type ClientProfile = 'individual' | 'professional' | 'business';

export type AdvisorPersonaKey =
  | 'banker'
  | 'mfd'
  | 'professional'
  | 'homemaker'
  | 'accountant';

export type PlanId = 'swag' | 'swip' | 'wise';

export interface NavigationOptions {
  sectionId?: string;
  profile?: ClientProfile;
  persona?: AdvisorPersonaKey;
  plan?: PlanId;
  inquiryTrack?: string;
}

export const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '/',
  plans: '/investment-plans',
  recruitment: '/advisor-recruitment',
  assessment: '/advisory-assessment',
};

export const LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBWg0B9F496oUzH60L9HPVbUti0-7izKJKLHXnL5_eCq_Fzwqfi6JSKCtd2fNx6ybOYlElSlp_dGHCIrHryujruoLAtfQBc9C0vQFramDZNUZ459R00_aHfe5x1Gx7s2oBh8rKEHiX27JhrXY_YyDKP2Et5cdXmWDjOlxHPAlkxsZpju_eVw8O-jdV4tkI8uMHQIVQapajQkCDYlKIPZ8idEtSVZ3wG1m5MY9_48aWsMBrvhlLHjLAQaH0';
