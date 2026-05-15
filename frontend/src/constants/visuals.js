/**
 * Campus & education-themed photos live in `frontend/public/images/` (bundled JPEGs).
 * Replace any file with the same name to change that slot — prefer campus, classroom, or student imagery.
 */
const base = `${process.env.PUBLIC_URL || ""}`;

export const VISUALS = {
  campusHero: `${base}/images/campus-hero.jpg`,
  campusAmbient: `${base}/images/campus-ambient.jpg`,
  studentsGroup: `${base}/images/students.jpg`,
  authCollaboration: `${base}/images/collaboration.jpg`,
  dashboardAnalytics: `${base}/images/analytics.jpg`,
  supportHelpdesk: `${base}/images/support.jpg`,
  trackingPlanning: `${base}/images/planning.jpg`,
  profileProfessional: `${base}/images/profile.jpg`,
  adminOverview: `${base}/images/admin.jpg`,
  featTicket: `${base}/images/feat-ticket.jpg`,
  featSecure: `${base}/images/feat-secure.jpg`,
  featAdmin: `${base}/images/feat-admin.jpg`,
  featWorkflow: `${base}/images/feat-workflow.jpg`,
  emptyInbox: `${base}/images/empty.jpg`
};
