# SafeLink - Personal Safety App

## Prerequisites

1. **Node.js 18+** - [Install Node.js](https://nodejs.org/)
2. **Expo CLI** - `npm install -g expo-cli`
3. **EAS CLI** - `npm install -g eas-cli`
4. **Supabase Account** - [Create free project](https://supabase.com/)

## Quick Start

```bash
# 1. Clone or download this project
cd seeeapp

# 2. Install dependencies
npm install

# 3. Configure environment variables
cp .env.example .env
# Edit .env with your Supabase credentials

# 4. Start development server
npm start
```

## Environment Setup

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## Supabase Setup

1. Create a new Supabase project at https://supabase.com
2. Go to Project Settings > API
3. Copy the URL and anon key to your `.env` file

### Database Schema

Run the following SQL in your Supabase SQL Editor to create tables:

```sql
-- Trusted Contacts Table
create table trusted_contacts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  name text not null,
  phone text not null,
  relationship text,
  is_primary boolean default false,
  created_at timestamp with time zone default now()
);

-- SOS Events Table
create table sos_events (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  latitude float,
  longitude float,
  triggered boolean default true,
  timestamp timestamp with time zone default now()
);

-- Enable Row Level Security
alter table trusted_contacts enable row level security;
alter table sos_events enable row level security;

-- RLS Policies (users can only access their own data)
create policy "Users can manage their own contacts" 
on trusted_contacts for all 
using (auth.uid() = user_id);

create policy "Users can manage their own sos events" 
on sos_events for all 
using (auth.uid() = user_id);
```

## EAS Build Setup

1. **Login to Expo**: `eas login`
2. **Configure project**: `eas configure`
3. **Build for Android**: `eas build -p android --profile preview`
4. **Build for iOS**: `eas build -p ios --profile preview`

### Build Profiles (eas.json)

- **development** - For local development with dev client
- **preview** - For testing builds (internal distribution)
- **production** - For store submission

## App Features

### 1. Authentication
- Phone OTP login (Supabase Auth)
- Privacy policy acceptance required
- Session persistence

### 2. Emergency SOS
- One-tap SOS button
- Location capture
- SMS/WhatsApp sharing to trusted contacts
- Police emergency shortcut (112)

### 3. Trusted Contacts
- Add/Edit/Delete emergency contacts
- Primary contact designation
- Quick access during SOS

### 4. Resources
- Searchable directory of safety resources
- Emergency contacts (Police, Women Helpline, etc.)
- Medical facilities
- NGOs and legal aid
- 24/7 availability indicators

### 5. Report Incident
- Document safety concerns locally
- Auto-delete after 30 days
- Privacy-first storage

### 6. Settings
- Theme switching (Light/Dark/AMOLED/System)
- Data management
- Privacy controls

## Legal

This app is a personal safety tool only. It does not facilitate any illegal activities. Using this app for illegal purposes is strictly prohibited.

## Support

For issues or questions, please open an issue on the project repository.
