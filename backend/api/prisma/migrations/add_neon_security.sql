-- Enable pgcrypto extension for secure password hashing
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Create indexes for better query performance on Neon
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_users_totalxp ON users("totalXP" DESC);
CREATE INDEX IF NOT EXISTS idx_activities_user_timestamp ON activities("userId", timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_battles_status ON battles(status);

-- Add function to automatically update lastActive timestamp
CREATE OR REPLACE FUNCTION update_last_active()
RETURNS TRIGGER AS $$
BEGIN
  NEW."lastActive" = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic lastActive updates
DROP TRIGGER IF EXISTS trigger_update_last_active ON users;
CREATE TRIGGER trigger_update_last_active
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_last_active();

-- Add function to calculate level from XP
CREATE OR REPLACE FUNCTION calculate_level(xp INTEGER)
RETURNS INTEGER AS $$
BEGIN
  RETURN FLOOR(SQRT(xp / 100.0)) + 1;
END;
$$ LANGUAGE plpgsql IMMUTABLE;

-- Add function to automatically update level when XP changes
CREATE OR REPLACE FUNCTION update_user_level()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW."totalXP" != OLD."totalXP" THEN
    NEW.level = calculate_level(NEW."totalXP");
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic level calculation
DROP TRIGGER IF EXISTS trigger_update_user_level ON users;
CREATE TRIGGER trigger_update_user_level
  BEFORE UPDATE ON users
  FOR EACH ROW
  WHEN (NEW."totalXP" IS DISTINCT FROM OLD."totalXP")
  EXECUTE FUNCTION update_user_level();
