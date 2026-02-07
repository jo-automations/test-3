/*
  # Create booking requests table

  1. New Tables
    - `booking_requests`
      - `id` (uuid, primary key)
      - `name` (text, required) - Client's full name
      - `email` (text, required) - Client's email address
      - `company` (text, optional) - Company name
      - `phone` (text, optional) - Phone number
      - `service_interest` (text, required) - Which service they're interested in
      - `message` (text, optional) - Additional message or details
      - `created_at` (timestamptz) - Timestamp of submission

  2. Security
    - Enable RLS on `booking_requests` table
    - Add policy for anonymous users to insert booking requests
    - This allows the public form to work without authentication
*/

CREATE TABLE IF NOT EXISTS booking_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  phone text,
  service_interest text NOT NULL,
  message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE booking_requests ENABLE ROW LEVEL SECURITY;

-- Allow anyone to submit a booking request
CREATE POLICY "Anyone can submit booking request"
  ON booking_requests
  FOR INSERT
  TO anon
  WITH CHECK (true);