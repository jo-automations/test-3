/*
  # Fix Security Issues

  1. RLS Policy Enhancement
    - Replace unrestricted booking request policy with proper validation
    - Ensure submitted data meets minimum requirements
    - Validate required fields are present and non-empty
    - Prevent spam/abuse by validating email format

  2. Auth Connection Strategy
    - Configure Auth server to use percentage-based connection allocation
    - This allows better scaling with instance size changes
*/

-- Drop the existing overly permissive policy
DROP POLICY IF EXISTS "Anyone can submit booking request" ON booking_requests;

-- Create a more restrictive policy that validates input
CREATE POLICY "Validated booking request submissions"
  ON booking_requests
  FOR INSERT
  TO anon
  WITH CHECK (
    -- Ensure required fields are not empty
    length(trim(name)) > 0 AND
    length(trim(email)) > 0 AND
    length(trim(service_interest)) > 0 AND
    -- Basic email validation
    email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$' AND
    -- Ensure name is reasonable length (prevent spam)
    length(name) <= 100 AND
    length(email) <= 255 AND
    -- Service interest must be one of our actual services
    service_interest IN (
      'AI Chat Agents',
      'AI Receptionist', 
      'Mass Outreach Systems',
      'Website Development',
      'Custom Solution'
    )
  );

-- Configure Auth server to use percentage-based connection pool
-- This allows the Auth server to scale with instance size
ALTER ROLE authenticator SET pgrst.db_pool_size = '20%';
ALTER ROLE authenticator SET pgrst.db_pool_timeout = '10';
