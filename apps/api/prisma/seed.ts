import { PrismaClient } from '../src/generated/prisma';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create SUPER_ADMIN
  const adminHash = await bcrypt.hash('Admin@1234', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@odymni.com' },
    update: {},
    create: {
      email: 'admin@odymni.com',
      passwordHash: adminHash,
      role: 'SUPER_ADMIN',
      isInternal: true,
      status: 'active',
    },
  });
  console.log('Created SUPER_ADMIN:', admin.email);

  // Create test tenant (ZPS)
  let tenant = await prisma.tenant.findUnique({ where: { name: 'ZPS Demo' } });
  if (!tenant) {
    tenant = await prisma.tenant.create({
      data: {
        name: 'ZPS Demo',
        tenantType: 'shared',
        plan: 'enterprise',
        region: 'eu-central-1',
        status: 'active',
        connection: {
          create: { dbMode: 'shared' },
        },
      },
    });
    console.log('Created tenant:', tenant.name);
  }

  // Create TENANT_ADMIN for ZPS
  const tenantAdminHash = await bcrypt.hash('Tenant@1234', 12);
  const tenantAdmin = await prisma.user.upsert({
    where: { email: 'tenant.admin@zps-demo.com' },
    update: {},
    create: {
      email: 'tenant.admin@zps-demo.com',
      passwordHash: tenantAdminHash,
      role: 'TENANT_ADMIN',
      tenantId: tenant.id,
      isInternal: false,
      status: 'active',
    },
  });
  console.log('Created TENANT_ADMIN:', tenantAdmin.email);

  // Create COMPLIANCE_MANAGER for ZPS
  const managerHash = await bcrypt.hash('Manager@1234', 12);
  const complianceManager = await prisma.user.upsert({
    where: { email: 'compliance.manager@zps-demo.com' },
    update: {},
    create: {
      email: 'compliance.manager@zps-demo.com',
      passwordHash: managerHash,
      role: 'COMPLIANCE_MANAGER',
      tenantId: tenant.id,
      isInternal: false,
      status: 'active',
    },
  });
  console.log('Created COMPLIANCE_MANAGER:', complianceManager.email);

  // Seed compliance documents from CSV data
  const documents = [
    // Implementation & Operational Evidences
    { folderName: 'Implementation & Operational Evidences', fileName: 'BNPL Consolidated Status Reports.docx', docType: 'Evidence', workstream1: 'ICT Project Governance', status: 'Skipped (non-Design)', evidenceCategory: 'Implementation' },
    { folderName: 'Implementation & Operational Evidences', fileName: 'BNPL Project Timeline.xlsx', docType: 'Evidence', workstream1: 'ICT Project Governance', status: 'Skipped (non-Design)', evidenceCategory: 'Implementation' },
    { folderName: 'Implementation & Operational Evidences', fileName: 'BNPL KPI Dashboard.xlsx', docType: 'Evidence', workstream1: 'Information Security Management (ISM)', status: 'Skipped (non-Design)', evidenceCategory: 'Implementation' },
    { folderName: 'Implementation & Operational Evidences', fileName: 'BNPL Risk Register Snapshots.xlsx', docType: 'Evidence', workstream1: 'ICT Risk Management', status: 'Skipped (non-Design)', evidenceCategory: 'Implementation' },
    { folderName: 'Implementation & Operational Evidences', fileName: 'Stage Gate Approval BNPL Project.docx', docType: 'Evidence', workstream1: 'ICT Project Governance', status: 'Skipped (non-Design)', evidenceCategory: 'Implementation' },
    // ZPS Guidelines
    { folderName: 'ZPS Guidelines', fileName: 'Problem Management Guideline.docx', docType: 'Guideline', workstream1: 'ICT Operations And Continuity', workstream2: 'Application Development & Secure SDLC', version: '1', effectiveSince: 'January 2025', nextReview: 'January 2026', approvedBy: 'Ingo Weinzierl', reviewedBy: 'ZPS Technology', responsibleTeam: 'team-zps-sre@zalando.de', status: 'Up-to-date', alert: '? 99 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'Software testing Guideline.docx', docType: 'Guideline', workstream1: 'Application Development & Secure SDLC', version: '1', effectiveSince: 'Aug 2024', nextReview: 'Aug 2025', approvedBy: 'Ingo Weinzierl (Director Technology)', status: 'Expired', alert: '? Past due by 54 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'Release Management Guideline.docx', docType: 'Guideline', workstream1: 'ICT Operations And Continuity', workstream2: 'Application Development & Secure SDLC', version: '1', effectiveSince: 'Sep 2024', nextReview: 'Sep 2025', approvedBy: 'Director of Engineering', responsibleTeam: 'payments-tech-management@zalando.de', status: 'Expired', alert: '? Past due by 23 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'Change Management Guideline.docx', docType: 'Guideline', workstream1: 'ICT Operations And Continuity', workstream2: 'Application Development & Secure SDLC', version: '1', effectiveSince: 'Sep 2024', nextReview: 'August 2025', approvedBy: 'Director of Engineering', responsibleTeam: 'payments-tech-management@zalando.de', status: 'Expired', alert: '? Past due by 54 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'Data Persistence and Backup Restore Guideline.docx', docType: 'Guideline', workstream1: 'ICT Operations And Continuity', version: '1', effectiveSince: 'June 2024', nextReview: 'Jun 2025', approvedBy: 'Ingo Weinzierl(Director of Technology)', status: 'Expired', alert: '? Past due by 115 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ICT Outsourcing Guideline (ICTOG).docx', docType: 'Guideline', workstream1: 'Third-Party & ICT Outsourcing', version: '1', nextReview: 'Dec 2025', approvedBy: 'MD', responsibleTeam: 'outsourcing-zps@zalando.de', status: 'Up-to-date', alert: '? 68 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS ICT Risk Management Guideline.docx', docType: 'Guideline', workstream1: 'ICT Risk Management', version: '1', effectiveSince: 'Oct 2024', nextReview: 'Oct 2025', approvedBy: 'Babak Mohtachemi', status: 'Urgent', alert: '? 7 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Business Continuity Management Roles and Responsibilities.docx', docType: 'Guideline', workstream1: 'ICT Operations And Continuity', workstream2: 'Business Continuity And Emergency Mgt', version: '1', effectiveSince: 'June 2024', nextReview: 'Apr 2025', status: 'Expired', alert: '? Past due by 176 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Business Continuity Management 2024.docx', docType: 'Guideline', workstream1: 'ICT Operations And Continuity', workstream2: 'Business Continuity And Emergency Mgt', version: '3', effectiveSince: 'May 2024', nextReview: 'Apr 2025', status: 'Expired', alert: '? Past due by 176 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline External Requirements.docx', docType: 'Guideline', workstream1: 'Third-Party & ICT Outsourcing', workstream2: 'ICT Strategy & Governance', version: '1', nextReview: 'Oct 2025', status: 'Urgent', alert: '? 7 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Information Security Metrics and KPI.docx', docType: 'Guideline', workstream1: 'Information Security Management (ISM)', version: '1', nextReview: 'Sept 2025', responsibleTeam: 'information-security@zalando.de', status: 'Expired', alert: '? Past due by 23 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS_Guideline_BaFin Incident Reporting_final 2.0.docx', docType: 'Guideline', workstream1: 'Information Security Management (ISM)', workstream2: 'Operational ICT Security (OpSec)', version: '2', nextReview: 'Jan 2026', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 99 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Logging and Monitoring.docx', docType: 'Guideline', workstream1: 'Operational ICT Security (OpSec)', version: '2.1', nextReview: 'Nov 2025', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 38 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Information Security Incident Management.docx', docType: 'Guideline', workstream1: 'Information Security Management (ISM)', workstream2: 'Operational ICT Security (OpSec)', version: '2', nextReview: 'Aug 2025', responsibleTeam: 'information-security@zalando.de', status: 'Expired', alert: '? Past due by 54 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS End-User Computing Guideline (EUC).docx', docType: 'Guideline', workstream1: 'End-User Computing (EUC)', version: '2.2', effectiveSince: 'Aug 2024', nextReview: 'Mar 2026', approvedBy: 'Managing Director', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 158 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Information Security Audit.docx', docType: 'Guideline', workstream1: 'Information Security Management (ISM)', version: '1', nextReview: 'January 2025', responsibleTeam: 'information-security@zalando.de', status: 'Expired', alert: '? Past due by 266 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Network Security.docx', docType: 'Guideline', workstream1: 'Information Security Management (ISM)', workstream2: 'Operational ICT Security (OpSec)', version: '2', nextReview: 'Jan 2025', responsibleTeam: 'information-security@zalando.de', status: 'Expired', alert: '? Past due by 266 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Penetration Testing.docx', docType: 'Guideline', workstream1: 'Operational ICT Security (OpSec)', workstream2: 'Application Development & Secure SDLC', version: '1.1', nextReview: 'Feb 2026', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 130 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Vulnerability and Patch Management.docx', docType: 'Guideline', workstream1: 'Operational ICT Security (OpSec)', workstream2: 'Application Development & Secure SDLC', version: '2.1', nextReview: 'Jan 2026', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 99 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Secure Development.docx', docType: 'Guideline', workstream1: 'Application Development & Secure SDLC', version: '2.1', nextReview: 'Nov 2025', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 38 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Physical Security.docx', docType: 'Guideline', workstream1: 'Information Security Management (ISM)', version: '2.1', nextReview: 'Feb 2026', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 130 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Mobile Computing.docx', docType: 'Guideline', workstream1: 'Information Security Management (ISM)', version: '2.1', nextReview: 'Nov 2025', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 38 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Supplier Security.docx', docType: 'Guideline', workstream1: 'Information Security Management (ISM)', workstream2: 'Third-Party & ICT Outsourcing', version: '2.1', nextReview: 'November 2025', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 38 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Encryption.docx', docType: 'Guideline', workstream1: 'Information Security Management (ISM)', workstream2: 'Operational ICT Security (OpSec)', version: '1.2', nextReview: 'Nov 2025', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 38 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Access Management.docx', docType: 'Guideline', workstream1: 'Information Security Management (ISM)', workstream2: 'ICT Operations And Continuity', version: '2', nextReview: 'June 2025', responsibleTeam: 'information-security@zalando.de', status: 'Expired', alert: '? Past due by 115 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Access Control.docx', docType: 'Guideline', workstream1: 'Information Security Management (ISM)', workstream2: 'ICT Operations And Continuity', version: '2.2', nextReview: 'March 2026', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 158 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Guidelines', fileName: 'ZPS Guideline Personnel Security.docx', docType: 'Guideline', workstream1: 'Information Security Management (ISM)', version: '1', nextReview: 'Jun 2025', responsibleTeam: 'information-security@zalando.de', status: 'Expired', alert: '? Past due by 115 days', evidenceCategory: 'Design' },
    // ZPS Policies
    { folderName: 'ZPS Policies', fileName: 'ZPS Policy Acceptable Use.docx', docType: 'Policy', workstream1: 'Information Security Management (ISM)', workstream2: 'ICT Strategy & Governance', version: '2', nextReview: 'Mar 2025', responsibleTeam: 'information-security@zalando.de', status: 'Expired', alert: '? Past due by 207 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Policies', fileName: 'ZPS Policy Asset Management.docx', docType: 'Policy', workstream1: 'Information Security Management (ISM)', workstream2: 'ICT Operations And Continuity', version: '2', nextReview: 'June 2025', responsibleTeam: 'information-security@zalando.de', status: 'Expired', alert: '? Past due by 115 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Policies', fileName: 'ZPS Policy Information Security.docx', docType: 'Policy', workstream1: 'Information Security Management (ISM)', version: '2.1', nextReview: 'Apr 2026', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 189 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Policies', fileName: 'ZPS Policy Trainings and Awareness.docx', docType: 'Policy', workstream1: 'Information Security Management (ISM)', version: '1', nextReview: 'June 2025', responsibleTeam: 'information-security@zalando.de', status: 'Expired', alert: '? Past due by 115 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Policies', fileName: 'ZPS Written Rules and Regulation Policy.docx', docType: 'Policy', workstream1: 'ICT Strategy & Governance', version: '2.1', nextReview: 'Mar 2026', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 158 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Policies', fileName: 'IT Operations Policy.docx', docType: 'Policy', workstream1: 'ICT Operations And Continuity', version: '1', effectiveSince: 'June 2024', nextReview: 'June 2025', status: 'Expired', alert: '? Past due by 115 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Policies', fileName: 'Application Development Policy.docx', docType: 'Policy', workstream1: 'Application Development & Secure SDLC', version: '1', nextReview: 'Jun 2025', status: 'Expired', alert: '? Past due by 115 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Policies', fileName: 'ICT Outsourcing Policy (ICTOP).docx', docType: 'Policy', workstream1: 'Third-Party & ICT Outsourcing', version: '1', nextReview: 'Dec 2025', responsibleTeam: 'outsourcing-zps@zalando.de', status: 'Up-to-date', alert: '? 68 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Policies', fileName: 'ZPS Risk Management Policy 6.0_.docx', docType: 'Policy', workstream1: 'ICT Risk Management', version: '6', effectiveSince: 'Feb 2025', nextReview: 'Jan 2026', responsibleTeam: 'riskgov-zps@zalando.de', status: 'Up-to-date', alert: '? 99 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Policies', fileName: 'ZPS Information Risk Management Policy 2.0.docx', docType: 'Policy', workstream1: 'ICT Risk Management', version: '2', effectiveSince: 'November 2024', nextReview: 'November 2025', status: 'Up-to-date', alert: '? 38 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Policies', fileName: 'ZPS Policy ICT Business Continuity Policy_.docx', docType: 'Policy', workstream1: 'ICT Operations And Continuity', workstream2: 'Business Continuity And Emergency Mgt', version: '1', nextReview: 'Nov 2025', responsibleTeam: 'riskgov-zps@zalando.de', status: 'Up-to-date', alert: '? 38 days left', evidenceCategory: 'Design' },
    // ZPS Procedures
    { folderName: 'ZPS Procedures', fileName: 'Capacity Assessment Procedure _ Working.docx', docType: 'Procedure', workstream1: 'ICT Operations And Continuity', version: '1', effectiveSince: 'November 2024', nextReview: 'November 2025', approvedBy: 'Ingo Weinzierl', responsibleTeam: 'team-zps-sre@zalando.de', status: 'Up-to-date', alert: '? 38 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'ZPS Identity Management Procedure.docx', docType: 'Procedure', workstream1: 'Information Security Management (ISM)', workstream2: 'ICT Operations And Continuity', version: '1', effectiveSince: 'December 2024', nextReview: 'December 2025', status: 'Up-to-date', alert: '? 68 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'ZPS Change Management Procedure - Infrastructure.docx', docType: 'Procedure', workstream1: 'ICT Operations And Continuity', workstream2: 'Application Development & Secure SDLC', version: '1', effectiveSince: 'December 2024', nextReview: 'December 2025', responsibleTeam: 'team-zps-sre@zalando.de', status: 'Up-to-date', alert: '? 68 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'Asset Management Procedure.docx', docType: 'Procedure', workstream1: 'Information Security Management (ISM)', workstream2: 'ICT Operations And Continuity', version: '1', effectiveSince: 'December 2024', nextReview: 'Dec 2025', status: 'Up-to-date', alert: '? 68 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'ZPS Change Management Procedure - Software.docx', docType: 'Procedure', workstream1: 'ICT Operations And Continuity', workstream2: 'Application Development & Secure SDLC', version: '1', effectiveSince: 'December 2024', nextReview: 'December 2025', responsibleTeam: 'payments-tech-management@zalando.de', status: 'Up-to-date', alert: '? 68 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'ZPS ICT Risk Management Procedure.docx', docType: 'Procedure', workstream1: 'ICT Risk Management', version: '1', effectiveSince: 'Oct 2024', nextReview: 'Oct 2025', status: 'Urgent', alert: '? 7 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'Restore Testing Procedure.docx', docType: 'Procedure', workstream1: 'ICT Operations And Continuity', workstream2: 'Application Development & Secure SDLC', version: '1', nextReview: 'Jul 2025', responsibleTeam: 'team-zps-sre@zalando.de', status: 'Expired', alert: '? Past due by 85 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'ZPS Load Test Execution Procedure.docx', docType: 'Procedure', workstream1: 'Application Development & Secure SDLC', version: '1', effectiveSince: 'July 2024', nextReview: 'July 2025', responsibleTeam: 'team-zps-sre@zalando.de', status: 'Expired', alert: '? Past due by 85 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'ZPS Business Continuity Management Testing Procedure.docx', docType: 'Procedure', workstream1: 'ICT Operations And Continuity', workstream2: 'Business Continuity And Emergency Mgt', version: '1', nextReview: 'April 2025', status: 'Expired', alert: '? Past due by 176 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'ZPS BCM Business Impact Analysis Procedure.docx', docType: 'Procedure', workstream1: 'Business Continuity And Emergency Mgt', version: '1', effectiveSince: 'Jun 2024', nextReview: 'Jun 2025', status: 'Expired', alert: '? Past due by 115 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'ZPS Regular review of the Control Catalogue (Target Controls).docx', docType: 'Procedure', workstream1: 'Information Security Management (ISM)', workstream2: 'ICT Risk Management', version: '1', nextReview: 'Mar 2026', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 158 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'ZPS Authorization Concept Governance Process.docx', docType: 'Procedure', workstream1: 'Information Security Management (ISM)', workstream2: 'ICT Operations And Continuity', version: '1', nextReview: 'Mar 2026', responsibleTeam: 'information-security@zalando.de', status: 'Up-to-date', alert: '? 158 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'ZPS Procedure Information Security Reporting.docx', docType: 'Procedure', workstream1: 'Information Security Management (ISM)', version: '1', nextReview: 'Jul 2025', responsibleTeam: 'information-security@zalando.de', status: 'Expired', alert: '? Past due by 85 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'ZPS Procedure Security Incident & Event Response_.docx', docType: 'Procedure', workstream1: 'Information Security Management (ISM)', workstream2: 'Operational ICT Security (OpSec)', version: '2', nextReview: 'Jul 2025', responsibleTeam: 'information-security@zalando.de', status: 'Expired', alert: '? Past due by 85 days', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'ZPS Procedure BaFin Incident Reporting PP and RM.docx', docType: 'Procedure', workstream1: 'Information Security Management (ISM)', workstream2: 'Operational ICT Security (OpSec)', version: '3', effectiveSince: 'February 2025', nextReview: 'February 2026', responsibleTeam: 'team-zps-sre@zalando.de', status: 'Up-to-date', alert: '? 130 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'Secure Software Development Lifecycle Procedure.docx', docType: 'Procedure', workstream1: 'Application Development & Secure SDLC', version: '1.1', effectiveSince: 'October 2024', nextReview: 'Jan 2026', responsibleTeam: 'payments-opsec@zalando.de', status: 'Up-to-date', alert: '? 99 days left', evidenceCategory: 'Design' },
    { folderName: 'ZPS Procedures', fileName: 'ZPS Process Written Rules and Regulation.docx', docType: 'Procedure', workstream1: 'ICT Strategy & Governance', version: '1', nextReview: 'June 2025', status: 'Expired', alert: '? Past due by 115 days', evidenceCategory: 'Design' },
  ];

  // Delete existing documents for tenant to allow re-seeding
  await prisma.document.deleteMany({ where: { tenantId: tenant.id } });

  for (const doc of documents) {
    await prisma.document.create({
      data: {
        tenantId: tenant.id,
        folderName: doc.folderName,
        fileName: doc.fileName,
        docType: doc.docType,
        workstream1: doc.workstream1 ?? null,
        workstream2: doc.workstream2 ?? null,
        version: doc.version ?? null,
        effectiveSince: doc.effectiveSince ?? null,
        nextReview: doc.nextReview ?? null,
        approvedBy: doc.approvedBy ?? null,
        reviewedBy: doc.reviewedBy ?? null,
        responsibleTeam: doc.responsibleTeam ?? null,
        status: doc.status ?? null,
        alert: doc.alert ?? null,
        evidenceCategory: doc.evidenceCategory ?? null,
      },
    });
  }

  console.log(`Seeded ${documents.length} compliance documents`);
  console.log('\nSeed complete!');
  console.log('------------------------------------------');
  console.log('SUPER_ADMIN:         admin@odymni.com / Admin@1234');
  console.log('TENANT_ADMIN:        tenant.admin@zps-demo.com / Tenant@1234');
  console.log('COMPLIANCE_MANAGER:  compliance.manager@zps-demo.com / Manager@1234');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
