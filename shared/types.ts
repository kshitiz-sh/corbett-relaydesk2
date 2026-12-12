export type BotTone = 'warm' | 'concise' | 'executive' | 'friendly';

export type IndustrySector =
  | 'Healthcare & Clinics'
  | 'Restaurants & Hospitality'
  | 'Real Estate'
  | 'Automotive Services'
  | 'Beauty & Wellness'
  | 'E-Commerce & Retail'
  | 'Custom Business';

export interface ServiceItem {
  id: string;
  name: string;
  price: string;
  duration: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type KnowledgeCategory =
  | 'Policies'
  | 'Directions & Access'
  | 'Property & Amenities'
  | 'Pricing & Offers'
  | 'General Info';

export type KnowledgeSourceType = 'manual' | 'website' | 'file';

export interface KnowledgeBaseEntry {
  id: string;
  title: string;
  category: KnowledgeCategory;
  content: string;
  sourceType: KnowledgeSourceType;
  sourceLabel?: string;
  enabled: boolean;
}

export type ReplyLengthPreference = 'short' | 'balanced' | 'detailed';
export type UpsellStylePreference = 'support-only' | 'consultative' | 'proactive';
export type EmojiStylePreference = 'minimal' | 'moderate' | 'expressive';

export interface ChatPreferences {
  replyLength: ReplyLengthPreference;
  upsellStyle: UpsellStylePreference;
  emojiStyle: EmojiStylePreference;
  customInstructions: string;
  priorityTopics: string[];
}

export interface ClientPortalAuth {
  userId: string;
  passwordHash?: string;
  hasPassword?: boolean;
}

export interface ClientBotConfig {
  /** Photos sent automatically on WhatsApp when a guest asks about rooms (public https URLs). */
  /** WhatsApp number (with country code) that receives a short summary whenever a guest shows booking interest. */
  leadAlertPhone?: string;
  /** Approved Meta template used for lead alerts (works outside the 24h window). Body variables: 1 guest name, 2 guest phone, 3 interested in, 4 dates and guests, 5 guest said. */
  leadAlertTemplate?: { name: string; language: string };
  /** Automatic reminder for guests who showed interest but went quiet. */
  followUp?: { enabled: boolean; message: string; delayHours?: number };
  /** Approved WhatsApp template used to open a chat with a brand-new number (outside the 24h window). */
  greetingTemplate?: { name: string; language: string };
  /** Approved template for offers: {{1}} = guest name, {{2}} = offer text. `body` is the same text with placeholders (used to show the sent message in chat). */
  bulkTemplate?: { name: string; language: string; body: string };
  roomImages?: RoomImage[];
  /** PDFs (menu, house rules) sent as WhatsApp documents when a guest asks for them. */
  documents?: ClientDocument[];
  /** One-tap templates in the dashboard's manual reply box. */
  quickTemplates?: QuickTemplate[];
  /** Photos of the property and surroundings, sent when a guest asks for more photos / the property / nearby places. */
  propertyImages?: RoomImage[];
  id: string;
  slug: string;
  businessName: string;
  industry: IndustrySector;
  tagline: string;
  location: string;
  website: string;
  agentName: string;
  tone: BotTone;
  primaryLanguage: string;
  operatingHours: string;
  greetingMessage: string;
  fallbackMessage: string;
  services: ServiceItem[];
  faqs: FaqItem[];
  knowledgeBase: KnowledgeBaseEntry[];
  chatPreferences?: ChatPreferences;
  portalAuth?: ClientPortalAuth;
  escalationTriggers: string;
  escalationContactName: string;
  escalationContactPhone: string;
  escalationContactEmail: string;
  bookingInstructions: string;
  whatsappPhoneNumberId: string;
  whatsappVerifyToken: string;
  samplePrompts: string[];
  isBuiltInTemplate: boolean;
  updatedAt: string;
}

export interface SimulationMessage {
  id: string;
  role: 'customer' | 'assistant';
  text: string;
  timestamp: string;
  intent?: string;
  handoffTriggered?: boolean;
  handoffReason?: string;
  quickReplies?: string[];
  sourcesUsed?: string[];
  latencyMs?: number;
}

export interface RoomImage {
  url: string;
  caption?: string;
}

export interface QuickTemplate {
  id: string;
  label: string;
  /** text = fills the reply box (editable); rooms/property = sends the photo set; room = sends one room's photo + caption; document = sends a PDF from `documents`. */
  kind: 'text' | 'rooms' | 'room' | 'property' | 'document';
  text?: string;
  documentKey?: string;
  /** For kind 'room': the roomImages entry (matched by url) to send with its caption. */
  imageUrl?: string;
}

export interface ClientDocument {
  key: string;
  url: string;
  filename: string;
  caption?: string;
  /** When the AI should send it, e.g. "Food menu with prices — send when guest asks for menu". */
  description: string;
}

export interface SimulationResponse {
  sendDocuments?: string[];
  reply: string;
  sendRoomPhotos?: boolean;
  sendPropertyPhotos?: boolean;
  intent: string;
  handoffTriggered: boolean;
  handoffReason: string;
  quickReplies: string[];
  sourcesUsed: string[];
  detectedServiceOrRoom?: string;
  detectedDate?: string;
  detectedGuestCount?: string;
  latencyMs: number;
}

export interface WebhookLogEntry {
  id: string;
  timestamp: string;
  clientId: string;
  clientSlug: string;
  businessName: string;
  senderPhone: string;
  incomingText: string;
  replyText: string;
  intent: string;
  handoffTriggered: boolean;
  deliveryMode: 'simulated-webhook' | 'graph-api-sent' | 'graph-api-failed';
  deliveryDetail?: string;
  latencyMs: number;
}

export type ConversationStatus = 'active' | 'escalated' | 'booked' | 'resolved';

export interface ChatMessageRecord {
  id: string;
  role: 'customer' | 'assistant' | 'host' | 'alert';
  text: string;
  timestamp: string;
  intent?: string;
  handoffTriggered?: boolean;
  sourcesUsed?: string[];
  latencyMs?: number;
  deliveryStatus?: 'graph-api-sent' | 'simulated' | 'failed';
}

export interface BookingSummary {
  serviceOrRoom: string;
  checkInOrDate: string;
  guestsOrNotes: string;
  estimatedAmount: string;
  bookingStatus: 'inquiry' | 'confirmed' | 'cancelled';
  alertSentAt?: string;
  alertRecipient?: string;
  hostAlertSentAt?: string;
}

export interface ConversationThread {
  id: string;
  clientId: string;
  customerName: string;
  customerPhone: string;
  channel: 'whatsapp-webhook' | 'simulator';
  status: ConversationStatus;
  botPaused: boolean;
  /** When true, the automatic follow-up reminder is never sent to this chat. */
  followUpPaused?: boolean;
  lastMessageAt: string;
  messages: ChatMessageRecord[];
  bookingSummary?: BookingSummary;
}

export interface ClientReportSummary {
  totalConversations: number;
  totalMessages: number;
  bookingInquiries: number;
  confirmedBookings: number;
  escalations: number;
  alertsSent: number;
  avgLatencyMs: number;
  intentBreakdown: Array<{ intent: string; count: number }>;
  dailyActivity: Array<{ date: string; conversations: number; bookings: number }>;
}
