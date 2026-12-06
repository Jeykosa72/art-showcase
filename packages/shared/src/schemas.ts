import { z } from 'zod';
import { ORDER_STATUSES } from './fsm.js';

// Crockford Base32 26-character ULID validator
export const UlidSchema = z
  .string()
  .length(26, 'ID harus berupa ULID 26 karakter')
  .regex(/^[0-9A-HJKMNP-TV-Z]{26}$/, 'Format ULID tidak valid');

export const CurrencySchema = z.enum(['IDR', 'USD']);
export const ContactTypeSchema = z.enum(['WHATSAPP', 'DISCORD', 'EMAIL', 'INSTAGRAM']);
export const PaymentSchemeSchema = z.enum(['FULL', 'DP_50']);
export const PaymentStatusSchema = z.enum(['UNPAID', 'DP_VERIFIED', 'PAID_FULL']);
export const OrderStatusSchema = z.enum(ORDER_STATUSES);
export const RuleTypeSchema = z.enum(['DO', 'DONT']);
export const FeeBearerSchema = z.enum(['CLIENT', 'ARTIST']);

export const CreateOrderInputSchema = z.object({
  clientName: z.string().min(2, 'Nama minimal 2 karakter').max(100),
  clientContactType: ContactTypeSchema,
  clientContactValue: z.string().min(3, 'Kontak wajib diisi').max(120),
  packageId: UlidSchema,
  addonIds: z.array(UlidSchema).default([]),
  briefNotes: z.string().min(10, 'Brief minimal 10 karakter').max(3000),
  currency: CurrencySchema.default('IDR'),
  paymentScheme: PaymentSchemeSchema,
});

export const UpdateOrderStatusInputSchema = z.object({
  nextStatus: OrderStatusSchema,
  note: z.string().max(500).optional(),
  previewImageUrl: z.string().url().optional(),
  handoverDriveUrl: z.string().url().optional(),
});

export const UpsertCategoryInputSchema = z.object({
  name: z.string().min(2).max(100),
  slug: z.string().min(2).max(120).regex(/^[a-z0-9-]+$/),
  description: z.string().max(1000).optional(),
  sortOrder: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export const UpsertRuleInputSchema = z.object({
  ruleType: RuleTypeSchema,
  content: z.string().min(3).max(255),
  sortOrder: z.number().int().default(0),
  isActive: z.boolean().default(true),
});

export type CreateOrderInput = z.infer<typeof CreateOrderInputSchema>;
export type UpdateOrderStatusInput = z.infer<typeof UpdateOrderStatusInputSchema>;
export type UpsertCategoryInput = z.infer<typeof UpsertCategoryInputSchema>;
export type UpsertRuleInput = z.infer<typeof UpsertRuleInputSchema>;
