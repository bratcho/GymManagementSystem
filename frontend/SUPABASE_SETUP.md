# Supabase Setup Guide

## Overview
This project is already configured with Supabase for:
- 🔐 Authentication (Login/Logout)
- 🗄️ Database operations (Members, Payments)
- 📁 File storage (Member photos)
- 🔒 Row Level Security (RLS)

## Current Configuration

### 1. Supabase Client
Located in `src/supabaseClient.ts`:
```typescript
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'your_url';
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'your_key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

### 2. Environment Variables
Create a `.env.local` file in the frontend directory:
```env
REACT_APP_SUPABASE_URL=your_supabase_project_url
REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Database Schema

### Members Table
```sql
CREATE TABLE members (
  id SERIAL PRIMARY KEY,
  name VARCHAR NOT NULL,
  email VARCHAR UNIQUE NOT NULL,
  phone VARCHAR,
  membership_type VARCHAR NOT NULL,
  join_date DATE NOT NULL,
  photo_url VARCHAR,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Payments Table
```sql
CREATE TABLE payments (
  id SERIAL PRIMARY KEY,
  member_id INTEGER REFERENCES members(id),
  amount DECIMAL(10,2) NOT NULL,
  payment_date DATE NOT NULL,
  payment_type VARCHAR NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Features Implemented

### ✅ Authentication
- Login with email/password
- Session management
- Protected routes

### ✅ Database Operations
- CRUD operations for members
- Payment tracking
- Real-time subscriptions (can be added)

### ✅ File Storage
- Member photo uploads
- Public URL generation
- File management

## Next Steps to Enhance

### 1. Add Real-time Features
```typescript
// Subscribe to member changes
const subscription = supabase
  .channel('members')
  .on('postgres_changes', 
    { event: '*', schema: 'public', table: 'members' },
    (payload) => {
      console.log('Member changed:', payload);
    }
  )
  .subscribe();
```

### 2. Add Row Level Security (RLS)
```sql
-- Enable RLS on tables
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

-- Create policies
CREATE POLICY "Users can view their own data" ON members
  FOR SELECT USING (auth.uid()::text = created_by);

CREATE POLICY "Users can insert their own data" ON members
  FOR INSERT WITH CHECK (auth.uid()::text = created_by);
```

### 3. Add Error Handling
```typescript
// Create a custom hook for Supabase operations
export const useSupabase = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const executeQuery = async (queryFn: () => Promise<any>) => {
    setLoading(true);
    setError(null);
    try {
      const result = await queryFn();
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { loading, error, executeQuery };
};
```

### 4. Add TypeScript Types
Generate types from your Supabase database:
```bash
npx supabase gen types typescript --project-id your-project-id > src/types/database.ts
```

## Security Best Practices

1. **Environment Variables**: Never commit API keys to version control
2. **RLS Policies**: Implement proper access control
3. **Input Validation**: Validate all user inputs
4. **Error Handling**: Don't expose sensitive error messages
5. **CORS Configuration**: Configure allowed origins in Supabase

## Useful Commands

```bash
# Install Supabase CLI
npm install -g supabase

# Login to Supabase
supabase login

# Generate types
supabase gen types typescript --project-id your-project-id

# Start local development
supabase start
```

## Resources
- [Supabase Documentation](https://supabase.com/docs)
- [React + Supabase Guide](https://supabase.com/docs/guides/getting-started/tutorials/with-expo-react-native)
- [TypeScript Integration](https://supabase.com/docs/guides/api/typescript-support)