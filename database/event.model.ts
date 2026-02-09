import {
  Schema,
  model,
  models,
  type Model,
  type HydratedDocument,
} from 'mongoose';

export type EventMode = 'online' | 'offline' | 'hybrid';

export interface IEvent {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string; // normalized to ISO date: YYYY-MM-DD
  time: string; // normalized to 24h time: HH:mm
  mode: EventMode;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export type EventDocument = HydratedDocument<IEvent>;

function slugifyTitle(title: string): string {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
}

function normalizeIsoDate(value: string): string {
  const raw = value.trim();

  // Treat date-only inputs as a calendar date in UTC to avoid timezone shifts.
  // Example: "2026-02-09" should remain "2026-02-09" regardless of server TZ.
  const dateOnlyMatch = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const date = dateOnlyMatch
    ? new Date(
        Date.UTC(
          Number(dateOnlyMatch[1]),
          Number(dateOnlyMatch[2]) - 1,
          Number(dateOnlyMatch[3]),
        ),
      )
    : new Date(raw);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid date: "${value}"`);
  }
  // Store as an ISO *date* string to avoid timezone drift.
  return date.toISOString().slice(0, 10);
}

function normalizeTime(value: string): string {
  const raw = value.trim();

  // 24h format: HH:mm
  const twentyFourHour = raw.match(/^(\d{1,2}):(\d{2})$/);
  if (twentyFourHour) {
    const hours = Number(twentyFourHour[1]);
    const minutes = Number(twentyFourHour[2]);
    if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
      throw new Error(`Invalid time: "${value}"`);
    }
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  }

  // 12h format: h:mm AM/PM
  const twelveHour = raw.match(/^(\d{1,2})(?::(\d{2}))?\s*(AM|PM)$/i);
  if (twelveHour) {
    let hours = Number(twelveHour[1]);
    const minutes = Number(twelveHour[2] ?? '00');
    const period = twelveHour[3].toUpperCase();

    if (hours < 1 || hours > 12 || minutes < 0 || minutes > 59) {
      throw new Error(`Invalid time: "${value}"`);
    }

    if (period === 'AM') {
      hours = hours === 12 ? 0 : hours;
    } else {
      hours = hours === 12 ? 12 : hours + 12;
    }

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
  }

  throw new Error(`Invalid time format: "${value}"`);
}

function nonEmptyTrimmed(value: string): boolean {
  return value.trim().length > 0;
}

function nonEmptyStringArray(value: string[]): boolean {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((item) => typeof item === 'string' && item.trim().length > 0)
  );
}

const EventSchema = new Schema<IEvent>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: nonEmptyTrimmed,
        message: 'title is required',
      },
    },
    slug: {
      type: String,
      unique: true,
      index: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: nonEmptyTrimmed,
        message: 'description is required',
      },
    },
    overview: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: nonEmptyTrimmed,
        message: 'overview is required',
      },
    },
    image: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: nonEmptyTrimmed,
        message: 'image is required',
      },
    },
    venue: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: nonEmptyTrimmed,
        message: 'venue is required',
      },
    },
    location: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: nonEmptyTrimmed,
        message: 'location is required',
      },
    },
    date: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: nonEmptyTrimmed,
        message: 'date is required',
      },
    },
    time: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: nonEmptyTrimmed,
        message: 'time is required',
      },
    },
    mode: {
      type: String,
      required: true,
      enum: ['online', 'offline', 'hybrid'],
    },
    audience: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: nonEmptyTrimmed,
        message: 'audience is required',
      },
    },
    agenda: {
      type: [String],
      required: true,
      set: (value: string[]) => (Array.isArray(value) ? value.map((v) => v.trim()) : value),
      validate: {
        validator: nonEmptyStringArray,
        message: 'agenda must be a non-empty array of strings',
      },
    },
    organizer: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: nonEmptyTrimmed,
        message: 'organizer is required',
      },
    },
    tags: {
      type: [String],
      required: true,
      set: (value: string[]) => (Array.isArray(value) ? value.map((v) => v.trim()) : value),
      validate: {
        validator: nonEmptyStringArray,
        message: 'tags must be a non-empty array of strings',
      },
    },
  },
  {
    timestamps: true,
    strict: true,
  },
);

EventSchema.index({ slug: 1 }, { unique: true });

EventSchema.pre('save', function () {
  // Only regenerate slug if the title changed (or on first save).
  if (this.isModified('title') || this.isNew) {
    this.slug = slugifyTitle(this.title);
  }

  // Normalize date/time into consistent formats for querying and display.
  if (this.isModified('date') || this.isNew) {
    this.date = normalizeIsoDate(this.date);
  }
  if (this.isModified('time') || this.isNew) {
    this.time = normalizeTime(this.time);
  }

  // Enforce non-empty required fields even if input is whitespace.
  const requiredStrings: Array<[keyof IEvent, string]> = [
    ['title', this.title],
    ['description', this.description],
    ['overview', this.overview],
    ['image', this.image],
    ['venue', this.venue],
    ['location', this.location],
    ['date', this.date],
    ['time', this.time],
    ['audience', this.audience],
    ['organizer', this.organizer],
  ];

  for (const [field, value] of requiredStrings) {
    if (!value || value.trim().length === 0) {
      throw new Error(`${String(field)} is required`);
    }
  }

  if (!Array.isArray(this.agenda) || this.agenda.length === 0) {
    throw new Error('agenda is required');
  }
  if (!Array.isArray(this.tags) || this.tags.length === 0) {
    throw new Error('tags is required');
  }
});

export const Event: Model<IEvent> =
  (models.Event as Model<IEvent> | undefined) ?? model<IEvent>('Event', EventSchema);
