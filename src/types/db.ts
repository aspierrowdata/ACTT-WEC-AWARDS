// Phase 2 local type mirrors of Prisma enums/models
// When `prisma generate` succeeds, these can be re-exported from @prisma/client.
// Keeping local definitions ensures `tsc` passes offline (CI without engine download).

export enum UserRole {
  SUPER_ADMIN = "SUPER_ADMIN",
  ADMIN = "ADMIN",
  REVIEWER = "REVIEWER",
  CONTENT_MANAGER = "CONTENT_MANAGER",
}
export enum CategoryStatus { ACTIVE = "ACTIVE", DRAFT = "DRAFT", ARCHIVED = "ARCHIVED" }
export enum InstitutionStatus { ACTIVE = "ACTIVE", INACTIVE = "INACTIVE" }
export enum SectorStatus { ACTIVE = "ACTIVE", INACTIVE = "INACTIVE" }
export enum NominationType { INDIVIDUAL = "INDIVIDUAL", TEAM = "TEAM", INSTITUTIONAL = "INSTITUTIONAL" }
export enum NominationStatus { DRAFT="DRAFT", PENDING="PENDING", UNDER_REVIEW="UNDER_REVIEW", APPROVED="APPROVED", REJECTED="REJECTED", WITHDRAWN="WITHDRAWN", PUBLISHED="PUBLISHED" }
export enum DocumentVisibility { PRIVATE="PRIVATE", PUBLIC="PUBLIC" }
export enum ImportantDateKind { NOMINATIONS_OPEN="NOMINATIONS_OPEN", NOMINATIONS_CLOSE="NOMINATIONS_CLOSE", VERIFICATION="VERIFICATION", NOMINEES_ANNOUNCED="NOMINEES_ANNOUNCED", VOTING_OPENS="VOTING_OPENS", VOTING_CLOSES="VOTING_CLOSES", AWARDS_CEREMONY="AWARDS_CEREMONY", CUSTOM="CUSTOM" }
export enum VotingStatus { NOT_STARTED="NOT_STARTED", OPEN="OPEN", CLOSED="CLOSED", ANNOUNCED="ANNOUNCED" }
export enum FaqStatus { PUBLISHED="PUBLISHED", DRAFT="DRAFT" }
export enum ContactMessageStatus { NEW="NEW", READ="READ", REPLIED="REPLIED", ARCHIVED="ARCHIVED" }

export interface AwardCategory { id: string; name: string; slug: string; shortDescription: string; status: CategoryStatus; displayOrder: number; isDemo: boolean; }
export interface Nominee { id: string; nominationId: string; displayName: string; slug: string; isPublished: boolean; }
export interface Nomination { id: string; publicReference: string; categoryId: string; status: NominationStatus; }
