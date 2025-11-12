# Supabase Database Management

This directory contains database migrations and seeders for the BGG Collector project.

## Directory Structure

```
supabase/
├── migrations/     # Database schema changes (versioned)
├── seeders/        # Test/development data (optional)
└── README.md       # This file
```

## Migrations

Migrations are SQL files that modify the database schema. They should be:
- **Idempotent**: Can be run multiple times safely
- **Versioned**: Named with numbers (e.g., `001_`, `002_`)
- **Ordered**: Applied in numerical order

### Migration Files

- `001_create_user_profiles.sql` - Creates the users table with authentication

### Applying Migrations

**Option 1: Via Supabase Dashboard (Recommended)**
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Select your project
3. Navigate to **SQL Editor**
4. Copy the content from the migration file
5. Paste and execute

**Option 2: Using npm script**
```bash
npm run db:migrate
```
This will show you the migrations and instructions.

**Option 3: Using Supabase CLI** (if installed)
```bash
supabase db push
```

## Seeders

Seeders populate the database with test/development data. They are:
- **Optional**: Not required for production
- **Development only**: Should not be run in production
- **Versioned**: Named with numbers (e.g., `001_`, `002_`)

### Seeder Files

- `001_seed_test_user.sql` - Creates a test user for development

### Applying Seeders

**Option 1: Via Supabase Dashboard**
1. Go to Supabase Dashboard → SQL Editor
2. Copy the content from the seeder file
3. Paste and execute
4. **Note**: Some seeders may require manual steps (e.g., creating auth users first)

**Option 2: Using npm script**
```bash
npm run db:seed
```
This will show you the seeders and instructions.

## Workflow

### Initial Setup
1. Apply all migrations in order
2. (Optional) Apply seeders for development data

### Adding a New Migration
1. Create a new file: `supabase/migrations/XXX_description.sql`
2. Use the next sequential number
3. Make it idempotent (use `IF NOT EXISTS`, `DROP IF EXISTS`, etc.)
4. Document what it does in comments

### Adding a New Seeder
1. Create a new file: `supabase/seeders/XXX_description.sql`
2. Use the next sequential number
3. Document any prerequisites in comments
4. Make it safe to run multiple times (use `ON CONFLICT`)

## Best Practices

### Migrations
- ✅ Always use `IF NOT EXISTS` for tables
- ✅ Use `DROP IF EXISTS` before creating triggers/policies
- ✅ Use `CREATE OR REPLACE` for functions
- ✅ Test migrations on a development database first
- ✅ Never modify existing migrations (create new ones instead)

### Seeders
- ✅ Only use for development/test data
- ✅ Use `ON CONFLICT` to handle duplicates
- ✅ Document prerequisites clearly
- ✅ Never commit production data

## Troubleshooting

### Migration fails with "already exists" error
- The migration should be idempotent
- Check if you need to add `DROP IF EXISTS` statements
- Or manually clean up and re-run

### Seeder fails with "user not found"
- Some seeders require manual setup first
- Check the seeder file comments for prerequisites
- Create required auth users via Dashboard first

## Related Commands

```bash
# Show migrations
npm run db:migrate

# Show seeders
npm run db:seed

# Development server
npm run dev
```
